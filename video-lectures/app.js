/* 영상·강의 학습 — CS229 · X 여성인권 · 한미 정상회담 · 금속노조 인터뷰 · 스테이지드 */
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
    { id: 'cs229', ico: '🧠', name: 'Stanford CS229 · Building LLMs', short: 'CS229 LLM',
      sub: 'Yann Dubois · 1시간 44분 · 스크립트 1,286문장' },
    { id: 'x-femrights', ico: '🎤', name: 'X 영상 · 여성인권', short: 'X 여성인권',
      sub: '@poiuy890123 · 약 3분 · 표현 15 · 퀴즈 10' },
    { id: 'lww', ico: '🏛️', name: '유튜브 · 한미 정상회담', short: '한미 정상회담',
      sub: '더리브스 · 3분 53초 · 표현 15 · 퀴즈 10' },
    { id: 'nz', ico: '✊', name: '유튜브 · 금속노조 풀 인터뷰', short: '금속노조 인터뷰',
      sub: '정혜원 · 1시간 14분 · 풀 스크립트 343문장' },
    { id: 'kmwu-bloomberg', ico: '🎙️', name: '금속노조 · 블룸버그 인터뷰', short: '블룸버그 인터뷰',
      sub: 'Bloomberg · 2024-12-11 · 문장 6 · 영국식 RP', vc: '11' },
    { id: 'scripts20', ico: '📚', name: '영상 대본 · 4단계 20편', short: '20편 대본',
      sub: '완전초보자~상급자 · 25개 언어 · 원본 PDF' }
  ];
  var state = { course: 'cs229', tab: 'summary', part: 1, scriptPart: 1, q: {}, playing: false, rate: 1, lang: 'en' };
  var RATES = [0.7, 1, 1.25, 1.5];

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* 발음 칸의 [강] — 강세는 [강] 뒤 음절이므로 그 한 글자를 보라색 굵은 밑줄로 바꾸고,
     [강] 글자는 화면에 남기지 않는다. */
  function stressHtml(s) {
    return esc(s)
      .replace(/\[강\]([^\s<>\[\]&()（）])/g, '<span class="pron-stress">$1</span>')
      .replace(/\[강\]/g, '')
      /* v/f 접두는 뒤 음절과 붙여 둔다 — 좁은 화면에서 ‘f’와 ‘파’가 줄 경계로 갈라지지 않게 */
      .replace(/([vf])(<span class="pron-stress">[^<]*<\/span>|[가-힣])/g, '<span class="vfkeep">$1$2</span>');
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
  /* 저장소에 실어 둔 mp3(audio/en/<해시>.mp3)를 먼저 재생한다.
     삼성 인터넷·인앱 브라우저는 기기 TTS(speechSynthesis)를 자주 버리지만 mp3는 그대로 난다.
     mp3가 없는 문장만 기기 TTS로 읽고, 그때도 cancel() 직후 speak()가 버려지는 문제를 보정한다. */
  var AUDIO_BASE = 'audio/';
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
    if (d.id === 'shakespeare' || d.id === 'staged') tabs.push(['script', '🎬 대본']);
    if (d.id === 'x-femrights') tabs.push(['script', '📜 풀 스크립트']);
    if (d.id === 'lww') tabs.push(['script', '📜 스크립트']);
    if (d.id === 'nz') tabs.push(['script', '📜 풀 스크립트']);
    if (d.id === 'kmwu-bloomberg') tabs.push(['script', '🎬 대본']);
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
      ({ summary: '핵심 정리', vocab: '표현', quiz: '확인 퀴즈', script: ((course().id === 'shakespeare' || course().id === 'staged' || course().id === 'kmwu-bloomberg') ? '대본' : (course().id === 'x-femrights' || course().id === 'nz' ? '풀 스크립트' : '스크립트')) }[state.tab] || '');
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
    } else if (d.id === 'shakespeare' || d.id === 'staged') {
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
    d.script.forEach(function (s) { n += s.sents.length; });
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
    var drama = d.id === 'shakespeare' || d.id === 'staged';
    var title = d.id === 'staged' ? (d.script_title || '1화 대본')
      : drama ? '1화 대본 · O Brave New World'
      : d.id === 'x-femrights' ? 'X 영상 풀 스크립트 · ' + totalSents(d) + '문장'
      : d.id === 'lww' ? '한미 정상회담 스크립트 · ' + totalSents(d) + '문장'
      : d.id === 'nz' ? '금속노조 풀 인터뷰 스크립트 · ' + totalSents(d) + '문장'
      : d.id === 'kmwu-bloomberg' ? '금속노조 · 블룸버그 인터뷰 대본 · ' + totalSents(d) + '문장'
      : '강의 스크립트';
    var h = (d.id === 'nz' && I18N) ? langCard() : '';
    h += '<div class="card"><h2>' + title + '</h2>' +
      '<p class="desc">문장마다 영어 원문 · 영국식 RP 한국어 발음 · 한국어 뜻이 있습니다. ' + (d.id === 'staged' ? '5분 단위 파트 탭으로 나눠 실었고, ' : (drama ? '장면 탭으로 나눠 실었고, ' : '')) +
      '문장을 누르면 그 문장을 읽어 줍니다(저장된 음성 우선, 없는 문장은 기기 음성).</p>' +
      '<div class="tabs" style="padding-bottom:4px">' + d.script.map(function (s) {
        return '<button class="tab' + (s.part === part.part ? ' on' : '') + '" data-spart="' + s.part + '">' + (s.tab ? esc(s.tab) : (drama ? '장면 ' : 'Part ') + s.part) + ' · ' + s.sents.length + '</button>';
      }).join('') + '</div>' + rateBar() +
      '<div class="row"><button class="btn primary" data-playall="' + part.part + '">▶️ 이 파트 이어 듣기</button>' +
      '<button class="btn" data-stopall="1">⏹ 멈추기</button></div></div>';
    h += '<div class="card sents" id="sents">' + (part.title && !drama ?
      '<h3 style="margin:0 0 6px;font-size:.86rem;color:var(--brand)">' + esc(part.title) + '</h3>' : '') +
      part.sents.map(function (s, i) {
      var head = drama ? '<div class="no">' + (i + 1) + ' · <b>' + esc(s[0]) + '</b></div>' : '<div class="no">' + s[0] + '</div>';
      return '<div class="sent" data-sent="' + i + '" role="button" tabindex="0">' + head +
        '<div class="en">' + scriptText(s[1]) + '</div><div class="pron">' + stressHtml(s[2]) + '</div><div class="ko">' + esc(s[3]) + '</div>' +
        '<div class="acts"><button class="btn sm" data-playsent="' + i + '">🔊 듣기</button></div></div>';
    }).join('') + '</div>';
    return h;
  }

  /* ---------------- 바인딩 ---------------- */
  function bindSummary(d) {
    each(app, '[data-say]', function (b) {
      b.onclick = function () {
        var i = Number(b.getAttribute('data-say'));
        if (d.id === 'x-femrights' || d.id === 'shakespeare' || d.id === 'staged') speak(d.quotes[i][0]);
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
    each(app, '.sent', function (row) {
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
  function render(keepScroll) {
    var y = window.scrollY;
    var c = course();
    if (state.tab === 'script') {
      var hasScript = { cs229: 1, shakespeare: 1, staged: 1, 'x-femrights': 1, lww: 1, nz: 1, 'kmwu-bloomberg': 1 };
      if (!hasScript[c.id]) state.tab = 'summary';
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
      var body = '';
      if (state.tab === 'summary') body = renderSummary(d);
      else if (state.tab === 'vocab') body = renderVocab(d);
      else if (state.tab === 'quiz') body = renderQuiz(d);
      else body = renderScript(d);
      app.innerHTML = nav() + body;
      bindCommon(app);
      var act = app.querySelector('.course.on');
      if (act && act.scrollIntoView) { try { act.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { } }
      if (state.tab === 'summary') bindSummary(d);
      if (state.tab === 'vocab') bindVocab(d);
      if (state.tab === 'quiz') bindQuiz(d);
      if (state.tab === 'script') bindScript(d);
      if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    }).catch(function (e) {
      app.innerHTML = nav() + '<div class="card"><h2>자료를 불러오지 못했어요</h2><p class="desc">' + esc(e.message) + '</p>' +
        '<button class="btn" onclick="location.reload()">다시 시도</button></div>';
      bindCommon(app);
    });
  }

  render();
  window.addEventListener('beforeunload', stopSpeak);
})();
