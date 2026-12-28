/* 📺 BBC 공부 — BBC Learning English 강의 전용 학습 페이지
   · data/episodes.json → 🔴 라이브 364편 목록, data/general-episodes.json → 📺 일반 영상 목록(전체 3,598개 중 제작분)
   · data/<파일>.json · data/general/<파일>.json → 회차 데이터(타임라인 가이드·표현·퀴즈·영작문·스크립트), 렌더러 공유
   · MP3: AEnngel/LQ-file plus-audio/video-lectures/audio/en/<hash>.mp3
          (2호 video-lectures와 같은 해시·같은 65개 파일을 그대로 재사용)
   · 타임라인 ‘완료’ 진도와 영작문 답안은 localStorage 에 저장 (브라우저에만, 서버로 보내지 않음) */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var subEl = document.getElementById('epSub');
  var EPISODES = null, GENERAL = null, CUR = null;
  var CACHE = {};
  var state = { kind: 'live', ep: null, lastEp: { live: null, general: null }, _ep: null, tab: 'timeline', scriptPart: 1, q: {}, rate: 1, playing: false, done: {}, write: [], check: {}, savedAt: 0 };
  var RATES = [0.7, 1, 1.25, 1.5];
  var LS = 'bbc-study:v1:';
  var SAY = [];   /* 이번 렌더에서 🔊 버튼이 읽을 문장 목록 */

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
  function stressToken(tok, plain) {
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
      if (!plain && hit != null && hit > 0) idx = Math.min(hit, units.length) - 1;
      else if (!plain && stressCount > 1) idx = 0;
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
  /* 설명·퀴즈 같은 글 안의 [강] 표기 — 사전(STRESS_AT)을 쓰지 않고 [강] 자리 그대로(오답 선택지처럼 일부러 틀린 강세 표시용) */
  function stressHtmlPlain(s) {
    return esc(String(s == null ? '' : s)).replace(/[^\s<>\[\]&()（）]*(?:\[(?:강·장|[강장])\][^\s<>\[\]&()（）]*)+/g, function (tok) { return stressToken(tok, true); });
  }
  function mdInline(s) {
    return stressHtmlPlain(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  /* 강의 자막의 알아듣지 못한 부분 표시 — 글자 대신 회색 배지로 보여 준다 */
  function scriptText(s) {
    return esc(s).replace(/\[INAUDIBLE\]|\[들리지 않음\]/g, '<span class="inaud">안 들림</span>');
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


  /* ---------------- localStorage ---------------- */
  function lsGet(k, fb) {
    try { var v = localStorage.getItem(k); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
  function uiKey() { return LS + 'ui'; }
  function doneKey(id) { return LS + 'done:' + id; }
  function writeKey(id) { return LS + 'writing:' + id; }
  function saveUi() {
    state.lastEp[state.kind] = state.ep;
    lsSet(uiKey(), { kind: state.kind, ep: state.ep, epLive: state.lastEp.live, epGeneral: state.lastEp.general, tab: state.tab });
  }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(ms) {
    var d = new Date(Number(ms) || Date.now());
    return p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes());
  }

  /* ---------------- 데이터 ---------------- */
  function epList(kind) {
    var src = (kind || state.kind) === 'general' ? GENERAL : EPISODES;
    return (src && src.episodes) ? src.episodes : [];
  }
  function findEp(kind, id) {
    var list = epList(kind);
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function epMeta(id) {
    var want = id || state.ep;
    return findEp(state.kind, want) || findEp(state.kind === 'general' ? 'live' : 'general', want) || epList()[0] || null;
  }
  function loadEp(id) {
    if (CACHE[id]) return Promise.resolve(CACHE[id]);
    var meta = epMeta(id);
    var file = meta && meta.file ? meta.file : ('data/' + id + '.json');
    return fetch(file, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { CACHE[id] = j; return j; });
  }
  function writeCount(d) {
    var W = d && d.writing;
    return (W && W.slots && W.slots.length) ? W.slots.length : 10;
  }
  function ensureState(d) {
    if (state._ep === d.id) return;
    state._ep = d.id;
    var dn = lsGet(doneKey(d.id), []);
    state.done = {};
    if (Array.isArray(dn)) dn.forEach(function (n) { state.done[n] = 1; });
    var wr = lsGet(writeKey(d.id), null);
    var total = writeCount(d);
    state.write = [];
    for (var i = 0; i < total; i++) state.write[i] = (wr && wr.sentences && wr.sentences[i] != null) ? String(wr.sentences[i]) : '';
    state.check = {};
    if (wr && wr.checks) { for (var k in wr.checks) { if (wr.checks[k]) state.check[k] = 1; } }
    state.savedAt = (wr && wr.updated) || 0;
  }

  /* ---------------- 공통 UI ---------------- */
  function each(root, sel, fn) {
    Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn);
  }
  function sayBtn(text, label) {
    if (!text) return '';
    var i = SAY.length;
    SAY.push(text);
    return '<button type="button" class="btn sm" data-say="' + i + '">' + (label || '🔊') + '</button>';
  }
  function rateBar() {
    return '<div class="row" style="margin:4px 0 8px"><span class="meta">배속</span>' +
      RATES.map(function (r) {
        return '<button type="button" class="btn sm' + (state.rate === r ? ' on' : '') + '" data-rate="' + r + '">' + r + 'x</button>';
      }).join('') + '</div>';
  }
  function navBar() {
    var list = epList();
    var kinds = [
      ['live', '🔴 라이브 ' + epList('live').length],
      ['general', '📺 일반 ' + epList('general').length]
    ];
    var kindBar = '<div class="tabs">' + kinds.map(function (k) {
      return '<button type="button" class="tab' + (k[0] === state.kind ? ' on' : '') + '" data-kind="' + k[0] + '">' + k[1] + '</button>';
    }).join('') + '</div>';
    var meta = epMeta();
    var eps = list.map(function (e) {
      return '<button type="button" class="course' + (e.id === state.ep ? ' on' : '') + '" data-ep="' + esc(e.id) + '">' +
        '<span class="ico">' + (e.ico || '📺') + '</span><span><b>' + esc(e.short) + '</b><span>' + esc(e.sub) + '</span></span></button>';
    }).join('');
    var vc = CUR ? (CUR.vocab ? CUR.vocab.length : '') : (meta && meta.vocab != null ? meta.vocab : '');
    var qc = CUR ? (CUR.answers ? CUR.answers.length : '') : (meta && meta.quiz != null ? meta.quiz : '');
    var sc = CUR ? totalSents(CUR) : (meta && meta.sentences != null ? meta.sentences : '');
    var tabs = [
      ['timeline', '🗺️ 타임라인 가이드'],
      ['vocab', '🔤 표현 ' + vc],
      ['quiz', '✅ 워크시트 퀴즈 ' + qc],
      ['writing', '✍️ 영작문 연습'],
      ['script', '📜 스크립트 ' + sc]
    ];
    return kindBar + '<div class="courses">' + eps + '</div><div class="tabs">' + tabs.map(function (t) {
      return '<button type="button" class="tab' + (t[0] === state.tab ? ' on' : '') + '" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }
  function bindCommon(root) {
    each(root, '[data-kind]', function (b) {
      b.onclick = function () {
        var kind = b.getAttribute('data-kind');
        if (kind === state.kind || !epList(kind).length) return;
        stopPlay(); stopSpeak();
        state.lastEp[state.kind] = state.ep;
        state.kind = kind;
        var last = state.lastEp[kind];
        state.ep = findEp(kind, last) ? last : epList(kind)[0].id;
        state._ep = null; state.q = {}; state.scriptPart = 1; state.tab = 'timeline';
        saveUi(); render();
      };
    });
    each(root, '[data-ep]', function (b) {
      b.onclick = function () {
        stopPlay(); stopSpeak();
        state.ep = b.getAttribute('data-ep');
        state._ep = null; state.q = {}; state.scriptPart = 1; state.tab = 'timeline';
        saveUi(); render();
      };
    });
    each(root, '[data-tab]', function (b) {
      b.onclick = function () {
        stopPlay(); stopSpeak();
        state.tab = b.getAttribute('data-tab');
        saveUi(); render();
      };
    });
    each(root, '[data-rate]', function (b) {
      b.onclick = function () { state.rate = Number(b.getAttribute('data-rate')); render(true); };
    });
    each(root, '[data-say]', function (b) {
      b.onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        speak(SAY[Number(b.getAttribute('data-say'))]);
      };
    });
  }
  function mark() {
    var meta = epMeta();
    var tabName = { timeline: '타임라인 가이드', vocab: '표현', quiz: '확인 퀴즈', writing: '영작문 연습', script: '스크립트' }[state.tab] || '';
    var partName = '';
    if (state.tab === 'script' && CUR && CUR.script) {
      CUR.script.forEach(function (s) { if (s.part === state.scriptPart) partName = s.tab || ''; });
    }
    /* 공통 📝 메모 모듈(fixnotes.js)이 페이지 이름 'BBC 공부'를 앞에 붙이므로
       여기서는 회차 · 탭(스크립트는 지금 보는 파트까지)만 적는다 — 영상·강의 화면과 같은 형식. */
    window.__lqMemoLoc = [((meta && meta.short) || ''), tabName, partName].filter(Boolean).join(' · ');
  }

  /* ---------------- 1) 타임라인 학습 가이드 ---------------- */
  function progHtml(d) {
    var total = d.timeline.length, n = 0;
    d.timeline.forEach(function (t) { if (state.done[t.no]) n += 1; });
    var pct = total ? Math.round(n * 100 / total) : 0;
    return '<div class="prog"><span class="meta">공부 진도</span><div class="progbar"><i style="width:' + pct + '%"></i></div>' +
      '<span class="pnum" id="prognum">' + n + ' / ' + total + ' 구간</span></div>';
  }
  function cmpSide(x) {
    return '<div class="cmp-side"><div class="ce"><span>' + esc(x.en) + '</span>' + sayBtn(x.en, '🔊') + '</div>' +
      '<div class="cp">' + stressHtml(x.pron) + '</div><div class="ck">' + esc(x.ko) + '</div><p>' + mdInline(x.detail) + '</p></div>';
  }
  function renderCompare(c) {
    return '<div class="cmp"><div class="cmp-t">⚖️ ' + esc(c.title) + '</div>' +
      '<div class="cmp-grid">' + cmpSide(c.a) + '<div class="vs">VS</div>' + cmpSide(c.b) + '</div>' +
      '<p class="cmp-tip"><b>한 줄 정리</b> · ' + mdInline(c.vs) + '</p></div>';
  }
  function renderEx(e, i) {
    return '<div class="ex"><div class="exhead"><span class="exlabel">예문' + (e.no ? ' ' + e.no : '') + '</span>' + sayBtn(e.en, '🔊 듣기') + '</div>' +
      '<div class="exen">' + esc(e.en) + '</div>' +
      '<div class="expron">' + stressHtml(e.pron) + '</div>' +
      '<div class="exko">' + esc(e.ko) + '</div>' +
      (e.note ? '<div class="exnote">💡 ' + mdInline(e.note) + '</div>' : '') + '</div>';
  }
  function renderCheck(t) {
    var c = t.check;
    if (!c) return '';
    var st = state.q['mc' + t.no] || {};
    var opts = c.opts.map(function (o, oi) {
      var cls = 'opt';
      if (st.pick != null) {
        if (oi === c.ans) cls += ' ok';
        else if (oi === st.pick) cls += ' no';
      }
      return '<button type="button" class="' + cls + '" data-mc="' + t.no + '" data-mcopt="' + oi + '">' + stressHtmlPlain(o) + '</button>';
    }).join('');
    var lead = '';
    if (st.pick == null) lead = '';
    else if (st.pick === c.ans) lead = '정답 ✓ ';
    else lead = '아쉬워요! 정답은 <b>' + stressHtmlPlain(c.opts[c.ans]) + '</b>. ';
    return '<div class="mini"><div class="mini-h">🎯 미니 체크</div><div class="mini-q">' + mdInline(c.q) + '</div>' +
      '<div class="opts">' + opts + '</div>' +
      '<div class="ansbox' + (st.pick != null ? ' show' : '') + '"><b>해설</b> ' + lead + mdInline(c.why) + '</div></div>';
  }
  function renderSection(t) {
    var isDone = !!state.done[t.no];
    var h = '<section class="card gsec' + (isDone ? ' is-done' : '') + '" id="tl-' + t.no + '">' +
      '<div class="ghead"><span class="gtime">' + esc(t.time) + '</span>' +
      '<div class="gttl"><b>' + t.ico + ' ' + esc(t.title) + '</b>' +
      '<div class="gsub">' + esc(t.range) + ' · ' + esc(t.minutes) + ' · ' + esc(t.chip) + '</div></div>' +
      '<label class="donebtn"><input type="checkbox" data-done="' + t.no + '"' + (isDone ? ' checked' : '') + '> 완료</label></div>';
    if (t.goal) h += '<p class="goal"><span class="gtag">목표</span>' + mdInline(t.goal) + '</p>';
    if (t.coach) h += '<div class="coach">🧑‍🏫 <b>선생님 한마디</b> · ' + mdInline(t.coach) + '</div>';
    if (t.teach && t.teach.length) {
      h += '<div class="teach">' + t.teach.map(function (p) { return '<p>' + mdInline(p) + '</p>'; }).join('') + '</div>';
    }
    if (t.words && t.words.length) {
      h += '<div class="wgrid">' + t.words.map(function (w) {
        return '<div class="wrow"><div class="wmain"><span class="we">' + esc(w.en) + '</span> <span class="wp">' + stressHtml(w.pron) + '</span>' +
          '<span class="wk">' + esc(w.ko) + '</span></div>' + sayBtn(w.en, '🔊') + '</div>';
      }).join('') + '</div>';
    }
    if (t.compares && t.compares.length) {
      t.compares.forEach(function (c) { h += renderCompare(c); });
    }
    if (t.examples && t.examples.length) {
      h += t.examples.map(renderEx).join('');
    }
    h += renderCheck(t);
    if (t.no === 9 || t.cta) {
      h += '<div class="row" style="margin-top:10px"><button type="button" class="btn primary" data-tab="writing">' +
        esc(t.cta || '✍️ 영작문 연습 탭으로 가서 10문장 쓰기 →') + '</button></div>';
    }
    h += '</section>';
    return h;
  }
  function renderTimeline(d) {
    var h = '';
    h += '<div class="card"><h2>' + esc(d.title) + '</h2>' +
      '<p class="meta">' + esc(d.sub) + '</p>' +
      '<div class="map" style="margin-top:8px">' + d.info.map(function (r) {
        return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
      }).join('') + '</div>' +
      '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p>' +
      progHtml(d) + '</div>';

    h += '<div class="card"><h2>🗺️ 과외선생님 타임라인 — ' + d.timeline.length + '구간</h2>' +
      '<p class="desc">영상 챕터 그대로 ' + d.timeline.length + '개 구간으로 나눴어요. 구간을 누르면 그곳으로 이동하고, 공부를 마치면 구간 오른쪽 ‘완료’를 눌러 표시하세요. 진도는 이 기기에 저장돼요.</p>' +
      '<div class="road">' + d.timeline.map(function (t) {
        var head = String(t.title || '').split(' — ')[0];
        return '<button type="button" class="robtn' + (state.done[t.no] ? ' done' : '') + '" data-jump="' + t.no + '">' +
          '<span class="rt">' + esc(t.time) + ' · ' + esc(t.chip) + '</span>' +
          '<b>' + t.ico + ' ' + esc(head === 'Quiz' ? t.chip : head) + '</b></button>';
      }).join('') + '</div></div>';

    if (d.howto && d.howto.length) {
      h += '<div class="card"><h2>📖 이 페이지로 공부하는 순서</h2>' + d.howto.map(function (s) {
        return '<div class="blk"><b>' + esc(s[0]) + '. ' + esc(s[1]) + '</b><p>' + mdInline(s[2]) + '</p></div>';
      }).join('') + '</div>';
    }

    d.timeline.forEach(function (t) { h += renderSection(t); });

    h += '<p class="note">' + esc(d.note) + ' · <a href="' + esc(d.source) + '" target="_blank" rel="noopener">' + esc(d.source_label || '원본 영상 열기') + ' ↗</a></p>';
    return h;
  }
  function bindTimeline(d) {
    each(app, '[data-jump]', function (b) {
      b.onclick = function () {
        var no = Number(b.getAttribute('data-jump'));
        var el = document.getElementById('tl-' + no);
        if (el && el.scrollIntoView) {
          try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { el.scrollIntoView(); }
        }
      };
    });
    each(app, '[data-done]', function (inp) {
      inp.onchange = function () {
        var no = Number(inp.getAttribute('data-done'));
        if (inp.checked) state.done[no] = 1; else delete state.done[no];
        var list = Object.keys(state.done).map(Number).sort(function (a, b) { return a - b; });
        lsSet(doneKey(d.id), list);
        render(true);
      };
    });
    each(app, '[data-mc]', function (b) {
      b.onclick = function () {
        var no = Number(b.getAttribute('data-mc'));
        state.q['mc' + no] = { pick: Number(b.getAttribute('data-mcopt')), shown: true };
        render(true);
      };
    });
  }

  /* ---------------- 2) 표현 ---------------- */
  function renderVocab(d) {
    var h = '<div class="card"><h2>주요 표현 ' + d.vocab.length + (d.vocab_sub ? ' — ' + esc(d.vocab_sub) : '') + '</h2>' +
      '<p class="desc">한국어 발음은 100% 순수 한글 · 영국식 RP 기준이에요. 강세는 <span class="pron-stress">보라색 밑줄</span>, 🔊 를 누르면 저장된 영국식 여성 MP3(없으면 기기 음성)로 읽어 줘요.</p>' +
      rateBar() + '</div>';
    h += d.vocab.map(function (w) {
      var en = w[0], pron = w[1], mean = w[2], ex = w[3] || '', exKo = w[4] || '';
      return '<div class="word"><div class="row" style="justify-content:space-between"><div class="en">' + esc(en) + '</div>' + sayBtn(en, '🔊') + '</div>' +
        '<div class="pron">' + stressHtml(pron) + '</div><div class="mean">' + mdInline(mean) + '</div>' +
        (ex ? '<div class="ex">' + esc(ex) + (exKo ? '<em>' + esc(exKo) + '</em>' : '') +
          '<div class="acts">' + sayBtn(ex, '🔊 예문') + '</div></div>' : '') + '</div>';
    }).join('');
    return h;
  }

  /* ---------------- 3) 워크시트 퀴즈 ---------------- */
  function normAns(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim()
      .replace(/^to\s+/, '').replace(/[.!?]+$/, '').trim();
  }
  function quizStats(d) {
    var answered = 0, ok = 0;
    (d.quiz.ox || []).forEach(function (q, i) {
      var st = state.q['ox' + i];
      if (st && st.pick) { answered += 1; if (st.pick === q[1]) ok += 1; }
    });
    (d.quiz.blanks || []).forEach(function (q, i) {
      var st = state.q['bl' + i];
      if (st && st.pick) { answered += 1; if (st.ok) ok += 1; }
    });
    (d.quiz.choice || []).forEach(function (q, i) {
      var st = state.q['ch' + i];
      if (st && st.pick != null) { answered += 1; if (st.pick === q[2]) ok += 1; }
    });
    return { answered: answered, ok: ok, total: d.answers ? d.answers.length : 0 };
  }
  function qcard(id, num, qText, body, ansHtml, shown) {
    return '<div class="q" data-qid="' + id + '"><div class="qn">' + num + '</div>' +
      '<div class="qt">' + mdInline(qText) + '</div>' + body +
      '<div class="ansbox' + (shown ? ' show' : '') + '"><b>해설</b> ' + ansHtml + '</div></div>';
  }
  function renderQuiz(d) {
    var qz = d.quiz, h = '';
    var st0 = quizStats(d);
    var oxN = (qz.ox || []).length, blN = (qz.blanks || []).length;
    h += '<div class="card"><h2>✅ 워크시트 확인 퀴즈 ' + st0.total + '</h2>' +
      '<p class="desc">' + esc(d.quiz_intro || ('공식 워크시트 6문항(예시 1 + 본문 5)을 포함한 ' + st0.total + '문항이에요. 답을 고르면 바로 채점되고 해설이 붙어요. 틀려도 괜찮아요 — 해설을 한 번 읽고 넘어가세요.')) + '</p>' +
      '<p class="score" id="qscore">푼 문항 ' + st0.answered + ' / ' + st0.total + ' · 정답 ' + st0.ok + '개</p></div>';

    if (oxN) {
      h += '<div class="card"><h2>O / X <span class="chip">1–' + oxN + '</span></h2>' + qz.ox.map(function (q, i) {
        var id = 'ox' + i, st = state.q[id] || {}, shown = !!st.pick;
        var body = '<div class="row">' +
          '<button type="button" class="btn sm' + (st.pick === 'O' ? (st.pick === q[1] ? ' ok' : ' no') : '') + '" data-ox="' + id + '" data-v="O">O</button>' +
          '<button type="button" class="btn sm' + (st.pick === 'X' ? (st.pick === q[1] ? ' ok' : ' no') : '') + '" data-ox="' + id + '" data-v="X">X</button>' +
          (shown ? '<span class="chip' + (st.pick === q[1] ? '' : ' warn') + '">' + (st.pick === q[1] ? '정답' : '정답은 ' + esc(q[1])) + '</span>' : '') +
          '</div>';
        return qcard(id, i + 1, q[0], body, stressHtmlPlain(q[2] || ''), shown);
      }).join('') + '</div>';
    }

    if (blN) {
      h += '<div class="card"><h2>빈칸 채우기 <span class="chip">' + (oxN + 1) + '–' + (oxN + blN) + '</span></h2>' +
        '<p class="desc">' + esc(d.blanks_intro || '대소문자·마침표는 채점에 영향을 주지 않아요. Enter를 눌러도 확인돼요.') + '</p>' +
        qz.blanks.map(function (q, i) {
          var id = 'bl' + i, st = state.q[id] || {}, shown = !!st.pick;
          var body = '<div class="row">' +
            '<input type="text" data-blank="' + id + '" value="' + esc(st.val || '') + '" placeholder="' + esc(String(q[1] || '').replace(/\[강\]/g, '')) + '" autocomplete="off" autocapitalize="off" spellcheck="false">' +
            '<button type="button" class="btn sm primary" data-check="' + id + '">확인</button>' +
            (shown ? '<span class="chip' + (st.ok ? '' : ' warn') + '">' + (st.ok ? '정답' : '다시') + '</span>' : '') +
            '</div>';
          var ansText = (d.answers && d.answers[oxN + i]) ? d.answers[oxN + i][2] : q[2];
          return qcard(id, oxN + i + 1, q[0], body, stressHtmlPlain(ansText), shown);
        }).join('') + '</div>';
    }

    if ((qz.choice || []).length) {
      var start = oxN + blN;
      h += '<div class="card"><h2>4지선다 <span class="chip">' + (start + 1) + '–' + (start + qz.choice.length) + '</span></h2>' + qz.choice.map(function (q, i) {
        var id = 'ch' + i, st = state.q[id] || {}, shown = st.pick != null;
        var body = '<div class="opts">' + q[1].map(function (o, oi) {
          var cls = 'opt';
          if (shown) {
            if (oi === q[2]) cls += ' ok';
            else if (oi === st.pick) cls += ' no';
          }
          return '<button type="button" class="' + cls + '" data-opt="' + id + '" data-i="' + oi + '">' + stressHtmlPlain(o) + '</button>';
        }).join('') + '</div>';
        return qcard(id, start + i + 1, q[0], body, stressHtmlPlain(q[3] || ''), shown);
      }).join('') + '</div>';
    }

    if (d.answers && d.answers.length) {
      h += '<details class="part"><summary><b>정답 · 해설 전체 보기</b><span class="t">' + d.answers.length + '문항</span></summary>' +
        '<div class="pbody"><div class="map">' + d.answers.map(function (a) {
          return '<div class="mapline"><div><b>' + esc(a[0]) + '</b><span>' + stressHtmlPlain(a[1]) + '</span></div><div><span>' + mdInline(a[2]) + '</span></div></div>';
        }).join('') + '</div></div></details>';
    }
    return h;
  }
  function bindQuiz(d) {
    each(app, '[data-ox]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-ox');
        state.q[id] = { pick: b.getAttribute('data-v'), shown: true };
        render(true);
      };
    });
    each(app, '[data-opt]', function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-opt');
        state.q[id] = { pick: Number(b.getAttribute('data-i')), shown: true };
        render(true);
      };
    });
    function doCheck(id) {
      var inp = app.querySelector('[data-blank="' + id + '"]');
      var val = inp ? inp.value : (state.q[id] && state.q[id].val) || '';
      var idx = Number(id.replace('bl', ''));
      var answer = d.quiz.blanks[idx][2];
      var ok = normAns(val) === normAns(answer);
      state.q[id] = { val: val, pick: 'x', ok: ok, shown: true };
      render(true);
    }
    each(app, '[data-blank]', function (inp) {
      var id = inp.getAttribute('data-blank');
      inp.oninput = function () {
        state.q[id] = state.q[id] || {};
        state.q[id].val = inp.value;
      };
      inp.onkeydown = function (e) {
        if (e.key === 'Enter') { e.preventDefault(); doCheck(id); }
      };
    });
    each(app, '[data-check]', function (b) {
      b.onclick = function () { doCheck(b.getAttribute('data-check')); };
    });
  }

  /* ---------------- 4) 영작문 연습 ---------------- */
  var VERB_RE = {
    'scoff': /\bscoff(?:s|ed|ing)?\b/i,
    'nibble': /\bnibbl(?:e|es|ed|ing)\b/i,
    'sip': /\bsip(?:s|ped|ping)?\b/i,
    'down': /\bdown(?:s|ed|ing)?\b/i,
    'tiptoe': /\btipto(?:e|es|ed|eing|ing)\b/i,
    'limp': /\blimp(?:s|ed|ing)?\b/i,
    'stomp': /\bstomp(?:s|ed|ing)?\b/i,
    'stagger': /\bstagger(?:s|ed|ing)?\b/i,
    'mumble': /\bmumbl(?:e|es|ed|ing)\b/i,
    'moan': /\bmoan(?:s|ed|ing)?\b/i,
    'whisper': /\bwhisper(?:s|ed|ing)?\b/i,
    'waffle on': /\bwaffl(?:e|es|ed|ing)\b/i
  };
  function usesVerb(text, verb, info) {
    var re = null;
    if (info && info.re) { try { re = new RegExp(info.re, 'i'); } catch (e) { re = null; } }
    if (!re) re = VERB_RE[verb];
    return re ? re.test(text) : false;
  }
  function usedVerbIdx(W, text) {
    var out = [];
    W.verb_info.forEach(function (v, i) { if (usesVerb(text, v.en, v)) out.push(i); });
    return out;
  }
  function buildCopyText(d) {
    var W = d.writing;
    var slots = (W.slots && W.slots.length) ? W.slots : null;
    var total = writeCount(d);
    var lines = [], filled = 0, allText = '';
    for (var i = 0; i < total; i++) {
      var t = String(state.write[i] || '').trim();
      if (!t) continue;
      filled += 1;
      allText += ' ' + t;
      lines.push(slots ? ((i + 1) + '. ' + slots[i].label + ': ' + t) : ((i + 1) + '. ' + t));
    }
    if (!lines.length) return '';
    var used = usedVerbIdx(W, allText);
    var left = [];
    W.verb_info.forEach(function (v, i) { if (used.indexOf(i) < 0) left.push(v.en); });
    var usedNames = used.map(function (i) { return W.verb_info[i].en; });
    if (slots) {
      var ckDone = 0, ckLeft = [];
      (W.checklist || []).forEach(function (lab, i) {
        if (state.check[i]) ckDone += 1; else ckLeft.push(lab);
      });
      return '📺 BBC 공부 · ' + d.title + '\n' +
        (W.copy_title || '영작문 첨삭 부탁해요!') + '\n\n' +
        lines.join('\n') + '\n\n' +
        '— 작성한 단계 ' + filled + '/' + total +
        '\n— 체크리스트 ' + ckDone + '/' + (W.checklist ? W.checklist.length : 0) +
        (ckLeft.length ? ' · 아직: ' + ckLeft.join(', ') : ' · 7단계 모두 포함!') +
        (usedNames.length ? '\n— 쓴 표현: ' + usedNames.join(', ') : '') +
        '\n— 7단계 구조: ' + (W.checklist || []).join(' | ');
    }
    return '📺 BBC 공부 · ' + d.title + '\n' +
      '영작문 첨삭 부탁해요! (공식 워크시트 Writing practice — 12개 동사로 10문장)\n\n' +
      lines.join('\n') + '\n\n' +
      '— 쓴 문장 ' + filled + '/10' +
      (left.length ? ' · 아직 안 쓴 동사: ' + left.join(', ') : ' · 12개 동사 모두 사용!') + '\n' +
      (usedNames.length ? '— 쓴 동사: ' + usedNames.join(', ') + '\n' : '') +
      '— 동사 목록: ' + W.verbs.join(', ');
  }
  function renderWriting(d) {
    var W = d.writing, h = '';
    if (!W) return '<div class="card"><p class="desc">이 회차에는 영작문 연습이 아직 없어요.</p></div>';
    var slots = (W.slots && W.slots.length) ? W.slots : null;
    var total = writeCount(d);
    h += '<div class="card"><h2>' + esc(W.title) + '</h2>' +
      '<p class="meta">' + esc(W.source) + '</p>' +
      '<div class="mission"><div class="men">“' + esc(W.mission_en) + '”</div><div class="mko">' + esc(W.mission_ko) + '</div></div>' +
      '<h3 style="font-size:.84rem;margin:8px 0 4px;color:var(--brand)">' + esc(W.chips_title || ('동사 상자 — ' + W.verb_info.length + '개 동사')) + '</h3>' +
      '<div class="vchips">' + W.verb_info.map(function (v, i) {
        return '<span class="vchip" data-vchip="' + i + '"><b>' + esc(v.en) + '</b><span class="vp">' + stressHtml(v.pron) + '</span>' +
          '<span class="vk">' + esc(v.ko) + '</span>' + sayBtn(v.en, '🔊') + '</span>';
      }).join('') + '</div>' +
      '<p class="wsum" id="vused"></p>' +
      renderEx(W.example, 0) + '</div>';

    h += '<div class="card"><h2>' + esc(W.slot_title || '📝 내 문장 10개 쓰기') + '</h2>' +
      '<p class="desc">' + esc(W.slot_desc || '칸은 자동 저장돼요. 10문장을 다 쓰면 ‘📋 뽀글이에게 첨삭 요청용 복사’를 눌러 채팅에 붙여넣어 보내세요.') + '</p>';
    if (slots) {
      h += '<div style="margin:2px 0 10px">' +
        '<h3 style="font-size:.84rem;margin:8px 0 4px;color:var(--brand)">' + esc(W.checklist_title || '✅ 체크리스트') + '</h3>' +
        (W.checklist || []).map(function (lab, i) {
          var ck = !!state.check[i];
          return '<label style="display:flex;align-items:center;gap:6px;padding:4px 0;font-size:.82rem;font-weight:700;color:' + (ck ? '#15803d' : 'var(--ink2)') + ';cursor:pointer">' +
            '<input type="checkbox" data-ck="' + i + '"' + (ck ? ' checked' : '') + ' style="accent-color:#0f766e;width:16px;height:16px">' +
            '<span>' + esc(lab) + '</span><span style="font-weight:600;color:var(--ink3);font-size:.74rem">· ' + esc(slots[i] ? slots[i].ko : '') + '</span></label>';
        }).join('') +
        '</div>';
    }
    for (var i = 0; i < total; i++) {
      var v = state.write[i] || '';
      if (slots) {
        h += '<div class="wline' + (v.trim() ? ' filled' : '') + '" data-wline="' + i + '" style="flex-direction:column;gap:3px;align-items:stretch">' +
          '<div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap">' +
          '<span class="wno" style="width:auto;padding:0 7px;height:22px;margin-top:0">' + (i + 1) + '</span>' +
          '<b style="font-size:.82rem;color:var(--brand)">' + esc(slots[i].label) + '</b>' +
          '<span style="font-size:.74rem;color:var(--ink3);font-weight:700">' + esc(slots[i].ko) + '</span></div>' +
          '<div style="font-size:.72rem;color:var(--ink3);line-height:1.5">' + esc(slots[i].hint) + '</div>' +
          '<textarea data-w="' + i + '" rows="2" placeholder="' + esc(W.placeholder) + '">' + esc(v) + '</textarea></div>';
      } else {
        h += '<div class="wline' + (v.trim() ? ' filled' : '') + '" data-wline="' + i + '">' +
          '<span class="wno">' + (i + 1) + '</span>' +
          '<textarea data-w="' + i + '" rows="2" placeholder="' + esc(W.placeholder) + '">' + esc(v) + '</textarea></div>';
      }
    }
    h += '<div class="wtools">' +
      '<button type="button" class="btn primary" id="btnCopy">📋 뽀글이에게 첨삭 요청용 복사</button>' +
      '<button type="button" class="btn" id="btnSave">💾 저장</button>' +
      '<button type="button" class="btn" id="btnClear">🗑 비우기</button>' +
      '<span class="wcount" id="wcount"></span></div>' +
      '<p class="wsum" id="wsave"></p><p class="wsum" id="copymsg"></p>' +
      '<textarea id="copypreview" readonly style="display:none" aria-label="첨삭 요청용 복사 내용"></textarea>' +
      '<details class="part" style="margin-top:10px"><summary><b>💡 영작 팁 ' + (W.steps || []).length + '단계</b><span class="t">' + (W.steps ? W.steps.length : 0) + '단계</span></summary><div class="pbody">' +
      (W.steps || []).map(function (s) {
        return '<div class="blk"><b>' + esc(s[0]) + '. ' + esc(s[1]) + '</b><p>' + mdInline(s[2]) + '</p></div>';
      }).join('') +
      ((W.tips && W.tips.length) ? '<ul class="tips">' + W.tips.map(function (tp) { return '<li>' + stressHtmlPlain(tp) + '</li>'; }).join('') + '</ul>' : '') +
      '</div></details></div>';
    return h;
  }
  function bindWriting(d) {
    var W = d.writing;
    if (!W) return;
    var slots = (W.slots && W.slots.length) ? W.slots : null;
    var total = writeCount(d);
    function allText() {
      var out = '';
      state.write.forEach(function (s) { out += ' ' + (s || ''); });
      return out;
    }
    function refreshMeta() {
      var filled = 0;
      state.write.forEach(function (s) { if (String(s || '').trim()) filled += 1; });
      var used = usedVerbIdx(W, allText());
      var wc = document.getElementById('wcount');
      if (wc) wc.textContent = slots ? ('작성 ' + filled + '/' + total + '단계') : ('작성 ' + filled + '/10문장');
      var vu = document.getElementById('vused');
      if (vu) vu.textContent = (W.used_label || '쓴 동사(참고)') + ' ' + used.length + '/' + W.verb_info.length + (used.length ? ' · ' + used.map(function (i) { return W.verb_info[i].en; }).join(', ') : '');
      each(app, '[data-vchip]', function (chip) {
        var i = Number(chip.getAttribute('data-vchip'));
        chip.classList.toggle('used', used.indexOf(i) >= 0);
      });
      var ws = document.getElementById('wsave');
      if (ws) ws.textContent = state.savedAt ? ('마지막 저장 · ' + stamp(state.savedAt)) : '아직 저장 안 됨 — 문장을 쓰면 자동 저장돼요.';
    }
    function persist(manual) {
      state.savedAt = Date.now();
      var ok = lsSet(writeKey(d.id), { sentences: state.write.slice(0, total), checks: state.check, updated: state.savedAt });
      refreshMeta();
      if (manual) {
        var ws = document.getElementById('wsave');
        if (ws) ws.textContent = ok ? ('💾 저장했어요 · ' + stamp(state.savedAt)) : '저장에 실패했어요(브라우저 저장 공간 확인)';
      }
    }
    var saveTimer = null;
    each(app, '[data-w]', function (ta) {
      var i = Number(ta.getAttribute('data-w'));
      ta.value = state.write[i] || '';
      ta.oninput = function () {
        state.write[i] = ta.value;
        var line = app.querySelector('[data-wline="' + i + '"]');
        if (line) line.classList.toggle('filled', !!ta.value.trim());
        refreshMeta();
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = setTimeout(function () { persist(false); }, 500);
      };
    });
    each(app, '[data-ck]', function (inp) {
      inp.onchange = function () {
        var i = Number(inp.getAttribute('data-ck'));
        if (inp.checked) state.check[i] = 1; else delete state.check[i];
        if (saveTimer) clearTimeout(saveTimer);
        persist(false);
        render(true);
      };
    });
    var bs = document.getElementById('btnSave');
    if (bs) bs.onclick = function () { if (saveTimer) clearTimeout(saveTimer); persist(true); };
    var bc = document.getElementById('btnClear');
    if (bc) bc.onclick = function () {
      if (!confirm(slots ? '작성한 ' + total + '칸을 모두 비울까요? 되돌릴 수 없어요.' : '작성한 영작문 10칸을 모두 비울까요? 되돌릴 수 없어요.')) return;
      if (saveTimer) clearTimeout(saveTimer);
      state.write = []; for (var ci = 0; ci < total; ci++) state.write[ci] = '';
      state.check = {};
      persist(true);
      render(true);
    };
    var bcp = document.getElementById('btnCopy');
    if (bcp) bcp.onclick = function () {
      var text = buildCopyText(d);
      var msg = document.getElementById('copymsg');
      var pv = document.getElementById('copypreview');
      if (!text) {
        if (msg) msg.textContent = '✏️ 먼저 문장을 한 개 이상 써 주세요!';
        return;
      }
      if (pv) { pv.value = text; pv.style.display = 'block'; }
      function done(ok) {
        if (!msg) return;
        msg.innerHTML = ok
          ? '✅ 복사했어요! 채팅에 붙여넣어 보내 주세요. (안 되면 아래 복사용 내용을 길게 눌러 직접 복사)'
          : '⚠️ 자동 복사가 막혔어요 — 아래 복사용 내용을 길게 눌러 직접 복사해 주세요.';
      }
      function legacy() {
        var ok = false;
        try {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '0'; ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.focus(); ta.select();
          ok = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        return ok;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacy()); });
      } else {
        done(legacy());
      }
    };
    refreshMeta();
  }

  /* ---------------- 5) 스크립트 ---------------- */
  function totalSents(d) {
    var n = 0;
    (d.script || []).forEach(function (s) { s.sents.forEach(function (x) { if (x[4] !== 'h') n += 1; }); });
    return n;
  }
  function renderScript(d) {
    var part = null;
    d.script.forEach(function (s) { if (s.part === state.scriptPart) part = s; });
    if (!part) part = d.script[0];
    var h = '<div class="card"><h2>' + esc(d.script_title || 'BBC 강의 핵심 문장') + ' · ' + totalSents(d) + '문장</h2>' +
      '<p class="desc">' + esc(d.script_desc || '문장마다 영어 원문 · 영국식 RP 한국어 발음 · 한국어 뜻이 있어요. 문장을 누르면 그 문장을 읽어 줘요(저장된 MP3 우선, 없는 문장은 기기 음성).') + '</p>' +
      '<div class="tabs" style="padding-bottom:4px">' + d.script.map(function (s) {
        var n = s.sents.filter(function (x) { return x[4] !== 'h'; }).length;
        return '<button type="button" class="tab' + (s.part === part.part ? ' on' : '') + '" data-spart="' + s.part + '">' + esc(s.tab) + ' · ' + n + '</button>';
      }).join('') + '</div>' + rateBar() +
      '<div class="row"><button type="button" class="btn primary" data-playall="' + part.part + '">▶️ 이 파트 이어 듣기</button>' +
      '<button type="button" class="btn" data-stopall="1">⏹ 멈추기</button></div></div>';
    h += '<div class="card sents" id="sents">' +
      (part.title ? '<h3 style="margin:0 0 6px;font-size:.86rem;color:var(--brand)">' + esc(part.title) + '</h3>' : '') +
      part.sents.map(function (s, i) {
        var kind = s[4] || '';
        if (kind === 'h') {
          return '<div class="sent sect"><div class="no">' + esc(s[0]) + '</div>' +
            '<div class="en">' + esc(s[1]) + '</div><div class="ko">' + esc(s[3]) + '</div></div>';
        }
        return '<div class="sent" data-sent="' + i + '" role="button" tabindex="0">' +
          '<div class="no">' + s[0] + '</div>' +
          '<div class="en">' + scriptText(s[1]) + '</div><div class="pron">' + stressHtml(s[2]) + '</div>' +
          '<div class="ko">' + esc(s[3]) + '</div>' +
          '<div class="acts"><button type="button" class="btn sm" data-playsent="' + i + '">🔊 듣기</button></div></div>';
      }).join('') + '</div>';
    return h;
  }
  function bindScript(d) {
    var part = null;
    d.script.forEach(function (s) { if (s.part === state.scriptPart) part = s; });
    if (!part) part = d.script[0];
    each(app, '[data-spart]', function (b) {
      b.onclick = function () { stopPlay(); state.scriptPart = Number(b.getAttribute('data-spart')); render(true); };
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
    playToken += 1;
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
        try { row.scrollIntoView({ block: 'center' }); } catch (e) { }
      }
      speak(part.sents[k][1], function () { if (tok === playToken) step(k + 1); });
    }
    step(i);
  }

  /* ---------------- 렌더 ---------------- */
  var renderTok = 0;
  function render(keepScroll) {
    var y = window.scrollY;
    var tok = ++renderTok;
    if (!epList().length) return;
    mark();
    var meta = epMeta();
    if (subEl && meta) subEl.textContent = meta.short;
    SAY = [];
    app.innerHTML = navBar() + '<div class="card"><p class="desc">불러오는 중…</p></div>';
    loadEp(state.ep).then(function (d) {
      if (tok !== renderTok) return;
      CUR = d;
      ensureState(d);
      mark();   /* 회차 자료를 받은 뒤 다시 — 스크립트 탭의 파트 이름까지 위치에 담는다 */
      SAY = [];
      var body = '';
      if (state.tab === 'timeline') body = renderTimeline(d);
      else if (state.tab === 'vocab') body = renderVocab(d);
      else if (state.tab === 'quiz') body = renderQuiz(d);
      else if (state.tab === 'writing') body = renderWriting(d);
      else body = renderScript(d);
      app.innerHTML = navBar() + body;
      bindCommon(app);
      if (state.tab === 'timeline') bindTimeline(d);
      else if (state.tab === 'quiz') bindQuiz(d);
      else if (state.tab === 'writing') bindWriting(d);
      else if (state.tab === 'script') bindScript(d);
      var act = app.querySelector('.course.on');
      if (act && act.scrollIntoView) { try { act.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { } }
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    }).catch(function (e) {
      if (tok !== renderTok) return;
      app.innerHTML = navBarPara() + '<div class="card"><h2>자료를 불러오지 못했어요</h2><p class="desc">' + esc(e.message) + '</p>' +
        '<button type="button" class="btn" onclick="location.reload()">다시 시도</button></div>';
      bindCommon(app);
    });
  }
  function navBarPara() {
    try { return navBar(); } catch (e) { return ''; }
  }

  function boot() {
    function loadJson(url) {
      return fetch(url, { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    }
    Promise.all([
      loadJson('data/episodes.json'),
      loadJson('data/general-episodes.json').catch(function () { return null; })
    ])
      .then(function (res) {
        EPISODES = res[0];
        GENERAL = res[1];
        var ui = lsGet(uiKey(), {}) || {};
        /* 하위호환: 예전 ui.ep(라이브 회차)만 있으면 라이브로, ui.ep가 일반 회차면 일반으로 연다 */
        state.kind = (ui.kind === 'general' && epList('general').length) ? 'general'
          : (ui.kind === 'live' ? 'live'
            : (findEp('general', ui.ep) && !findEp('live', ui.ep) ? 'general' : 'live'));
        state.lastEp.live = findEp('live', ui.epLive) ? ui.epLive
          : (findEp('live', ui.ep) ? ui.ep : (epList('live')[0] || {}).id);
        state.lastEp.general = findEp('general', ui.epGeneral) ? ui.epGeneral
          : (findEp('general', ui.ep) ? ui.ep : (epList('general')[0] || {}).id);
        state.ep = state.lastEp[state.kind] || (epList()[0] || {}).id;
        if (ui.tab && ['timeline', 'vocab', 'quiz', 'writing', 'script'].indexOf(ui.tab) >= 0) state.tab = ui.tab;
        render();
      })
      .catch(function (e) {
        app.innerHTML = '<div class="card"><h2>자료를 불러오지 못했어요</h2><p class="desc">' + esc(e.message) + '</p>' +
          '<button type="button" class="btn" onclick="location.reload()">다시 시도</button></div>';
      });
  }

  boot();
  window.addEventListener('beforeunload', stopSpeak);
})();
