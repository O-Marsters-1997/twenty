#!/bin/sh
set -e

if [ "${DISABLE_DB_MIGRATIONS}" = "true" ]; then
    echo "Database migrations are disabled, skipping..."
else
    echo "Running database migrations..."
    /app/migrate up
    echo "Successfully migrated DB!"
fi

exec "$@"
