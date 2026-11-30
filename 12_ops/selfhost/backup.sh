#!/usr/bin/env bash
# Daily backup on the server (cron 03:30): database, licences, uploads and settings every day,
# the books content (large, rarely changes) on Sundays. Keeps 14 daily and 6 weekly copies.
set -euo pipefail
H=/opt/dabei; D=$H/backups; mkdir -p "$D"; day=$(date +%F)
have_systemd() { [ -d /run/systemd/system ]; }
if have_systemd; then systemctl stop dabei; fi
trap 'have_systemd && systemctl start dabei' EXIT
tar -czf "$D/daily-$day.tar.gz" -C "$H" --exclude=data/kv/books --exclude='data/kv/miniflare-KVNamespaceObject/books*' data .env
if [ "$(date +%u)" = 7 ] || ! ls "$D"/weekly-*.tar.gz >/dev/null 2>&1; then tar -czf "$D/weekly-$day.tar.gz" -C "$H" data .env; fi
chmod 600 "$D"/*.tar.gz
ls -1t "$D"/daily-*.tar.gz 2>/dev/null | tail -n +15 | xargs -r rm -f
ls -1t "$D"/weekly-*.tar.gz 2>/dev/null | tail -n +7 | xargs -r rm -f
echo "$(date -Is) backup ok: $(du -sh "$D/daily-$day.tar.gz" | cut -f1)"
