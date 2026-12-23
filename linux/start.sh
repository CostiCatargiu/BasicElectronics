#!/usr/bin/env bash
# Pornește site-ul. Îl reconstruiește doar dacă s-a schimbat ceva.
#   bash linux/start.sh            pornire normală
#   bash linux/start.sh rebuild    forțează reconstruirea
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

check_node
check_port
ensure_ready
if [ "$1" = "rebuild" ] || ! node scripts/launcher.mjs needs-build; then build_site; fi

echo
echo "Site-ul pornește la http://localhost:$PORT (oprire: Ctrl+C)"
node scripts/launcher.mjs addresses "$PORT"
open_browser
exec npm start
