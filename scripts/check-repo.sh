#!/usr/bin/env bash
# Repo hygiene checks. Needs bash, git, jq and grep. No network, no API keys.
# The secret scan is a coarse safety net for tracked files, not a full scanner.
set -uo pipefail
cd "$(git rev-parse --show-toplevel)" || exit 1
fail=0
err() { echo "FAIL: $*"; fail=1; }

for f in README.md CLAUDE.md .env.example docs/STATUS.md docs/DECISIONS.md; do
  [ -s "$f" ] || err "missing or empty $f"
done

while IFS= read -r f; do
  case "$f" in
    .env.example|*/.env.example) ;;
    .env|.env.*|*/.env|*/.env.*|*.pem|*.key) err "secret-type file is tracked: $f" ;;
  esac
done < <(git ls-files)

# Prints file names only, so a leaked value is not repeated in CI logs.
patterns='sk-[A-Za-z0-9_-]{20,}|sk_(live|test)_[A-Za-z0-9]{16,}|whsec_[A-Za-z0-9]{16,}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|AIza[A-Za-z0-9_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----'
hits=$(git grep -IlE -e "$patterns" -- . ':!scripts/check-repo.sh')
[ -z "$hits" ] || err "possible secret in: $hits"

# Every *_KEY, *_SECRET and *_TOKEN in .env.example must be blank.
if grep -qE '^[A-Z0-9_]*(KEY|SECRET|TOKEN)=.+' .env.example; then
  err ".env.example contains a key value"
fi
grep -qx 'ADULT_MODE_ENABLED=false' .env.example || err "ADULT_MODE_ENABLED must default to false"

while IFS= read -r f; do
  jq empty "$f" || err "invalid JSON: $f"
done < <(git ls-files '*.json')

# Relative links between Markdown files must resolve.
while IFS= read -r f; do
  while IFS= read -r link; do
    target="${link%%#*}"
    [ -z "$target" ] || [ -e "$(dirname "$f")/$target" ] || err "broken link in $f: $link"
  done < <(grep -oE '\]\([^) ]+\)' "$f" | sed -E 's/^\]\((.*)\)$/\1/' | grep -vE '^(https?:|mailto:|/)')
done < <(git ls-files '*.md' ':!docs/research')

[ "$fail" -eq 0 ] && echo "All repo checks passed"
exit "$fail"
