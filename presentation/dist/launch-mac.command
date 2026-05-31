#!/bin/bash
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
if [ ! -f "$CHROME" ]; then
  echo "Google Chrome not found. Open index.html manually and press Cmd+Shift+F."
  read -r -p "Press Enter to exit..."; exit 1
fi
"$CHROME" --kiosk --app="file://$DIR/index.html" >/dev/null 2>&1 &
