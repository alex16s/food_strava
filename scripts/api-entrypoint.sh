#!/bin/sh
set -e

# Ensure data dir exists
mkdir -p /usr/src/app/apps/api/data

# Try to initialize Prisma DB (idempotent)
if [ -x "./node_modules/.bin/prisma" ]; then
  echo "Running prisma db push..."
  npx prisma db push --schema=apps/api/prisma/schema.prisma --accept-data-loss || true
else
  echo "Prisma CLI not found, skipping db push"
fi

# Fix ownership/permissions so non-root runtime can write
chown -R node:node /usr/src/app/apps/api/data || true
chmod -R 0775 /usr/src/app/apps/api/data || true

# Exec the default CMD
exec "$@"
