#!/bin/sh
set -e

if [ ! -f /app/data/db.sqlite3 ]; then
  if [ -f /app/db.sqlite3 ]; then
    cp /app/db.sqlite3 /app/data/db.sqlite3
  fi
fi

export SQLITE_PATH=/app/data/db.sqlite3

exec node server.js
