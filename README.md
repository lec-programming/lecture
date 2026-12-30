# 고급프로그래밍 강의 자료

2027학년도 1학기 고급프로그래밍(SIT1001-01)의 강의 자료와 강의 사이트

## 사이트 보기

Docker만 있으면 된다.

```sh
make dev
```

브라우저에서 `http://localhost:4321/lecture/`를 연다. `site/`의 파일을 고치면 바로
반영된다. 다른 명령은 `make`로 본다.

## 저장소 구조

```plaintext
.
├── site/      # 강의 사이트 (교안, 슬라이드, 안내 글, 용어집)
├── docs/      # 수업계획서, 운영 계획, 과제 명세, 작성 규칙
├── scripts/   # 스타일 검사, 실행 기록 추출
├── Makefile
└── docker-compose.yml
```

| 문서 | 내용 |
| --- | --- |
| [docs/course-plan.md](docs/course-plan.md) | 진도표, 시험 범위, 프로젝트, 주제 목록 |
| [docs/assignments.md](docs/assignments.md) | 과제 명세 |
| [docs/syllabus.md](docs/syllabus.md) | 학교에 등록한 수업계획서 |
| [docs/source-materials.md](docs/source-materials.md) | 이전 슬라이드와 새 주제의 대응 |
| [docs/writing-rules.md](docs/writing-rules.md) | 글과 슬라이드 작성 규칙 |

## 함께 쓰는 저장소

- `programming-code`: 강의 예제 코드
- `programming-env`: 학생용 실습 환경 template
