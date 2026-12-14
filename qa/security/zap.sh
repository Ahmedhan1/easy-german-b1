#!/usr/bin/env bash
# Passive ZAP scan (see zap_passive.yaml). ZAP=<path to zap.sh> TARGET=<url> bash qa/security/zap.sh
set -uo pipefail
ZAP="${ZAP:-zap.sh}"; TARGET="${TARGET:-https://dabeideutsch.com}"
NAME=$([[ "$TARGET" == *127.0.0.1* ]] && echo local || echo production)
export TARGET REPORT_DIR="$(cd "$(dirname "$0")/.." && pwd)/evidence/zap_$NAME"; rm -rf "$REPORT_DIR"; mkdir -p "$REPORT_DIR"
PX=()
if [ -n "${HTTPS_PROXY:-}" ] && [ "$NAME" = production ]; then   # outbound HTTPS through the environment's proxy
  h=$(echo "$HTTPS_PROXY" | sed -E 's#^[a-z]+://##; s#/.*##'); PX=(-config network.connection.httpProxy.enabled=true -config "network.connection.httpProxy.host=${h%:*}" -config "network.connection.httpProxy.port=${h##*:}")
fi
"$ZAP" -cmd -dir "$(mktemp -d)" "${PX[@]}" -autorun "$(cd "$(dirname "$0")" && pwd)/zap_passive.yaml" 2>&1 | tail -40
