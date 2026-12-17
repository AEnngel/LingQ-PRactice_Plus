# LingQ-PRactice_Plus (2호 연습장)

1호 `LingQ-practice`에서 양이 많은 파트만 따로 모은 사이트입니다.

- `video-lectures/` — 🎬 영상·강의 (20편 대본 × 25개 언어 + CS229·X·한미 정상회담, PDF, 영어 낭독 MP3 3,902개)
- `parliament/` — 🏛️ 세계 의회 (13곳 · 56편 / 15회차, 전 문장 원어 MP3 831개, `data.json`)
- `us-sports-quiz/` — 🏈 미국 스포츠 (NBA·WNBA·NHL 77팀 퀴즈, 팀 이름 발음 MP3 77개)
- `typing/` — ⌨️ 영어 타자 기록 (`data/typing.json`)
- `comhwal-cbt/` — 💻 컴활 1급 필기 60제 CBT 모의고사 (과목별 20문항 · 60분 타이머 · 자동 채점·해설·과락 판정)
- `writing/` — ✍️ 6개 언어 작문 연습장 (영어·유럽식 스페인어·유럽식 포르투갈어·프랑스어·이탈리아어·고전 라틴어 72문항, 언어별 치트시트·정답·순수 한글 발음·문법 팁·완료 체크)

음원(MP3)은 저장소 용량을 줄이려고 `AEnngel/LQ-file` 의 `plus-audio/` 로 옮겼습니다.
페이지는 `https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/…` 에서 바로 받아
재생하므로, 음원을 고치거나 더할 때는 LQ-file 쪽 `plus-audio/` 에 넣으면 됩니다.

상단 바 9개 항목 중 앞 5개(미니스토리·30개 언어·동사 변화·구동사·감정 단어)는 1호 사이트
`https://aenngel.github.io/LingQ-practice/`로, 뒤 4개는 이 저장소 안 상대 경로로 연결됩니다.
오른쪽 끝 🏠은 이 2호 홈(`index.html`)이고, `comhwal-cbt/`는 2호 홈의 카드로 들어갑니다.

검색엔진 차단: 모든 HTML `<head>` 에 `<meta name="robots" content="noindex, nofollow">`,
루트에 `robots.txt` (`Disallow: /`) 가 있습니다. HTML 을 새로 추가할 때도 같은 meta 를 넣어 주세요.
