#!/bin/sh
# 프로젝트 샘플(reading-log)의 설계 문서와 화면 모형을 사이트로 옮긴다.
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
echo "$dst <- $(git -C "$src" rev-parse --short main)"
