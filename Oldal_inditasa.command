#!/bin/zsh
# Starts the VIK Tudástár site on port 4322 for this Mac and the local network (phone, tablet),
# independent of the Claude app. Double-click in Finder, or run ./Oldal_inditasa.command in Terminal.
# Keeps the Mac awake while it runs and restarts the server if it stops. Ctrl+C or closing the window stops it.

PORT=${PORT:-4322}
trap "echo; echo Leállítva.; exit 0" INT TERM
cd "${0:A:h}" || exit 1
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

if ! command -v node >/dev/null; then
  echo "Nem találom a Node.js-t. Telepítsd a Node.js-t (https://nodejs.org), majd indítsd újra."
  read -k1 "?Nyomj meg egy gombot a bezáráshoz."; exit 1
fi

if lsof -nP -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Az oldal már fut a $PORT-es porton (lehet, hogy a Claude app indította)."
  echo "Ha ezt az ablakot szeretnéd használni, előbb állítsd le a másikat."
  read -k1 "?Nyomj meg egy gombot a bezáráshoz."; exit 0
fi

if [[ ! -d node_modules ]]; then
  echo "Első indítás, telepítem a függőségeket…"
  npm ci || { read -k1 "?A telepítés nem sikerült. Nyomj meg egy gombot."; exit 1 }
fi

if [[ ! -f dist/index.html ]]; then
  echo "Nincs még kész változat, most elkészítem (pár perc)…"
  npm run build || { read -k1 "?A build nem sikerült. Nyomj meg egy gombot."; exit 1 }
fi

# the address of the interface the Mac actually uses (cable beats Wi-Fi when both are on)
IFACE=$(route -n get default 2>/dev/null | awk '/interface:/{print $2}')
IP=$(ipconfig getifaddr "$IFACE" 2>/dev/null || ipconfig getifaddr en0 2>/dev/null)
echo ""
echo "  VIK Tudástár fut"
echo "  Ezen a gépen:      http://localhost:$PORT/"
[[ -n "$IP" ]] && echo "  Telefonon, tableten: http://$IP:$PORT/   (ugyanazon a hálózaton)"
echo "  Ha a gép wifin és kábelen is csatlakozik, csak a fenti cím működik biztosan."
echo ""
echo "  Amíg ez az ablak nyitva van, a Mac nem alszik el, és az oldal elérhető."
echo "  Leállítás: Ctrl+C, vagy zárd be az ablakot."
echo ""

# keep the Mac awake while this script runs
caffeinate -dimsu -w $$ &

while true; do
  node scripts/serve.mjs $PORT
  echo "A szerver leállt, 3 másodperc múlva újraindítom… (Ctrl+C a kilépéshez)"
  sleep 3
done
