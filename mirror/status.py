import os,stat,json
from pathlib import Path
src=Path('/srv/mirror/chimera')
out=Path('/var/www/saf-mirror/api/status.json')
stamp=Path('/var/lib/chimera-mirror/last_success')
def fail(e):raise e
assert (src/'apk').is_dir()
n=size=0
for root,dirs,files in os.walk(src,onerror=fail):
 dirs[:]=[d for d in dirs if not d.startswith('.')]
 for f in files:
  if f.startswith('.'):continue
  info=(Path(root)/f).lstat()
  if stat.S_ISREG(info.st_mode):
   size+=info.st_size
   n+=f.endswith('.apk')
tmp=out.with_suffix('.tmp')
tmp.write_text(json.dumps(dict(last_success=stamp.read_text().strip() if stamp.is_file() else None,packages=n,bytes=size)))
tmp.chmod(0o644)
tmp.replace(out)
