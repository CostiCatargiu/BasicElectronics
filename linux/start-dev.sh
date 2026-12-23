#!/usr/bin/env bash
# Mod de editare: modificările apar imediat în browser, dar paginile se încarcă mai lent.
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

check_node
check_port
ensure_ready

echo
echo "Site-ul pornește în modul de editare la http://localhost:$PORT (oprire: Ctrl+C)"
open_browser
exec npm run dev
