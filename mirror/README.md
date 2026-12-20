# Lokale Vorschau für mirror.sachsen-anhalt-furs.de

Für Ubuntu mit laufendem Apache2, mod_alias, mod_dir, mod_autoindex, cron, curl und Python 3.
Als root im LXC ausführen. Die Website und das Statusskript liegen außerhalb des rsync-Ziels.

    bash install.sh

Der zusätzliche VirtualHost lauscht auf 127.0.0.1:18080. Andere Apache-Sites und globale Logs bleiben unverändert. Bereits vorhandene öffentliche Zugriffe auf anderen Ports bleiben möglich. Der Installer prüft die Konfiguration, lädt Apache neu und richtet eine stündliche Bestandszählung zur Minute 23 ein. Sie ermittelt die Summe der logischen Dateigrößen ohne versteckte Dateien und symbolische Links. Harte Links zählen je Pfad. Die letzte Erfolgsmeldung stammt aus /var/lib/chimera-mirror/last_success. Die Uhrzeit ist keine Überprüfung der Verfügbarkeit.

Lokaler Test im Container:

    curl -fsS http://127.0.0.1:18080/chimera/apk/latest/ | grep impressum
    curl -I http://127.0.0.1:18080/chimera/apk/keys/x86_64.rsa.pub
    curl -fsS http://127.0.0.1:18080/api/status.json

Bei bestehendem SSH-Zugang vom eigenen Rechner mit ssh -N -L 18080:127.0.0.1:18080 BENUTZER@CONTAINER-IP verbinden und http://127.0.0.1:18080/ öffnen.

## Vor Veröffentlichung

Die HTML-Dateien in /var/www/saf-mirror bearbeiten. Anschrift, Namen, E-Mail, Empfänger, Speicherfristen und tatsächliche Verarbeitung prüfen. Für Deutschland, privat ohne Proxy oder CDN entworfen. Bei Werbung, Geschäftstätigkeit oder redaktionellen Beiträgen weitere Pflichten prüfen. Keine Rechtsberatung.

    grep -RniE 'CustomLog|GlobalLog|ErrorLog|TransferLog' /etc/apache2/{apache2.conf,sites-enabled,conf-enabled}
    cat /etc/logrotate.d/apache2
    apache2ctl -S
    ss -ltnp

Auch ältere combined-Logs, Journald, Firewall, Router, Backups, Mail und ggf. Hosting beachten. Entwurfsmarkierungen erst nach Prüfung entfernen. Für die spätere Veröffentlichung einen eigenen HTTPS-VirtualHost mit passendem Zertifikat und DNS einrichten. Nur die vorgesehenen Verzeichnisse freigeben. Temporäre Dateien, Symlinks, Pfade, Dateitypen, Rechte und Paketabruf prüfen. Keine Administrationsports freigeben. Diese Vorschau stellt kein öffentliches HTTPS bereit.

## Vorschau deaktivieren

    a2dissite saf-preview
    apache2ctl configtest && systemctl reload apache2
    mv /etc/cron.d/saf-status /root/saf-status.cron.disabled
