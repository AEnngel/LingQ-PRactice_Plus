/* 컴활 1급 필기 1과목 채점·오답노트 데이터
   새 파일이 올 때마다 SETS 에 세트를 추가하고 QUESTIONS 에 문항을 이어 붙이면 됩니다.
   s: 세트키(A/B/...)  n: 문항번호  cat: 유형키
   q: 문제 핵심  ans: 정답  mine: 엔젤 님이 고른 답  ok: 맞았는지
   core: 문제 핵심 해설  why: 왜 헷갈렸나(오답일 때만)  tip: 한 줄 암기  */
window.CAT = {
  sec: { name: '보안·암호화', icon: '🔐' },
  net: { name: '네트워크·통신', icon: '🌐' },
  win: { name: 'Windows·단축키·설정', icon: '🪟' },
  hw:  { name: '하드웨어·PC 관리', icon: '🖥️' },
  sw:  { name: '운영체제·프로그래밍', icon: '⚙️' },
  mm:  { name: '멀티미디어·자료표현', icon: '🎬' },
  xl:  { name: '2과목 스프레드시트·엑셀', icon: '📊' }
};

window.SETS = [
  { key: 'A', label: '1세트', note: '앞쪽 20문항', total: 20, correct: 9 },
  { key: 'B', label: '2세트', note: '뒤쪽 20문항', total: 20, correct: 12 },
  { key: 'C', label: '2과목', note: '엑셀 21~23번', total: 3, correct: 0 }
];

