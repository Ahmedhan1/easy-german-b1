#!/usr/bin/env bash
# dabei Deutsch – server setup (Ubuntu 22.04/24.04, Debian 12). Run as root. Safe to run again.
#   bash install.sh prepare            system packages, Node.js, Caddy
#   bash install.sh deploy <backup>    code + data from a backup folder, service, HTTPS, daily backups
# Settings come from /root/dabei-upload/install.env, secrets from /root/dabei-upload/dabei.env.
set -euo pipefail
U=/root/dabei-upload
H=/opt/dabei
NODE_VER=22.21.1
STEP=start
trap 'echo "DABEI_FAIL step=$STEP line=$LINENO"' ERR
say() { STEP="$1"; echo "== $1"; }
[ "$(id -u)" = 0 ] || { echo "DABEI_FAIL step=root: run as root"; exit 1; }
[ -f "$U/install.env" ] && . "$U/install.env"
SITE_DOMAIN=${SITE_DOMAIN:-dabeideutsch.com}
BOOKS_DOMAIN=${BOOKS_DOMAIN:-books.dabeideutsch.com}
TLS_MODE=${TLS_MODE:-auto}          # auto = free Let's Encrypt certificate, internal = self-signed (tests)
PORT=${PORT:-8787}
have_systemd() { [ -d /run/systemd/system ]; }

prepare() {
  say "check system"
  . /etc/os-release
  case "$ID" in ubuntu|debian) ;; *) echo "DABEI_FAIL step=os: $ID is not supported, choose Ubuntu 24.04"; exit 1;; esac
  case "$(uname -m)" in x86_64) NA=x64;; aarch64|arm64) NA=arm64;; *) echo "DABEI_FAIL step=cpu: $(uname -m)"; exit 1;; esac
  export DEBIAN_FRONTEND=noninteractive
  say "system packages"
  apt-get update -y -q
  apt-get install -y -q curl ca-certificates tar xz-utils python3 cron gnupg debian-keyring debian-archive-keyring apt-transport-https >/dev/null
  say "Node.js"
  if ! node -v 2>/dev/null | grep -Eq '^v(2[2-9]|[3-9][0-9])\.'; then
    curl -fsSL "https://nodejs.org/dist/v$NODE_VER/node-v$NODE_VER-linux-$NA.tar.xz" -o /tmp/node.tar.xz
    rm -rf "/opt/node-v$NODE_VER-linux-$NA"; tar -xJf /tmp/node.tar.xz -C /opt; rm -f /tmp/node.tar.xz
    for b in node npm npx; do ln -sf "/opt/node-v$NODE_VER-linux-$NA/bin/$b" /usr/local/bin/$b; done
  fi
  node -v
  say "Caddy (HTTPS)"
  if ! command -v caddy >/dev/null; then
    if ! apt-get install -y -q caddy >/dev/null 2>&1; then
      curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor --yes -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
      curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
      apt-get update -y -q && apt-get install -y -q caddy >/dev/null
    fi
  fi
  caddy version
  id dabei >/dev/null 2>&1 || useradd --system --home-dir "$H" --shell /usr/sbin/nologin dabei
  mkdir -p "$H"/{app,data,backups,selfhost}
  echo "DABEI_OK prepare"
}

