/* 영상·강의 학습 — 셰익스피어·스테이지드 1~6화 · CS229 · X 여성인권 · 한미 정상회담 · 금속노조 인터뷰 · 블룸버그 · 젠슨 황 청문회 · 배슬러 TED · X @tarangchawla · 딘 위더스 쇼츠 2편 · 딘 위더스 X 영상(본편+클립 2편) · 20편 대본 */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var subEl = document.getElementById('courseSub');
  var CACHE = {};
  var COURSES = [
    { id: 'shakespeare', ico: '🎭', name: '셰익스피어 & 해서웨이 S01E01', short: '셰익스피어 1화',
      sub: 'BBC · 45분 · 대사 429줄 · 영국식 RP' },
    { id: 'staged', ico: '🎬', name: '스테이지드 S01E01 · Cachu Hwch', short: '스테이지드 1화',
      sub: 'BBC · 22분 · 대사 114줄 · 영국식 RP', vc: '28' },
    { id: 'staged2', ico: '🎬', name: '스테이지드 S01E02 · 나쁜 짓', short: '스테이지드 2화',
      sub: 'BBC · 21분 · 대사 340줄 · 영국식 RP', vc: '28' },
    { id: 'staged3', ico: '🎬', name: '스테이지드 S01E03 · 울음소리', short: '스테이지드 3화',
      sub: 'BBC · 21분 · 대사 275줄 · 영국식 RP', vc: '26' },
    { id: 'staged4', ico: '🎬', name: '스테이지드 S01E04 · Bara Brith', short: '스테이지드 4화',
      sub: 'BBC · 22분 · 대사 110줄 · 영국식 RP', vc: '28' },
    { id: 'staged5', ico: '🎬', name: '스테이지드 S01E05 · Ulysses', short: '스테이지드 5화',
      sub: 'BBC · 18분 30초 · 대사 140줄 · 영국식 RP', vc: '28' },
    { id: 'staged6', ico: '🎬', name: '스테이지드 S01E06 · The Cookie Jar', short: '스테이지드 6화',
      sub: 'BBC · 21분 · 대사 97줄 · 영국식 RP', vc: '28' },
    { id: 'cs229', ico: '🧠', name: 'Stanford CS229 · Building LLMs', short: 'CS229 LLM',
      sub: 'Yann Dubois · 1시간 44분 · 스크립트 1,286문장' },
    { id: 'x-femrights', ico: '🎤', name: 'X 영상 · 여성인권', short: 'X 여성인권',
      sub: '@poiuy890123 · 약 3분 · 표현 15 · 퀴즈 10' },
    { id: 'lww', ico: '🏛️', name: '유튜브 · 한미 정상회담', short: '한미 정상회담',
      sub: '더리브스 · 3분 53초 · 표현 15 · 퀴즈 10' },
    { id: 'nz', ico: '✊', name: '유튜브 · 금속노조 풀 인터뷰', short: '금속노조 인터뷰',
      sub: '정혜원 · 1시간 14분 · 풀 스크립트 343문장' },
    { id: 'kmwu-bloomberg', ico: '🎙️', name: '금속노조 · 블룸버그 인터뷰', short: '블룸버그 인터뷰',
      sub: 'Bloomberg · 2024-12-11 · 문장 34 · 영국식 RP', vc: '20' },
    { id: 'jensen-senate-hearing', ico: '⚖️', name: '⚖️ 젠슨 황 · 미 상원 청문회', short: '젠슨 황 청문회',
      sub: '미 상원 은행위 · 2026-12-03 · 중국 AI 칩·안보 추궁', vc: '15' },
    { id: 'bassler-ted', ico: '🧬', name: '보니 배슬러 TED · How bacteria "talk"', short: '배슬러 TED',
      sub: 'TED 2009 · 18분 · 요약 19문장 · 30개 언어', vc: '15' },
    { id: 'x-tarang', ico: '💬', name: 'X 영상 · ‘Not all men’에 대한 답', short: 'Not all men',
      sub: 'X @k_mino_3 · 2분 7초 · 문장 31 · 영국식 RP', vc: '20' },
    { id: 'x-menpresident', ico: '🪞', name: 'X 영상 · 남자를 여자처럼 말한다면', short: '남자를 여자처럼',
      sub: 'X @rksghdlals31 · 1분 5초 · 문장 25 · 영국식 RP', vc: '20' },
    { id: 'x-emilyvorta', ico: '🚨', name: 'X 영상 · 여성이 무섭다고 말할 때', short: '무섭다고 말할 때',
      sub: 'X @aiauuwwx · 2분 37초 · 문장 38 · 영국식 RP', vc: '20' },
    { id: 'dean-withers', ico: '🎙️', name: '딘 위더스 · 쇼츠 2편 (Dean Withers)', short: '딘 위더스',
      sub: 'YouTube @deanwithrs · 쇼츠 2편 (1:30 · 2:59) · 문장 46 · 영국식 RP', vc: '20' },
    { id: 'x-deanwithers', ico: '🗣️', name: 'X 영상 · 딘 위더스 — 혐오 논리에 조곤조곤 반박', short: '딘 위더스 X',
      sub: 'X @you_ou_0 · 본편 4:00 + 클립 2편 · 문장 103 · 영국식 RP', vc: '20' },
    { id: 'aura', ico: '✨', name: '〈How to Increase Your Aura〉', short: 'How to Increase Your Aura',
      sub: 'X @MentalityOfManX · 13쪽 · Section 01~25 · 문장 356 · 영국식 RP', vc: '20' },
    { id: 'scripts20', ico: '📚', name: '영상 대본 · 4단계 20편', short: '20편 대본',
      sub: '완전초보자~상급자 · 25개 언어 · 원본 PDF' }
  ];
  var state = { course: 'cs229', tab: 'summary', part: 1, scriptPart: 1, q: {}, playing: false, rate: 1, lang: 'en' };
  var RATES = [0.7, 1, 1.25, 1.5];
  /* 스테이지드 시리즈(1화~) 카드 판별 — 대본 탭·드라마 레이아웃을 함께 쓴다. */
  function isStaged(id) { return /^staged[0-9]*$/.test(String(id)); }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* 발음 강세·장음 — 강세는 정확히 한 음절(한 글자)만 보라색 굵은 밑줄,
     장음은 그 음절 바로 뒤에 '-'. 낱말 끝 [강]은 첫 음절을 강조하고,
     강세가 첫 음절이 아닌 낱말은 STRESS_AT에 적어 둔다. */
  var STRESS_AT = {
    '제네트':1, '존고러오라러':1, '터나르':1, '키뉴치터니':1, '메그프로발':1, '이좀라저':1, '우탄':1, '터란':1,
    '이겐':1, '샤라너크':1, '에베데트':1, '엘셰타르':1, '죌드셰그오스타이':1, '죌드셰게트':1, '메그네지':1, '퍼저스토반':1,
    '베귈':1, '볼트보르':1, '인카브':1, '피자트':1, '세크레녜벤':1, '버러미트':1, '어미트':1, '펠베헤트':1,
    '소크냐':1, '세크레니벤':1, '메레그':1, '나드라고트':1, '버러미옌':1, '나드라그':1, '아기나크':1, '비셸리':1,
    '메레게':1, '소크냐반':1, '쉬레테슈너피':1, '부리야버':1, '멘니':1, '부리버':1, '이데게시':1, '세레티':1,
    '엘메지':1, '메지':1, '에쥐슈트':1, '냐크란초트':1, '냐크란츠':1, '어런':1, '머치커':1, '냐크란촌':1,
    '리러':1, '메그베시':1, '레메리':1, '레카낙':1, '테체니':1, '미클로시':1, '민덴':1, '레겔':1,
    '코란':1, '이시크':1, '에지':1, '테아트':1, '어즈':1, '어우토야발':1, '돌고즈니':1, '문카여':1,
    '케즈되디크':1, '서카치':1, '벤데게크':1, '쇼크':1, '퀴뢴뵈죄':1, '오르사그보울':1, '버라차고시크':1, '볼도그':1,
    '어미코르':1, '베세르게트':1, '벤데게켈':1, '어코르':1, '어널머시':1, '이로더이':1, '문카야트':1, '이즈걸머사브':1,
    '세레트':1, '바샤롤니':1, '베셀게트니':1, '터랄니':1, '볼티':1, '이슈콜라반':1, '페테르네크':1, '케베시':1,
    '미팅에크':1, '뢰비드':1, '쉬네테케트':1, '메헤트':1, '하재':1, '레겔리트':1, '벤데게크네크':1, '니엘베트':1,
    '베세르네크':1, '버라차고시':1, '엠베렐':1, '투드':1, '터라르코즈니':1, '유디트낙':1, '사미토게프':1, '케페르뉴트':1,
    '사미토게페헤즈':1, '페케테':1, '베시':1, '케스펜젤':1, '호스날':1, '케스펜스트':1, '너됴니':1, '어조크':1,
    '프로발':1, '어우토여':1, '인둘':1, '버인둘':1, '네지':1, '볼토크':1, '야르토크':1, '케슈테크':1,
    '되은퇴트':1, '부스알':1, '레메르테':1, '케시크':1, '어코르트':1, '케슈니':1, '엘쇠':1, '레기':1,
    '텐니':1, '죄버레':1, '이덴':1, '엘쾰트외즈니':1, '릴러':1, '치푀트':1, '어커르':1, '벤니':1,
    '치노시':1, '치푀':1, '치푀볼트번':1, '펠프로바알':1, '엘뢰쇠르':1, '피로시':1, '케녤메시':1, '네지벤외트에제르':1,
    '포린트':1, '레테시':1, '볼트보올':1, '문카보올':1, '문커헤예엔':1, '어우토파얀':1, '마르크칼':1, '허러드니':1,
    '어우토파여':1, '투주폴트':1, '메르게시':1, '어우토야반':1, '민디그':1, '주폴트':1, '민덴놉':1, '모토르케레크파르트':1,
    '헤예트':1, '프로바여':1, '베인디터니':1, '어우토야트':1, '이지':1, '메네트렌데트':1, '바로시':1, '부소크':1,
    '러슈어크':1, '폰토션':1, '자르너크':1, '우지':1, '호지':1, '엘케슈니':1, '문카볼':1, '켈레크':1,
    '이소크':1, '어우토믈':1, '메제크':1, '문캄':1, '버조크':1, '투도크':1, '베세르게테크':1, '보레':1,
    '기리':1, '그와이흐':1, '코기드':1, '부이티':1, '흘루글리드':1, '글레디드':1, '시아라드':1, '이에이호에드':1,
    '기베일가르':1, '하피스':1, '버라트야트':1, '어바웃':2, '어바우트':2, '어겐':2, '어나더':2, '어너더':2,
    '비코즈':2, '컴퓨터':2, '컴퓨터즈':2, '디사이드':2, '디사이디드':2, '디사이즈':2, '익사이티드':2, '익사이팅':2,
    '익스펜시브':3, '익스펙팅':3, '어프레이드':3, '어슬립':2, '어레인지':2, '어레인지즈':2, '캐퍼티어리어':3, '일렉트로닉':4,
    '일렉트로닉스':4, '인스테드':3, '릴레이티드':2, '릴랙스':2, '투데이':2, '투게더':2, '투모로':2, '버케이션':3,
    '베지터블':2, '유니버시티':3, '프러페셔널':3, '프리페어링':3, '어클록':2, '어클락':2, '비포':2, '비f포':2,
    '이그잼즈':3, '프러스트레이티드':5, '피아노':2, '티비':2, '알렉스의':1
  };
  function pronUnits(t) {
    var u = [], i = 0;
    while (i < t.length) {
      var c = t.charAt(i);
      if ((c === 'v' || c === 'f') && /[가-힣]/.test(t.charAt(i + 1))) { u.push([i, i + 2]); i += 2; }
      else if (/[가-힣]/.test(c)) { u.push([i, i + 1]); i += 1; }
      else i += 1;
    }
    return u;
  }
  function stressToken(tok) {
    var base = '', marks = [], i = 0;
    while (i < tok.length) {
      if (tok.charAt(i) === '[') {
        var e = tok.indexOf(']', i);
        if (e > i) {
          var tag = tok.slice(i, e + 1);
          if (tag === '[강]' || tag === '[장]' || tag === '[강·장]') { marks.push({ t: tag, at: base.length }); i = e + 1; continue; }
        }
      }
      base += tok.charAt(i); i += 1;
    }
    var units = pronUnits(base);
    if (!units.length) return base;
    var idx = -1, longs = {}, a, b;
    var comb = null, mk = null, stressCount = 0;
    for (a = 0; a < marks.length; a++) {
      if (marks[a].t === '[강·장]' && !comb) comb = marks[a];
      if (marks[a].t === '[강]') { stressCount += 1; if (!mk) mk = marks[a]; }
    }
    if (comb) {
      for (a = 0; a < units.length; a++) if (units[a][1] <= comb.at) idx = a;
    } else if (mk) {
      var key = String(base).replace(/[^가-힣vVfF]/g, '');
      var hit = STRESS_AT[base];
      if (hit == null) hit = STRESS_AT[key];
      if (hit != null && hit > 0) idx = Math.min(hit, units.length) - 1;
      else if (stressCount > 1) idx = 0;
      else {
        idx = -1;
        for (a = 0; a < units.length; a++) if (units[a][0] === mk.at) { idx = a; break; }
        if (idx < 0) idx = 0;
      }
    }
    for (a = 0; a < marks.length; a++) {
      if (marks[a].t !== '[장]' && marks[a].t !== '[강·장]') continue;
      var last = -1, next = -1;
      for (b = 0; b < units.length; b++) {
        if (units[b][1] <= marks[a].at) last = b;
        else if (next < 0 && units[b][0] >= marks[a].at) next = b;
      }
      if (last >= 0) longs[last] = 1;
      else if (next >= 0) longs[next] = 1;
    }
    var out = '', prev = 0;
    for (a = 0; a < units.length; a++) {
      out += base.slice(prev, units[a][0]);
      var txt = base.slice(units[a][0], units[a][1]);
      out += (a === idx) ? '<span class="pron-stress">' + txt + '</span>' : txt;
      prev = units[a][1];
      if (longs[a]) out += '-';
    }
    return out + base.slice(prev);
  }
  function stressHtml(s) {
    return esc(String(s == null ? '' : s)).replace(/[^\s<>\[\]&()（）]*(?:\[(?:강·장|[강장])\][^\s<>\[\]&()（）]*)+/g, stressToken);
  }
  function mdInline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  /* 강의 자막의 알아듣지 못한 부분 표시 — 글자 대신 회색 배지로 보여 준다 */
  function scriptText(s) {
    return esc(s).replace(/\[INAUDIBLE\]|\[들리지 않음\]/g, '<span class="inaud">안 들림</span>');
  }
  function course() {
    for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === state.course) return COURSES[i];
    return COURSES[0];
  }
  function load(id) {
    if (CACHE[id]) return Promise.resolve(CACHE[id]);
    return fetch('data/' + id + '.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { CACHE[id] = j; return j; });
  }
  /* 금속노조 과목의 30개 언어 표 */
  var I18N = null, i18nLoading = null;
  function loadI18n() {
    if (I18N) return Promise.resolve(I18N);
    if (i18nLoading) return i18nLoading;
    i18nLoading = fetch('data/nz-i18n.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { I18N = j; return j; });
    return i18nLoading;
  }

  /* ---------------- 음성 (기기 TTS, 영어는 영국식 우선) ---------------- */
  var voices = [];
  function refreshVoices() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
  }
  if (window.speechSynthesis) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
  var BAD = /(sandy|shelley|eddy|flo|grandma|grandpa|reed|rocko|albert|zarvox|trinoids|whisper|bells|bubbles|jester|organ|superstar|wobble|bahh|boing|cellos|good news|bad news|pipe organ|deranged|hysterical|kathy|fred)/i;
  function pickVoice() {
    var best = null, score = -1;
    for (var i = 0; i < voices.length; i++) {
      var v = voices[i] || {};
      var lg = String(v.lang || '').toLowerCase();
      if (lg.indexOf('en') !== 0) continue;
      var s = 1;
      if (lg === 'en-gb') s += 5;
      if (/google uk english female|google uk english male|daniel|serena|kate|arthur|stephanie|sonia|libby|ryan|en-gb/i.test(v.name || '')) s += 3;
      if (BAD.test(v.name || '')) s -= 8;
      if (s > score) { score = s; best = v; }
    }
    return best;
  }
  /* LQ-file 저장소에 실어 둔 mp3(plus-audio/video-lectures/audio/en/<해시>.mp3)를 먼저 재생한다.
     삼성 인터넷·인앱 브라우저는 기기 TTS(speechSynthesis)를 자주 버리지만 mp3는 그대로 난다.
     mp3가 없는 문장만 기기 TTS로 읽고, 그때도 cancel() 직후 speak()가 버려지는 문제를 보정한다. */
  var AUDIO_BASE = 'https://raw.githubusercontent.com/AEnngel/LQ-file/main/plus-audio/video-lectures/audio/';
  var AUDIO_DIR = 'en';
  var AUDIO_MAN = null, audioLoading = null;
  var audioEl = (typeof Audio === 'function') ? new Audio() : null;
  var audioTok = 0;
  function audioNorm(t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); }
  /* mp3 생성기(gen_mp3.py)와 같은 해시 — FNV-1a 32bit(UTF-8) */
  function hashText(s) {
    var t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(), h = 0x811c9dc5;
    if (typeof TextEncoder !== 'undefined') {
      var b = new TextEncoder().encode(t);
      for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    } else {
      for (var j = 0; j < t.length; j++) { h ^= (t.charCodeAt(j) & 0xff); h = Math.imul(h, 0x01000193) >>> 0; }
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function ensureAudio() {
    if (AUDIO_MAN) return Promise.resolve();
    if (audioLoading) return audioLoading;
    audioLoading = fetch(AUDIO_BASE + 'index.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        AUDIO_MAN = {};
        var list = (j && j.hashes && j.hashes[AUDIO_DIR]) || [];
        for (var i = 0; i < list.length; i++) AUDIO_MAN[list[i]] = 1;
      })
      .catch(function () { AUDIO_MAN = {}; });
    return audioLoading;
  }
  ensureAudio();   /* 화면을 열자마자 목록을 받아 둔다 — 첫 탭부터 mp3가 나가게 */
  function stopAudio() {
    audioTok++;
    if (!audioEl) return;
    try { audioEl.pause(); } catch (e) { }
    try { audioEl.currentTime = 0; } catch (e) { }
  }
  /* mp3로 재생을 시작했으면 true, 음원이 없어 기기 TTS로 넘겨야 하면 false */
  function playMp3(text, cb, onMiss) {
    if (!audioEl || !text) return false;
    var t = ++audioTok, missed = false;
    function miss() { if (missed) return; missed = true; if (onMiss) onMiss(); }
    function start() {
      if (t !== audioTok) return;
      var key = hashText(audioNorm(text));
      if (!AUDIO_MAN || !AUDIO_MAN[key]) { miss(); return; }
      try {
        audioEl.pause();
        audioEl.currentTime = 0;
        audioEl.src = AUDIO_BASE + AUDIO_DIR + '/' + key + '.mp3';
        audioEl.playbackRate = state.rate || 1;
        audioEl.onended = function () { if (t === audioTok && cb) cb(); };
        audioEl.onerror = function () { if (t === audioTok) miss(); };
        var pr = audioEl.play();
        if (pr && pr.catch) pr.catch(function () { if (t === audioTok) miss(); });
      } catch (e) { miss(); }
    }
    if (!AUDIO_MAN) { ensureAudio().then(start); return true; }
    start();
    return true;
  }

  /* 기기 TTS — 삼성 인터넷은 cancel() 직후 곧바로 speak() 를 부르면 발화를 오류 없이 버린다.
     그래서 끊은 뒤 CANCEL_GAP 만큼 쉬었다 말을 걸고, START_WAIT 안에 시작 신호가 없으면
     같은 발화를 한 번 더 건 뒤 다음 문장으로 넘어간다. */
  var CANCEL_GAP = 240, START_WAIT = 900;
  var cancelAt = -1e9, ttsGen = 0, curUtter = null;
  function ttsCancel() {
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) { } }
    cancelAt = Date.now();
    curUtter = null;
  }
  function speakTts(text, cb) {
    if (!window.speechSynthesis || !text) { if (cb) cb(); return; }
    text = String(text).replace(/\[INAUDIBLE\]/gi, ' ').replace(/\[들리지 않음\]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!text) { if (cb) cb(); return; }
    var gen = ++ttsGen, done = false, started = false, tries = 0;
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang || 'en-GB'; } else u.lang = 'en-GB';
    u.rate = state.rate;
    function fin() { if (done) return; done = true; curUtter = null; if (cb) cb(); }
    u.onstart = function () { started = true; };
    u.onend = fin;
    u.onerror = fin;
    curUtter = u;
    function fire() {
      if (done || gen !== ttsGen) return;
      try { window.speechSynthesis.resume(); } catch (e) { }
      try { window.speechSynthesis.speak(u); } catch (e) { fin(); }
    }
    function watch() {
      setTimeout(function () {
        if (done || gen !== ttsGen || started) return;
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) return;
        if (tries < 2) { tries++; setTimeout(fire, 160); return; }
        fin();   /* 계속 버려지면 다음 문장으로 넘어간다 */
      }, START_WAIT);
    }
    var gap = CANCEL_GAP - (Date.now() - cancelAt);
    setTimeout(function () { if (done || gen !== ttsGen) return; fire(); watch(); }, gap > 0 ? gap : 0);
  }
  function speak(text, cb) {
    if (!text) { if (cb) cb(); return; }
    /* 앞서 읽던 소리는 끊는다 */
    ttsGen++;
    if (curUtter || (window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending))) ttsCancel();
    if (playMp3(text, cb, function () { speakTts(text, cb); })) return;
    speakTts(text, cb);
  }
  function stopSpeak() {
    ttsGen++;
    stopAudio();
    ttsCancel();
  }
  /* 첫 터치에서 TTS 엔진을 한 번 깨운다 — 안드로이드·삼성 인터넷은 첫 speak() 를 삼키는 일이 있다 */
  var woke = false;
  function ttsWake() {
    if (woke || !window.speechSynthesis) return;
    woke = true;
    try {
      var w = new SpeechSynthesisUtterance(' ');
      w.volume = 0; w.rate = 2;
      window.speechSynthesis.speak(w);
    } catch (e) { }
    setTimeout(refreshVoices, 450);
  }
  document.addEventListener('pointerdown', ttsWake, { once: true, passive: true });
  document.addEventListener('click', ttsWake, { once: true, passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stopSpeak(); });

  /* ---------------- 공통 UI ---------------- */
  function nav() {
    var d = course();
    if (d.id === 'scripts20') {
      return '<div class="courses">' + COURSES.map(function (c) {
        return '<button class="course' + (c.id === state.course ? ' on' : '') + '" data-course="' + c.id + '">' +
          '<span class="ico">' + c.ico + '</span><span><b>' + esc(c.short) + '</b><span>' + esc(c.sub) + '</span></span></button>';
      }).join('') + '</div>';
    }
    var vcount = d.vc || (d.id === 'cs229' ? '20' : (d.id === 'shakespeare' ? '28' : (d.id === 'nz' ? '20' : '15')));
    var tabs = [['summary', '📌 정리'], ['vocab', '🔤 표현 ' + vcount], ['quiz', '✅ 퀴즈']];
    if (d.id === 'cs229') tabs.push(['script', '📜 스크립트']);
    if (d.id === 'shakespeare' || isStaged(d.id)) tabs.push(['script', '🎬 대본']);
    if (d.id === 'x-femrights') tabs.push(['script', '📜 풀 스크립트']);
    if (d.id === 'lww') tabs.push(['script', '📜 스크립트']);
    if (d.id === 'nz') tabs.push(['script', '📜 풀 스크립트']);
    if (d.id === 'kmwu-bloomberg') tabs.push(['script', '🎬 대본']);
    if (d.id === 'jensen-senate-hearing') tabs.push(['script', '🎬 대본']);
    if (d.id === 'x-tarang') tabs.push(['script', '📜 대본']);
    if (d.id === 'x-menpresident' || d.id === 'x-emilyvorta') tabs.push(['script', '📜 대본']);
    if (d.id === 'x-deanwithers') tabs.push(['script', '📜 대본']);
    if (d.id === 'dean-withers') tabs.push(['script', '📜 대본']);
    if (d.id === 'aura') tabs.push(['script', '📜 대본']);
    if (d.id === 'bassler-ted') {
      tabs.splice(1, 0, ['lang', '🌐 30개 언어']);
      tabs.push(['script', '📜 요약문']);
    }
    return '<div class="courses">' + COURSES.map(function (c) {
      return '<button class="course' + (c.id === state.course ? ' on' : '') + '" data-course="' + c.id + '">' +
        '<span class="ico">' + c.ico + '</span><span><b>' + esc(c.short) + '</b><span>' + esc(c.sub) + '</span></span></button>';
    }).join('') + '</div>' +
      '<div class="tabs">' + tabs.map(function (t) {
        return '<button class="tab' + (t[0] === state.tab ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
      }).join('') + '</div>';
  }
  function rateBar() {
    return '<div class="row" style="margin:4px 0 8px"><span class="meta">배속</span>' +
      RATES.map(function (r) {
        return '<button class="btn sm' + (state.rate === r ? ' on' : '') + '" data-rate="' + r + '">' + r + 'x</button>';
      }).join('') + '</div>';
  }
  function bindCommon(root) {
    each(root, '[data-course]', function (b) {
      b.onclick = function () {
        stopSpeak();
        state.course = b.getAttribute('data-course');
        state.tab = 'summary'; state.q = {};
        render();
      };
    });
    each(root, '[data-tab]', function (b) {
      b.onclick = function () { stopSpeak(); state.tab = b.getAttribute('data-tab'); render(); };
    });
    each(root, '[data-rate]', function (b) {
      b.onclick = function () { state.rate = Number(b.getAttribute('data-rate')); render(); };
    });
  }
  function each(root, sel, fn) {
    Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn);
  }
  function mark() {
    /* 메모 모듈은 window.__lqMemoLoc 이 있으면 그 값을 쓴다. 처음부터 넣어 두어야 위치가 기록된다. */
    if (course().id === 'scripts20') return;   /* 20편 대본은 자기 위치를 직접 넣는다 */
    window.__lqMemoLoc = course().short + ' · ' +
      ({ summary: '핵심 정리', vocab: '표현', quiz: '확인 퀴즈', script: ((course().id === 'shakespeare' || isStaged(course().id) || course().id === 'kmwu-bloomberg' || course().id === 'jensen-senate-hearing' || course().id === 'x-tarang' || course().id === 'x-menpresident' || course().id === 'x-emilyvorta' || course().id === 'aura' || course().id === 'dean-withers' || course().id === 'x-deanwithers') ? '대본' : (course().id === 'x-femrights' || course().id === 'nz' ? '풀 스크립트' : '스크립트')) }[state.tab] || '');
  }

  /* ---------------- 핵심 정리 ---------------- */
  function renderSummary(d) {
    var h = '';
    if (d.id === 'cs229') {
      h += '<div class="card"><h2>한 장으로 보는 강의</h2>' +
        '<div class="map">' + d.map.map(function (m) {
          return '<div class="mapline"><div><b>' + esc(m[0]) + '</b><span>' + esc(m[1]) + '</span></div>' +
            '<div><b>' + esc(m[2]) + '</b><span>' + esc(m[3]) + '</span></div></div>';
        }).join('') + '</div></div>';
      h += '<div class="card"><h2>Part 1~6 핵심 정리</h2><p class="desc">궁금한 파트를 눌러 펼쳐 보세요.</p>' +
        d.parts.map(function (p, i) {
          return '<details class="part"' + (i === 0 ? ' open' : '') + ' data-part="' + p.part + '">' +
            '<summary><b>' + esc(p.part) + ' · ' + esc(p.title) + '</b><span class="t">' + esc(p.time) + '</span></summary>' +
            '<div class="pbody"><p>' + mdInline(p.summary) + '</p>' +
            p.blocks.map(function (b) {
              return '<div class="blk"><b>' + esc(b[0]) + '</b><p>' + mdInline(b[1]) + '</p>' +
                (b[2] ? '<span class="analogy">비유 · ' + esc(b[2]) + '</span>' : '') + '</div>';
            }).join('') + '</div></details>';
        }).join('') + '</div>';
      h += '<div class="card"><h2>꼭 가져갈 5가지</h2>' + d.takeaways.map(function (t) {
        return '<div class="blk"><b>' + esc(t[0]) + '</b><p>' + mdInline(t[1]) + '</p></div>';
      }).join('') + '</div>';
      h += '<div class="card"><h2>왜 아직 검색처럼 쓰는가</h2>' + d.why.map(function (t) {
        return '<div class="blk"><b>' + esc(t[0]) + '</b><p>' + mdInline(t[1]) + '</p></div>';
      }).join('') + '</div>';
    } else if (d.id === 'shakespeare' || isStaged(d.id)) {
      h += '<div class="card"><h2>' + esc(d.title) + '</h2>' +
        '<div class="map">' + d.info.map(function (r) {
          return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
        }).join('') + '</div>' +
        '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p></div>';
      h += '<div class="card"><h2>등장인물</h2>' + d.characters.map(function (c) {
        return '<div class="blk"><b>' + esc(c[0]) + '</b><p>' + esc(c[1]) + '</p></div>';
      }).join('') + '</div>';
      h += '<div class="card"><h2>줄거리</h2>' + d.plot.map(function (p) {
        return '<div class="blk"><b>' + esc(p[0]) + '. ' + esc(p[1]) + '</b><p>' + mdInline(p[2]) + '</p></div>';
      }).join('') + '</div>';
      if (d.scenes && d.scenes.length) h += '<div class="card"><h2>장면 안내</h2>' + d.scenes.map(function (s) {
        return '<div class="blk"><b>' + esc(s[0]) + ' · ' + esc(s[1]) + '</b><p>' + esc(s[2]) + '</p></div>';
      }).join('') + '</div>';
      h += '<div class="card"><h2>명대사</h2>' + d.quotes.map(function (q, i) {
        return '<div class="quote"><div class="en">' + esc(q[0]) + '</div>' +
          '<div class="pron">' + stressHtml(q[1]) + '</div>' +
          '<div class="ko">' + esc(q[2]) + '</div>' +
          '<div class="acts"><button class="btn sm" data-say="' + i + '">🔊 듣기</button></div></div>';
      }).join('') + rateBar() + '</div>';
    } else if (d.id === 'nz') {
      h += '<div class="card"><h2>' + esc(d.title) + '</h2>' +
        '<div class="map">' + d.info.map(function (r) {
          return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
        }).join('') + '</div>' +
        '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p>' +
        '<p class="meta" style="margin-top:6px">쇼츠 「금속노조보다 영어 잘함?」의 원본 인터뷰 발언자와 같은 사람이, 같은 사안을 1시간 넘게 이야기한 풀영상입니다. 쇼츠: <a href="' + esc(d.source2 || '#') + '" target="_blank" rel="noopener">youtube.com/shorts/CS4vRwuRYDs ↗</a></p></div>';
      h += '<div class="card"><h2>한 장으로 보는 1시간 14분</h2><div class="map">' + d.map.map(function (m) {
        return '<div class="mapline"><div><b>' + esc(m[0]) + '</b><span>' + esc(m[1]) + '</span></div>' +
          '<div><b>' + esc(m[2]) + '</b><span>' + esc(m[3]) + '</span></div></div>';
      }).join('') + '</div></div>';
      h += '<div class="card"><h2>Part 1~' + d.parts.length + ' 핵심 정리</h2><p class="desc">궁금한 파트를 눌러 펼쳐 보세요. 시각은 자막 위치로 계산한 근사값입니다.</p>' +
        d.parts.map(function (p, i) {
          return '<details class="part"' + (i === 0 ? ' open' : '') + ' data-part="' + p.part + '">' +
            '<summary><b>' + esc(p.part) + ' · ' + esc(p.title) + '</b><span class="t">' + esc(p.time) + '</span></summary>' +
            '<div class="pbody"><p>' + mdInline(p.summary) + '</p>' +
            p.blocks.map(function (b) {
              return '<div class="blk"><b>' + esc(b[0]) + '</b><p>' + mdInline(b[1]) + '</p>' +
                (b[2] ? '<span class="analogy">비유 · ' + esc(b[2]) + '</span>' : '') + '</div>';
            }).join('') + '</div></details>';
        }).join('') + '</div>';
      h += '<div class="card"><h2>꼭 가져갈 5가지</h2>' + d.takeaways.map(function (t) {
        return '<div class="blk"><b>' + esc(t[0]) + '</b><p>' + mdInline(t[1]) + '</p></div>';
      }).join('') + '</div>';
      h += '<div class="card"><h2>영상이 직접 말한 대목</h2>' + d.why.map(function (t) {
        return '<div class="blk"><b>' + esc(t[0]) + '</b><p>' + mdInline(t[1]) + '</p></div>';
      }).join('') + '</div>';
    } else if (d.id === 'x-femrights') {
      h += '<div class="card"><h2>영상 핵심 정리 · 4단계</h2>' +
        d.steps.map(function (s) {
          return '<div class="blk"><b>' + esc(s[0]) + ' ' + esc(s[1]) + ' — ' + esc(s[2]) + '</b><p>' + mdInline(s[3]) + '</p></div>';
        }).join('') + '</div>';
      h += '<div class="card"><h2>핵심 문장 3</h2>' + d.quotes.map(function (q, i) {
        var pron = q.length > 2 ? q[1] : '', ko = q[q.length - 1];
        return '<div class="quote"><div class="en">' + esc(q[0]) + '</div>' +
          (pron ? '<div class="pron">' + stressHtml(pron) + '</div>' : '') +
          '<div class="ko">' + esc(ko) + '</div>' +
          '<div class="acts"><button class="btn sm" data-say="' + i + '">🔊 듣기</button></div></div>';
      }).join('') + rateBar() + '</div>';
    } else if (d.id === 'jensen-senate-hearing') {
      h += '<div class="card"><h2>' + esc(d.title) + '</h2>' +
        '<div class="map">' + d.info.map(function (r) {
          return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
        }).join('') + '</div>' +
        '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p></div>';
      h += '<div class="card"><h2>모두발언</h2>' + d.opening.map(function (o) {
        return '<div class="blk"><b>' + esc(o[0]) + '</b><p>' + mdInline(o[1]) + '</p></div>';
      }).join('') + '</div>';
      h += '<div class="card"><h2>의원별 질의응답 ' + d.qa.length + '</h2>' + d.qa.map(function (q) {
        return '<div class="blk"><b>' + esc(q[0]) + ' — ' + esc(q[1]) + '</b><p>' + mdInline(q[2]) + '</p></div>';
      }).join('') + '</div>';
      h += '<div class="card"><h2>핵심 논점 ' + d.points.length + '</h2>' + d.points.map(function (p) {
        return '<div class="blk"><b>' + esc(p[0]) + '</b><p>' + mdInline(p[1]) + '</p></div>';
      }).join('') + '</div>';
    } else {
      h += '<div class="card"><h2>' + esc(d.title) + '</h2>' +
        '<div class="map">' + d.info.map(function (r) {
          return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
        }).join('') + '</div>' +
        '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p></div>';
      h += '<div class="card"><h2>영상 흐름</h2><div class="map">' + d.flow.slice(1).map(function (f) {
        return '<div class="mapline"><div><b>' + esc(f[0]) + '</b></div><div><span>' + esc(f[1]) + '</span></div></div>';
      }).join('') + '</div></div>';
      h += '<div class="card"><h2>핵심 논점 ' + d.points.length + '</h2>' + d.points.map(function (p) {
        return '<div class="blk"><b>' + esc(p[0]) + '</b><p>' + mdInline(p[1]) + '</p></div>';
      }).join('') + '</div>';
    }
    if (d.charts && d.charts.length) {
      h += '<div class="card"><h2>섹션별 도표·수치 ' + d.charts.length + '</h2>' +
        '<p class="desc">각 쪽에 실린 그림·그래프의 내용입니다.</p>' +
        '<div class="map">' + d.charts.map(function (c) {
          return '<div class="mapline"><div><b>' + esc(c[0]) + '</b></div><div><span>' + esc(c[1]) + '</span></div></div>';
        }).join('') + '</div></div>';
    }
    if (d.refs && d.refs.length) {
      h += '<div class="card"><h2>Section 25 · Research &amp; Reading Notes — 참고 논문 ' + d.refs.length + '편</h2>' +
        (d.refs_intro || []).map(function (t) { return '<p class="desc">' + esc(t) + '</p>'; }).join('') +
        d.refs.map(function (r) {
          var desc = esc(r[3]);
          /* 6번째 칸 [문구, 정정 DOI]이 있으면 4번째 칸 안의 그 문구를 정정 논문 링크로 바꾼다 */
          if (r[5] && r[5][0] && r[5][1]) {
            var lab = esc(r[5][0]);
            var corr = '<a href="https://doi.org/' + esc(r[5][1]) + '" target="_blank" rel="noopener">' + lab + ' ↗</a>';
            desc = desc.indexOf(lab) >= 0 ? desc.replace(lab, corr) : desc + ' · ' + corr;
          }
          return '<div class="blk"><b>' + esc(r[0]) + ' ' + esc(r[1]) + ' — ' + esc(r[2]) + '</b>' +
            '<p style="font-size:.78rem;color:var(--ink2)">' + desc + '<br><a href="https://doi.org/' + esc(r[4]) + '" target="_blank" rel="noopener">doi.org/' + esc(r[4]) + ' ↗</a></p></div>';
        }).join('') + '</div>';
    }
    if (d.links && d.links.length) {
      h += '<div class="card"><h2>영상 · 참고 링크</h2>' + d.links.map(function (l) {
        return '<div class="mapline"><div><b>' + esc(l[0]) + '</b></div><div><span><a href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[1].replace(/^https?:\/\//, '')) + ' ↗</a></span></div></div>';
      }).join('') + '</div>';
    }
    return h + '<p class="note">' + esc(d.note) + ' · <a href="' + esc(d.source) + '" target="_blank" rel="noopener">' + esc(d.source_label || '원본 영상 열기') + ' ↗</a></p>';
  }

  /* ---------------- 표현 ---------------- */
  function renderVocab(d) {
    var h = '<div class="card"><h2>주요 표현 ' + d.vocab.length + '</h2>' +
      '<p class="desc">한국어 발음은 100% 순수 한글 · 영어는 영국식 RP 기준입니다. 🔊 를 누르면 원어를 읽어 줍니다.</p>' +
      rateBar() + d.vocab.map(function (w, i) {
        var en = w[0], pron = w[1], mean = w[2];
        var ex = w[3] || '', exKo = w[4] || '';
        if (d.id === 'lww') { en = w[1]; pron = w[2]; mean = w[3]; ex = ''; exKo = ''; }
        var noteMode = (d.id === 'x-femrights');   /* 4번째 칸이 한국어 쓰임 설명 */
        return '<div class="word"><div class="row" style="justify-content:space-between"><div class="en">' + esc(en) + '</div>' +
          '<button class="btn sm" data-say="' + i + '">🔊</button></div>' +
          '<div class="pron">' + stressHtml(pron) + '</div><div class="mean">' + mdInline(mean) + '</div>' +
          (noteMode && ex ? '<div class="ex">쓰임 · ' + esc(ex) + '</div>' : '') +
          (!noteMode && ex ? '<div class="ex">' + esc(ex) + (exKo ? '<em>' + esc(exKo) + '</em>' : '') +
            '<div class="acts"><button class="btn sm" data-sayex="' + i + '">🔊 예문</button></div></div>' : '') + '</div>';
      }).join('') + '</div>';
    return h;
  }

  /* ---------------- 퀴즈 ---------------- */
  function quizCard(id, idx, qText, body, ansHtml, note) {
    var st = state.q[id] || {};
    return '<div class="q" data-qid="' + id + '"><div class="qn">' + (idx + 1) + '</div>' +
      '<div class="qt">' + mdInline(qText) + '</div>' + body +
      '<div class="ansbox' + (st.shown ? ' show' : '') + '"><b>' + (note || '정답') + '</b> ' + ansHtml + '</div></div>';
  }
  function renderQuiz(d) {
    var qz = d.quiz, h = '';
    var done = 0, total = 0, ok = 0;
    function scoreOf(ids) { }
    h += '<div class="card"><h2>확인 퀴즈</h2><p class="desc">답을 고르면 바로 채점되고, 해설이 붙습니다. 틀려도 괜찮아요 — 해설을 한 번 읽고 넘어가세요.</p></div>';

    /* OX */
    if (qz.ox && qz.ox.length) {
      h += '<div class="card"><h2>O / X</h2>' + qz.ox.map(function (q, i) {
        var id = 'ox' + i, st = state.q[id] || {};
        return quizCard(id, i, q[0],
          '<div class="row"><button class="btn sm' + (st.pick === 'O' ? (st.pick === q[1] ? ' ok' : ' no') : '') + '" data-ox="' + id + '" data-v="O">O</button>' +
          '<button class="btn sm' + (st.pick === 'X' ? (st.pick === q[1] ? ' ok' : ' no') : '') + '" data-ox="' + id + '" data-v="X">X</button>' +
          (st.pick ? '<span class="chip' + (st.pick === q[1] ? '' : ' warn') + '">' + (st.pick === q[1] ? '정답' : '정답은 ' + q[1]) + '</span>' : '') + '</div>',
          (q[2] ? esc(q[2]) : esc(q[1])), '해설');
      }).join('') + '</div>';
    }

    /* 빈칸 */
    if (qz.blanks && qz.blanks.length) {
      h += '<div class="card"><h2>빈칸 채우기</h2>' + qz.blanks.map(function (q, i) {
        var id = 'bl' + i, st = state.q[id] || {};
        return quizCard(id, i, q[0],
          '<div class="row"><input type="text" data-blank="' + id + '" value="' + esc(st.val || '') + '" placeholder="' + esc(q[1]) + '" autocomplete="off" spellcheck="false">' +
          '<button class="btn sm primary" data-check="' + id + '">확인</button>' +
          (st.pick ? '<span class="chip' + (st.ok ? '' : ' warn') + '">' + (st.ok ? '정답' : '다시') + '</span>' : '') + '</div>',
          esc(q[2]), '정답');
      }).join('') + '</div>';
    }

    /* 4지선다 (CS229 choice, X choice) */
    var choiceLists = [];
    if (qz.choice && qz.choice.length) choiceLists.push(['choice', qz.choice, '4지선다']);
    if (qz.read && qz.read.length) choiceLists.push(['read', qz.read, '내용 이해']);
    choiceLists.forEach(function (group) {
      var key = group[0], list = group[1];
      h += '<div class="card"><h2>' + group[2] + '</h2>' + list.map(function (q, i) {
        var id = key + i, st = state.q[id] || {};
        var opts = q[1] || [];
        if (key === 'choice') {
          return quizCard(id, i, q[0], '<div class="opts">' + opts.map(function (o, oi) {
            var cls = '';
            if (st.pick != null) {
              if (oi === q[2]) cls = ' ok';
              else if (oi === st.pick) cls = ' no';
            }
            return '<button class="opt' + cls + '" data-opt="' + id + '" data-i="' + oi + '">' + esc(o) + '</button>';
          }).join('') + '</div>', esc(q[3] || opts[q[2]] || ''), '해설');
        }
        if (q.length === 2) {
          return quizCard(id, i, q[0],
            '<div class="row"><button class="btn sm" data-read="' + id + '">정답 보기</button></div>', esc(q[1]), '정답');
        }
        return quizCard(id, i, q[0], '<div class="opts">' + opts.map(function (o, oi) {
          var cls = '';
          if (st.pick != null) {
            if (oi === q[2]) cls = ' ok';
            else if (oi === st.pick) cls = ' no';
          }
          return '<button class="opt' + cls + '" data-opt="' + id + '" data-i="' + oi + '">' + esc(o) + '</button>';
        }).join('') + '</div>', '정답은 ' + esc(opts[q[2]] || ''), '정답');
      }).join('') + '</div>';
    });

    /* 상황형 (CS229) */
    if (qz.situation && qz.situation.length) {
      h += '<div class="card"><h2>상황에 적용하기</h2>' + qz.situation.map(function (q, i) {
        var id = 'sit' + i, st = state.q[id] || {};
        return quizCard(id, i, q[0],
          '<div class="row"><button class="btn sm" data-read="' + id + '">모범 답안 보기</button></div>',
          mdInline(q[1]), '모범 답안');
      }).join('') + '</div>';
    }

    /* 정답 표 (CS229·X·LWW) */
    if (d.answers && d.answers.length) {
      h += '<details class="part"><summary><b>정답 · 해설 전체 보기</b><span class="t">' + d.answers.length + '문항</span></summary>' +
        '<div class="pbody"><div class="map">' + d.answers.map(function (a) {
          return '<div class="mapline"><div><b>' + esc(a[0]) + '</b><span>' + esc(a[1]) + '</span></div><div><span>' + mdInline(a[2]) + '</span></div></div>';
        }).join('') + '</div></div></details>';
    }
    return h;
  }

  /* ---------------- 스크립트 ---------------- */
  function totalSents(d) {
    var n = 0;
    d.script.forEach(function (s) { s.sents.forEach(function (x) { if (x[4] !== 'h') n += 1; }); });
    return n;
  }
  function langCard() {
    var cur = state.lang || 'en';
    var L = I18N.langs, tr = I18N.tr[cur] || [];
    var name = '';
    L.forEach(function (l) { if (l[0] === cur) name = l[1]; });
    return '<div class="card"><h2>🌐 30개 언어로 보기 · 핵심 표현 ' + I18N.items.length + '</h2>' +
      '<p class="desc">언어를 고르면 이 인터뷰의 핵심 표현 ' + I18N.items.length + '개를 그 언어의 표기와 한국어 발음으로 보여 줍니다. 아래 풀 스크립트는 원어(영어)로 실려 있고, 문장마다 영어 원문 · 한국어 발음 · 한국어 뜻이 붙어 있습니다.</p>' +
      '<div class="tabs" style="padding-bottom:6px">' + L.map(function (l) {
        return '<button class="tab' + (l[0] === cur ? ' on' : '') + '" data-lang="' + l[0] + '">' + esc(l[1]) + '</button>';
      }).join('') + '</div>' +
      '<div class="i18n">' + I18N.items.map(function (it, i) {
        var t = tr[i] || ['', ''];
        return '<div class="irow"' + (cur === 'en' ? ' style="grid-template-columns:1fr"' : '') + '><div class="ien"><b>' + esc(it[0]) + '</b>' +
          '<span class="pron">' + stressHtml(it[1]) + '</span><em>' + esc(it[2]) + '</em></div>' +
          (cur === 'en' ? '' : '<div class="itr"><b>' + esc(t[0]) + '</b><span class="pron">' + stressHtml(t[1]) + '</span></div>') + '</div>';
      }).join('') + '</div>' +
      '<p class="meta">지금 언어 · ' + esc(name) + ' · 풀 스크립트는 원어(영어) 343문장 전체입니다.</p></div>';
  }
  function renderScript(d) {
    var part = null;
    d.script.forEach(function (s) { if (s.part === state.scriptPart) part = s; });
    if (!part) part = d.script[0];
    var drama = d.id === 'shakespeare' || isStaged(d.id);
    var title = isStaged(d.id) ? (d.script_title || '1화 대본')
      : drama ? '1화 대본 · O Brave New World'
      : d.id === 'x-femrights' ? 'X 영상 풀 스크립트 · ' + totalSents(d) + '문장'
      : d.id === 'lww' ? '한미 정상회담 스크립트 · ' + totalSents(d) + '문장'
      : d.id === 'nz' ? '금속노조 풀 인터뷰 스크립트 · ' + totalSents(d) + '문장'
      : d.id === 'kmwu-bloomberg' ? '금속노조 · 블룸버그 인터뷰 대본 · ' + totalSents(d) + '문장'
      : d.id === 'jensen-senate-hearing' ? '젠슨 황 미 상원 청문회 대본 · ' + totalSents(d) + '문장'
      : d.id === 'x-tarang' ? 'X 영상 · ‘Not all men’ 대본 · ' + totalSents(d) + '문장'
      : d.id === 'x-menpresident' ? 'X 영상 · 남자를 여자처럼 말한다면 대본 · ' + totalSents(d) + '문장'
      : d.id === 'x-emilyvorta' ? 'X 영상 · 여성이 무섭다고 말할 때 대본 · ' + totalSents(d) + '문장'
      : d.id === 'dean-withers' ? '딘 위더스 · 쇼츠 2편 대본 · ' + totalSents(d) + '문장'
      : d.id === 'x-deanwithers' ? 'X 영상 · 딘 위더스 대본 · ' + totalSents(d) + '문장'
      : d.id === 'aura' ? '〈How to Increase Your Aura〉 Section 01~24 본문 · ' + totalSents(d) + '문장'
      : '강의 스크립트';
    var h = (d.id === 'nz' && I18N) ? langCard() : '';
    var title2 = d.id === 'bassler-ted' ? '보니 배슬러 TED 핵심 요약 · ' + totalSents(d) + '문장' : '';
    h += '<div class="card"><h2>' + (title2 || title) + '</h2>' +
      '<p class="desc">문장마다 영어 원문 · 영국식 RP 한국어 발음 · 한국어 뜻이 있습니다. ' + (isStaged(d.id) ? '5분 단위 파트 탭으로 나눠 실었고, ' : (drama ? '장면 탭으로 나눠 실었고, ' : '')) +
      '문장을 누르면 그 문장을 읽어 줍니다(저장된 음성 우선, 없는 문장은 기기 음성).</p>' +
      '<div class="tabs" style="padding-bottom:4px">' + d.script.map(function (s) {
        return '<button class="tab' + (s.part === part.part ? ' on' : '') + '" data-spart="' + s.part + '">' + (s.tab ? esc(s.tab) : (drama ? '장면 ' : 'Part ') + s.part) + ' · ' + s.sents.filter(function (x) { return x[4] !== 'h'; }).length + '</button>';
      }).join('') + '</div>' + rateBar() +
      '<div class="row"><button class="btn primary" data-playall="' + part.part + '">▶️ 이 파트 이어 듣기</button>' +
      '<button class="btn" data-stopall="1">⏹ 멈추기</button></div></div>';
    h += '<div class="card sents" id="sents">' + (part.title && !drama ?
      '<h3 style="margin:0 0 6px;font-size:.86rem;color:var(--brand)">' + esc(part.title) + '</h3>' : '') +
      (part.url ? '<p class="meta" style="margin:0 0 8px"><a href="' + esc(part.url) + '" target="_blank" rel="noopener">' + esc(part.url_label || '이 파트 원본 영상') + ' ↗</a></p>' : '') +
      part.sents.map(function (s, i) {
      var kind = s[4] || '';
      if (kind === 'h') {
        return '<div class="sent sect" data-sent="' + i + '"><div class="no">' + esc(s[0]) + '</div>' +
          '<div class="en">' + esc(s[1]) + '</div>' +
          '<div class="ko">' + esc(s[3]) + '</div></div>';
      }
      var head = drama ? '<div class="no">' + (i + 1) + ' · <b>' + esc(s[0]) + '</b></div>'
        : '<div class="no">' + s[0] + (kind === 'r' ? ' <span class="rulechip">RULE</span>' : '') + '</div>';
      return '<div class="sent" data-sent="' + i + '" role="button" tabindex="0">' + head +
        '<div class="en">' + scriptText(s[1]) + '</div><div class="pron">' + stressHtml(s[2]) + '</div><div class="ko">' + esc(s[3]) + '</div>' +
        '<div class="acts"><button class="btn sm" data-playsent="' + i + '">🔊 듣기</button></div></div>';
    }).join('') + '</div>';
    return h;
  }

  /* ---------------- 30개 언어 요약 (보니 배슬러 TED) ---------------- */
  function renderLang(d) {
    var base = d.script[0].sents;
    var tr = d.tr || {};
    var all = d.langs || [], order = d.order || [];
    var langs = [], i;
    for (i = 0; i < all.length; i++) {
      var l = all[i];
      if (l[0] === 'en' ? true : (tr[l[0]] && tr[l[0]].length === base.length)) langs.push(l);
    }
    function rank(code) { var k = order.indexOf(code); return k < 0 ? 99 : k; }
    langs.sort(function (a, b) { return rank(a[0]) - rank(b[0]); });
    var cur = state.lang || 'en', found = false, name = '';
    for (i = 0; i < langs.length; i++) if (langs[i][0] === cur) found = true;
    if (!found) cur = langs.length ? langs[0][0] : 'en';
    for (i = 0; i < langs.length; i++) if (langs[i][0] === cur) name = langs[i][1];
    var next = null;
    for (i = 0; i < order.length; i++) {
      var done = false;
      for (var j = 0; j < langs.length; j++) if (langs[j][0] === order[i]) done = true;
      if (!done) { next = order[i]; break; }
    }
    var nextName = '';
    for (i = 0; i < all.length; i++) if (all[i][0] === next) nextName = all[i][1];
    var h = '<div class="card"><h2>🌐 ' + langs.length + '개 언어로 보는 핵심 요약 ' + base.length + '문장</h2>' +
      '<p class="desc">같은 요약을 언어별로 봅니다. 하루에 한 언어씩 늘어나고 있어요 — 지금까지 ' + langs.length + '개 언어, 30개 중 ' + langs.length + '번째까지. 언어를 고르면 그 언어의 원문 · 100% 순수 한글 발음 · 한국어 뜻이 나옵니다.</p>' +
      '<div class="tabs" style="padding-bottom:6px">' + langs.map(function (l) {
        return '<button class="tab' + (l[0] === cur ? ' on' : '') + '" data-vlang="' + l[0] + '">' + esc(l[1]) + '</button>';
      }).join('') + '</div></div>';
    h += '<div class="card">' + base.map(function (s, i) {
      var t = (cur === 'en') ? [s[1], s[2]] : tr[cur][i];
      return '<div class="irow" style="grid-template-columns:1fr"><div class="ien">' +
        '<b>' + (i + 1) + '. ' + esc(t[0]) + '</b>' +
        (t[1] ? '<span class="pron">' + stressHtml(t[1]) + '</span>' : '') +
        '<em>' + esc(s[3]) + '</em></div></div>';
    }).join('') + '</div>';
    h += '<p class="note">지금 언어 · ' + esc(name) + (nextName ? ' · 다음 차례는 ' + esc(nextName) : ' · 30개 언어 완료') +
      ' · 소리는 📜 요약문 탭에서 영어(영국식 RP)로 들을 수 있습니다.</p>';
    return h;
  }

  /* ---------------- 바인딩 ---------------- */
  function bindSummary(d) {
    each(app, '[data-say]', function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute('data-say'));
        if (d.id === 'x-femrights' || d.id === 'shakespeare' || isStaged(d.id)) speak(d.quotes[i][0]);
      };
    });
  }
  function bindVocab(d) {
    each(app, '[data-say]', function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute('data-say'));
        var w = d.vocab[i];
        speak(d.id === 'lww' ? w[1] : w[0]);
      };
    });
    each(app, '[data-sayex]', function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute('data-sayex'));
        var w = d.vocab[i];
        if (w[3]) speak(w[3]);
      };
    });
  }
  function bindQuiz(d) {
    each(app, '[data-ox]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-ox'), v = b.getAttribute('data-v');
        state.q[id] = { pick: v, shown: true };
        rerenderSection();
      };
    });
    each(app, '[data-opt]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-opt');
        state.q[id] = { pick: Number(b.getAttribute('data-i')), shown: true };
        rerenderSection();
      };
    });
    each(app, '[data-read]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-read');
        state.q[id] = { shown: true };
        rerenderSection();
      };
    });
    each(app, '[data-blank]', function (inp) {
      inp.oninput = function () {
        var id = inp.getAttribute('data-blank');
        state.q[id] = state.q[id] || {};
        state.q[id].val = inp.value;
      };
    });
    each(app, '[data-check]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-check');
        var inp = app.querySelector('[data-blank="' + id + '"]');
        var val = inp ? inp.value : '';
        var idx = Number(id.replace('bl', ''));
        var answer = d.quiz.blanks[idx][2];
        var ok = String(val).trim().toLowerCase() === String(answer).trim().toLowerCase();
        state.q[id] = { val: val, pick: 'x', ok: ok, shown: true };
        rerenderSection();
      };
    });
  }
  function bindScript(d) {
    var part = null;
    d.script.forEach(function (s) { if (s.part === state.scriptPart) part = s; });
    each(app, '[data-lang]', function (b) {
      b.onclick = function () { state.lang = b.getAttribute('data-lang'); render(true); };
    });
    each(app, '[data-spart]', function (b) {
      b.onclick = function () { stopPlay(); state.scriptPart = Number(b.getAttribute('data-spart')); rerenderSection(); };
    });
    function playSent(i) {
      stopPlay();
      var row = app.querySelector('[data-sent="' + i + '"]');
      each(app, '.sent.playing', function (x) { x.classList.remove('playing'); });
      if (row) row.classList.add('playing');
      speak(part.sents[i][1], function () { if (row) row.classList.remove('playing'); });
    }
    each(app, '[data-playsent]', function (b) {
      b.onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        playSent(Number(b.getAttribute('data-playsent')));
      };
    });
    /* 화면 안내대로 문장 줄을 눌러도 그 문장을 읽어 준다 */
    each(app, '.sent:not(.sect)', function (row) {
      row.onclick = function () { playSent(Number(row.getAttribute('data-sent'))); };
      row.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playSent(Number(row.getAttribute('data-sent'))); }
      };
    });
    var all = app.querySelector('[data-playall]');
    if (all) all.onclick = function () { playFrom(part, 0); };
    var st = app.querySelector('[data-stopall]');
    if (st) st.onclick = function () { stopPlay(); };
  }
  var playToken = 0;
  function stopPlay() {
    playToken++;
    state.playing = false;
    stopSpeak();
  }
  function playFrom(part, i) {
    stopPlay();
    var tok = ++playToken;
    state.playing = true;
    function step(k) {
      if (tok !== playToken || k >= part.sents.length) { state.playing = false; return; }
      if (part.sents[k][4] === 'h') { step(k + 1); return; }
      var row = app.querySelector('[data-sent="' + k + '"]');
      each(app, '.sent.playing', function (x) { x.classList.remove('playing'); });
      if (row) {
        row.classList.add('playing');
        row.style.background = '#eff6ff';
        if (row.scrollIntoView) try { row.scrollIntoView({ block: 'center' }); } catch (e) { }
      }
      speak(part.sents[k][1], function () { if (tok === playToken) step(k + 1); });
    }
    step(i);
  }
  function clearPlaying() {
    each(app, '.sent', function (x) { x.style.background = ''; });
  }

  function rerenderSection() { render(true); }

  /* ---------------- 렌더 ---------------- */
  var renderTok = 0;
  function render(keepScroll) {
    var y = window.scrollY;
    var tok = ++renderTok;
    var c = course();
    if (state.tab === 'script') {
      var hasScript = { staged6: 1, staged4: 1, cs229: 1, shakespeare: 1, staged: 1, 'x-femrights': 1, lww: 1, nz: 1, 'kmwu-bloomberg': 1, 'jensen-senate-hearing': 1, 'bassler-ted': 1, 'x-tarang': 1, 'x-menpresident': 1, 'x-emilyvorta': 1, 'aura': 1, 'dean-withers': 1, 'x-deanwithers': 1 };
      if (!hasScript[c.id] && !isStaged(c.id)) state.tab = 'summary';
    }
    mark();
    if (subEl) subEl.textContent = c.short;
    if (c.id === 'scripts20') {
      stopSpeak();
      app.innerHTML = nav() + '<div id="s20"></div>';
      bindCommon(app);
      if (window.S20) window.S20.mount(document.getElementById('s20'));
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
      return;
    }
    if (window.S20) window.S20.unmount();
    app.innerHTML = nav() + '<div class="card"><p class="desc">불러오는 중…</p></div>';
    (c.id === 'nz' ? Promise.all([load(c.id), loadI18n()]).then(function (a) { return a[0]; }) : load(c.id)).then(function (d) {
      if (tok !== renderTok) return;   /* 그사이 다른 화면으로 바뀌었으면 늦게 온 응답은 버린다 */
      var body = '';
      if (state.tab === 'summary') body = renderSummary(d);
      else if (state.tab === 'vocab') body = renderVocab(d);
      else if (state.tab === 'quiz') body = renderQuiz(d);
      else if (state.tab === 'lang') body = renderLang(d);
      else body = renderScript(d);
      app.innerHTML = nav() + body;
      bindCommon(app);
      var act = app.querySelector('.course.on');
      if (act && act.scrollIntoView) { try { act.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { } }
      /* 언어 탭이 늘어나도 지금 고른 언어가 가로 탭 줄 밖으로 밀리지 않게 가운데로 */
      var ltab = app.querySelector('.tab.on[data-vlang]');
      if (ltab && ltab.scrollIntoView) { try { ltab.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { } }
      if (state.tab === 'summary') bindSummary(d);
      if (state.tab === 'vocab') bindVocab(d);
      if (state.tab === 'quiz') bindQuiz(d);
      if (state.tab === 'script') bindScript(d);
      each(app, '[data-vlang]', function (b) {
        b.onclick = function () { stopSpeak(); state.lang = b.getAttribute('data-vlang'); render(true); };
      });
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    }).catch(function (e) {
      if (tok !== renderTok) return;
      app.innerHTML = nav() + '<div class="card"><h2>자료를 불러오지 못했어요</h2><p class="desc">' + esc(e.message) + '</p>' +
        '<button class="btn" onclick="location.reload()">다시 시도</button></div>';
      bindCommon(app);
    });
  }

  render();
  window.addEventListener('beforeunload', stopSpeak);
})();
