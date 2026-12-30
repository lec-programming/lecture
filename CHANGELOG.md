# Changelog

이 저장소(강의 자료)의 변경 기록. 형식은
[Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)를 따른다.

## [0.6.0] - 2026-12-30

### Added

- 주제 06 "포인터" 강의 문서와 슬라이드 77장
- 포인터를 사물함, 번호표, 쪽지에 빗댄 설명과 직접 눌러 보는 데모 `LockerDemo`, `LockerSwap`
- `CodeTrace`가 포인터를 화살표로 그리고, `int` 변수와 `int` 포인터를 코드와 변수 칸에서 구분해 보인다.
- 오리엔테이션에 AI로 어디까지 할 수 있는지와 AI 그림이 바뀌어 온 과정, 창업과 게임에서 조심할 점
- 그림을 나란히 견주는 `Pictures`

### Changed

- 함수마다 변수를 색이 다른 상자에 담는다.
- 포인터를 `int* p`로 쓰고, 통상 쓰는 `int *p`는 주제 06에서 한 번 설명한다.

### Fixed

- 슬라이드의 어색한 줄바꿈

## [0.5.0] - 2026-12-30

### Added

- 주제 05 "함수" 강의 문서와 슬라이드 71장
- 긴 `main`을 함수로 나누는 과정
- 참고로 보는 디버거: codespace에서 `isPrimeWrong.c`를 따라간 실제 화면
- 오리엔테이션에 AI를 쓸 때도 개념을 알아야 하는 까닭과, AI가 빠르게 바뀌고 있다는 이야기
- `CodeTrace`가 함수를 부르고 값을 돌려받는 과정을 한 단계씩 보인다. 기다리는 함수와 실행 중인 함수의 변수를 나누어 그리고, 코드가 길면 함수와 `main`을 나란히 놓는다.
- 화면 캡처에 번호를 붙이는 `Shot`, 디버거 단추 그림 `DebugIcon`, X 게시물을 불러오는 `XPost`와 `XPosts`

### Fixed

- 실행 중간에 변수 칸이 늘어나 슬라이드가 넘치던 것

## [0.4.0] - 2026-12-30

### Added

- 주제 04 "기본 타입과 배열" 강의 문서와 슬라이드 92장
- 부동소수점: 적은 값과 담긴 값이 다른 까닭, 맞을 것 같은데 틀리는 예제, AI에게 짚어 달라고 하기
- 그림 부품 `Cells`(나란한 칸), `AsciiTable`(아스키 코드 표)
- `CodeTrace`가 배열을 칸으로 그리고, 지금 쓰는 칸에 테두리를 두른다. 배열에 없는 칸은 점선으로, 2차원 배열은 행과 열로 그린다.
- `CodeTrace`의 `why`는 줄마다 그런 결과가 나온 까닭을, `work`는 한 줄이 계산되는 순서를 보인다.
- 단계가 많은 예제에 끝까지 버튼
- 루프의 표에 `scores[i]` 같은 식도 적을 수 있다.

### Changed

- 주제 01의 "무엇이 나올까요"를 예제로 만들고, 문제와 답을 한 장으로 합쳤다.
- 코드의 `!=`와 `++`가 글꼴에 따라 한 글자로 합쳐 보이지 않게 했다.

## [0.3.0] - 2026-12-30

### Added

- 주제 03 "선택문과 루프" 강의 문서와 슬라이드 64장
- 그림 부품 `BranchFlow`(갈림길), `LoopFlow`(되돌아가는 루프), `LoopTable`(루프를 표로 따라가기)
- `CodeTrace`에 표를 붙이면 한 단계 실행할 때마다 칸이 채워진다.
- `CodeTrace` 안에 결론을 적으면 끝까지 실행했을 때 나타난다.

### Changed

- 루프의 머리는 줄 전체가 아니라 지금 실행한 부분을 짚는다. `for`는 시작, 조건, 다음으로(`i++`)를, `while`과 `do while`은 조건을 짚고 참과 거짓을 적는다.
- 코드가 길면 슬라이드 한 장에 들어가도록 `CodeTrace`의 글자를 줄인다.

### Fixed

- `for`로 되돌아왔을 때 루프 변수가 사라져 보이던 것

## [0.2.0] - 2026-12-30

### Added

- 주제 02 "입출력과 표현식" 강의 문서와 슬라이드 52장
- 그림 부품 `PrintfFill`(값이 끼워지는 순서), `EvalSteps`(계산 순서), `LeftoverEnter`(남아 있는 엔터)
- `CodeTrace`의 터미널에 키보드로 친 글자도 보인다.
- 연습은 `programming-code`에서 바로 하고, 남겨 둘 것은 내 저장소에서 한다는 안내

### Changed

- 예제를 모두 한 줄씩 실행하는 화면으로 보인다. 주제 01도 함께 바꾸었다.
- `CodeTrace` 머리에 `폴더/파일`을 적고, 변수가 없는 예제에서는 변수 칸을 숨기고, 인쇄할 때는 끝까지 실행한 모습을 보인다.

## [0.1.0] - 2026-12-30

첫 릴리스

### Added

- stack-site-builder 기반 강의 사이트와 과목 소개, 실습 환경 준비 안내 글, 도구 소개 글
- 오리엔테이션 슬라이드 16장: 학기 흐름, 평가 비율, 출석 규칙, 과제와 시험 일정, 수업 준비
- 주제 01 "소개와 C 기초" 강의 문서와 슬라이드 31장
- 코드를 한 줄씩 실행해 보는 `CodeTrace`. 단계는 예제를 디버거로 실제 실행해 기록한다.
- 그림을 그리는 공용 부품 `Flow`, `FlowCard`, `FlowArrow`와 컴파일 과정 그림
- 예제 파일 이름에서 `programming-code` 저장소의 그 파일로 가는 링크
- GitHub Release를 발행하면 GitHub Pages에 배포하는 워크플로
- 수업계획서, 주제 목록, 작성 규칙과 스타일 검사 스크립트

[0.6.0]: https://github.com/lec-programming/lecture/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/lec-programming/lecture/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/lec-programming/lecture/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/lec-programming/lecture/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/lec-programming/lecture/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/lec-programming/lecture/releases/tag/v0.1.0
