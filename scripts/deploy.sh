#!/usr/bin/env bash
# deploy.sh - Builds Docker image, restarts container, and verifies health.

set -e
PROJECT_DIR="/home/ubuntu/portfolio-project"
IMAGE_TAG="${1:-mysite:1.0}"
CONTAINER_NAME="portfolio"

if [[ ! -f "$PROJECT_DIR/Dockerfile" ]]; then
  echo "Error: Dockerfile missing in $PROJECT_DIR" >&2
  exit 1
fi

cd "$PROJECT_DIR"

if ! docker build -t "$IMAGE_TAG" .; then
  echo "Error: Docker build failed." >&2
  exit 2
fi

docker stop "$CONTAINER_NAME" 2>/dev/null || true
docker rm "$CONTAINER_NAME" 2>/dev/null || true

if ! docker run -d --name "$CONTAINER_NAME" --restart unless-stopped -p 80:80 "$IMAGE_TAG"; then
  echo "Error: Container failed to start." >&2
  exit 3
fi

sleep 2
if ! "$PROJECT_DIR/scripts/healthcheck.sh"; then
  echo "Error: Healthcheck failed after deploy." >&2
  exit 4
fi

echo "Deploy completed successfully."
exit 0
