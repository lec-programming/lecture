#!/usr/bin/env bash
# programming-code의 예제를 디버거로 한 줄씩 실행해 기록(JSON)을 만든다.
# 교안과 슬라이드의 CodeTrace 컴포넌트가 이 기록을 보여 준다.
#
# 사용법 (저장소 루트에서):
#   scripts/trace.sh topic-01-intro/03_variables/variables.c
#   scripts/trace.sh topic-02-io-expressions/04_scanf/readAge.c 20
#   scripts/trace.sh topic-02-io-expressions/06_scanf_char/readChar.c $'95\nA'
#   scripts/trace.sh topic-02-io-expressions/04_scanf/readAge.c abc readAgeText
#
# 두 번째 인자는 키보드로 칠 내용이다. 결과는 site/src/data/traces/에 놓인다.
# 같은 예제를 다른 입력으로 한 번 더 기록할 때는 세 번째 인자로 기록의 이름을 정한다.
# programming-code는 이 저장소 옆에서 찾는다. 다른 곳에 있으면 알려 준다.
#   export PROGRAMMING_CODE=/경로/programming-code
set -euo pipefail

example="${1:?예제 경로를 적으세요. 예: topic-01-intro/03_variables/variables.c}"
input="${2:-}"
record="${3:-$(basename "$example" .c)}"

root="$(cd "$(dirname "$0")/.." && pwd)"
code="${PROGRAMMING_CODE:-$root/../programming-code}"
if [ ! -f "$code/src/$example" ]; then
    echo "예제를 찾지 못했습니다: $code/src/$example" >&2
    echo "PROGRAMMING_CODE에 programming-code 저장소의 경로를 넣으세요." >&2
    exit 1
fi
topic="$(cut -d/ -f1 <<<"$example")"
name="$(basename "$example" .c)"
out="$root/site/src/data/traces/$topic"
mkdir -p "$out"

# 디버거는 에뮬레이션 위에서 돌지 않는다. 그래서 이 컴퓨터의 CPU에 맞는 이미지를
# 따로 만든다. 소스 폴더는 읽기 전용으로 연결한다.
image=programming-trace
env -u DOCKER_DEFAULT_PLATFORM docker build -q -t "$image" "$code" >/dev/null

printf '%s\n' "$input" | env -u DOCKER_DEFAULT_PLATFORM docker run --rm -i \
    --cap-add SYS_PTRACE --security-opt seccomp=unconfined \
    -v "$code/src:/src:ro" -v "$root/scripts:/scripts:ro" -v "$out:/out" \
    -e TRACE_SOURCE="/tmp/build/$name.c" -e TRACE_NAME="src/$example" \
    -e TRACE_OUTPUT="/out/$record.json" -e TRACE_STDIN=/tmp/stdin \
    "$image" bash -c '
        cat > /tmp/stdin
        cp -r "/src/$(dirname "$1")" /tmp/build && cd /tmp/build
        # malloc을 쓰는 예제면 빌리고 돌려준 기록을 남기는 코드를 붙인다.
        if grep -q "alloc(" "$(basename "$1")"; then
            gcc -std=c17 -O1 -c -o heap.o /scripts/trace_heap.c
            heap="heap.o -Wl,--wrap=malloc,--wrap=calloc,--wrap=realloc,--wrap=free"
        fi
        gcc -std=c17 -g -O0 -o program.out "$(basename "$1")" ${heap:-} -lm
        gdb -q -batch -x /scripts/trace_gdb.py ./program.out
    ' _ "$example" >/dev/null

echo "만들었습니다: site/src/data/traces/$topic/$record.json"
