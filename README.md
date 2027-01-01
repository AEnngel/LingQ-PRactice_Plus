# LingQ-PRactice_Plus (2호 연습장)

1호 `LingQ-practice`에서 양이 많은 파트만 따로 모은 사이트입니다.

- `video-lectures/` — 🎬 영상·강의 (20과목 + 20편 대본 × 25개 언어, PDF, 영어 낭독 MP3 5,761개) — 그 밖에 단일 연설 페이지 `video-lectures/pale-blue-dot/` (칼 세이건 〈창백한 푸른 점 (Pale Blue Dot)〉 영어 낭독 · 연설문 30문장 · MP3 30개)
- `bbc-study/` — 📺 BBC 공부 (BBC Learning English 라이브 수업 **364편** · 2022-01-05 ~ 2026-12-17 + 일반 영상 **2,301편** · 전체 3,599개 중 2,301편(최신순 1~2,300번+새 영상 3599번), 2017-08-18 ~ 2026-12-29. 회차마다 타임라인 9구간 과외 가이드 · 표현 20 · 워크시트 퀴즈 20 · 영작문 연습 · 핵심 표현 30개 언어 번역)
- `britcent-1min/` — ⏱️ 브릿센트 1분 영어 (949편 · 30개 언어 번역·한글 발음 · 예문 10,719개 · 일상 영어 834 / 비즈니스 영어 115)
- `accent-shadowing/` — 🎙️ 배우 인터뷰 섀도잉 (영어 배우 38명 · 인터뷰 영상 1,785개 · 720문장 + 🇨🇳 중국어 에스파 닝닝(宁艺卓) 10문장 = 730문장, 중국어 MP3는 LQ-file `accent-shadowing/audio/ningning-01~10.mp3`)
- `parliament/` — 🏛️ 세계 의회 (13곳 · 111편 / 43회차 · 1,711문장, 전 문장 원어 MP3 2,144개, `data.json`)
- `us-sports-quiz/` — 🏈 미국 스포츠 (NBA·WNBA·NHL 77팀 퀴즈, 팀 이름 발음 MP3 77개)
- `typing/` — ⌨️ 영어 타자 기록 (`data/typing.json`)
- `comhwal-cbt/` — 💻 컴활 1급 필기 60제 CBT 모의고사 (과목별 20문항 · 60분 타이머 · 자동 채점·해설·과락 판정)
- `comhwal-notes/` — 📕 컴활 1급 채점 노트 (150문항 · 유형 요약집 66항목)
- `duolingo-notes/` — 🦉 듀오링고 복습 노트 (619항목 · 9개 언어)
- `ielts/` — 🎯 IELTS Band 7.0 실전 연습 (Listening 24문항 · Reading 21문항 · Writing 6편 · Speaking 21문항 · Band 7 어휘 30문항)
- `writing/` — ✍️ 6개 언어 작문 연습장 (영어·유럽식 스페인어·유럽식 포르투갈어·프랑스어·이탈리아어·고전 라틴어 144문항 + 주 2회 작문 루틴 출제 4회차 24문장(총 168문장), 언어별 치트시트·정답·순수 한글 발음·문법 팁·완료 체크 · 회차 공부 모드)
- `speak/` — 🗣️ 9트랙 스픽 (🇬🇧 영국 표준 RP · 🗣️ 영국 구어체(TH-fronting·ʔ, 표준 RP 비교 토글) · 🏛️ 고전 라틴어 · 🇮🇹 이탈리아어 · 🇵🇹 유럽식 포르투갈어 · 🇫🇷 프랑스어 · 🇪🇸 유럽식 스페인어 · 🇨🇳 표준 중국어(한자·병음·한글 성조) · 🇭🇰 광둥어(홍콩, 번체·월병·한글 성조, 표준 중국어 비교 토글) — 9트랙 × 4상황 × 3문장 = **108문장** + 패턴 교체 27 + 미니 롤플레이 18 + 오디오 **MP3 231개**, 100% 순수 한글 발음(보라 강세 1글자·장음 `-`·`v`/`f` 접두·`ʔ`), 배속(0.75x·1.0x·1.25x)·반복·3초 따라 말하기 카운트다운, 🎤 MediaRecorder 내 목소리 녹음·원어민 소리와 번갈아 비교, 📝 SpeechRecognition 말한 문장 단어별 채점, localStorage 개별 키 진행(오늘 목표·연속 학습·XP·트랙별 진도))

