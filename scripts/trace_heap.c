/* malloc과 free를 부른 기록을 남긴다. trace.sh가 `-Wl,--wrap`으로 예제에 붙인다. 예제가 직접 부른
 * 것만 잡히고 printf 같은 라이브러리가 안에서 부른 것은 잡히지 않는다. trace_gdb.py가 trace_blocks를
 * 읽는다. 디버그 정보 없이 컴파일해야 디버거가 이 안으로 들어오지 않는다. */
#include <stdlib.h>
#include <string.h>

#define MAX 64

struct block {
    long at;
    long size;
    long freed;
};
struct block trace_blocks[MAX];
long trace_count = 0;

void* __real_malloc(size_t size);
void* __real_calloc(size_t count, size_t size);
void* __real_realloc(void* old, size_t size);
void __real_free(void* old);

static void add(void* at, size_t size) {
    if (at != NULL && trace_count < MAX) {
        trace_blocks[trace_count++] = (struct block){(long)at, (long)size, 0};
    }
}

static struct block* find(void* at) {
    for (long i = trace_count - 1; i >= 0; i--) {
        if (trace_blocks[i].at == (long)at && !trace_blocks[i].freed) {
            return &trace_blocks[i];
        }
    }
    return NULL;
}

/* 아직 값을 넣지 않은 자리를 알아보게 0xa5로 채운다. trace_gdb.py가 물음표로 바꾼다. */
void* __wrap_malloc(size_t size) {
    void* at = __real_malloc(size);
    if (at != NULL && size < 4096) {
        memset(at, 0xa5, size);
    }
    add(at, size);
    return at;
}

void* __wrap_calloc(size_t count, size_t size) {
    void* at = __real_calloc(count, size);
    add(at, count * size);
    return at;
}

void* __wrap_realloc(void* old, size_t size) {
    struct block* was = find(old);
    long before = was ? was->size : 0;
    void* at = __real_realloc(old, size);
    if (at == NULL) {
        return at;
    }
    if ((long)size > before && size < 4096) {
        memset((char*)at + before, 0xa5, size - before);
    }
    if (was && at == old) {
        was->size = (long)size;
    } else {
        if (was) {
            was->freed = 1;
        }
        add(at, size);
    }
    return at;
}

void __wrap_free(void* old) {
    struct block* was = find(old);
    if (was) {
        was->freed = 1;
    }
    __real_free(old);
}
