# Changelog

이 저장소(강의 자료)의 변경 기록. 형식은
[Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)를 따른다.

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

[0.3.0]: https://github.com/lec-programming/lecture/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/lec-programming/lecture/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/lec-programming/lecture/releases/tag/v0.1.0
