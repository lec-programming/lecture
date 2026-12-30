# AGENTS.md

2027-1 고급프로그래밍(SIT1001-01) 강의 자료 저장소. 이 저장소에서 작업하는 AI 도구를
위한 가이드다. `CLAUDE.md`는 이 파일을 불러오기만 한다. **상세 규칙은 `docs/`에 있다.**

## 범위

여기는 **강의 자료만** 담는다. 실행되는 코드는 다른 두 저장소에 있다.

| 저장소 | 담는 것 | 학생이 하는 일 |
| --- | --- | --- |
| 이 저장소 (공개하면 `lecture`) | 교안, 슬라이드, 안내 글, 용어집 | 사이트를 본다 |
| `programming-code` | 주제별 C 예제 | 복사하지 않고 바로 codespace를 만든다 |
| `programming-env` | 실습 환경 template. 환경 파일의 **단일 원본** | `Use this template`으로 과제 저장소를 만든다 |

- 강의 내용의 기준은 `docs/syllabus.md`(학교에 등록한 계획서)다. 수정하지 않는다.
- 주제 번호와 슬러그는 `docs/topics.md`
- 이전 슬라이드와 새 주제의 대응, 고칠 오류는 `docs/source-materials.md`
- 시험 출제 방침, 과제 명세, 제출 사이트 설계는 비공개 저장소 `lecture-private`에 있다.
  **그 내용을 이 저장소에 옮기거나 인용하지 않는다.** 이 저장소는 공개된다.

## 저장소 구조

- `site/`: stack-site-builder 기반 Astro 강의 사이트. 작성 위치는 `site/README.md`
- `docs/`: 수업계획서, 주제 목록, 작성 규칙
- `scripts/`: 스타일 검사, 실행 기록 추출

## 콘텐츠 작성

규칙은 `docs/writing-rules.md`에 있다. 자주 걸리는 것만 적는다.

- 서술형으로 끝나면 마침표, 명사형이면 없음. 줄표와 `).`를 쓰지 않는다.
- 물결표 범위는 `1\~6`처럼 이스케이프한다. 프론트매터와 코드에서는 하지 않는다.
- 코드 블록 두 개를 붙이지 않고 `- 실행`, `- 결과` 같은 라벨을 둔다.
- `[[용어]]`는 `site/src/data/glossary.mjs`에 있는 것만 쓴다.
- 교안과 슬라이드에는 주차를 쓰지 않고 주제 번호를 쓴다.
- 코드와 출력은 `programming-code`에서 실제로 돌린 것만 옮긴다.
- 슬라이드는 브라우저에서 넘겨 보며 줄바꿈과 넘침을 확인한다.

## 확인

```sh
python3 scripts/check-style.py        # 새 파일은 먼저 git add
make check                            # 컨테이너 안에서 빌드와 타입 검사
python3 scripts/check-bold-leaks.py site/dist
```

## Git

git flow를 쓴다. `develop`에서 `feature/*`를 따고 한 커밋에는 한 가지 주제만 담는다.
`main`에는 직접 커밋하지 않는다. 커밋 메시지 제목은 영어 명령형 한 줄

**사이트는 GitHub Release를 발행할 때만 배포된다.** `main`에 push해도 바뀌지 않는다.

1. `git flow release start vX.Y.Z`
2. `CHANGELOG.md`와 `site/package.json`의 버전을 올리고 커밋한다.
3. `git flow release finish vX.Y.Z` (`main`과 `develop`에 머지하고 태그를 단다)
4. `git push origin main develop vX.Y.Z`
5. `gh release create vX.Y.Z --verify-tag --title "…" --notes-file …`을 하면 배포가 시작된다.

태그만 올리고 5번을 빠뜨리면 사이트가 바뀌지 않는다.

**시험 문제, 과제 정답, 개인정보, 성적, 이전 PDF 원본은 커밋하지 않는다.**
