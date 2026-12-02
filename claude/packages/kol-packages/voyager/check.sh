#!/usr/bin/env bash
# check — voyager.mjs still reads the live fixture and fills every token.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
out=$(node "$here/voyager.mjs" fill "$here/fixtures/letter.md")
grep -q 'hello@voyager.example' <<<"$out"
! grep -q '{{voyager:' <<<"$out"
echo "voyager check ok"
