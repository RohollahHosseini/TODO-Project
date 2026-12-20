#!/usr/bin/env bash
# Single verification command. Every agent runs this before opening a PR.
# Exit code 0 = all required checks passed.
set -u
cd "$(dirname "$0")"
FAIL=0
ok()   { echo "  ok    $1"; }
bad()  { echo "  FAIL  $1"; FAIL=1; }
warn() { echo "  skip  $1"; }

echo "== syntax"
for f in storage.js ui.js app.js tests/*.js scripts/*.js; do
  node --check "$f" 2>/dev/null && ok "$f" || bad "$f (syntax error)"
done

echo "== html structure"
grep -q '<html lang="fa" dir="rtl">' index.html && ok 'lang=fa dir=rtl' || bad 'index.html must have <html lang="fa" dir="rtl">'
ORDER=$(grep -o 'src="[a-z]*\.js"' index.html | tr '\n' ' ')
[ "$ORDER" = 'src="storage.js" src="ui.js" src="app.js" ' ] && ok 'script order storage, ui, app' || bad "script order is: $ORDER"
! grep -Eq '<script[^>]+src="https?://' index.html && ok 'no external scripts' || bad 'external script found (project is dependency-free)'

echo "== secrets (simple scan)"
if git ls-files | grep -v -E '^(check\.sh|AGENTS\.md|docs/)' | xargs grep -I -n -E '(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|AIza[0-9A-Za-z_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY)' 2>/dev/null; then
  bad "possible secret found above"
else ok "no obvious secrets"; fi

echo "== unit tests"
node tests/storage.test.js && ok "storage" || bad "storage tests"

echo "== browser tests"
OUT=$(node tests/e2e.test.js 2>&1); RC=$?
echo "$OUT" | sed 's/^/  /'
if [ $RC -ne 0 ]; then bad "e2e tests"; elif echo "$OUT" | grep -q SKIPPED; then warn "e2e (install playwright to run them)"; else ok "e2e"; fi

echo "== file map"
node scripts/filemap.js --check && ok "docs/FILEMAP.md" || bad "docs/FILEMAP.md is stale (run: node scripts/filemap.js)"

echo
[ $FAIL -eq 0 ] && echo "CHECK PASSED" || echo "CHECK FAILED"
exit $FAIL
