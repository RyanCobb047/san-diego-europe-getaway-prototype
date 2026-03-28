#!/usr/bin/env bash

set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$PROJECT_DIR"

echo "=== San Diego Europe Desk Bootstrap ==="
echo "Directory: $PROJECT_DIR"
echo "Time: $(date -u +%Y-%m-%dT%H:%M:%SZ)"

echo "--- Installing npm dependencies ---"
npm install --silent

echo "--- Build ---"
npm run build

echo "--- Lint ---"
npm run lint

echo "--- Type-check ---"
echo "N/A (vanilla JavaScript stack)"

echo "--- Tests ---"
npm test

echo "--- Built-file smoke ---"
npm run smoke

echo "--- Local serve note ---"
echo "This workspace sandbox blocks local port binding with EPERM."
echo "Use 'npm run start' in an unrestricted environment to serve dist/ at http://127.0.0.1:4173."

echo "=== Bootstrap Complete ==="
