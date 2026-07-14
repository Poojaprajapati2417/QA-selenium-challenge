#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npm install
npm run dev:e2e &
DEV_PID=$!
trap 'kill $DEV_PID 2>/dev/null || true' EXIT
for i in $(seq 1 60); do
  if curl -sf http://127.0.0.1:5173 >/dev/null 2>&1; then
    echo "Server ready"
    break
  fi
  sleep 1
done
HEADLESS=true npm run test:e2e
EXIT_CODE=$?
echo "EXIT_CODE=$EXIT_CODE"
exit $EXIT_CODE
