#!/bin/sh
set -e

# The compose healthcheck (depends_on: service_healthy) already gates startup
# on MySQL. The bounded retry below only covers the brief window where MySQL
# reports healthy but is still finishing first-time initialization — it is a
# real readiness check, not a fixed sleep.
echo "Applying database migrations..."
attempt=1
max_attempts=10
until npx prisma migrate deploy; do
  if [ "$attempt" -ge "$max_attempts" ]; then
    echo "Database not reachable after ${max_attempts} attempts, giving up." >&2
    exit 1
  fi
  echo "Database not ready yet (attempt ${attempt}/${max_attempts}), retrying in 3s..."
  attempt=$((attempt + 1))
  sleep 3
done

echo "Seeding work types (idempotent)..."
npx prisma db seed

echo "Starting backend..."
exec node dist/main.js