`writing/` 의 `var ROUNDS` 는 주 2회 6개 언어 작문 루틴이 실제로 낸 회차 목록입니다(최신순).
새 회차가 나오면 `writing/index.html` 의 `var ROUNDS = [...]` 맨 앞에
`{"date":"YYYY-MM-DD","label":"26년12월22일 (화)","items":[ …6문장… ]}` 한 덩어리를 넣고 커밋·푸시하면
페이지 맨 위 `🗓️ 주 2회 루틴 출제 문장` 섹션에 날짜 카드로 자동 표시됩니다
(항목 필드: `id` `rYYYYMMDD-{언어}-{번호}` · `lang` `n` · `ko` 제시문 · `hint` · `a` 정답 배열 · `pron` 순수 한글 발음 · `tip` · `words` · `na:1` MP3 없음).
6개 언어 기본 144문항(`var DATA`)과는 따로 세며, 완료 표시·임시 저장은 같은 브라우저 저장소를 씁니다.

음원(MP3)은 저장소 용량을 줄이려고 `AEnngel/LQ-file` 의 `plus-audio/` 로 옮겼습니다.
페이지는 `https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/…` 에서 바로 받아
재생하므로, 음원을 고치거나 더할 때는 LQ-file 쪽 `plus-audio/` 에 넣으면 됩니다.

상단 바의 앞 5개(미니스토리·30개 언어·동사 변화·구동사·감정 단어)는 1호 사이트
`https://aenngel.github.io/LingQ-practice/`로, 드라마는 3호 `https://aenngel.github.io/-Inside-Actor/drama/`로,
나머지 2호 파트는 이 저장소 안 상대 경로로 연결됩니다.
`comhwal-cbt/`·`comhwal-notes/`·`duolingo-notes/`·`ielts/`·`bbc-study/` 등은 2호 홈(`index.html`)의 카드로도 들어갑니다.

`bbc-study/` 는 BBC 강의를 회차별로 쌓는 섹션입니다. 새 강의가 오면 `bbc-study/data/` 에 회차 JSON을
하나 추가하고 `bbc-study/data/episodes.json` 의 `episodes` 에 한 줄만 넣으면 페이지에 탭이 자동으로 늘어납니다
(규격은 `bbc-study/README.md` 참고). MP3는 `LQ-file` 의 `plus-audio/video-lectures/audio/en/<해시>.mp3` 를
그대로 재사용합니다.

`speak/` 의 MP3 231개는 저장소 용량을 줄이려고 `AEnngel/LQ-file` 의 `speak/audio/` 에 두었습니다. 페이지는 `https://cdn.jsdelivr.net/gh/AEnngel/LQ-file@main/speak/audio/…` 에서 먼저 받고, 실패하면 `https://raw.githubusercontent.com/AEnngel/LQ-file/main/speak/audio/…` 로 자동 전환합니다. 폰트는 이 페이지에 쓰인 글자만 추린 서브셋(`speak/fonts/speak-jua.woff2` · `speak-sans-400·700·800.woff2`, 합 270KB)만 함께 넣었습니다. 진행 상황은 `localStorage` 에 항목별 키(`spk:v1:done:<트랙>:<번호>`, `spk:v1:star:…`, `spk:v1:xp:…`, `spk:v1:pat:…`, `spk:v1:rp:…`)로, 보던 트랙·모드·상황·속도는 `sessionStorage`(`spk:s:v1:*`)에 저장합니다.

`accent-shadowing/`·`bbc-study/` 상단의 **🔤 묵음 흐리게 보기 (Silent Letters)** 토글 — 켜면 영어 원문 문장(`.sent .en`·예문·표현)의 묵음 글자가 폰트 안(Color 레이어 + `calt`)에서 흐리게 보입니다(한글은 기존 글꼴 유지, 상태는 `localStorage 'sl-fade-v1'`). 폰트는 `assets/fonts/SilentLetters-Regular.woff2`·`.ttf`, 라이선스는 같은 폴더 `OFL.txt`(Geist 기반, SIL OFL 1.1, 지은이 jiiwon — https://studio.jiiwon.com/silent-letters/).

검색엔진 차단: 모든 HTML `<head>` 에 `<meta name="robots" content="noindex, nofollow">`,
루트에 `robots.txt` (`Disallow: /`) 가 있습니다. HTML 을 새로 추가할 때도 같은 meta 를 넣어 주세요.
