# Packs the Linux game. Works on Windows too, where files have no "may be run" mark, so tar sets it here.
set -e
cd "$(dirname "$0")"
npx electron-builder --linux dir
D=Fjord-Strike-Linux; cd ../dist; rm -rf "$D" "$D.tar" "$D.tar.gz"; mv linux-unpacked "$D"; cp "../app/linux/HOW TO PLAY.txt" "$D/"
X="$D/fjord-strike $D/chrome-sandbox $D/chrome_crashpad_handler"; O="--owner=0 --group=0 --numeric-owner"
find "$D" -type d | sort | tar $O --mode=755 --no-recursion -cf "$D.tar" -T -
tar $O --mode=755 -rf "$D.tar" $X
find "$D" -type f ! -path "$D/fjord-strike" ! -path "$D/chrome-sandbox" ! -path "$D/chrome_crashpad_handler" | sort | tar $O --mode=644 -rf "$D.tar" -T -
gzip -9 "$D.tar"; rm -rf "$D"; ls -l "$D.tar.gz"
