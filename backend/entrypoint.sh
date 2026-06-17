#!/bin/sh
set -e

if [ ! -f /app/data/db.sqlite3 ]; then
  if [ -f /app/db.sqlite3 ]; then
    cp /app/db.sqlite3 /app/data/db.sqlite3
  fi
fi

export SQLITE_PATH=/app/data/db.sqlite3

python manage.py migrate --noinput
python manage.py collectstatic --noinput

exec gunicorn sanctuary_backend.wsgi:application --bind 0.0.0.0:8000 --workers 3
