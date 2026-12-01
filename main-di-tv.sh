#!/usr/bin/env bash
# Buka Taman Bermain layar penuh di TV, suara langsung boleh bunyi (tanpa harus klik dulu).
# Pakai:  ./main-di-tv.sh
# Keluar dari layar penuh: tekan F11 atau Alt+F4.
# Chrome dibuka dengan profil sendiri (terpisah dari Chrome biasa), jadi tidak perlu menutup
# Chrome yang lain. Izin kamera akan ditanya sekali di profil ini.
cd "$(dirname "$0")"
PORT=8985
if ! curl -s -o /dev/null "http://localhost:$PORT/"; then
  python3 serve.py "$PORT" >/dev/null 2>&1 &
  sleep 1
fi
exec google-chrome --user-data-dir="$HOME/.config/taman-bermain-chrome" \
  --autoplay-policy=no-user-gesture-required --start-fullscreen --no-first-run \
  --app="http://localhost:$PORT/" 2>/dev/null
