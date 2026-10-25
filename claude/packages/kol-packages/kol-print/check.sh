#!/bin/bash
# One run over every block kol-print knows (lead, quote, rule, code, footnote, the three marks): it must paginate,
# print as many PDF pages as sheets, and pass the docx validator.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); out=$(mktemp -d)
log=$(node "$here/kol-print.js" "$here/fixtures/probe.md" --meta "$here/fixtures/print.json" --out "$out" --work "$out/work")
echo "$log" | grep -q 'sheets 1 · pdf pages 1$' || { echo "FAIL page count"; echo "$log"; exit 1; }
echo "$log" | grep -q 'validate: All validations PASSED!' || { echo "FAIL validate"; echo "$log"; exit 1; }
grep -q '<sup class="fn">1</sup><span class="st"><i></i>To confirm</span><span class="tag">Optional</span><span class="cp"></span>' "$out/work/paginate.html" || { echo "FAIL marks/footnotes"; exit 1; }
echo "kol-print check: ok"