window.QUESTIONS = [
  /* ================= 1세트 ================= */
  { s: 'A', n: 1, cat: 'sec', ok: true,
    q: '공개키로 암호화하고 비밀키로 복호화하며, RSA가 대표적인 암호화 기법은?',
    ans: '① 공개키 암호화 기법 (Public Key)',
    mine: '① 공개키 암호화 기법', fig: 'crypto',
    core: '암호화는 공개키, 복호화는 비밀키 — 서로 다른 키 두 개를 쓰는 비대칭 방식이고 RSA가 대표. RSA는 만든 세 사람(Rivest·Shamir·Adleman)의 앞글자.',
    tip: '공개키로 잠그고 비밀키로 연다 = RSA' },

  { s: 'A', n: 2, cat: 'net', ok: false,
    q: '<보기> 기능·기계·전기적 특성으로 정의 / 허브나 리피터 같은 장비 사용 / V.24, RS-232C 통신 규격 → 이 계층은?',
    ans: '① 물리 계층 (Physical Layer)',
    mine: '③ 네트워크 계층', fig: 'osi',
    core: '전압·케이블·커넥터처럼 물리적 접속 자체를 다루는 계층이 물리 계층. 허브(Hub)·리피터(Repeater)가 여기 붙고, ITU-T(International Telecommunication Union – Telecom)의 V.24와 EIA(Electronic Industries Alliance)의 RS-232C 규격을 씀.',
    why: '‘허브·리피터’ 하면 네트워크 계층부터 떠올렸는데, 둘은 신호를 증폭·재생만 하는 1계층 장비예요. 네트워크 계층은 경로를 정하는 라우터(Router)의 자리입니다.',
    tip: '허브·리피터·RS-232C = 1계층 물리' },

  { s: 'A', n: 3, cat: 'win', ok: false,
    q: 'PnP 기능이 지원되지 않는 하드웨어를 [실행]에서 설치할 때 쓰는 명령은?',
    ans: '② hdwwiz — Hardware Wizard (하드웨어 추가 마법사)',
    mine: '① regedit',
    core: 'PnP는 Plug and Play(꽂으면 바로 인식). 인식이 안 될 때 손으로 설치하는 창이 하드웨어 추가 마법사, 그 실행 명령이 hdwwiz.',
    why: 'regedit는 Registry Editor(레지스트리 편집기)라서 설정을 직접 고치는 도구지, 하드웨어를 설치하는 도구가 아니에요. 지문의 ‘하드웨어 추가 마법사’라는 말을 명령어와 바로 연결해야 합니다.',
    tip: 'Hardware Wizard = hdwwiz (하드웨어 → 하드위즈)' },

  { s: 'A', n: 4, cat: 'hw', ok: true,
    q: '컴퓨터 전원이 켜진 상태에서 시스템 장치를 연결하거나 분리할 수 있는 기능은?',
    ans: '② Hot Swap (핫 스왑)',
    mine: '② Hot Swap',
    core: '전원이 들어온 채로 장치를 꽂고 빼도 시스템에 지장이 없는 기능.',
    tip: '뜨거운(hot) 채로 갈아 끼운다 = Hot Swap' },

  { s: 'A', n: 5, cat: 'win', ok: false,
    q: '[설정]-[장치]-[마우스]에서 설정 가능한 기능으로 옳지 않은 것은?',
    ans: '④ 활성 창을 가리킬 때 스크롤',
    mine: '③ 한 번에 스크롤할 줄 수 선택',
    core: '윈도우가 지원하는 건 ‘비활성 창을 가리킬 때 스크롤’. 활성 창은 이미 스크롤되니까 설정할 것이 없음.',
    why: '‘한 번에 스크롤할 줄 수’와 ‘기본 단추 선택’은 실제로 있는 설정이라 오답이에요. 지원되는 건 활성이 아니라 비활성 — 한 글자만 바뀐 함정입니다.',
    tip: '스크롤 설정은 ‘비활성’ 창 — 활성은 이미 굴러간다' },

  { s: 'A', n: 6, cat: 'hw', ok: true,
    q: 'USB에 대한 설명으로 옳지 않은 것은?',
    ans: '③ USB 3.0의 포트 색깔은 빨간색이다',
    mine: '③ USB 3.0의 포트 색깔은 빨간색이다',
    core: 'USB(Universal Serial Bus, 범용 직렬 버스) 포트는 3.0이 파란색. 검정은 2.0, 요즘 3.1은 10Gbps까지.',
    tip: '3.0 = 파랑, 2.0 = 검정' },

  { s: 'A', n: 7, cat: 'win', ok: true,
    q: '<보기> 시작 단추·시간/날짜·바탕 화면 보기 등이 표시되고, 검색 창에서 앱을 찾아 실행하며 현재 실행 중인 앱도 표시되는 것은?',
    ans: '③ 작업 표시줄 (Taskbar)',
    mine: '③ 작업 표시줄',
    core: '시작 단추, 검색 상자, 작업 보기, 시계, 알림 센터, 입력 도구 모음이 모여 있는 화면 아래 띠.',
    tip: '화면 맨 아래 띠 = 작업 표시줄' },

  { s: 'A', n: 8, cat: 'win', ok: true,
    q: '[파일 탐색기]에 대한 설명으로 옳지 않은 것은?',
    ans: '④ [Ctrl]+[O]를 누르면 새 창 열기가 실행된다',
    mine: '④ [Ctrl]+[O]를 누르면 새 창 열기가 실행된다',
    core: '새 창 열기는 [Ctrl]+[N] (New). [Ctrl]+[O]는 Open, 즉 열기.',
    tip: 'New window = [Ctrl]+N, Open = [Ctrl]+O' },

  { s: 'A', n: 9, cat: 'net', ok: true,
    q: '정보 전송 방식에 대한 설명으로 옳지 않은 것은?',
    ans: '④ 전송 방식은 무지향, 양방향, 스테레오 방식이 있다',
    mine: '④ 전송 방식은 무지향, 양방향, 스테레오 방식이 있다',
    core: '전송 방향은 단방향(Simplex)·반이중(Half Duplex)·전이중(Full Duplex) 세 가지. 무지향·스테레오는 엉뚱한 말.',
    tip: '단·반·전 = Simplex / Half Duplex / Full Duplex' },

  { s: 'A', n: 10, cat: 'net', ok: true,
    q: '통신 장비의 기능으로 옳지 않은 것은?',
    ans: '④ 브리지: 변조와 복조 과정을 통해 통신을 수행',
    mine: '④ 브리지: 변조와 복조 과정을 통해 통신을 수행',
    core: '변조(Modulation)·복조(Demodulation)는 모뎀(Modem — MOdulator/DEModulator의 준말)의 일. 브리지(Bridge)는 독립된 두 근거리 통신망(LAN — Local Area Network)을 이어 주는 접속 장비.',
    tip: '변조·복조 = Modem, 브리지 = LAN과 LAN 연결' },

  { s: 'A', n: 11, cat: 'mm', ok: false,
    q: '전자 악기 사이의 데이터 교환 규약으로, 음악 연주 정보와 기능 정보를 전달하는 인터페이스는?',
    ans: '① MIDI — Musical Instrument Digital Interface',
    mine: '③ WAV',
    core: '악기끼리 ‘어떤 음을 얼마나 세게 몇 초’ 연주할지, 즉 연주 정보를 주고받는 규격이 MIDI(Musical Instrument Digital Interface). 소리 자체를 담는 파일과는 다름.',
    why: 'WAV(Waveform audio file format)는 Windows에서 소리를 재생하는 MS의 오디오 파일 표준 포맷이고, MP3는 MPEG 오디오 압축, JPG는 정지 영상 압축이에요. ‘연주 정보’라는 말이 나오면 파일 형식이 아니라 MIDI입니다.',
    tip: '연주 정보 = MIDI / 소리 데이터 = WAV·MP3' },

  { s: 'A', n: 12, cat: 'hw', ok: true,
    q: '클럭 주파수에 대한 설명으로 옳지 않은 것은?',
    ans: '③ CPU는 클럭 주기에 따라 명령을 수행하며 클럭 주파수가 적을수록 연산 속도가 빠르다고 할 수 있다',
    mine: '③ (같은 보기)',
    core: 'CPU는 클럭 주기마다 명령을 수행하고, 주파수가 높을수록 빠름. 보기 ③이 ‘적을수록 빠르다’고 적혀 있으면 그게 함정. 1Hz(Hertz)는 1초에 1번 반복.',
    tip: '주파수 ↑ = 속도 ↑' },

  { s: 'A', n: 13, cat: 'hw', ok: false,
    q: 'Windows에서 PC를 관리하는 방법으로 옳지 않은 것은?',
    ans: '① 디스크 검사는 디스크의 논리적인 오류만 검사한다',
    mine: '② 디스크 정리는 불필요한 파일들을 삭제하여 사용 가능한 공간을 늘린다',
    core: '디스크 검사(Chkdsk)는 논리적 오류와 물리적 오류를 모두 검사·수정. ‘논리적인 오류만’이 틀린 부분.',
    why: '②는 디스크 정리(디스크 정리 = 파일 삭제)의 정확한 설명이라 오답이 아니에요. ③ 조각 모음(단편화 제거)과 ④ 백업도 맞는 설명. 남는 건 ‘논리적 오류만’입니다.',
    tip: '검사 = 논리+물리 / 정리 = 파일 삭제 / 조각 모음 = 단편화 제거' },

  { s: 'A', n: 14, cat: 'win', ok: false,
    q: '바탕 화면에서 휴지통의 바로 가기 메뉴에서 수행 가능한 기능으로 옳지 않은 것은?',
    ans: '③ 휴지통 아이콘 모양 바꾸기',
    mine: '④ 휴지통 비우기',
    core: '바로 가기 메뉴에는 열기·휴지통 비우기·시작 화면에 고정·바로 가기 만들기·이름 바꾸기·속성만 있음. 아이콘 모양 변경은 [속성]-[사용자 지정]에서 하는 것.',
    why: '‘휴지통 비우기’는 바로 가기 메뉴에 실제로 있는 기능이라 오답. 아이콘 모양은 메뉴가 아니라 속성 창에서 바꿉니다.',
    tip: '휴지통 바로 가기 메뉴에 ‘아이콘 모양’은 없다' },

  { s: 'A', n: 15, cat: 'net', ok: true,
    q: '<보기> 루프(Loop) 형이라고도 함 / 서로 이웃하는 컴퓨터와 단말기를 연결한 형태 / LAN에서 가장 많이 사용 → 이 네트워크 구성 형태는?',
    ans: '③ 링(Ring)형',
    mine: '③ 링형', fig: 'ring',
    core: '이웃끼리 고리(Loop)로 이어진 형태가 링형. 회선 하나에 여러 대가 붙는 건 버스형, 중앙 컴퓨터에 1:1로 붙는 건 스타형. LAN(Local Area Network)에서 가장 많이 쓰는 건 스타형.',
    tip: '루프 = 링(Ring)' },

  { s: 'A', n: 16, cat: 'sw', ok: false,
    q: '운영체제에 대한 설명으로 옳지 않은 것은?',
    ans: '④ 운영체제는 제어 프로그램과 연산 프로그램으로 구성된다',
    mine: '③ 프로세서, 저장 장치, 입출력 장치, 통신 장치 같은 하드웨어와 데이터 등을 관리한다',
    core: '운영체제(OS — Operating System)는 제어 프로그램 + 처리 프로그램으로 구성. ‘연산’이 아니라 ‘처리’.',
    why: '③은 하드웨어·데이터를 관리한다는 정확한 설명이라 오답이 아니에요. ‘연산 프로그램’이라는 단어 하나가 함정입니다.',
    tip: '제어 + 처리 (연산 아님)' },

  { s: 'A', n: 17, cat: 'sw', ok: false,
    q: '교착 상태(Deadlock)가 일어나기 위한 조건으로 옳지 않은 것은?',
    ans: '② 선점',
    mine: '③ 환형 대기', fig: 'deadlock',
    core: '교착 상태의 4조건은 상호 배제, 점유와 대기, 비선점, 환형 대기. ‘선점’이 아니라 ‘비선점’이어야 함.',
    why: '환형 대기는 진짜 조건이라 오답. 자원을 빼앗을 수 있는 ‘선점’이 가능하면 교착이 안 생기고, 빼앗을 수 없을 때(비선점) 생깁니다.',
    tip: '상점비환 — 상호배제·점유와 대기·비선점·환형 대기' },

  { s: 'A', n: 18, cat: 'mm', ok: false,
    q: 'MPEG 규격에 대한 설명으로 옳지 않은 것은?',
    ans: '② MPEG-4: 비디오 CD나 CD-i 규격 기술',
    mine: '① MPEG-2: HDTV, 위성 방송, DVD 등 높은 화질과 음질을 필요로 하는 압축 기술',
    core: '비디오 CD·CD-i는 MPEG-1. MPEG-4는 복합 멀티미디어 서비스의 통합 표준.',
    why: '① MPEG-2의 설명은 맞는 말이라 오답이 아니에요. MPEG-1과 MPEG-4의 자리를 바꿔 놓은 것이 함정입니다.',
    tip: '1=비디오CD / 2=DVD·HDTV / 4=통합서비스 / 7=검색 / 21=유통관리' },

  { s: 'A', n: 19, cat: 'net', ok: false,
    q: '사물 인터넷에 대한 설명으로 옳지 않은 것은?',
    ans: '② 사람을 제외한 사물과 공간, 데이터 등을 이더넷으로 서로 연결하는 무선 통신 기술을 의미한다',
    mine: '① IoT(Internet of Things)라고도 하며 개인 맞춤형 스마트 서비스를 지향한다',
    core: 'IoT(Internet of Things)는 사람 대 사물, 사물 대 사물 모두를 인터넷으로 연결. ‘사람을 제외한’이 틀린 부분.',
    why: '①은 IoT의 올바른 설명이라 오답이 아니에요. 사람이 빠지는 순간 사물 인터넷이 아니라 그냥 센서망이 됩니다.',
    tip: 'IoT = 사람 + 사물 + 사물 모두 연결' },

  { s: 'A', n: 20, cat: 'win', ok: false,
    q: '<보기> 설치된 하드웨어 확인·제거 / 디바이스 속성 확인 및 드라이버 업데이트 / 하드웨어 변경 사항 검색 → 이 기능을 수행하는 창은?',
    ans: '③ [장치 관리자] (Device Manager)',
    mine: '④ [하드웨어 추가/제거] 창',
    core: '하드웨어 확인·제거, 드라이버 업데이트, 문제 해결까지 한 창에서 = 장치 관리자.',
    why: '[하드웨어 추가/제거]는 새 장치를 설치할 때만 쓰는 좁은 창이라, 드라이버 업데이트·문제 해결은 못 합니다.',
    tip: '드라이버 업데이트 = 장치 관리자' },

  /* ================= 2세트 ================= */
  { s: 'B', n: 1, cat: 'mm', ok: false,
    q: '모바일 기기와 관련된 용어를 설명한 것으로 가장 옳지 않은 것은?',
    ans: '④ 블루투스는 모바일 기기를 서로 연결하지 않고 정보를 교환하는 원거리 유선 기술 표준이다',
    mine: '③ AR은 현실 세계에 가상의 사물이나 정보를 부가시켜 실제 공간에 가장 현실을 증강시키는 기술이다',
    core: '블루투스(Bluetooth)는 휴대폰·노트북·이어폰을 잇는 ‘근거리 무선’ 기술. ‘원거리 유선’은 정반대.',
    why: '③ AR(Augmented Reality, 증강현실)은 현실에 가상 정보를 겹쳐 보여 주는 기술이라 맞는 설명이에요. 원거리/근거리, 유선/무선을 바꿔 놓은 ④가 함정입니다.',
    tip: 'Bluetooth = 근거리 무선 / AR = 현실 + 가상' },

  { s: 'B', n: 2, cat: 'win', ok: true,
    q: '한글 Windows에서 프린터를 설치할 때의 설명으로 옳지 않은 것은?',
    ans: '② 네트워크 프린터를 기본 프린터로 설정하려면 반드시 스풀링(Spooling)의 설정이 필요하다',
    mine: '② (같은 보기)', fig: 'spool',
    core: '기본 프린터로 지정하는 데 스풀링 설정은 필요 없음. 스풀링(Spooling — Simultaneous Peripheral Operations On-Line)은 인쇄할 문서를 임시로 모아 두는 기능.',
    tip: '스풀링 = 인쇄 대기 저장, 기본 프린터 지정과 무관' },

  { s: 'B', n: 3, cat: 'sw', ok: true,
    q: '<보기> 클래스(Class)·상속·다형성, 캡슐화 → 이 개념에 해당하는 프로그래밍 언어는?',
    ans: '① 객체 지향 언어 (C++, Java 등)',
    mine: '① 객체 지향 언어',
    core: '클래스·상속·다형성·캡슐화가 객체 지향(Object-Oriented)의 3대 특징. C++, Java, Smalltalk, Actor가 여기.',
    tip: '클래스·상속·캡슐화 = 객체 지향' },

  { s: 'B', n: 4, cat: 'net', ok: false,
    q: '정보 전송 방식에 대한 설명으로 옳지 않은 것은?',
    ans: '④ 베이스 밴드 전송은 아날로그 데이터 신호를 변조하여 근접으로 전송하는 방식이다',
    mine: '② 전송 동기에 따라 비트 동기, 문자 동기로 구분한다', fig: 'band',
    core: '베이스밴드(Baseband)는 디지털 신호를 변조하지 않고 그대로 보내는 방식. 변조하는 쪽은 브로드밴드(Broadband).',
    why: '② 전송 동기에 따른 비트 동기·문자 동기 구분은 맞는 설명이에요. ‘변조한다’는 한 마디가 베이스밴드와 브로드밴드를 뒤집습니다.',
    tip: 'Baseband = 변조 없이 그대로 / Broadband = 변조해서 보냄' },

  { s: 'B', n: 5, cat: 'win', ok: true,
    q: '시스템 구성 유틸리티를 실행하기 위한 명령으로 옳은 것은?',
    ans: '③ msconfig — Microsoft System Configuration Utility',
    mine: '③ msconfig',
    core: '시스템 구성 = msconfig. regedit(Registry Editor), taskmgr(Task Manager), perfmon(Performance Monitor)와 구분.',
    tip: 'System CONFIG = msconfig' },

  { s: 'B', n: 6, cat: 'sec', ok: true,
    q: '컴퓨터 바이러스에 대한 설명으로 옳지 않은 것은?',
    ans: '③ 매크로 바이러스는 엑셀 시트에 상주한 메모리에 감염되는 바이러스이다',
    mine: '③ (같은 보기)',
    core: '매크로 바이러스는 엑셀 같은 매크로 기능이 있는 프로그램의 문서를 통해 감염. 메모리에 상주하는 건 부트 바이러스.',
    tip: '매크로 = 문서(엑셀) 감염 / 부트 = 메모리 상주' },

  { s: 'B', n: 7, cat: 'win', ok: false,
    q: '한글 Windows의 [그림판]에 대한 설명으로 옳지 않은 것은?',
    ans: '② [Ctrl]을 누르고 선을 그리면 수평선, 수직선을 쉽게 그릴 수 있다',
    mine: '③ 포토샵에서 제공되는 레이어 기능은 지원되지 않는다',
    core: '반듯한 수평·수직선은 [Shift]를 누르고 그리기. [Ctrl]이 아님.',
    why: '③ 레이어 기능이 없다는 설명은 맞아요. 단축키 하나만 바꿔 놓은 ②가 정답입니다.',
    tip: '반듯한 선 = [Shift]' },

  { s: 'B', n: 8, cat: 'hw', ok: true,
    q: '컴퓨터 시스템을 구성하는 하드웨어나 소프트웨어의 성능을 개선하여 속도를 높이고 작업을 효율적으로 수행하기 위한 작업은?',
    ans: '④ 업그레이드 (Upgrade)',
    mine: '④ 업그레이드',
    core: '성능을 올려 더 빠르게 = 업그레이드. 포맷은 디스크 초기화, 컴파일은 원시 프로그램을 목적 프로그램으로 번역, 백업은 복사본 만들기.',
    tip: '성능 올리기 = Upgrade' },

  { s: 'B', n: 9, cat: 'mm', ok: true,
    q: 'CD나 HDTV 등에서 동영상을 표현하기 위한 국제 표준 압축 방식은?',
    ans: '① MPEG — Moving Picture Experts Group',
    mine: '① MPEG',
    core: '영상·음성·음향을 함께 압축하는 국제 표준 = MPEG. 손실 압축을 이용.',
    tip: '동영상 압축 = MPEG (Moving Picture Experts Group)' },

  { s: 'B', n: 10, cat: 'sw', ok: true,
    q: 'Java 언어에 대한 설명으로 옳지 않은 것은?',
    ans: '② 수식 처리를 비롯해 기호 처리 분야에 사용되고 있으며 특히 인공 지능 분야에 널리 사용되고 있다',
    mine: '② (같은 보기)',
    core: '그 설명은 LISP(인공지능용 언어). Java는 객체 지향이고 네트워크 환경에서 분산 작업이 가능하며, 메신저·플랫폼에 독립적.',
    tip: '인공지능 = LISP / 네트워크·분산 = Java' },

  { s: 'B', n: 11, cat: 'hw', ok: false,
    q: '<보기> 주변 장치 제어 권한을 CPU로부터 넘겨받아 입출력 관리 / 작업이 끝나면 CPU에 인터럽트 신호 전달 / 종류에 셀렉터·멀티플렉서·블록 멀티플렉서 → 이 기능을 수행하는 장치는?',
    ans: '③ 채널 (Channel)',
    mine: '① 인터럽트 (Interrupt)', fig: 'channel',
    core: 'CPU 대신 입출력을 전담해 처리 효율을 높이는 장치가 채널(Channel). 종류에 셀렉터·멀티플렉서·블록 멀티플렉서 채널이 있음.',
    why: '인터럽트(Interrupt)는 하던 일을 잠깐 멈추게 하는 ‘신호’이고, IRQ(Interrupt ReQuest)는 그 요구 번호, 데드락은 교착 상태예요. ‘CPU를 대신한다’는 말이 채널의 표지입니다.',
    tip: 'CPU 대신 입출력 = 채널(Channel)' },

  { s: 'B', n: 12, cat: 'net', ok: true,
    q: '인터넷 연결을 위해 TCP/IP 프로토콜을 설치할 때 서브넷 마스크(Subnet Mask)의 역할로 옳은 것은?',
    ans: '② 네트워크 ID 부분과 호스트 ID 부분을 구분해 준다',
    mine: '② (같은 보기)',
    core: 'IP 주소에서 네트워크 ID와 호스트 ID를 갈라 주는 32비트 주소가 서브넷 마스크. 도메인 이름을 IP로 바꾸는 건 DNS.',
    tip: '서브넷 마스크 = 네트워크 / 호스트 구분자' },

  { s: 'B', n: 13, cat: 'mm', ok: false,
    q: '2바이트 코드로 세계 각국의 언어를 표현할 수 있는 국제 표준 코드이며, 한글의 조합형·완성형·옛글자를 모두 표현할 수 있는 것은?',
    ans: '② 유니코드 (Unicode)',
    mine: '① ASCII 코드',
    core: '유니코드(Unicode)는 16비트(2바이트)로 65,536자 표현. 한글 조합형·완성형·옛글자를 합친 11,172자를 모두 담음.',
    why: 'ASCII(American Standard Code for Information Interchange)는 7비트로 128자(영문·숫자 중심), EBCDIC(Extended Binary Coded Decimal Interchange Code)은 IBM 대형 컴퓨터 코드, BCD(Binary Coded Decimal)는 6비트예요. ‘2바이트 + 전 세계’가 나오면 유니코드입니다.',
    tip: '2바이트 + 전 세계 = Unicode' },

  { s: 'B', n: 14, cat: 'win', ok: true,
    q: '한글 Windows를 운영체제로 사용하고 있는 시스템에 설치된 글꼴에 대한 설명으로 옳지 않은 것은?',
    ans: '① 블러링(Blurring) Type 사용을 설정하면 화면에 표시되는 글자를 선명하게 볼 수 있다',
    mine: '① (같은 보기)',
    core: '글자를 선명하게 보여 주는 건 ClearType. 블러링(Blurring)은 글자를 흐리게 만드는 효과.',
    tip: '선명 = ClearType (블러링은 흐리게)' },

  { s: 'B', n: 15, cat: 'win', ok: false,
    q: 'Windows에서 에어로 셰이크(Aero Shake)와 같은 기능을 하는 바로 가기 키는?',
    ans: '④ [윈도우]+[Home]',
    mine: '② [윈도우]+[X]',
    core: '창 제목 표시줄을 흔들면 다른 창이 최소화되고, [윈도우]+[Home]이 같은 기능(지금 창만 남기기).',
    why: '[윈도우]+[E]는 파일 탐색기(Explorer), +[X]는 빠른 링크 메뉴, +[F1]은 도움말이에요. 흔들기 = Home 하나만 외우면 됩니다.',
    tip: '창 하나만 남기기 = [윈도우]+Home' },

  { s: 'B', n: 16, cat: 'win', ok: true,
    q: '휴지통에 대한 설명으로 옳지 않은 것은?',
    ans: '② [파일 탐색기] 창에서 C 드라이브에 있는 해당 파일을 선택한 후 [파일] 탭-[삭제] 메뉴를 선택하여 삭제할 수 있다',
    mine: '② (같은 보기)',
    core: '[파일] 탭에는 [삭제] 메뉴가 없음. 삭제는 [Delete] 키나 마우스 오른쪽 메뉴로.',
    tip: '[파일] 탭에 ‘삭제’ 메뉴는 없다' },

  { s: 'B', n: 17, cat: 'win', ok: false,
    q: '한글 Windows에서 사용하는 바로 가기 키에 대한 설명으로 옳은 것은?',
    ans: '② [윈도우]+[M]: 열려 있는 모든 창 최소화하기',
    mine: '④ [윈도우]+[F1]: 시스템 구성 유틸리티',
    core: '[윈도우]+[M] = 모든 창 최소화(Minimize). [윈도우]+[E] = 파일 탐색기, +[R] = 실행, +[F1] = 도움말.',
    why: '[윈도우]+[F1]은 도움말이지 시스템 구성 유틸리티(msconfig)가 아니에요. ‘시스템 구성’은 실행 창에 msconfig를 직접 쳐야 합니다.',
    tip: 'M=Minimize, E=Explorer, R=Run, F1=Help' },

  { s: 'B', n: 18, cat: 'hw', ok: true,
    q: '메인보드에 장착되어 있는 배터리를 뺐다가 다시 장착하는 이유로 가장 타당한 것은?',
    ans: '① 셋업 시 세밀 번호를 잃어버린 경우',
    mine: '① (같은 보기)',
    core: '배터리를 빼면 CMOS(Complementary Metal-Oxide-Semiconductor) 내용이 초기화되어 셋업 암호가 사라짐.',
    tip: '배터리 빼면 CMOS 초기화 → 암호 풀림' },

  { s: 'B', n: 19, cat: 'net', ok: false,
    q: '<보기> 한 통신 회선에 여러 대의 단말기가 접속된 형태 / CSMA/CD 방식 사용 / 구조가 간단해 단말기의 추가·제거가 쉬움 → 이 정보 통신망의 구성 형태는?',
    ans: '④ 버스(Bus)형',
    mine: '③ 링(Ring)형', fig: 'bus',
    core: '회선 하나(버스)에 여러 단말기가 매달린 형태가 버스형. CSMA/CD(Carrier Sense Multiple Access with Collision Detection)는 버스형의 대표 접속 방식.',
    why: '링형은 이웃끼리 고리(루프)로 이어져 회선이 하나가 아니에요. ‘한 통신 회선에 여러 대’와 CSMA/CD가 버스형의 표지입니다.',
    tip: '한 줄에 여러 대 = 버스(Bus) + CSMA/CD' },

  { s: 'B', n: 20, cat: 'net', ok: true,
    q: 'Telnet 서비스에 관한 설명으로 옳은 것은?',
    ans: '② 네트워크를 통해 원격지의 컴퓨터에 연결하여 자신의 로컬 컴퓨터처럼 사용할 수 있도록 하는 서비스',
    mine: '② (같은 보기)',
    core: 'Telnet(Telecommunication Network) = 원격 접속(Remote Login).',
    tip: 'Telnet(Telecommunication Network) = 원격 접속 / FTP(File Transfer Protocol) = 파일 전송 / HTTP(HyperText Transfer Protocol) = 웹 문서 / Gopher = 메뉴 검색' },

  /* ================= 2과목 (스프레드시트·엑셀) ================= */
  { s: 'C', n: 21, cat: 'xl', ok: false, fig: 'charts',
    q: '<보기> ㄱ. 계층적 데이터를 표시하는 데 적합하며 계층 구조 내에 빈 셀이 있는 경우 그릴 수 있다 / ㄴ. 계층 구조가 없는 차트는 도넛형 차트와 모양이 유사하다 / ㄷ. 하나의 고리가 어떤 요소로 구성되어 있는가를 보여주는 데 가장 효과적이다 → 이 차트는?',
    ans: '③ 선버스트 차트',
    mine: '④ 히스토그램 차트',
    core: '계층 구조를 동심원 고리로 겹쳐 그리는 차트가 선버스트(Sunburst). 하나의 고리(원)가 계층의 한 수준을 나타내고 가장 안쪽 원이 가장 높은 수준이며, 하위 차트 종류가 없음.',
    why: '히스토그램은 계층이 아니라 도수(빈도) 분포를 붙어 있는 막대로 보여주는 차트예요. ‘계층 + 동심원 고리’가 나오면 선버스트, ‘계층 + 사각형 타일’이면 트리맵입니다.',
    tip: '계층 + 동심원 고리 = 선버스트 / 계층 + 사각형 = 트리맵' },

  { s: 'C', n: 22, cat: 'xl', ok: false,
    q: '[찾기 및 바꾸기]에서 검색할 수식이나 내용에 있는 *(별표)와 ?(물음표) 기호 자체를 검색하는 방법으로 옳은 것은?',
    ans: '④ ~의 기호 뒤에 * 혹은 ?를 붙인다',
    mine: '③ *의 기호 뒤에 * 혹은 ?를 붙인다',
    core: '*는 ‘모든 문자’, ?는 ‘한 문자’를 뜻하는 와일드카드. 기호 자체를 찾을 때는 ~(물결)을 앞에 붙여 ~* · ~? 로 입력.',
    why: '①은 와일드카드를 그대로 쓴 것이라 모든 문자를 찾고, ②는 기호를 두 번 쓴 것이라 기호 자체 검색이 안 돼요. ‘이 기호를 글자 그대로’라는 표시가 물결(~)입니다.',
    tip: '기호 자체 찾기 = ~* , ~?' },

  { s: 'C', n: 23, cat: 'xl', ok: false,
    q: '다음 중 시나리오에 대한 설명으로 옳지 않은 것은?',
    ans: '③ 시나리오는 별도의 파일로 저장하고 자동으로 바꿀 수 있는 값의 집합이다',
    mine: '무응답 (보기에 표시 없음)',
    core: '시나리오는 변경 셀로 지정한 셀에 계산식이 있으면 자동으로 상수로 바뀌어 작성되고, 별도의 파일이 아니라 시나리오 관리자에 저장됨.',
    why: '③의 ‘별도의 파일로 저장’이 틀린 부분이에요. 시나리오는 통합 문서 안 시나리오 관리자에 모이고, 시나리오 보고서로 결과를 따로 비교합니다.',
    tip: '시나리오 = 값의 집합 · 별도 파일 저장 아님' }
];

