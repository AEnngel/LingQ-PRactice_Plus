/* 칼 세이건 〈창백한 푸른 점 (Pale Blue Dot)〉 영어 낭독 — 단일 연설 카드 페이지 (2호 영상·강의)
   데이터: ../data/pale-blue-dot.json · 음성: audio/01.mp3 ~ 30.mp3 (en-GB-SoniaNeural)
   강세 표시는 영상·강의 본 페이지(app.js)와 같은 규칙(보라색 굵은 밑줄)을 쓴다. */
(function () {
  'use strict';
  var app = document.getElementById('app');
  var topSub = document.getElementById('topSub');
  var DATA_URL = '../data/pale-blue-dot.json';

  var DATA = null, FLAT = [], BYNO = {};
  var audioEl = (typeof Audio === 'function') ? new Audio() : null;
  var state = { rate: 1, playing: false, cur: 0, total: 0 };
  var playTok = 0;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function mdInline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }
  /* 발음 강세·장음 — 강세는 정확히 한 음절(한 글자)만 보라색 굵은 밑줄,
     장음은 그 음절 바로 뒤에 '-'. 영상·강의 app.js와 같은 표를 쓴다. */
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

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function rowOf(no) { return app.querySelector('.sent[data-no="' + no + '"]'); }
  function setNow(txt) { var el = document.getElementById('pbdNow'); if (el) el.textContent = txt; }
  function setMemoLoc(no) {
    window.__lqMemoLoc = '창백한 푸른 점 · 연설문' + (no ? ' · ' + pad2(no) + '번 문장' : ' 30문장');
  }
  function clearPlaying() {
    Array.prototype.forEach.call(app.querySelectorAll('.sent.playing'), function (x) { x.classList.remove('playing'); });
  }
  function stopEnglish() {
    if (audioEl) {
      audioEl.onended = null; audioEl.onerror = null;
      try { audioEl.pause(); } catch (e) { }
      try { audioEl.currentTime = 0; } catch (e) { }
    }
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { }
  }
  function stopAll(silent) {
    playTok += 1;
    state.playing = false; state.cur = 0;
    stopEnglish();
    clearPlaying();
    if (!silent) setNow(state.total + '문장 · 영국식 MP3');
    setMemoLoc(0);
  }
  /* 기기 음성 폴백 — MP3를 못 받았을 때만 (영국식 영어 음성 우선) */
  function speakTts(text, cb) {
    if (!window.speechSynthesis || !text) { if (cb) cb(); return; }
    try { window.speechSynthesis.cancel(); } catch (e) { }
    var u = new SpeechSynthesisUtterance(String(text).replace(/--/g, ', '));
    u.lang = 'en-GB'; u.rate = state.rate;
    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { }
    for (var i = 0; i < voices.length; i++) {
      if (String(voices[i].lang || '').toLowerCase() === 'en-gb') { u.voice = voices[i]; break; }
    }
    var done = false;
    function fin() { if (done) return; done = true; if (cb) cb(); }
    u.onend = fin; u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { fin(); }
  }
  function playNo(no, onDone) {
    var item = BYNO[no];
    if (!item) { if (onDone) onDone(); return; }
    var row = rowOf(no);
    clearPlaying();
    if (row) {
      row.classList.add('playing');
      if (row.scrollIntoView) { try { row.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } }
    }
    state.cur = no;
    setNow('▶ ' + pad2(no) + ' / ' + state.total + ' 재생 중');
    setMemoLoc(no);
    var src = ((DATA && DATA.audio_dir) || 'audio/') + pad2(no) + '.mp3';
    function fallback() { speakTts(item.en, onDone); }
    if (!audioEl) { fallback(); return; }
    try {
      audioEl.onended = null; audioEl.onerror = null;
      audioEl.pause(); audioEl.currentTime = 0;
      audioEl.src = src;
      audioEl.playbackRate = state.rate;
      audioEl.onended = function () { if (onDone) onDone(); };
      audioEl.onerror = function () { fallback(); };
      var p = audioEl.play();
      if (p && p.catch) p.catch(function () { fallback(); });
    } catch (e) { fallback(); }
  }
  function playSingle(no) {
    stopAll(true);
    var tok = ++playTok;
    playNo(no, function () {
      if (tok !== playTok) return;
      clearPlaying();
      setNow(state.total + '문장 · 영국식 MP3');
      setMemoLoc(0);
    });
  }
  function playAll() {
    stopAll(true);
    var tok = ++playTok;
    state.playing = true;
    var list = FLAT.slice().sort(function (a, b) { return a.no - b.no; });
    var i = 0;
    (function step() {
      if (tok !== playTok) return;
      if (i >= list.length) {
        state.playing = false;
        clearPlaying();
        setNow(state.total + '문장 · 영국식 MP3');
        setMemoLoc(0);
        return;
      }
      var item = list[i++];
      playNo(item.no, function () {
        if (tok !== playTok) return;
        step();
      });
    })();
  }

  function rateBar() {
    var RATES = [0.7, 1, 1.25, 1.5];
    return '<div class="row" style="margin:4px 0 8px"><span class="meta">배속</span>' +
      RATES.map(function (r) {
        return '<button class="btn sm' + (state.rate === r ? ' on' : '') + '" data-rate="' + r + '">' + r + 'x</button>';
      }).join('') + '</div>';
  }

  function render(d) {
    var total = 0;
    d.script.forEach(function (p) { total += p.sents.length; });
    state.total = total;
    FLAT = []; BYNO = {};
    d.script.forEach(function (p) {
      p.sents.forEach(function (s) { var o = { no: s[0], en: s[1], pron: s[2], ko: s[3], part: p.part }; FLAT.push(o); BYNO[o.no] = o; });
    });
    if (topSub) topSub.textContent = 'Carl Sagan · 1994 · 연설문 ' + total + '문장';

    var h = '';
    h += '<div class="card"><h2>' + esc(d.title) + '</h2>' +
      '<div class="map">' + d.info.map(function (r) {
        return '<div class="mapline"><div><b>' + esc(r[0]) + '</b></div><div><span>' + esc(r[1]) + '</span></div></div>';
      }).join('') + '</div>' +
      '<p class="desc" style="margin-top:8px">' + esc(d.one_line) + '</p></div>';

    h += '<div class="card"><h2>연설 흐름 · 다섯 문단</h2><div class="map">' + d.flow.slice(1).map(function (f) {
      return '<div class="mapline"><div><b>' + esc(f[0]) + '</b></div><div><span>' + mdInline(f[1]) + '</span></div></div>';
    }).join('') + '</div></div>';

    h += '<div class="card" id="listen"><h2>📜 연설문 ' + total + '문장 · 영국식 RP 낭독</h2>' +
      '<p class="desc">문장마다 영어 원문 · 영국식 RP 한국어 발음 · 한국어 뜻이 있습니다. 문장을 누르면 그 문장을 읽어 줍니다(영국식 MP3 · ' + esc(d.voice) + ', 없는 경우에만 기기 음성). 아래 <b>▶️ 전체 이어 듣기</b>로 ' + total + '문장을 차례로 들을 수 있어요.</p>' +
      rateBar() +
      '<div class="row"><button class="btn primary" id="pbdPlayAll">▶️ 전체 이어 듣기</button>' +
      '<button class="btn" id="pbdStop">⏹ 멈추기</button>' +
      '<span class="meta" id="pbdNow">' + total + '문장 · 영국식 MP3</span></div>' +
      '<div class="tabs" style="padding:8px 0 0">' + d.script.map(function (p) {
        return '<button class="tab" data-jump="' + p.part + '">' + esc(p.tab) + ' · ' + p.sents.length + '</button>';
      }).join('') + '</div></div>';

    h += '<div class="card sents" id="sents">';
    d.script.forEach(function (p) {
      h += '<div class="sent sect" data-part="' + p.part + '" id="part' + p.part + '"><div class="en">' + esc(p.title) + '</div></div>';
      p.sents.forEach(function (s) {
        h += '<div class="sent" data-no="' + s[0] + '" role="button" tabindex="0" aria-label="' + s[0] + '번 문장 듣기">' +
          '<div class="no"><b>' + pad2(s[0]) + '</b></div>' +
          '<div class="en">' + esc(s[1]) + '</div>' +
          '<div class="pron">' + stressHtml(s[2]) + '</div>' +
          '<div class="ko">' + esc(s[3]) + '</div>' +
          '<div class="acts"><button class="btn sm" data-playsent="' + s[0] + '">🔊 듣기</button></div>' +
          '</div>';
      });
    });
    h += '</div>';

    h += '<p class="note">' + esc(d.note) + ' · <a href="' + esc(d.source) + '" target="_blank" rel="noopener">' + esc(d.source_label) + ' ↗</a></p>';
    app.innerHTML = h;

    Array.prototype.forEach.call(app.querySelectorAll('.sent[data-no]'), function (row) {
      var no = Number(row.getAttribute('data-no'));
      row.onclick = function () { playSingle(no); };
      row.onkeydown = function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playSingle(no); }
      };
    });
    var pa = document.getElementById('pbdPlayAll');
    if (pa) pa.onclick = function () { playAll(); };
    var st = document.getElementById('pbdStop');
    if (st) st.onclick = function () { stopAll(); };
    Array.prototype.forEach.call(app.querySelectorAll('[data-rate]'), function (b) {
      b.onclick = function () {
        state.rate = Number(b.getAttribute('data-rate'));
        if (audioEl) { try { audioEl.playbackRate = state.rate; } catch (e) { } }
        Array.prototype.forEach.call(app.querySelectorAll('[data-rate]'), function (x) {
          var on = Number(x.getAttribute('data-rate')) === state.rate;
          x.className = 'btn sm' + (on ? ' on' : '');
        });
      };
    });
    Array.prototype.forEach.call(app.querySelectorAll('[data-jump]'), function (b) {
      b.onclick = function () {
        var el = document.getElementById('part' + b.getAttribute('data-jump'));
        if (el) { try { el.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { el.scrollIntoView(); } }
      };
    });
  }

  setMemoLoc(0);
  fetch(DATA_URL, { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) { DATA = j; render(j); })
    .catch(function (e) {
      app.innerHTML = '<div class="card"><h2>자료를 불러오지 못했어요</h2><p class="desc">' + esc(e.message) + '</p>' +
        '<button class="btn" onclick="location.reload()">다시 시도</button></div>';
    });

  document.addEventListener('visibilitychange', function () { if (document.hidden) stopAll(true); });
  window.addEventListener('beforeunload', function () { stopEnglish(); });
})();
