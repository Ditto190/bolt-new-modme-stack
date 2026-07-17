#!/bin/bash

set -euo pipefail

ENV_FILE=".env.local"

if [[ ! -f "$ENV_FILE" ]]; then
  if [[ -n "${ANTHROPIC_API_KEY:-}" ]]; then
    printf -- "--binding %q=%q\n" "ANTHROPIC_API_KEY" "$ANTHROPIC_API_KEY"
    exit 0
  fi

  echo "Missing $ENV_FILE. Copy .env.example to .env.local or export ANTHROPIC_API_KEY before running pnpm run start." >&2
  exit 1
fi

bindings=()

while IFS= read -r line || [[ -n "$line" ]]; do
  [[ -z "$line" || "$line" =~ ^[[:space:]]*# ]] && continue

  if [[ "$line" =~ ^[[:space:]]*export[[:space:]]+ ]]; then
    line="${line#export }"
  fi

  name="${line%%=*}"
  value="${line#*=}"

  name="${name#"${name%%[![:space:]]*}"}"
  name="${name%"${name##*[![:space:]]}"}"
  value="${value#"${value%%[![:space:]]*}"}"
  value="${value%"${value##*[![:space:]]}"}"
  value="${value%\"}"
  value="${value#\"}"
  value="${value%\'}"
  value="${value#\'}"

  [[ -z "$name" ]] && continue
  bindings+=("--binding" "${name}=${value}")
done < "$ENV_FILE"

printf '%q ' "${bindings[@]}"
echo
