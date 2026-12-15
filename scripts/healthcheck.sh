#!/usr/bin/env bash
# healthcheck.sh - Checks HTTP status of /health.txt and logs result.

URL="${1:-http://localhost/health.txt}"
LOG_FILE="/home/ubuntu/portfolio-project/healthcheck.log"

if [[ -z "$URL" ]]; then
  echo "Error: URL argument is empty." >&2
  exit 2
fi

STATUS_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$URL")
TIMESTAMP=$(date "+%Y-%m-%d %H:%M:%S")

if [[ "$STATUS_CODE" -eq 200 ]]; then
  echo "$TIMESTAMP - OK (HTTP $STATUS_CODE)" >> "$LOG_FILE"
  exit 0
else
  echo "$TIMESTAMP - FAIL (HTTP $STATUS_CODE)" >> "$LOG_FILE"
  echo "Healthcheck failed for $URL (HTTP $STATUS_CODE)" >&2
  exit 1
fi
