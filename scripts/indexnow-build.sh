#!/usr/bin/env bash
set -euo pipefail
# Use the current fingerprint algorithm for both revisions.
script="$PWD/scripts/indexnow-snapshot.mjs"
cd "$1"
npm ci
npm run build
node_modules/.bin/next start --hostname 127.0.0.1 --port 3120 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
curl -fsS --retry 12 --retry-connrefused --retry-delay 1 http://127.0.0.1:3120/sitemap.xml >/dev/null
node "$script" http://127.0.0.1:3120 "$2"
