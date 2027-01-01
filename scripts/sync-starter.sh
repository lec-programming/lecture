#!/bin/sh
# 앱의 뼈대(electron-start)의 화면을 사이트로 옮긴다. 꾸미기 전의 모습(plain.html)도 함께 만든다.
#
#   sh scripts/sync-starter.sh <electron-start 저장소>
#
# 원본은 electron-start 저장소의 main이다. site/public/samples/는 직접 고치지 않는다.
set -eu

src=${1:?electron-start 저장소의 경로를 적는다}
dst=$(cd "$(dirname "$0")/.." && pwd)/site/public/samples/electron-start

git -C "$src" rev-parse --verify -q main >/dev/null
rm -rf "$dst"
mkdir -p "$dst"
git -C "$src" archive main index.html style.css app.js | tar -x -C "$dst"
grep -v 'rel="stylesheet"' "$dst/index.html" > "$dst/plain.html"
echo "$dst <- $(git -C "$src" rev-parse --short main)"
