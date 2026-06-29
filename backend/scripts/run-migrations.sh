#!/usr/bin/env bash
set -euo pipefail

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
DB_USER="${DB_USER:-app}"
DB_PASSWORD="${DB_PASSWORD:-app_secret}"
POSTGRES_CONTAINER="${POSTGRES_CONTAINER:-cursor-projects-postgres-1}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

export PGPASSWORD="$DB_PASSWORD"

run_migration_psql() {
  local db_name="$1"
  local migration_file="$2"
  echo "Running migration on ${db_name}: $(basename "$migration_file")"
  psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$db_name" -f "$migration_file"
}

run_migration_docker() {
  local db_name="$1"
  local migration_file="$2"
  echo "Running migration on ${db_name} via Docker: $(basename "$migration_file")"
  docker exec -i "$POSTGRES_CONTAINER" psql -U "$DB_USER" -d "$db_name" < "$migration_file"
}

run_migration() {
  if command -v psql >/dev/null 2>&1; then
    run_migration_psql "$1" "$2"
  elif docker ps --format '{{.Names}}' | grep -q "^${POSTGRES_CONTAINER}$"; then
    run_migration_docker "$1" "$2"
  else
    echo "Error: psql not found and Postgres container '${POSTGRES_CONTAINER}' is not running."
    echo "Start infrastructure with: docker compose up -d"
    exit 1
  fi
}

echo "Applying database migrations..."

run_migration "user_db" "${SCRIPT_DIR}/migrations/user_db/001_create_users.sql"
run_migration "product_db" "${SCRIPT_DIR}/migrations/product_db/001_create_products.sql"
run_migration "order_db" "${SCRIPT_DIR}/migrations/order_db/001_create_orders.sql"

echo "All migrations applied successfully."
