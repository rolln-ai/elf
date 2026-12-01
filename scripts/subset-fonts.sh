#!/usr/bin/env bash
# Rebuilds the display font subset in src/assets/fonts/.
# Needs Python fonttools + brotli:  python3 -m pip install fonttools brotli
# Fraunces is cut to Basic Latin plus a few typographic marks, and pinned to
# opsz 144 and WONK 1 (wght 300–900 and SOFT 0–100 stay variable): ~41 KB.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2
TMP=$(mktemp -d)
pyftsubset "$SRC" \
  --unicodes="U+0020-007E,U+00A0,U+00B7,U+00D7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+2192,U+2605" \
  --layout-features='kern,liga,lnum,onum,tnum,ss01' --flavor=woff2 --output-file="$TMP/sub.woff2"
fonttools varLib.instancer "$TMP/sub.woff2" opsz=144 WONK=1 wght=300:900 SOFT=0:100 -o "$TMP/inst.ttf"
python3 -c "from fontTools.ttLib import TTFont; f=TTFont('$TMP/inst.ttf'); f.flavor='woff2'; f.save('src/assets/fonts/fraunces-display.woff2')"
cp node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2 src/assets/fonts/atkinson-next.woff2
cp node_modules/@fontsource-variable/atkinson-hyperlegible-mono/files/atkinson-hyperlegible-mono-latin-wght-normal.woff2 src/assets/fonts/atkinson-mono.woff2
# Share cards: satori can't read variable fonts, so cut static instances of
# the same display cut (SOFT 100, WONK 1, opsz 144) at 800 and 600.
mkdir -p src/assets/og
for W in 800 600; do
  fonttools varLib.instancer "$SRC" opsz=144 WONK=1 SOFT=100 wght=$W -o "$TMP/og$W.ttf"
  pyftsubset "$TMP/og$W.ttf" --unicodes="U+0020-007E,U+00A0,U+00B7,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026" \
    --flavor=woff --output-file="src/assets/og/fraunces-soft-$W.woff"
done
rm -rf "$TMP"
ls -la src/assets/fonts src/assets/og
