#!/bin/bash
set -eu
cd "$(dirname "$0")"
test -d /srv/mirror/chimera/apk
test ! -e /var/www/saf-mirror || { echo "Vorschau bereits vorhanden. Abbruch zum Schutz lokaler Änderungen."; exit 1; }
test ! -e /etc/apache2/sites-available/saf-preview.conf
apache2ctl configtest
install -d -m755 /var/www/saf-mirror
cp -r site/. /var/www/saf-mirror/
chmod -R a+rX /var/www/saf-mirror
install -m 755 status.py /usr/local/bin/saf-status.py
install -m 644 preview.conf /etc/apache2/sites-available/saf-preview.conf
a2ensite saf-preview
if ! apache2ctl configtest || ! systemctl reload apache2; then
 a2dissite saf-preview
 exit 1
fi
printf '23 * * * * root /usr/bin/python3 /usr/local/bin/saf-status.py\n' >/etc/cron.d/saf-status
python3 /usr/local/bin/saf-status.py
curl -fsS http://127.0.0.1:18080/chimera/ | grep 'impressum.html'
curl -fsS http://127.0.0.1:18080/api/status.json