deploy() {
  B=$(readlink -f "$1"); [ -f "$B/manifest.json" ] || { echo "DABEI_FAIL step=backup: $B/manifest.json missing"; exit 1; }
  NODE=$(command -v node)
  say "code"
  rm -rf "$H/app.new"; mkdir -p "$H/app.new"
  tar -xzf "$B/code/dabei-deutsch.tar.gz" -C "$H/app.new" --strip-components=1
  [ -f "$H/app.new/site/public/_worker.js" ] && [ -f "$H/app.new/books/src/worker.js" ] || { echo "DABEI_FAIL step=code: site/ or books/ missing in the code archive"; exit 1; }
  say "books files"
  # book files come from the backup; a code-only update reuses the copy kept on the server
  KVB="$B/kv/BOOKS"; [ -f "$KVB/index.json" ] || KVB="$H/books-src"
  [ -f "$KVB/index.json" ] || { echo "DABEI_FAIL step=books: no books content (do a full move first)"; exit 1; }
  # older code archives cannot read a local backup yet: use the copy shipped with this tool
  grep -q KV_DIR "$H/app.new/books/stage_from_kv.py" || cp "$U/selfhost/stage_from_kv.py" "$H/app.new/books/stage_from_kv.py"
  KV_DIR="$KVB" OUT_DIR="$H/app.new/books/dist" python3 -I "$H/app.new/books/stage_from_kv.py" > /tmp/dabei-stage.log 2>&1 || { tail -5 /tmp/dabei-stage.log; echo "DABEI_FAIL step=books files"; exit 1; }
  tail -1 /tmp/dabei-stage.log
  say "server program"
  rm -rf "$H/selfhost.new"; mkdir -p "$H/selfhost.new"
  cp -a "$U/selfhost/." "$H/selfhost.new/"; rm -rf "$H/selfhost.new/node_modules"
  (cd "$H/selfhost.new" && npm ci --omit=dev --no-audit --no-fund --loglevel=error)
  say "settings"
  if [ -f "$U/dabei.env" ]; then install -m 600 "$U/dabei.env" "$H/.env"; rm -f "$U/dabei.env"; fi
  [ -f "$H/.env" ] || { echo "DABEI_FAIL step=settings: no .env"; exit 1; }
  grep -q '^SECRET=.\{24,\}' "$H/.env" || { echo "DABEI_FAIL step=settings: SECRET missing"; exit 1; }
  sed -i '/^\(SITE_HOSTS\|BOOKS_HOSTS\|BOOKS_PUBLIC_URL\|PORT\)=/d' "$H/.env"
  printf 'SITE_HOSTS=%s,www.%s\nBOOKS_HOSTS=%s\nBOOKS_PUBLIC_URL=https://%s/\nPORT=%s\n' "$SITE_DOMAIN" "$SITE_DOMAIN" "$BOOKS_DOMAIN" "$BOOKS_DOMAIN" "$PORT" >> "$H/.env"
  chmod 600 "$H/.env"
  say "stop old version"
  if have_systemd; then systemctl stop dabei 2>/dev/null || true; else pkill -f "$H/selfhost/server.mjs" 2>/dev/null || true; sleep 1; fi
  if [ -d "$H/data/d1" ] && [ "${RESTORE:-1}" = 1 ]; then
    say "safety copy of the current data"
    tar -czf "$H/backups/before-restore-$(date +%F-%H%M).tar.gz" -C "$H" data .env 2>/dev/null || true
  fi
  rm -rf "$H/app.old" "$H/selfhost.old"
  [ -d "$H/app/site" ] && mv "$H/app" "$H/app.old" || rm -rf "$H/app"
  [ -f "$H/selfhost/server.mjs" ] && mv "$H/selfhost" "$H/selfhost.old" || rm -rf "$H/selfhost"
  mv "$H/app.new" "$H/app"; mv "$H/selfhost.new" "$H/selfhost"
  chown -R dabei:dabei "$H"; chmod 750 "$H"
  if [ "${RESTORE:-1}" = 1 ]; then
    say "data (database, books, licences, files)"
    rm -rf "$H/data" "$H/import"; mkdir -p "$H/data" "$H/import"
    cp -a "$B" "$H/import/b"; chown -R dabei:dabei "$H/data" "$H/import"
    (cd "$H/selfhost" && su -s /bin/sh dabei -c "DABEI_HOME=$H '$NODE' restore.mjs '$H/import/b'")
    if [ -f "$H/import/b/kv/BOOKS/index.json" ]; then rm -rf "$H/books-src"; mv "$H/import/b/kv/BOOKS" "$H/books-src"; fi
    rm -rf "$H/import"
  fi
  say "service"
  if have_systemd; then
    cat > /etc/systemd/system/dabei.service <<EOF
[Unit]
Description=dabei Deutsch (website + books)
After=network-online.target
Wants=network-online.target

[Service]
User=dabei
WorkingDirectory=$H/selfhost
Environment=DABEI_HOME=$H
Environment=NODE_ENV=production
ExecStart=$NODE $H/selfhost/server.mjs
Restart=always
RestartSec=3
LimitNOFILE=65536

[Install]
WantedBy=multi-user.target
EOF
    systemctl daemon-reload; systemctl enable --now dabei >/dev/null 2>&1; systemctl restart dabei
  else
    (cd "$H/selfhost" && su -s /bin/sh dabei -c "DABEI_HOME=$H nohup '$NODE' $H/selfhost/server.mjs >> $H/server.log 2>&1 &")
  fi
  say "HTTPS"
  TLS_LINE=""; [ "$TLS_MODE" = internal ] && TLS_LINE="tls internal"
  EMAIL_LINE=""; [ -n "${ACME_EMAIL:-}" ] && EMAIL_LINE="email $ACME_EMAIL"
  cat > /etc/caddy/Caddyfile <<EOF
{
	$EMAIL_LINE
}
$SITE_DOMAIN, www.$SITE_DOMAIN {
	$TLS_LINE
	encode zstd gzip
	@www host www.$SITE_DOMAIN
	redir @www https://$SITE_DOMAIN{uri} permanent
	reverse_proxy 127.0.0.1:$PORT
}
$BOOKS_DOMAIN {
	$TLS_LINE
	encode zstd gzip
	reverse_proxy 127.0.0.1:$PORT
}
EOF
  caddy fmt --overwrite /etc/caddy/Caddyfile >/dev/null 2>&1 || true
  caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null
  if have_systemd; then systemctl enable caddy >/dev/null 2>&1 || true; systemctl reload caddy 2>/dev/null || systemctl restart caddy
  else caddy stop >/dev/null 2>&1 || true; caddy start --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1; fi
  if command -v ufw >/dev/null && ufw status 2>/dev/null | grep -q "Status: active"; then ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null; fi
  say "daily backup"
  install -m 755 "$H/selfhost/backup.sh" /usr/local/bin/dabei-backup
  echo "30 3 * * * root /usr/local/bin/dabei-backup >> $H/backups/backup.log 2>&1" > /etc/cron.d/dabei-backup
  say "health check"
  ok=0
  for i in $(seq 1 40); do
    if curl -fs -o /dev/null -H "Host: $SITE_DOMAIN" "http://127.0.0.1:$PORT/api/config"; then ok=1; break; fi; sleep 1
  done
  [ $ok = 1 ] || { echo "DABEI_FAIL step=health: the server did not answer"; journalctl -u dabei -n 30 --no-pager 2>/dev/null || tail -30 "$H/server.log" 2>/dev/null; exit 1; }
  for u in "$SITE_DOMAIN /" "$SITE_DOMAIN /api/config" "$SITE_DOMAIN /test/" "$SITE_DOMAIN /admin/" "$BOOKS_DOMAIN /" "$BOOKS_DOMAIN /band1/app.js"; do
    set -- $u; c=$(curl -s -o /dev/null -w "%{http_code}" -H "Host: $1" "http://127.0.0.1:$PORT$2")
    echo "   $1$2 -> $c"; [ "$c" = 200 ] || { echo "DABEI_FAIL step=health: $1$2 answered $c"; exit 1; }
  done
  echo "DABEI_OK deploy"
}

case "${1:-}" in
  prepare) prepare ;;
  deploy) deploy "${2:?backup folder}" ;;
  *) echo "usage: install.sh prepare | deploy <backup-folder>"; exit 2 ;;
esac
