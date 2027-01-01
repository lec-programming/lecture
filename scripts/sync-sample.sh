#!/bin/sh
# 프로젝트 샘플(reading-log)의 설계 문서, 화면 모형, 프로그램의 화면을 사이트로 옮긴다.
#
#   sh scripts/sync-sample.sh <reading-log 저장소>
#
# 원본은 reading-log 저장소의 main이다. site/public/samples/는 직접 고치지 않는다.
set -eu

src=${1:?reading-log 저장소의 경로를 적는다}
dst=$(cd "$(dirname "$0")/.." && pwd)/site/public/samples/reading-log

git -C "$src" rev-parse --verify -q main >/dev/null
rm -rf "$dst"
mkdir -p "$dst"
git -C "$src" archive main:docs html design | tar -x -C "$dst"

# 프로그램은 브라우저에서도 그대로 돈다. 처음 열면 빈 책장이라, 예시 책을 먼저 넣어 둔다.
mkdir -p "$dst/app"
git -C "$src" archive main index.html book.html edit.html style.css store.js books.js list.js book.js edit.js | tar -x -C "$dst/app"
{
  echo "if (localStorage.getItem('reading-log') === null) {"
  sed -n '/^const BOOKS = \[/,/^\];/p' "$dst/design/sample.js"
  echo "localStorage.setItem('reading-log', JSON.stringify({ version: 1, nextId: BOOKS.length + 1, books: BOOKS }));"
  echo "}"
} > "$dst/app/seed.js"
for page in index book edit; do
  sed 's#  <script src="store.js"></script>#  <script src="seed.js"></script>\
&#' "$dst/app/$page.html" > "$dst/app/$page.tmp"
  mv "$dst/app/$page.tmp" "$dst/app/$page.html"
done
echo "$dst <- $(git -C "$src" rev-parse --short main)"
