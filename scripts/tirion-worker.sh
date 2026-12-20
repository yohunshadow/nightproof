#!/usr/bin/env bash
set -euo pipefail

PROMPT=""
if [[ ! -t 0 ]]; then
  PROMPT="$(cat)"
fi

TIRION_BIN="${TIRION_BIN:-/home/box/.local/bin/tirion}"
TIRION_WORKDIR="${TIRION_WORKDIR:-/workspace/nightproof}"
TIRION_ACCESS="${TIRION_ACCESS:-workspace}"
TIRION_TIMEOUT="${TIRION_TIMEOUT:-120}"

exec "$TIRION_BIN" \
  --cd "$TIRION_WORKDIR" \
  --access "$TIRION_ACCESS" \
  --prompt-permission-mode auto-approve-ask \
  --format result-json \
  --timeout "$TIRION_TIMEOUT" \
  --prompt "$PROMPT"
