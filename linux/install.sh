#!/usr/bin/env bash
# Instalează pachetele, construiește site-ul și rulează testele. Se rulează o singură dată.
. "$(dirname "${BASH_SOURCE[0]}")/common.sh"

check_node
check_port
create_settings
install_packages
build_site
if npm test >/dev/null 2>&1; then
  echo "Testele de circuite au trecut."
else
  echo "Atenție: testele de circuite au eșuat. Rulează \"npm test\" pentru detalii."
fi

echo
echo "Gata. Pornește site-ul cu: bash linux/start.sh"
