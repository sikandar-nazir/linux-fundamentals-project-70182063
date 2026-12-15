#!/usr/bin/env bash
# backup.sh - Archives site/ into ~/backups and retains only the latest 3 backups.

SOURCE_DIR="/home/ubuntu/portfolio-project/site"
BACKUP_DIR="/home/ubuntu/backups"
LOG_FILE="/home/ubuntu/portfolio-project/backup.log"

if [[ ! -d "$SOURCE_DIR" ]]; then
  echo "Error: Source directory $SOURCE_DIR not found." >&2
  exit 1
fi

mkdir -p "$BACKUP_DIR"
TIMESTAMP=$(date "+%Y%m%d_%H%M%S")
BACKUP_FILE="$BACKUP_DIR/site_backup_$TIMESTAMP.tar.gz"

if tar -czf "$BACKUP_FILE" -C "$(dirname "$SOURCE_DIR")" "$(basename "$SOURCE_DIR")"; then
  echo "$(date '+%Y-%m-%d %H:%M:%S') - Created $BACKUP_FILE" >> "$LOG_FILE"
else
  echo "Error: Backup archive creation failed." >&2
  exit 2
fi

ls -1t "$BACKUP_DIR"/site_backup_*.tar.gz 2>/dev/null | tail -n +4 | xargs -r rm -f
exit 0
