# Funcții comune pentru install.sh, start.sh și start-dev.sh. Nu se rulează direct.
PORT=3100
NODE_MIN=24
cd "$(dirname "${BASH_SOURCE[0]}")/.." || exit 1

# Node instalat cu nvm nu este vizibil mereu într-un script: îl încărcăm aici.
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [ -s "$NVM_DIR/nvm.sh" ]; then . "$NVM_DIR/nvm.sh"; fi

check_node() {
  local version="" major=0
  if command -v node >/dev/null 2>&1; then
    version="$(node -p process.versions.node)"
    major="${version%%.*}"
  fi
  if [ "$major" -lt "$NODE_MIN" ]; then
    if [ -n "$version" ]; then
      echo "Ai Node.js $version, dar site-ul cere versiunea $NODE_MIN sau mai nouă."
    else
      echo "Node.js nu este instalat."
    fi
    echo "Îl poți instala fără sudo, cu nvm:"
    echo "    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash"
    echo "Apoi deschide un terminal nou și rulează:"
    echo "    nvm install $NODE_MIN"
    echo "La final, rulează din nou scriptul."
    exit 1
  fi
  echo "Node.js $version este instalat."
}

check_port() {
  if (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null; then
    echo "Portul $PORT este ocupat, probabil de site-ul deja pornit: http://localhost:$PORT"
    echo "Oprește-l cu Ctrl+C în terminalul lui, apoi încearcă din nou."
    exit 1
  fi
}

create_settings() {
  if [ ! -f .env.local ]; then
    cp .env.example .env.local
    echo "Am creat .env.local. Pune adresele profesorilor la TEACHER_EMAILS."
  fi
}

install_packages() {
  echo "Instalez pachetele. Prima dată poate dura câteva minute..."
  if ! npm ci --no-audit --no-fund; then
    echo "Instalarea pachetelor a eșuat. Verifică conexiunea la internet și mesajele de mai sus."
    exit 1
  fi
}

ensure_ready() {
  create_settings
  node scripts/launcher.mjs needs-install || install_packages
}

build_site() {
  echo "Construiesc site-ul..."
  if ! npm run build; then
    echo "Construirea a eșuat. Citește mesajele de mai sus."
    exit 1
  fi
}

# Așteaptă în fundal până răspunde site-ul, apoi deschide browserul. NO_BROWSER=1 dezactivează deschiderea.
open_browser() {
  if [ -n "$NO_BROWSER" ] || ! command -v xdg-open >/dev/null 2>&1; then return; fi
  (NO_BROWSER=1 node scripts/launcher.mjs open "$PORT" && xdg-open "http://localhost:$PORT") >/dev/null 2>&1 &
}