/* 유형별 요약집 — 새 세트가 와도 여기에 개념을 이어 붙이면 됩니다. */
window.SUMMARY = [
  { cat: 'sec', items: [
    { t: '공개키(비대칭) 암호화 — RSA', d: '암호화는 공개키(Public Key), 복호화는 비밀키(Private Key). 키가 두 개라 비대칭, RSA가 대표. 디지털 서명(Digital Signature)과 방화벽(Firewall)은 암호화 기법이 아님.', ref: '1세트 1번', figs: ['crypto'] },
    { t: '바이러스 종류', d: '부트 바이러스 = 메모리 상주, 파일 바이러스 = 실행 파일 감염, 매크로 바이러스 = MS Excel 같은 매크로 문서 감염, 부트/파일 바이러스 = 둘 다.', ref: '2세트 6번' }
  ]},
  { cat: 'net', items: [
    { t: 'OSI 계층 — 물리 계층(1계층)', d: '전압·케이블·커넥터 등 물리적 접속 담당. 장비는 허브(Hub)·리피터(Repeater), 규격은 ITU-T V.24와 EIA RS-232C.', ref: '1세트 2번', figs: ['osi'] },
    { t: '전송 방향 3가지', d: '단방향(Simplex, 라디오·TV), 반이중(Half Duplex, 무전기), 전이중(Full Duplex, 전화).', ref: '1세트 9번' },
    { t: '베이스밴드 vs 브로드밴드', d: '베이스밴드(Baseband) = 디지털 신호를 변조하지 않고 그대로 전송. 브로드밴드(Broadband) = 변조해서 넓은 대역으로 전송. 전송 동기로는 비트 동기·문자 동기로 구분.', ref: '2세트 4번', figs: ['band'] },
    { t: '통신 장비', d: '허브(Hub) = 회선 통합 관리, 리피터(Repeater) = 신호 재생·증폭, 라우터(Router) = 최적 경로 선택, 브리지(Bridge) = 두 LAN 연결, 모뎀(Modem) = 변조·복조.', ref: '1세트 10번' },
    { t: '네트워크 구성 형태(Topology)', d: '스타(Star) = 중앙 컴퓨터에 1:1, 트리(Tree) = 계층형, 링(Ring) = 루프형·이웃끼리 고리, 버스(Bus) = 한 회선에 여러 대 + CSMA/CD(Carrier Sense Multiple Access with Collision Detection, 반송파 감지 다중 접속·충돌 검출), 망(Mesh) = 모든 단말기가 서로 직접 연결되어 장애에 가장 강함.', topo: true, ref: '1세트 15번 / 2세트 19번' },
    { t: '서브넷 마스크 · 인터넷 서비스', d: '서브넷 마스크(Subnet Mask) = 네트워크 ID와 호스트 ID를 구분하는 32비트 주소. Telnet(Telecommunication Network) = 원격 접속, FTP(File Transfer Protocol) = 파일 전송, HTTP(HyperText Transfer Protocol) = 웹 문서, Gopher = 메뉴 방식 정보 검색.', ref: '2세트 12번 / 2세트 20번' },
    { t: 'IoT (Internet of Things)', d: '사람 대 사물, 사물 대 사물을 인터넷으로 연결 — 사람을 빼면 IoT가 아님. 개인 맞춤형 스마트 서비스를 지향.', ref: '1세트 19번' }
  ]},
  { cat: 'win', items: [
    { t: '실행 명령어 5종', d: 'hdwwiz = Hardware Wizard(하드웨어 추가 마법사) / regedit = Registry Editor(레지스트리 편집기) / taskmgr = Task Manager(작업 관리자) / perfmon = Performance Monitor(성능 모니터) / msconfig = Microsoft System Configuration Utility(시스템 구성).', ref: '1세트 3번 / 2세트 5번' },
    { t: '바로 가기 키 9종 — 키캡으로 한눈에', d: 'Windows 키를 누른 채 다른 키를 함께 누르기 · 오른쪽 영어는 그 키 글자의 유래', ref: '1세트 8번 / 2세트 7·15·17번', keys: [
      { mods: ['Win'], key: 'E', mean: '파일 탐색기', en: 'Explorer', hi: true },
      { mods: ['Win'], key: 'R', mean: '실행 창', en: 'Run', hi: true },
      { mods: ['Win'], key: 'M', mean: '모든 창 최소화', en: 'Minimize', hi: true },
      { mods: ['Win'], key: 'Home', mean: '현재 창만 남기고 나머지 최소화', en: 'Aero Shake' },
      { mods: ['Win'], key: 'X', mean: '빠른 링크 메뉴', en: 'Quick Link menu' },
      { mods: ['Win'], key: 'F1', mean: '도움말 열기', en: 'Help' },
      { mods: ['Ctrl'], key: 'O', mean: '열기', en: 'Open', hi: true },
      { mods: ['Ctrl'], key: 'N', mean: '새 창', en: 'New', hi: true },
      { mods: ['Shift'], key: '드래그', act: true, mean: '반듯한 수평·수직선', note: '그림판' }
    ] },
    { t: '화면 구성 — 작업 표시줄', d: '시작 단추·검색 상자·작업 보기·시계/날짜·알림 센터·바탕 화면 보기가 모인 곳. 지문에 이 목록이 나오면 작업 표시줄.', ref: '1세트 7번' },
    { t: '마우스 설정', d: '[설정]-[장치]-[마우스]에서는 기본 단추 선택·커서 속도·한 번에 스크롤할 줄 수·‘비활성’ 창을 가리킬 때 스크롤을 설정. ‘활성 창’은 설정 대상이 아님.', ref: '1세트 5번' },
    { t: '휴지통', d: '바로 가기 메뉴에는 열기·휴지통 비우기·시작 화면에 고정·바로 가기 만들기·이름 바꾸기·속성이 있고 아이콘 모양 변경은 없음. [파일] 탭에는 삭제 메뉴가 없음.', ref: '1세트 14번 / 2세트 16번' },
    { t: '장치 관리자 (Device Manager)', d: '설치된 하드웨어 확인·제거, 디바이스 속성, 드라이버 업데이트, 문제 해결. 하드웨어 추가/제거 창과 구분.', ref: '1세트 20번' },
    { t: '글꼴 · 그림판 · 프린터', d: 'ClearType = 글자를 선명하게, Blurring = 흐리게. 그림판 반듯한 선은 [Shift]. 스풀링(Spooling)은 인쇄 대기 저장이고 기본 프린터 지정과 무관.', ref: '2세트 2·7·14번', figs: ['spool'] }
  ]},
  { cat: 'hw', items: [
    { t: 'PnP · Hot Swap · USB', d: 'PnP = Plug and Play(꽂으면 바로 인식), Hot Swap = 전원 켜진 채 장치 교체. USB(Universal Serial Bus) 3.0 포트는 파랑(2.0은 검정), 3.0은 최대 5Gbps·3.1은 10Gbps.', ref: '1세트 4·6번' },
    { t: '클럭(Clock) 주파수', d: 'CPU가 명령을 수행하는 기준 신호. 주파수가 높을수록 연산 속도가 빠름. 1Hz = 1초에 1회 반복.', ref: '1세트 12번' },
    { t: '디스크 관리 3종', d: '디스크 검사(Chkdsk) = 논리+물리 오류 검사·수정 / 디스크 정리 = 불필요한 파일 삭제 / 조각 모음 = 단편화 제거.', ref: '1세트 13번' },
    { t: '업그레이드 · 포맷 · 컴파일 · 백업', d: '업그레이드 = 성능 개선, 포맷 = 디스크 초기화, 컴파일 = 원시 프로그램을 목적 프로그램으로 번역, 백업 = 만약의 사태에 대비한 복사본.', ref: '2세트 8번' },
    { t: '채널 · 인터럽트 · IRQ', d: '채널(Channel) = CPU를 대신해 입출력을 전담(셀렉터·멀티플렉서·블록 멀티플렉서). 인터럽트(Interrupt) = 하던 일을 멈추게 하는 신호, IRQ = Interrupt ReQuest(요구 번호).', ref: '2세트 11번', figs: ['channel'] },
    { t: 'CMOS 배터리', d: 'CMOS = Complementary Metal-Oxide-Semiconductor. 메인보드 배터리를 빼면 CMOS 내용이 초기화되어 셋업 암호를 잊어버렸을 때 쓰는 방법.', ref: '2세트 18번' }
  ]},
  { cat: 'sw', items: [
    { t: '운영체제의 구성', d: '제어 프로그램 + 처리 프로그램(‘연산’ 아님). Windows·Unix·Linux·Android·iOS가 대표. 사용자와 하드웨어 사이 인터페이스 제공, 하드웨어·데이터 관리.', ref: '1세트 16번' },
    { t: '교착 상태(Deadlock) 4조건', d: '상호 배제, 점유와 대기, 비선점, 환형 대기 — ‘상점비환’. 선점이 가능하면 교착은 생기지 않음.', ref: '1세트 17번', figs: ['deadlock'] },
    { t: '객체 지향 언어', d: '클래스(Class)·상속·다형성·캡슐화. C++, Java, Smalltalk, Actor. 구조적 언어(C)의 특징인 ‘구조화’는 객체 지향의 특징이 아님.', ref: '2세트 3번' },
    { t: '언어별 특징', d: 'Java = 객체 지향·네트워크 분산 처리·플랫폼 독립. LISP = 수식·기호 처리, 인공 지능 분야.', ref: '2세트 10번' }
  ]},
  { cat: 'mm', items: [
    { t: 'MIDI vs 오디오 파일', d: 'MIDI = Musical Instrument Digital Interface, 전자 악기끼리 연주 정보를 주고받는 규격. WAV = MS의 오디오 표준 포맷, MP3 = MPEG 오디오 압축, JPG = 정지 영상 압축.', ref: '1세트 11번' },
    { t: 'MPEG 계열', d: 'MPEG = Moving Picture Experts Group. 1 = 비디오 CD·CD-i, 2 = DVD·HDTV·위성, 4 = 복합 멀티미디어 서비스 통합, 7 = 인터넷 동영상 정보 검색, 21 = 디지털 콘텐츠 제작·유통·보안 관리.', ref: '1세트 18번 / 2세트 9번' },
    { t: '문자 코드 — 2바이트 코드', d: '유니코드(Unicode) = 16비트·65,536자, 한글 조합형·완성형·옛글자 11,172자 모두 표현. ASCII(American Standard Code for Information Interchange) = 7비트 128자, EBCDIC(Extended Binary Coded Decimal Interchange Code) = IBM, BCD(Binary Coded Decimal) = 6비트.', ref: '2세트 13번' },
    { t: '모바일 용어', d: 'Wi-Fi(Wireless Fidelity) = 일정 영역 근거리 무선 인터넷, N스크린 = 여러 종류의 스크린으로 같은 콘텐츠 제공, AR(Augmented Reality) = 증강현실(현실에 가상 정보 부가), Bluetooth = 근거리 무선 표준.', ref: '2세트 1번' }
  ]},
  { cat: 'xl', items: [
    { t: '엑셀 차트 9종 — 모양으로 구분하기', d: '원형(Pie) = 계열 1개의 비율 / 도넛형 = 가운데가 빈 원, 고리(원)마다 계열 1개 / 선버스트 = 계층 구조를 동심원 고리로, 안쪽 원이 최상위·하위 차트 종류 없음 / 트리맵 = 계층 구조를 크기가 다른 사각형 타일로 / 히스토그램 = 도수(빈도) 분포를 붙어 있는 막대로 / 방사형 = 여러 항목 점수를 거미줄 다각형으로 / 분산형 = X·Y 두 수치의 상관관계 / 거품형 = 분산형 + Z값(원 크기) / 폭포형 = 증감을 누적해 흐름으로.', figs: ['charts'], ref: '2과목 21번' },
    { t: '[찾기 및 바꾸기] — 기호 자체 검색', d: '*는 모든 문자, ?는 한 문자를 뜻하는 와일드카드. 기호 자체를 찾을 때는 ~(물결)을 앞에 붙여 ~* · ~? 로 입력.', ref: '2과목 22번' },
    { t: '시나리오(Scenario)', d: '변경 셀로 지정한 셀에 계산식이 있으면 자동으로 상수로 바뀌어 작성되는 ‘값의 집합’. 시나리오 관리자에 저장되고 별도의 파일로 저장되지는 않음. 시나리오 보고서로 결과를 비교.', ref: '2과목 23번' }
  ]}
];
