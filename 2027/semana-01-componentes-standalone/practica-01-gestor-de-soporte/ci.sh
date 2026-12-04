#!/usr/bin/env bash
set -euo pipefail
npm ci --no-fund --no-audit
npm test
npm run build
