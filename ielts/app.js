/* IELTS 7.0 실전 연습 — app logic */
(function () {
  'use strict';
  var R = window.IELTS_READING, L = window.IELTS_LISTENING, W = window.IELTS_WRITING, S = window.IELTS_SPEAKING, V = window.IELTS_VOCAB;
  var KEY = 'ielts7_state_v1';

  var state = load();
  function load() {
    var base = { answers: {}, checked: {}, writing: {}, checklist: {}, self: {}, done: {}, mock: { left: 165 * 60 } };
    try {
      var s = JSON.parse(localStorage.getItem(KEY) || '{}');
      for (var k in base) if (s[k] === undefined) s[k] = base[k];
      return s;
    } catch (e) { return base; }
  }
  var saveT = null;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(function () { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }, 300);
  }

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* 발음 표기 — [강] 뒤 음절(또는 v/f + 음절)에 보라색 밑줄 (1호·3호와 같은 표기) */
  function pronHTML(s) {
    var parts = String(s == null ? '' : s).split('[강]');
    if (parts.length === 1) return esc(parts[0]);
    var out = esc(parts[0]);
    for (var i = 1; i < parts.length; i++) {
      var rest = parts[i];
      var m = rest.match(/^(?:[vf][\uAC00-\uD7A3]|[\uAC00-\uD7A3])/);
      if (m) { out += '<span class="pron-stress">' + m[0] + '</span>' + esc(rest.slice(m[0].length)); }
      else { out += esc(rest); }
    }
    return out;
  }
  /* 핵심 표현 한 줄 — 표현 · 뜻 + 한글 발음(있으면) */
  function keyLine(k) {
    return '<b>' + esc(k[0]) + '</b> — ' + esc(k[1])
      + (k[2] ? '<span class="kpr">[한글 발음] ' + pronHTML(k[2]) + '</span>' : '');
  }
  function norm(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9.:\- ]/g, '').replace(/\s+/g, ' ').trim();
  }
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  var ALL_R = R.passages.reduce(function (a, p) { return a.concat(p.questions); }, []);
  var ALL_L = L.parts.reduce(function (a, p) { return a.concat(p.questions); }, []);
  var ALL_V = V.groups.reduce(function (a, g) { return a.concat(g.items); }, []);

  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }

  /* LQ-file 음원 — GitHub Pages 로드 실패 시 raw.githubusercontent.com으로 폴백 */
  function lqFallback(u) {
    var a = 'https://aenngel.github.io/LQ-file/';
    return u && u.indexOf(a) === 0 ? 'https://raw.githubusercontent.com/AEnngel/LQ-file/main/' + u.slice(a.length) : null;
  }
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (!t || !t.tagName) return;
    var el = t.tagName === 'AUDIO' ? t : (t.parentNode && t.parentNode.tagName === 'AUDIO' ? t.parentNode : null);
    if (!el || el.getAttribute('data-fb')) return;
    var fb = lqFallback(el.getAttribute('src') || el.src || '');
    if (fb) { el.setAttribute('data-fb', '1'); el.src = fb; try { el.load(); } catch (err) {} }
  }, true);

  /* ---------- scoring ---------- */
  function isCorrect(q, val) {
    if (val === undefined || val === null || val === '') return false;
    if (q.type === 'blank') {
      var t = norm(val), t2 = t.replace(/[\s.\-:]/g, '');
      var acc = q.answer.map(function (a) { return norm(a); });
      var acc2 = acc.map(function (a) { return a.replace(/[\s.\-:]/g, ''); });
      return acc.indexOf(t) >= 0 || acc2.indexOf(t2) >= 0;
    }
    if (q.type === 'mcq') return String(val) === String(q.answer);
    if (q.type === 'tfng') return String(val).toUpperCase() === q.answer;
    return String(val) === String(q.answer);
  }
  function scoreQs(qs) {
    var c = 0, a = 0;
    qs.forEach(function (q) {
      var v = state.answers[q.id];
      if (v !== undefined && v !== '') a++;
      if (isCorrect(q, v)) c++;
    });
    return { correct: c, total: qs.length, answered: a };
  }
  function bandFromPct(p) {
    if (p >= 0.90) return 8.0;
    if (p >= 0.825) return 7.5;
    if (p >= 0.75) return 7.0;
    if (p >= 0.65) return 6.5;
    if (p >= 0.55) return 6.0;
    if (p >= 0.45) return 5.5;
    if (p >= 0.33) return 5.0;
    return 4.5;
  }
  function listeningScore() { var s = scoreQs(ALL_L); s.band = s.answered ? bandFromPct(s.correct / s.total) : null; return s; }
  function readingScore() { var s = scoreQs(ALL_R); s.band = s.answered ? bandFromPct(s.correct / s.total) : null; return s; }
  function bandFromChecks(n, total) {
    if (!n) return null;
    var p = n / total;
    if (p >= 0.92) return 7.5;
    if (p >= 0.75) return 7.0;
    if (p >= 0.58) return 6.5;
    if (p >= 0.42) return 6.0;
    return 5.5;
  }
  function writingBand() {
    var b = [];
    ['t1', 't2'].forEach(function (k) {
      var items = W.task1.rubric.length;
      var n = (state.checklist[k] || []).filter(Boolean).length;
      var v = bandFromChecks(n, items);
      if (v) b.push(v);
    });
    if (!b.length) return null;
    return Math.round((b.reduce(function (x, y) { return x + y; }, 0) / b.length) * 2) / 2;
  }
  function speakingBand() {
    var n = S.selfAssess.map(function (_, i) { return state.self[i]; }).filter(Boolean).length;
    return bandFromChecks(n, S.selfAssess.length);
  }
  function overallBand() {
    var b = [listeningScore().band, readingScore().band, writingBand(), speakingBand()].filter(function (x) { return x; });
    if (b.length < 4) return null;
    var avg = b.reduce(function (x, y) { return x + y; }, 0) / 4;
    var f = Math.floor(avg * 2) / 2;
    return (avg - f >= 0.25) ? f + 0.5 : f;
  }
  function fmt1(n) { return (n === null || n === undefined) ? '-' : Number(n).toFixed(1); }

  /* ---------- tabs ---------- */
  var TABS = ['home', 'mock', 'listening', 'reading', 'writing', 'speaking', 'vocab'];
  function setTab(tab) {
    TABS.forEach(function (t) {
      var pane = document.getElementById('tab-' + t);
      var btn = $('[data-tab="' + t + '"]');
      if (pane) pane.classList.toggle('on', t === tab);
      if (btn) btn.setAttribute('aria-selected', t === tab ? 'true' : 'false');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (tab === 'mock') refreshMock();
  }
  function setPart(kind, id) {
    var wrap = document.querySelector('[data-panes="' + kind + '"]');
    if (!wrap) return;
    $$('[data-pane]', wrap).forEach(function (p) { p.classList.toggle('on', p.getAttribute('data-pane') === id); });
    $$('[data-chip="' + kind + '"]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-part') === id); });
  }

  /* ---------- home ---------- */
  function renderHome() {
    var l = listeningScore(), r = readingScore(), w = writingBand(), sp = speakingBand(), vb = scoreQs(ALL_V);
    var ov = overallBand();
    var el = document.getElementById('tab-home');
    el.innerHTML = ''
      + '<div class="hero">'
      + '  <h2>목표 Band 7.0 — 오늘 한 세트씩, 실전처럼</h2>'
      + '  <p>Listening 4파트 · Reading 3지문 · Writing Task 1·2 · Speaking Part 1·2·3. 파트별로 짧게 풀거나, 📝 실전 모의고사로 순서대로 이어서 풀 수 있어요.'
      + '  <p class="phint"><span class="pron-stress">보라색 밑줄</span> = 강세 음절 · 한글 발음은 영국식(RP) 기준입니다.</p>'
      + '  <div class="stats">'
      + '    <div class="stat"><b id="hsL">' + fmt1(l.band) + '</b><span>LISTENING</span></div>'
      + '    <div class="stat"><b id="hsR">' + fmt1(r.band) + '</b><span>READING</span></div>'
      + '    <div class="stat"><b id="hsW">' + fmt1(w) + '</b><span>WRITING</span></div>'
      + '    <div class="stat"><b id="hsS">' + fmt1(sp) + '</b><span>SPEAKING</span></div>'
      + '  </div>'
      + '  <div class="cta"><button class="btn gold" data-tab="mock">📝 실전 모의고사 시작</button>'
      + '  <button class="btn ghost" data-goto="listening" data-part="l1" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.3)">🎧 이어서 연습</button></div>'
      + '</div>'
      + '<div class="tile" style="margin-bottom:12px"><span class="ic">🎯</span><span class="bd">'
      + '  <span class="nm"><b>예상 Overall</b><span class="pill gold" id="hsOv">' + (ov ? 'Band ' + ov.toFixed(1) : '4영역 완료 후 계산') + '</span></span>'
      + '  <span class="ds">L ' + l.correct + '/' + l.total + ' · R ' + r.correct + '/' + r.total + ' · W 체크 ' + checklistCount() + '/24 · S 자가점검 ' + selfCount() + '/8</span>'
      + '</span></div>'
      + '<h2 class="sec-h"><span>영역별 연습</span><span class="meta">파트를 골라 바로 시작</span></h2>'
      + '<div class="tiles">'
      + tile('🎧', 'Listening Part 1~4', '24문항 · 원어민 MP3 4개 · 대본·한국어 뜻', 'L ' + l.correct + '/24' + (l.band ? ' → Band ' + fmt1(l.band) : ''), 'listening', 'l1')
      + tile('📖', 'Reading Passage 1~3', '21문항 · TFNG·Matching·MCQ·Summary · 근거 하이라이트', 'R ' + r.correct + '/21' + (r.band ? ' → Band ' + fmt1(r.band) : ''), 'reading', 'p1')
      + tile('✍️', 'Writing Task 1 & 2', '모범 답안 6편 · 단어 수 카운터 · 루브릭 체크 · 답안 복사', 'W ' + fmt1(w), 'writing', 't1')
      + tile('🗣️', 'Speaking Part 1~3', '질문 MP3 21개 · 타이머 · 마이크 녹음 · 모범 답변', 'S ' + fmt1(sp), 'speaking', 's1')
      + tile('📚', 'Band 7 어휘·패러프레이징', '30문항 — 6.0 문장을 7.0 문장으로', 'V ' + vb.correct + '/30', 'vocab', 'v')
      + tile('📝', '실전 모의고사', 'L→R→W→S 순서 · 전체 타이머 · Band 리포트', '진행 ' + mockDone() + '/12 단계', 'mock', '')
      + '</div>'
      + '<details class="accordion"><summary>IELTS Academic 시험 구성과 Band 7.0 기준</summary><div class="abody">'
      + '<p><b>Listening</b> 4파트 40문항(약 30분) · <b>Reading</b> 3지문 40문항(60분) · <b>Writing</b> Task 1(150단어+, 20분) + Task 2(250단어+, 40분) · <b>Speaking</b> Part 1(4~5분) + Part 2(1분 준비·2분 말하기) + Part 3(4~5분).</p>'
      + '<p style="margin-top:6px">이 페이지는 실제 40문항 대신 파트별 축약 세트(총 Listening 24 · Reading 21문항)로 구성했습니다. 예상 Band는 정답률을 실제 IELTS 환산표에 맞춰 계산한 <b>연습용 추정치</b>입니다.</p>'
      + '<p style="margin-top:6px">Band 7.0 = 40문항 중 Listening·Reading 약 30문항(75%) 정답. Writing·Speaking은 4개 기준(Task/Coherence/Lexical/Grammar)에서 7.0 기술을 고르게 충족해야 합니다.</p>'
      + '</div></details>';
  }
  function tile(ic, name, ds, st, tab, part) {
    return '<button class="tile" data-goto="' + tab + '" data-part="' + part + '"><span class="ic">' + ic + '</span><span class="bd">'
      + '<span class="nm"><b>' + name + '</b></span><span class="ds">' + ds + '</span><span class="st">' + st + '</span></span></button>';
  }
  function checklistCount() { return (state.checklist.t1 || []).concat(state.checklist.t2 || []).filter(Boolean).length; }
  function selfCount() { return S.selfAssess.filter(function (_, i) { return state.self[i]; }).length; }

  /* ---------- shared question render ---------- */
  function qHead(q) {
    var pt = q.prompt != null ? q.prompt : (q.q || '');
    var en = (q.type === 'mcq' || q.type === 'tfng') && !/[\uAC00-\uD7A3]/.test(pt);
    return '<div class="qh"><span class="qn">' + (q.no != null ? q.no : '') + '</span><div class="qp">' + (en ? '<span class="en">' + esc(pt) + '</span>' : esc(pt)) + '</div></div>';
  }
  function qCard(q, ctx) {
    var v = state.answers[q.id];
    var h = '<div class="q" data-qcard="' + q.id + '">' + qHead(q);
    if (q.type === 'tfng') {
      h += '<div class="tf">';
      ['TRUE', 'FALSE', 'NOT GIVEN'].forEach(function (o) {
        h += '<button type="button" class="opt" data-q="' + q.id + '" data-v="' + o + '"><span>' + o + '</span><span class="mk">' + (String(v) === o ? '●' : '') + '</span></button>';
      });
      h += '</div>';
    } else if (q.type === 'mcq') {
      h += '<div class="opts">';
      q.options.forEach(function (o, i) {
        h += '<button type="button" class="opt' + (String(v) === String(i) ? ' sel' : '') + '" data-q="' + q.id + '" data-v="' + i + '"><span class="ltr">' + 'ABCD'[i] + '</span><span>' + esc(o) + '</span><span class="mk"></span></button>';
      });
      h += '</div>';
    } else if (q.type === 'match') {
      h += '<select class="sel" data-q="' + q.id + '"><option value="">— 선택 —</option>';
      q.options.forEach(function (o) {
        var val = o.indexOf('.') > 0 ? o.split('.')[0] : o;
        h += '<option value="' + esc(val) + '"' + (String(v) === String(val) ? ' selected' : '') + '>' + esc(o) + '</option>';
      });
      h += '</select>';
    } else {
      h += '<div class="blank"><input type="text" inputmode="text" autocomplete="off" spellcheck="false" data-q="' + q.id + '" value="' + esc(v || '') + '" aria-label="' + (q.no != null ? q.no : '') + '번 답"></div>';
    }
    h += '<div class="fbslot" data-fbslot="' + q.id + '"></div></div>';
    return h;
  }

  /* ---------- listening ---------- */
  function renderListening() {
    var el = document.getElementById('tab-listening');
    var h = '<h2 class="sec-h"><span>🎧 Listening</span><span class="meta">4파트 · 24문항 · MP3</span></h2>'
      + '<p class="muted" style="margin:0 2px 8px">' + esc(L.intro) + '</p>'
      + '<div class="toolbar"><button class="btn sm ghost" data-playall="1">▶ 4파트 연속 재생</button><span class="tiny" id="playAllState">실제 시험처럼 Part 1→4를 이어서 들을 수 있어요</span></div>'
      + '<div class="chips">';
    L.parts.forEach(function (p) {
      h += '<button class="chip' + (p.no === 1 ? ' on' : '') + '" data-chip="listening" data-part="' + p.id + '">Part ' + p.no + '<span class="cnt">6문항</span></button>';
    });
    h += '</div><div data-panes="listening">';
    L.parts.forEach(function (p) { h += listeningPane(p); });
    h += '</div>';
    el.innerHTML = h;
    initTimers();
  }
  function listeningPane(p) {
    var h = '<div class="pane' + (p.no === 1 ? ' on' : '') + '" data-pane="' + p.id + '">';
    h += '<div class="card"><div class="spread"><div><span class="pill">Part ' + p.no + '</span> <span class="tiny">' + esc(p.kind) + '</span><div style="font-weight:900;font-size:1rem;margin-top:4px">' + esc(p.title) + '</div></div>'
      + '<div class="timer" data-timer="L' + p.no + '" data-total="' + (p.minutes * 60) + '"><b>--:--</b><button class="tbtn" data-tact="start">시작</button><button class="tbtn" data-tact="pause">정지</button><button class="tbtn" data-tact="reset">초기화</button></div></div>'
      + '<p class="tiny" style="margin-top:8px">' + esc(p.tip) + '</p>'
      + '<div class="audio"><audio controls preload="none" src="' + p.audio + '" aria-label="Part ' + p.no + ' 오디오"></audio></div>'
      + '<div class="toolbar"><button class="btn sm" data-grade="L' + p.no + '">채점하기</button><button class="btn sm ghost" data-copy="L' + p.no + '">결과 복사</button>'
      + '<button class="btn sm ghost" data-reset="L' + p.no + '">다시 풀기</button></div>'
      + '<div class="scoreline" id="score-L' + p.no + '"></div></div>';

    if (p.form) {
      h += '<div class="card"><div class="tiny" style="font-weight:900;color:var(--ink2);margin-bottom:6px">MEMBERSHIP ENQUIRY — 빈칸을 채우세요 (NO MORE THAN TWO WORDS AND/OR A NUMBER)</div>';
      p.form.forEach(function (f) {
        h += '<div class="formrow"><div class="lb">' + esc(f.label) + '</div>';
        if (f.q) {
          var q = byId(p.questions, f.q), v = state.answers[f.q];
          h += '<div class="inp">' + (f.hint ? '<span class="tiny">' + esc(f.hint) + '</span>' : '')
            + '<input type="text" data-q="' + f.q + '" value="' + esc(v || '') + '" aria-label="' + f.q + '">'
            + '<span class="fbslot" data-fbslot="' + f.q + '" style="flex-basis:100%"></span></div>';
        } else {
          h += '<div class="inp"><b style="font-size:.84rem">' + esc(f.value) + '</b></div>';
        }
        h += '</div>';
      });
      h += '</div>';
    } else if (p.notes) {
      h += '<div class="card"><div class="tiny" style="font-weight:900;color:var(--ink2);margin-bottom:6px">LECTURE NOTES — 한 단어로 빈칸을 채우세요</div>';
      p.notes.forEach(function (n) {
        var v = state.answers[n.q];
        h += '<div class="notesrow"><span>' + esc(n.text) + '</span><input type="text" data-q="' + n.q + '" value="' + esc(v || '') + '" aria-label="' + n.q + '"><span>' + esc(n.post) + '</span></div>'
          + '<div class="fbslot" data-fbslot="' + n.q + '"></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="card"><div class="tiny" style="font-weight:900;color:var(--ink2);margin-bottom:6px">QUESTIONS</div>';
      p.questions.forEach(function (q) { h += qCard(q, 'L' + p.no); });
      h += '</div>';
    }

    /* script */
    h += '<details class="accordion"><summary>📜 대본 · 한국어 뜻 · 핵심 표현 발음 보기</summary><div class="abody">';
    p.script.forEach(function (ln) {
      h += '<div class="script-line"><div class="who">' + esc(ln[0]) + '</div><div class="tx"><div class="en">' + esc(ln[1]) + '</div><div class="ko">' + esc(ln[2]) + '</div></div></div>';
    });
    h += '<div class="hr"></div><div class="tiny" style="font-weight:900;margin-bottom:5px">핵심 표현 — 영국식 발음</div>';
    p.keyExpr.forEach(function (k) {
      h += '<div class="script-line"><div class="tx"><div class="en"><b>' + esc(k[0]) + '</b> — ' + esc(k[1]) + '</div><div class="pr">[한글 발음] ' + pronHTML(k[2]) + '</div></div></div>';
    });
    h += '</div></details>';
    h += '</div>';
    return h;
  }

  /* ---------- reading ---------- */
  function renderReading() {
    var el = document.getElementById('tab-reading');
    var h = '<h2 class="sec-h"><span>📖 Reading</span><span class="meta">3지문 · 21문항 · 60분</span></h2>'
      + '<p class="muted" style="margin:0 2px 8px">' + esc(R.intro) + '</p>'
      + '<div class="card" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:150px"><b style="font-size:.9rem">전체 60분 타이머</b><div class="tiny">지문 3개를 한 번에 풀 때 사용하세요.</div></div>'
      + '<div class="timer" data-timer="R60" data-total="3600"><b>--:--</b><button class="tbtn" data-tact="start">시작</button><button class="tbtn" data-tact="pause">정지</button><button class="tbtn" data-tact="reset">초기화</button></div></div>'
      + '<div class="chips">';
    R.passages.forEach(function (p) {
      h += '<button class="chip' + (p.no === 1 ? ' on' : '') + '" data-chip="reading" data-part="' + p.id + '">Passage ' + p.no + '<span class="cnt">' + p.questions.length + '문항</span></button>';
    });
    h += '</div><div data-panes="reading">';
    R.passages.forEach(function (p) { h += readingPane(p); });
    h += '</div>';
    el.innerHTML = h;
    initTimers();
  }
  function readingPane(p) {
    var h = '<div class="pane' + (p.no === 1 ? ' on' : '') + '" data-pane="' + p.id + '">';
    h += '<div class="card"><div class="spread"><div><span class="pill">Passage ' + p.no + '</span> <span class="tiny">' + esc(p.level) + '</span>'
      + '<div style="font-weight:900;font-size:1.02rem;margin-top:4px" class="en">' + esc(p.title) + '</div></div>'
      + '<div class="timer" data-timer="R' + p.no + '" data-total="' + (p.minutes * 60) + '"><b>--:--</b><button class="tbtn" data-tact="start">시작</button><button class="tbtn" data-tact="pause">정지</button><button class="tbtn" data-tact="reset">초기화</button></div></div>'
      + '<div class="toolbar"><button class="btn sm" data-grade="R' + p.no + '">채점하기</button><button class="btn sm ghost" data-copy="R' + p.no + '">결과 복사</button><button class="btn sm ghost" data-reset="R' + p.no + '">다시 풀기</button></div>'
      + '<div class="scoreline" id="score-R' + p.no + '"></div></div>';
    h += '<div class="card passage" id="passage-' + p.id + '">';
    p.paras.forEach(function (pa) { h += '<h4>' + pa.h + '</h4><p>' + esc(pa.t) + '</p>'; });
    h += '</div>';
    h += '<details class="accordion"><summary>📚 지문 핵심 어휘 (한국어 뜻)</summary><div class="abody"><div class="vocab">';
    p.vocab.forEach(function (v) { h += '<div><span class="w en">' + esc(v[0]) + '</span><span>' + esc(v[1]) + '</span></div>'; });
    h += '</div></div></details>';
    if (p.headings) {
      h += '<div class="headings"><b>LIST OF HEADINGS</b>' + p.headings.map(function (x) { return esc(x); }).join('<br>') + '</div>';
    }
    h += '<div class="card"><div class="tiny" style="font-weight:900;color:var(--ink2);margin-bottom:6px">QUESTIONS ' + p.qStart + '–' + (p.qStart + p.questions.length - 1) + '</div>';
    p.questions.forEach(function (q) { h += qCard(q, 'R' + p.no); });
    h += '</div></div>';
    return h;
  }

  /* ---------- writing ---------- */
  function renderWriting() {
    var el = document.getElementById('tab-writing');
    var h = '<h2 class="sec-h"><span>✍️ Writing</span><span class="meta">Task 1 · Task 2</span></h2>'
      + '<p class="muted" style="margin:0 2px 8px">' + esc(W.intro) + '</p>'
      + '<div class="chips"><button class="chip on" data-chip="writing" data-part="t1">Task 1 · 20분·150단어</button><button class="chip" data-chip="writing" data-part="t2">Task 2 · 40분·250단어</button></div>'
      + '<div data-panes="writing">' + writingPane('t1') + writingPane('t2') + '</div>';
    el.innerHTML = h;
    initTimers();
    W.task1.prompts.concat(W.task2.prompts).forEach(function (p) {
      var ta = document.querySelector('textarea[data-wid="' + p.id + '"]');
      if (ta) { state.writing[p.id] = ta.value; updateWC(p.id); }
    });
  }
  function writingPane(task) {
    var T = task === 't1' ? W.task1 : W.task2;
    var h = '<div class="pane' + (task === 't1' ? ' on' : '') + '" data-pane="' + task + '">';
    h += '<div class="card"><div class="spread"><div><span class="pill">' + esc(T.label) + '</span><div class="tiny" style="margin-top:4px">' + T.minutes + '분 · ' + T.minWords + '단어 이상</div></div>'
      + '<div class="timer" data-timer="W' + (task === 't1' ? 1 : 2) + '" data-total="' + (T.minutes * 60) + '"><b>--:--</b><button class="tbtn" data-tact="start">시작</button><button class="tbtn" data-tact="pause">정지</button><button class="tbtn" data-tact="reset">초기화</button></div></div></div>';
    h += '<div class="wgrid" style="margin-bottom:10px">';
    T.prompts.forEach(function (p, i) {
      h += '<button class="wprompt' + (i === 0 ? ' on' : '') + '" data-wchip="' + task + '" data-wid="' + p.id + '"><span class="bd"><span class="t">' + esc(p.title) + '</span><span class="s">' + (task === 't1' ? '도표·프로세스' : '에세이') + ' ' + (i + 1) + '</span></span></button>';
    });
    h += '</div>';
    T.prompts.forEach(function (p, i) {
      h += '<div class="card wblock" data-wblock="' + p.id + '"' + (i === 0 ? '' : ' style="display:none"') + '>';
      h += '<div class="en" style="font-size:.9rem;line-height:1.6">' + esc(p.instruction) + '</div>';
      if (p.visual) h += visualHTML(p.visual);
      if (p.dataNote) h += '<div class="tiny" style="margin-top:5px">' + esc(p.dataNote) + '</div>';
      h += '<div class="hr"></div>';
      h += '<textarea class="essay" data-wid="' + p.id + '" placeholder="여기에 답안을 작성하세요. (영어)" spellcheck="false">' + esc(state.writing[p.id] || '') + '</textarea>';
      h += '<div class="wc"><span>내 답안 <b id="wc-' + p.id + '">0</b>단어</span><span>목표 ' + T.minWords + '단어+</span></div>';
      h += '<div class="toolbar"><button class="btn sm" data-wmodel="' + p.id + '">모범 답안 보기</button><button class="btn sm ghost" data-wkeys="' + p.id + '">핵심 표현</button><button class="btn sm ghost" data-wcopy="' + p.id + '">답안 복사</button></div>';
      h += '<div class="wmodel" data-wslot="' + p.id + '"></div>';
      h += '</div>';
    });
    /* checklist */
    h += '<div class="card"><div class="spread"><div style="font-weight:900;font-size:.94rem">✅ Band 7.0 채점 기준 체크리스트</div><span class="pill" id="wband-' + task + '">-</span></div>'
      + '<div class="tiny" style="margin:4px 0 6px">모범 답안과 비교하며 내 답안에 해당하는 항목을 체크하세요. 체크 수로 예상 Band를 계산합니다.</div>';
    T.rubric.forEach(function (r, i) {
      var idx = task + '-' + i, on = (state.checklist[task] || [])[i];
      h += '<label class="chk"><input type="checkbox" data-wchk="' + task + '" data-idx="' + i + '"' + (on ? ' checked' : '') + '><span><b style="font-size:.74rem;color:var(--accent)">' + esc(r[0]) + '</b> ' + esc(r[1]) + '</span></label>';
    });
    h += '<div class="toolbar"><button class="btn sm ghost" data-copy="W' + (task === 't1' ? 1 : 2) + '">결과 복사</button></div>';
    h += '</div>';
    h += '<details class="accordion"><summary>📏 Band 7.0 Writing 기준과 시험장 팁</summary><div class="abody">';
    W.bandGuide.forEach(function (g) { h += '<p style="margin-bottom:8px"><b>' + esc(g[0]) + '</b><br>' + esc(g[1]).replace(/\n/g, '<br>') + '</p>'; });
    h += '</div></details>';
    h += '</div>';
    return h;
  }
  function visualHTML(v) {
    if (v.type === 'table') {
      var h = '<div class="tblwrap"><table class="data"><thead><tr>';
      v.head.forEach(function (x) { h += '<th>' + esc(x) + '</th>'; });
      h += '</tr></thead><tbody>';
      v.rows.forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; });
      h += '</tbody></table></div>';
      return h;
    }
    if (v.type === 'steps') {
      var h2 = '<ol style="margin:8px 0 0 18px;font-size:.86rem;line-height:1.7">';
      v.steps.forEach(function (s) { h2 += '<li>' + esc(s) + '</li>'; });
      return h2 + '</ol>';
    }
    return '';
  }
  function updateWC(id) {
    var ta = document.querySelector('textarea[data-wid="' + id + '"]');
    var el = document.getElementById('wc-' + id);
    if (!ta || !el) return;
    var n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    var task = id.indexOf('t1') === 0 ? W.task1 : W.task2;
    el.textContent = n;
    el.className = n >= task.minWords ? 'ok' : 'bad';
  }

  /* ---------- speaking ---------- */
  function renderSpeaking() {
    var el = document.getElementById('tab-speaking');
    var h = '<h2 class="sec-h"><span>🗣️ Speaking</span><span class="meta">Part 1 · 2 · 3</span></h2>'
      + '<p class="muted" style="margin:0 2px 8px">' + esc(S.intro) + '</p>'
      + '<div class="chips">' + S.parts.map(function (p, i) { return '<button class="chip' + (i === 0 ? ' on' : '') + '" data-chip="speaking" data-part="' + p.id + '">' + esc(p.label.split('·')[0].trim()) + '</button>'; }).join('') + '</div>';
    h += '<div data-panes="speaking">' + speakingPane(S.parts[0]) + speakingPane(S.parts[1]) + speakingPane(S.parts[2]) + '</div>';
    h += '<div class="card"><div class="spread"><div style="font-weight:900;font-size:.94rem">🎯 Speaking 자가 점검 (Band 환산)</div><span class="pill" id="sband">-</span></div>'
      + '<div class="tiny" style="margin:4px 0 6px">녹음한 답변을 다시 들으며 8개 항목을 점검하세요.</div>';
    S.selfAssess.forEach(function (a, i) {
      h += '<label class="chk"><input type="checkbox" data-self="' + i + '"' + (state.self[i] ? ' checked' : '') + '><span><b style="font-size:.74rem;color:var(--accent)">' + esc(a[0]) + '</b> ' + esc(a[1]) + '</span></label>';
    });
    h += '<div class="toolbar"><button class="btn sm ghost" data-copy="S">결과 복사</button></div></div>';
    h += '<p class="note">녹음은 브라우저 안에서만 처리되고 어디에도 저장·전송되지 않습니다. 마이크 권한을 허용해야 녹음할 수 있어요. (Safari·Chrome·삼성 인터넷 지원)</p>';
    el.innerHTML = h;
    initTimers();
  }
  function speakCard(id, question, audio, timerKey, timerSec, model) {
    var h = '<div class="speakq" data-scard="' + id + '">';
    h += '<div class="qtext">' + esc(question) + '</div>';
    h += '<div class="audio"><audio controls preload="none" src="' + audio + '" aria-label="질문 오디오"></audio></div>';
    h += '<div class="rec"><span class="timer" data-timer="' + timerKey + '" data-total="' + timerSec + '"><b>--:--</b><button class="tbtn" data-tact="start">시작</button><button class="tbtn" data-tact="pause">정지</button><button class="tbtn" data-tact="reset">초기화</button></span>'
      + '<button type="button" data-rec="' + id + '">🎙 녹음</button><span class="tiny" data-rechint="' + id + '"></span></div>';
    h += '<div data-recslot="' + id + '"></div>';
    if (model) {
      h += '<details class="accordion"><summary>Band 7.0 모범 답변 · 뜻 · 발음 · 표현</summary><div class="abody">'
        + (model.modelAudio ? '<div class="audio" style="margin:0 0 8px"><audio controls preload="none" src="' + model.modelAudio + '" aria-label="모범 답변 오디오"></audio></div>' : '')
        + '<div class="en">' + esc(model.model) + '</div>'
        + (model.ko ? '<div class="ko" style="margin-top:6px;color:var(--ink2);font-size:.8rem">' + esc(model.ko) + '</div>' : '')
        + (model.pron ? '<div class="pr" style="margin-top:6px;font-size:.78rem;color:#8a6d00;background:#fff8e1;border-radius:8px;padding:6px 8px">[한글 발음] ' + pronHTML(model.pron) + '</div>' : '')
        + '<div class="keys">' + (model.keys || []).map(function (k) { return '<div>' + keyLine(k) + '</div>'; }).join('') + '</div>'
        + '</div></details>';
    }
    h += '</div>';
    return h;
  }
  function speakingPane(p) {
    var h = '<div class="pane' + (p.id === 's1' ? ' on' : '') + '" data-pane="' + p.id + '">';
    h += '<div class="card"><div class="spread"><div><span class="pill">' + esc(p.label) + '</span><div class="tiny" style="margin-top:4px">' + esc(p.tip) + '</div></div>'
      + '<button class="btn sm ghost" data-done="S' + p.no + '">연습 완료 표시</button></div></div>';
    if (p.id === 's1') {
      p.topics.forEach(function (t) {
        h += '<h3 class="sec-h" style="margin:12px 2px 7px"><span>' + esc(t.name) + '</span><span class="meta">' + t.questions.length + '문항</span></h3>';
        t.questions.forEach(function (q) { h += speakCard(q.id, q.q, q.audio, 'T' + q.id, p.timer, q); });
      });
    } else if (p.id === 's2') {
      p.cards.forEach(function (c) {
        var hh = '<div class="speakq" data-scard="' + c.id + '"><div class="cue">' + esc(c.cue) + '</div>'
          + '<div class="audio"><audio controls preload="none" src="' + c.audio + '"></audio></div>'
          + '<div class="rec"><span class="timer" data-timer="P' + c.id + '" data-total="60"><b>1:00</b><button class="tbtn" data-tact="start">준비 시작</button><button class="tbtn" data-tact="reset">초기화</button></span>'
          + '<span class="timer" data-timer="A' + c.id + '" data-total="120"><b>2:00</b><button class="tbtn" data-tact="start">답변 시작</button><button class="tbtn" data-tact="reset">초기화</button></span>'
          + '<button type="button" data-rec="' + c.id + '">🎙 녹음</button></div>'
          + '<div data-recslot="' + c.id + '"></div>'
          + '<details class="accordion"><summary>Band 7.0 모범 답변 · 뜻 · 발음 · 표현</summary><div class="abody">'
          + (c.modelAudio ? '<div class="audio" style="margin:0 0 8px"><audio controls preload="none" src="' + c.modelAudio + '" aria-label="모범 답변 오디오"></audio></div>' : '')
          + '<div class="en">' + esc(c.model) + '</div>'
          + '<div class="ko" style="margin-top:6px;color:var(--ink2);font-size:.8rem">' + esc(c.ko) + '</div>'
          + '<div class="pr" style="margin-top:6px;font-size:.78rem;color:#8a6d00;background:#fff8e1;border-radius:8px;padding:6px 8px">[한글 발음] ' + pronHTML(c.pron) + '</div>'
          + '<div class="keys">' + c.keys.map(function (k) { return '<div>' + keyLine(k) + '</div>'; }).join('') + '</div>'
          + '</div></details></div>';
        h += hh;
      });
    } else {
      p.sets.forEach(function (set) {
        h += '<h3 class="sec-h" style="margin:12px 2px 7px"><span>' + esc(set.name) + '</span><span class="meta">' + esc(set.link) + '</span></h3>';
        set.questions.forEach(function (q) { h += speakCard(q.id, q.q, q.audio, 'T' + q.id, p.timer, q); });
      });
    }
    h += '</div>';
    return h;
  }

  /* ---------- vocab ---------- */
  function renderVocab() {
    var el = document.getElementById('tab-vocab');
    var h = '<h2 class="sec-h"><span>📚 Band 7.0 어휘 · 패러프레이징</span><span class="meta">30문항</span></h2>'
      + '<p class="muted" style="margin:0 2px 8px">' + esc(V.intro) + '</p>'
      + '<div class="card"><div class="spread"><div style="font-weight:900">점수</div><span class="pill" id="vscore">0 / 30</span></div>'
      + '<div class="toolbar"><button class="btn sm" data-grade="V">채점하기</button><button class="btn sm ghost" data-copy="V">결과 복사</button><button class="btn sm ghost" data-reset="V">다시 풀기</button></div></div>';
    V.groups.forEach(function (g) {
      h += '<h3 class="sec-h" style="margin:12px 2px 7px"><span>' + esc(g.name) + '</span><span class="meta">' + g.items.length + '문항</span></h3>';
      h += '<div class="card">';
      g.items.forEach(function (q) { h += qCard(q, 'V'); });
      h += '</div>';
    });
    el.innerHTML = h;
  }

  /* ---------- mock ---------- */
  var MOCK_STEPS = [
    { id: 'L1', tab: 'listening', part: 'l1', label: 'Listening Part 1', sub: '일상 대화 · 10분', min: 10 },
    { id: 'L2', tab: 'listening', part: 'l2', label: 'Listening Part 2', sub: '시설 안내 독백 · 10분', min: 10 },
    { id: 'L3', tab: 'listening', part: 'l3', label: 'Listening Part 3', sub: '학술 토론 · 10분', min: 10 },
    { id: 'L4', tab: 'listening', part: 'l4', label: 'Listening Part 4', sub: '학술 강의 · 10분', min: 10 },
    { id: 'R1', tab: 'reading', part: 'p1', label: 'Reading Passage 1', sub: '설명문 · 20분', min: 20 },
    { id: 'R2', tab: 'reading', part: 'p2', label: 'Reading Passage 2', sub: '학술 지문 · 20분', min: 20 },
    { id: 'R3', tab: 'reading', part: 'p3', label: 'Reading Passage 3', sub: '고난도 학술 · 20분', min: 20 },
    { id: 'W1', tab: 'writing', part: 't1', label: 'Writing Task 1', sub: '도표 묘사 · 20분·150단어', min: 20 },
    { id: 'W2', tab: 'writing', part: 't2', label: 'Writing Task 2', sub: '에세이 · 40분·250단어', min: 40 },
    { id: 'S1', tab: 'speaking', part: 's1', label: 'Speaking Part 1', sub: '일상 인터뷰 · 4~5분', min: 5 },
    { id: 'S2', tab: 'speaking', part: 's2', label: 'Speaking Part 2', sub: '큐카드 · 3~4분', min: 4 },
    { id: 'S3', tab: 'speaking', part: 's3', label: 'Speaking Part 3', sub: '심화 토론 · 4~5분', min: 5 }
  ];
  function mockDone() { return MOCK_STEPS.filter(function (s) { return state.done[s.id]; }).length; }
  function renderMock() {
    var el = document.getElementById('tab-mock');
    var h = '<h2 class="sec-h"><span>📝 실전 모의고사</span><span class="meta">L → R → W → S</span></h2>'
      + '<div class="card"><div class="spread"><div><b style="font-size:.95rem">전체 타이머</b><div class="tiny">실제 시험 순서와 비슷한 2시간 45분. 중간에 멈추고 이어서 해도 됩니다.</div></div>'
      + '<div class="timer" data-timer="MOCK" data-total="' + (165 * 60) + '"><b>--:--</b><button class="tbtn" data-tact="start">시작</button><button class="tbtn" data-tact="pause">정지</button><button class="tbtn" data-tact="reset">초기화</button></div></div>'
      + '<div class="progress"><i id="mockBar"></i></div>'
      + '<div class="tiny" id="mockProg">0 / 12 단계 완료</div></div>';
    h += '<div class="steps" id="mockSteps">';
    MOCK_STEPS.forEach(function (s, i) {
      h += '<div class="step" data-step="' + s.id + '"><span class="no">' + (i + 1) + '</span><span class="tt">' + esc(s.label) + '<span>' + esc(s.sub) + '</span></span>'
        + '<button class="go" data-goto="' + s.tab + '" data-part="' + s.part + '">열기</button></div>';
    });
    h += '</div>';
    h += '<div class="toolbar" style="margin-top:12px"><button class="btn dark" data-mockreport="1">📊 결과 리포트 보기</button><button class="btn ghost" data-mockreset="1">기록 초기화</button></div>';
    h += '<div id="mockReport"></div>';
    el.innerHTML = h;
    initTimers();
    refreshMock();
  }
  function refreshMock() {
    var n = mockDone();
    var bar = $('#mockBar'), pr = $('#mockProg');
    if (bar) bar.style.width = (n / MOCK_STEPS.length * 100) + '%';
    if (pr) pr.textContent = n + ' / ' + MOCK_STEPS.length + ' 단계 완료' + (n === MOCK_STEPS.length ? ' — 결과를 볼 수 있어요!' : '');
    MOCK_STEPS.forEach(function (s) {
      var row = document.querySelector('[data-step="' + s.id + '"]');
      if (row) row.classList.toggle('done', !!state.done[s.id]);
    });
  }
  function mockReportHTML() {
    var l = listeningScore(), r = readingScore(), w = writingBand(), sp = speakingBand(), ov = overallBand();
    var goal = ov !== null && ov >= 7.0;
    var h = '<div class="report"><h3>IELTS MOCK TEST RESULT</h3>';
    h += '<div class="big">' + (ov === null ? '-' : 'Band ' + ov.toFixed(1)) + '</div>';
    h += '<div style="font-size:.82rem;color:#94a3b8">' + (ov === null ? '아직 4개 영역이 모두 채점되지 않았습니다. Writing 체크리스트와 Speaking 자가 점검까지 마쳐 주세요.' : (goal ? '🎉 목표 Band 7.0 달성!' : '목표 7.0까지 ' + (7.0 - ov).toFixed(1) + ' 부족합니다.')) + '</div>';
    h += '<table><thead><tr><th>영역</th><th>결과</th><th>Band</th></tr></thead><tbody>';
    h += '<tr><td>Listening</td><td>' + l.correct + '/' + l.total + ' (' + Math.round(l.correct / l.total * 100) + '%)</td><td>' + fmt1(l.band) + '</td></tr>';
    h += '<tr><td>Reading</td><td>' + r.correct + '/' + r.total + ' (' + Math.round(r.correct / r.total * 100) + '%)</td><td>' + fmt1(r.band) + '</td></tr>';
    h += '<tr><td>Writing</td><td>체크 ' + checklistCount() + '/24</td><td>' + fmt1(w) + '</td></tr>';
    h += '<tr><td>Speaking</td><td>자기점검 ' + selfCount() + '/8</td><td>' + fmt1(sp) + '</td></tr>';
    h += '</tbody></table>';
    h += '<div class="toolbar" style="margin-top:12px"><button class="btn gold" data-copy="ALL">결과 복사</button><button class="btn ghost" data-goto="listening" data-part="l1" style="background:#1e293b;color:#e2e8f0;border-color:#334155">틀린 문제 다시 보기</button></div></div>';
    return h;
  }

  /* ---------- grading ---------- */
  function questionsOf(ctx) {
    if (ctx.charAt(0) === 'L') { var p = L.parts[+ctx.slice(1) - 1]; return p ? p.questions : []; }
    if (ctx.charAt(0) === 'R') { var pp = R.passages[+ctx.slice(1) - 1]; return pp ? pp.questions : []; }
    if (ctx === 'V') return ALL_V;
    return [];
  }
  function displayAnswer(q) {
    if (q.type === 'blank') return q.answer[0];
    if (q.type === 'mcq') return 'ABCD'[q.answer] + '. ' + q.options[q.answer];
    if (q.type === 'match') {
      for (var i = 0; i < q.options.length; i++) if (String(q.options[i]).split('.')[0] === String(q.answer)) return q.options[i];
      return q.answer;
    }
    return q.answer;
  }
  function markCard(q, ctx) {
    var v = state.answers[q.id];
    var ok = isCorrect(q, v);
    var card = document.querySelector('[data-qcard="' + q.id + '"]');
    if (!card) {
      var inp0 = document.querySelector('input[data-q="' + q.id + '"]');
      if (inp0) { inp0.classList.remove('ok', 'bad'); inp0.classList.add(ok ? 'ok' : 'bad'); }
      var sl0 = document.querySelector('[data-fbslot="' + q.id + '"]');
      if (sl0) sl0.innerHTML = feedback(q, v);
      return;
    }
    card.querySelectorAll('.opt').forEach(function (b) {
      var bv = b.getAttribute('data-v');
      b.classList.remove('sel', 'ok', 'bad');
      var mk = b.querySelector('.mk');
      if (bv === String(q.answer)) { b.classList.add('ok'); if (mk) mk.textContent = '✓'; }
      else if (bv === String(v)) { b.classList.add('bad'); if (mk) mk.textContent = '✗'; }
      else if (mk) mk.textContent = '';
    });
    var inp = card.querySelector('input[data-q]');
    if (inp) { inp.classList.remove('ok', 'bad'); inp.classList.add(ok ? 'ok' : 'bad'); }
    var sel = card.querySelector('select[data-q]');
    if (sel) { sel.classList.remove('ok', 'bad'); sel.classList.add(ok ? 'ok' : 'bad'); }
    var slot = card.querySelector('[data-fbslot="' + q.id + '"]');
    if (slot) slot.innerHTML = feedback(q, v);
  }
  function feedback(q, v) {
    var ok = isCorrect(q, v);
    var answered = !(v === undefined || v === null || v === '');
    var cls = ok ? 'ok' : (answered ? 'bad' : 'warn');
    var mine = answered ? (q.type === 'mcq' ? 'ABCD'[v] + '. ' + q.options[v] : v) : '무응답';
    var label = ok ? '정답 ✓' : (answered ? '오답' : '무응답');
    var h = '<div class="fb ' + cls + '"><b>' + label + '</b> — 정답: <b>' + esc(displayAnswer(q)) + '</b>' + (!ok && answered ? ' · 내 답: ' + esc(mine) : '');
    if (q.explain) h += '<div style="margin-top:4px">' + esc(q.explain) + '</div>';
    if (q.pron) h += '<div class="pr" style="margin-top:4px;font-size:.78rem;color:#8a6d00;background:#fff8e1;border-radius:8px;padding:5px 8px">[한글 발음] ' + pronHTML(q.pron) + '</div>';
    if (q.evidence) h += '<div class="ev">“' + esc(q.evidence) + '”</div>';
    h += '</div>';
    return h;
  }
  function gradeCtx(ctx) {
    var qs = questionsOf(ctx);
    if (!qs.length) return;
    state.checked[ctx] = true;
    state.done[ctx] = true;
    qs.forEach(function (q) { markCard(q, ctx); });
    if (ctx.charAt(0) === 'R') { var p = R.passages[+ctx.slice(1) - 1]; if (p) applyHighlights(ctx, p); }
    updateScores();
    save();
    var sc = scoreQs(qs);
    toast(sc.correct + '/' + sc.total + ' 정답 — 해설을 확인하세요');
  }
  function applyHighlights(ctx, p) {
    var container = document.getElementById('passage-' + p.id);
    if (!container) return;
    var ps = $$('p', container);
    ps.forEach(function (el) { el.innerHTML = esc(el.textContent); });
    p.questions.forEach(function (q) {
      if (!state.checked[ctx] || !q.evidence) return;
      var segs = q.evidence.split('…').map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 8; });
      for (var i = 0; i < ps.length; i++) {
        var txt = ps[i].textContent;
        var hit = null;
        for (var j = 0; j < segs.length; j++) {
          var seg = segs[j].replace(/^[“"']|[”"']$/g, '');
          if (txt.indexOf(seg) >= 0) { hit = seg; break; }
          var short = seg.split(' ').slice(0, 6).join(' ');
          if (short.length > 12 && txt.indexOf(short) >= 0) { hit = short; break; }
        }
        if (hit) {
          var idx = txt.indexOf(hit);
          var before = txt.slice(0, idx), after = txt.slice(idx + hit.length);
          if (!ps[i].querySelector('mark')) {
            ps[i].innerHTML = esc(before) + '<mark id="mark-' + q.id + '">' + esc(hit) + '</mark>' + esc(after);
          }
          break;
        }
      }
    });
  }
  function updateScores() {
    L.parts.forEach(function (p) {
      var s = scoreQs(p.questions), el = document.getElementById('score-L' + p.no);
      if (el) el.innerHTML = state.checked['L' + p.no]
        ? '정답 <b>' + s.correct + '/' + s.total + '</b> · 예상 Band <b>' + fmt1(bandFromPct(s.correct / s.total)) + '</b> <span class="tiny">(Part 기준 참고)</span>'
        : '<span class="tiny">아직 채점 전 — 답을 고르고 [채점하기]를 누르세요.</span>';
    });
    R.passages.forEach(function (p) {
      var s = scoreQs(p.questions), el = document.getElementById('score-R' + p.no);
      if (el) el.innerHTML = state.checked['R' + p.no]
        ? '정답 <b>' + s.correct + '/' + s.total + '</b> · 예상 Band <b>' + fmt1(bandFromPct(s.correct / s.total)) + '</b> <span class="tiny">(지문 기준 참고)</span>'
        : '<span class="tiny">아직 채점 전 — 답을 고르고 [채점하기]를 누르세요.</span>';
    });
    ['t1', 't2'].forEach(function (k) {
      var el = document.getElementById('wband-' + k);
      if (el) {
        var n = (state.checklist[k] || []).filter(Boolean).length;
        var b = bandFromChecks(n, W.task1.rubric.length);
        el.textContent = b ? 'Band ' + b.toFixed(1) + ' · ' + n + '/12' : n + '/12 체크';
      }
    });
    var sband = document.getElementById('sband');
    if (sband) { var b2 = speakingBand(); sband.textContent = b2 ? 'Band ' + b2.toFixed(1) + ' · ' + selfCount() + '/8' : selfCount() + '/8 점검'; }
    var vs = document.getElementById('vscore');
    if (vs) { var s3 = scoreQs(ALL_V); vs.textContent = s3.correct + ' / ' + s3.total; }
    updateHeader();
    updateHome();
    refreshMock();
  }
  function updateHeader() {
    var ov = overallBand(), el = document.getElementById('hdrBand');
    if (!el) return;
    el.textContent = ov ? ov.toFixed(1) : '-';
    el.style.color = (ov && ov >= 7) ? '#4ade80' : '#f0c419';
  }
  function updateHome() {
    var l = listeningScore(), r = readingScore(), w = writingBand(), sp = speakingBand(), vb = scoreQs(ALL_V), ov = overallBand();
    var set = function (id, val) { var el = document.getElementById(id); if (el) el.textContent = val; };
    set('hsL', fmt1(l.band)); set('hsR', fmt1(r.band)); set('hsW', fmt1(w)); set('hsS', fmt1(sp));
    set('hsOv', ov ? 'Band ' + ov.toFixed(1) : '4영역 완료 후 계산');
    var tiles = $$('#tab-home .tile .st');
    /* status lines re-render only when home is visible and not interacting */
    if (document.getElementById('tab-home').classList.contains('on')) renderHome();
  }

  /* ---------- reset ---------- */
  function resetCtx(ctx) {
    var qs = questionsOf(ctx);
    qs.forEach(function (q) {
      delete state.answers[q.id];
      var c = document.querySelector('[data-qcard="' + q.id + '"]');
      if (c) {
        var s = c.querySelector('[data-fbslot]'); if (s) s.innerHTML = '';
        c.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('ok', 'bad', 'sel'); var mk = b.querySelector('.mk'); if (mk) mk.textContent = ''; });
        var i = c.querySelector('input[data-q]'); if (i) { i.value = ''; i.classList.remove('ok', 'bad'); }
        var se = c.querySelector('select[data-q]'); if (se) { se.value = ''; se.classList.remove('ok', 'bad'); }
      } else {
        var i2 = document.querySelector('input[data-q="' + q.id + '"]'); if (i2) { i2.value = ''; i2.classList.remove('ok', 'bad'); }
        var s2 = document.querySelector('[data-fbslot="' + q.id + '"]'); if (s2) s2.innerHTML = '';
      }
    });
    delete state.checked[ctx]; delete state.done[ctx];
    if (ctx.charAt(0) === 'R') { var p = R.passages[+ctx.slice(1) - 1]; var cont = document.getElementById('passage-' + p.id); if (cont) $$('p', cont).forEach(function (e) { e.innerHTML = esc(e.textContent); }); }
    updateScores(); save(); toast('초기화했어요');
  }

  /* ---------- copy / summaries ---------- */
  function copyPlain(text, label) {
    function done() { toast(label || '복사했어요 — 채팅에 붙여넣으세요'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else fallback(text, done);
  }
  function fallback(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사가 막혀 있어요 — 길게 눌러 선택해 주세요'); }
    document.body.removeChild(ta);
  }
  function summaryFor(ctx) {
    var head = '🎯 IELTS 7.0 연습 — ', lines = [], qs = questionsOf(ctx), s = scoreQs(qs), wrong = [];
    if (ctx.charAt(0) === 'L') {
      var p = L.parts[+ctx.slice(1) - 1];
      head += 'Listening Part ' + p.no + ' (' + p.title + ')';
      lines.push('정답 ' + s.correct + '/' + s.total + ' · 예상 Band ' + fmt1(bandFromPct(s.correct / s.total)) + ' (Part 기준 참고)');
    } else if (ctx.charAt(0) === 'R') {
      var pp = R.passages[+ctx.slice(1) - 1];
      head += 'Reading Passage ' + pp.no + ' (' + pp.title + ')';
      lines.push('정답 ' + s.correct + '/' + s.total + ' · 예상 Band ' + fmt1(bandFromPct(s.correct / s.total)) + ' (지문 기준 참고)');
    } else if (ctx === 'V') {
      head += 'Band 7 어휘·패러프레이징';
      lines.push('정답 ' + s.correct + '/' + s.total + ' (' + Math.round(s.correct / s.total * 100) + '%)');
    } else if (ctx === 'S') {
      head += 'Speaking 자가 점검';
      lines.push('점검 ' + selfCount() + '/8 · 예상 Band ' + fmt1(speakingBand()));
      S.selfAssess.forEach(function (a, i) { lines.push((state.self[i] ? '✓ ' : '✗ ') + a[0] + ' — ' + a[1]); });
      return head + '\n' + lines.join('\n') + '\n\n첨삭 부탁해요.';
    } else if (ctx === 'W1' || ctx === 'W2') {
      var task = ctx === 'W1' ? 't1' : 't2', T = ctx === 'W1' ? W.task1 : W.task2;
      head += 'Writing ' + T.label;
      var n = (state.checklist[task] || []).filter(Boolean).length;
      lines.push('체크 ' + n + '/12 · 예상 Band ' + fmt1(bandFromChecks(n, 12)));
      T.prompts.forEach(function (p) {
        var wc = wordCountOf(p.id);
        if (!wc) return;
        lines.push('');
        lines.push('[' + p.title + '] ' + wc + '단어');
        lines.push(essayOf(p.id));
      });
      return head + '\n' + lines.join('\n') + '\n\n첨삭 부탁해요. (Band 7.0 목표)';
    }
    if (ctx === 'ALL') return overallSummary();
    qs.forEach(function (q) {
      if (!isCorrect(q, state.answers[q.id])) {
        var mine = state.answers[q.id];
        mine = (mine === undefined || mine === '') ? '무응답' : (q.type === 'mcq' ? 'ABCD'[mine] : mine);
        wrong.push(q.no + '. 정답 ' + displayAnswer(q) + ' | 내 답 ' + mine);
      }
    });
    lines.push('');
    lines.push(wrong.length ? '틀린 문항:\n' + wrong.join('\n') : '틀린 문항 없음 🎉');
    lines.push('');
    lines.push('첨삭 부탁해요. (Band 7.0 목표)');
    return head + '\n' + lines.join('\n');
  }
  function overallSummary() {
    var l = listeningScore(), r = readingScore(), w = writingBand(), sp = speakingBand(), ov = overallBand();
    var lines = ['🎯 IELTS 실전 모의 결과 (목표 Band 7.0)', ''];
    lines.push('Listening  ' + l.correct + '/' + l.total + ' (' + Math.round(l.correct / l.total * 100) + '%) → Band ' + fmt1(l.band));
    lines.push('Reading    ' + r.correct + '/' + r.total + ' (' + Math.round(r.correct / r.total * 100) + '%) → Band ' + fmt1(r.band));
    lines.push('Writing    체크 ' + checklistCount() + '/24 → Band ' + fmt1(w));
    lines.push('Speaking   자기점검 ' + selfCount() + '/8 → Band ' + fmt1(sp));
    lines.push('');
    lines.push('Overall: ' + (ov === null ? '4개 영역 완료 후 계산' : 'Band ' + ov.toFixed(1) + (ov >= 7 ? ' — 목표 7.0 달성 🎉' : ' — 목표까지 ' + (7 - ov).toFixed(1))));
    lines.push('');
    var wl = [], wr = [];
    ALL_L.forEach(function (q) { if (!isCorrect(q, state.answers[q.id])) { var m = state.answers[q.id]; wl.push(q.no + '. 정답 ' + displayAnswer(q) + ' | 내 답 ' + (m === undefined || m === '' ? '무응답' : m)); } });
    ALL_R.forEach(function (q) { if (!isCorrect(q, state.answers[q.id])) { var m2 = state.answers[q.id]; wr.push(q.no + '. 정답 ' + displayAnswer(q) + ' | 내 답 ' + (m2 === undefined || m2 === '' ? '무응답' : m2)); } });
    if (wl.length) lines.push('Listening 틀린 문항:\n' + wl.join('\n'));
    if (wr.length) lines.push('Reading 틀린 문항:\n' + wr.join('\n'));
    lines.push('');
    lines.push('첨삭 부탁해요. (Band 7.0 목표)');
    return lines.join('\n');
  }
  function essayOf(id) {
    var ta = document.querySelector('textarea[data-wid="' + id + '"]');
    return ta ? ta.value : (state.writing[id] || '');
  }
  function wordCountOf(id) {
    var t = essayOf(id).trim();
    return t ? t.split(/\s+/).length : 0;
  }

  /* ---------- timers ---------- */
  var timers = {};
  function initTimers() {
    $$('[data-timer]').forEach(function (el) {
      var key = el.getAttribute('data-timer');
      if (timers[key]) { timers[key].el = el; renderTimer(key); return; }
      var total = parseInt(el.getAttribute('data-total'), 10) || 60;
      timers[key] = { total: total, left: total, running: false, last: 0, el: el };
      renderTimer(key);
    });
  }
  function renderTimer(key) {
    var t = timers[key]; if (!t || !t.el) return;
    var b = $('b', t.el);
    if (b) b.textContent = mmss(t.left);
    t.el.classList.toggle('warn', t.left <= 60 && t.left > 0);
    t.el.classList.toggle('done', t.left <= 0);
    $$('.tbtn', t.el).forEach(function (btn) {
      var act = btn.getAttribute('data-tact');
      btn.classList.toggle('on', (act === 'start' && t.running) || (act === 'pause' && !t.running && t.left < t.total));
    });
  }
  function mmss(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  setInterval(function () {
    var now = Date.now();
    Object.keys(timers).forEach(function (k) {
      var t = timers[k];
      if (!t.running) return;
      var d = (now - t.last) / 1000;
      t.last = now;
      t.left = Math.max(0, t.left - d);
      if (t.left <= 0) { t.running = false; beep(); }
      renderTimer(k);
    });
  }, 250);
  function beep() {
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      var ctx = new C();
      [0, 0.18].forEach(function (off) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + off);
        g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + off + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + off + 0.15);
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + off); o.stop(ctx.currentTime + off + 0.16);
      });
      setTimeout(function () { ctx.close(); }, 600);
    } catch (e) {}
  }

  /* ---------- sequential listening playback ---------- */
  var seqAudio = null;
  function setPlayState(txt) { var el = document.getElementById('playAllState'); if (el) el.textContent = txt; }
  function togglePlayAll(btn) {
    if (seqAudio) {
      seqAudio.pause(); seqAudio = null;
      btn.textContent = '▶ 4파트 연속 재생'; setPlayState('멈췄어요'); return;
    }
    btn.textContent = '■ 연속 재생 중지';
    var i = 0;
    function next() {
      if (i >= L.parts.length) { seqAudio = null; btn.textContent = '▶ 4파트 연속 재생'; setPlayState('4파트 재생 완료'); return; }
      var a = new Audio(L.parts[i].audio);
      seqAudio = a;
      setPlayState('Part ' + L.parts[i].no + ' 재생 중 — 화면 전환은 직접 하세요');
      a.onended = function () { i++; next(); };
      a.play().catch(function () { setPlayState('재생이 막혔어요 — 다시 누르세요'); seqAudio = null; btn.textContent = '▶ 4파트 연속 재생'; });
    }
    next();
  }

  /* ---------- recorder ---------- */
  var rec = null;
  function updateRecButtons() {
    $$('[data-rec]').forEach(function (b) {
      var id = b.getAttribute('data-rec');
      var on = rec && rec.id === id;
      b.classList.toggle('recording', on);
      b.textContent = on ? '■ 중지' : '🎙 녹음';
    });
  }
  function stopRec() { if (rec && rec.mr && rec.mr.state !== 'inactive') rec.mr.stop(); }
  function startRec(id) {
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('이 브라우저에서는 녹음을 지원하지 않아요'); return; }
    stopRec();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var mr = new MediaRecorder(stream);
      var obj = { id: id, mr: mr, stream: stream, chunks: [], type: mr.mimeType || 'audio/webm' };
      rec = obj;
      mr.ondataavailable = function (e) { if (e.data && e.data.size) obj.chunks.push(e.data); };
      mr.onstop = function () {
        var blob = new Blob(obj.chunks, { type: obj.type });
        var url = URL.createObjectURL(blob);
        var slot = document.querySelector('[data-recslot="' + obj.id + '"]');
        if (slot) slot.innerHTML = '<audio controls src="' + url + '"></audio>';
        obj.stream.getTracks().forEach(function (t) { t.stop(); });
        rec = null; updateRecButtons();
      };
      mr.start(); updateRecButtons(); toast('녹음 중 — 다시 누르면 멈춥니다');
    }).catch(function () { toast('마이크 권한을 허용해 주세요'); });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var tabBtn = t.closest('[data-tab]');
    if (tabBtn) { setTab(tabBtn.getAttribute('data-tab')); return; }
    var goto = t.closest('[data-goto]');
    if (goto) {
      setTab(goto.getAttribute('data-goto'));
      var pt = goto.getAttribute('data-part'); if (pt) setPart(goto.getAttribute('data-goto'), pt);
      return;
    }
    var chip = t.closest('[data-chip]');
    if (chip) { setPart(chip.getAttribute('data-chip'), chip.getAttribute('data-part')); return; }
    var opt = t.closest('.opt[data-q]');
    if (opt) {
      var qid = opt.getAttribute('data-q');
      state.answers[qid] = opt.getAttribute('data-v');
      var card = opt.closest('[data-qcard]');
      card.querySelectorAll('.opt').forEach(function (b) {
        b.classList.remove('sel', 'ok', 'bad');
        var mk = b.querySelector('.mk'); if (mk && b !== opt) mk.textContent = '';
      });
      var fbs = card.querySelector('[data-fbslot]'); if (fbs) fbs.innerHTML = '';
      opt.classList.add('sel');
      var m = opt.querySelector('.mk'); if (m) m.textContent = '●';
      save(); updateHeader(); refreshMock(); return;
    }
    var g = t.closest('[data-grade]');
    if (g) { gradeCtx(g.getAttribute('data-grade')); return; }
    var cp = t.closest('[data-copy]');
    if (cp) { copyPlain(summaryFor(cp.getAttribute('data-copy'))); return; }
    var rs = t.closest('[data-reset]');
    if (rs) { resetCtx(rs.getAttribute('data-reset')); return; }
    var wm = t.closest('[data-wmodel]');
    if (wm) {
      var id = wm.getAttribute('data-wmodel');
      var pr = W.task1.prompts.concat(W.task2.prompts).filter(function (p) { return p.id === id; })[0];
      var slot = document.querySelector('[data-wslot="' + id + '"]');
      if (slot) slot.innerHTML = slot.innerHTML ? '' : (pr.modelAudio ? '<div class="audio" style="margin:0 0 8px"><audio controls preload="none" src="' + pr.modelAudio + '" aria-label="모범 답안 오디오"></audio></div>' : '')
        + '<div class="model">' + esc(pr.model) + '</div>'
        + (pr.pron ? '<div class="pr" style="margin-top:6px;font-size:.78rem;color:#8a6d00;background:#fff8e1;border-radius:8px;padding:6px 8px">[한글 발음] ' + pronHTML(pr.pron) + '</div>' : '');
      return;
    }
    var wk = t.closest('[data-wkeys]');
    if (wk) {
      var id2 = wk.getAttribute('data-wkeys');
      var pr2 = W.task1.prompts.concat(W.task2.prompts).filter(function (p) { return p.id === id2; })[0];
      var slot2 = document.querySelector('[data-wslot="' + id2 + '"]');
      if (slot2) slot2.innerHTML = slot2.innerHTML ? '' : '<div class="model" style="font-family:inherit;font-size:.83rem;white-space:normal"><b>핵심 표현</b><ul style="margin:6px 0 0 16px">' + pr2.keys.map(function (k) { return '<li>' + keyLine(k) + '</li>'; }).join('') + '</ul><div style="margin-top:8px"><b>구성</b><ul style="margin:4px 0 0 16px">' + pr2.structure.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div></div>';
      return;
    }
    var wc = t.closest('[data-wcopy]');
    if (wc) {
      var id3 = wc.getAttribute('data-wcopy');
      var txt = essayOf(id3);
      if (!txt.trim()) { toast('아직 작성한 답안이 없어요'); return; }
      copyPlain(txt, '답안을 복사했어요 — 채팅에 붙여넣어 첨삭받으세요');
      return;
    }
    var wch = t.closest('[data-wchip]');
    if (wch) {
      var task = wch.getAttribute('data-wchip'), wid = wch.getAttribute('data-wid');
      $$('[data-wchip="' + task + '"]').forEach(function (b) { b.classList.toggle('on', b === wch); });
      $$('[data-wblock]').forEach(function (b) { if (b.getAttribute('data-wblock').indexOf(task) === 0) b.style.display = b.getAttribute('data-wblock') === wid ? '' : 'none'; });
      return;
    }
    var rbtn = t.closest('[data-rec]');
    if (rbtn) {
      var rid = rbtn.getAttribute('data-rec');
      if (rec && rec.id === rid) stopRec(); else startRec(rid);
      return;
    }
    var pab = t.closest('[data-playall]');
    if (pab) { togglePlayAll(pab); return; }
    var dn = t.closest('[data-done]');
    if (dn) { var dk = dn.getAttribute('data-done'); state.done[dk] = true; save(); refreshMock(); toast('연습 완료로 표시했어요 (' + mockDone() + '/12)'); return; }
    var mr2 = t.closest('[data-mockreport]');
    if (mr2) { document.getElementById('mockReport').innerHTML = mockReportHTML(); updateScores(); return; }
    var mrs = t.closest('[data-mockreset]');
    if (mrs) {
      if (confirm('모의고사 기록(답안·체크)을 모두 지울까요?')) { state = { answers: {}, checked: {}, writing: {}, checklist: {}, self: {}, done: {}, mock: { left: 165 * 60 } }; localStorage.removeItem(KEY); location.reload(); }
      return;
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('input[data-q][type="text"]')) {
      state.answers[t.getAttribute('data-q')] = t.value;
      t.classList.remove('ok', 'bad');
      var card0 = t.closest('[data-qcard]');
      var fb0 = card0 ? card0.querySelector('[data-fbslot]') : document.querySelector('[data-fbslot="' + t.getAttribute('data-q') + '"]');
      if (fb0) fb0.innerHTML = '';
      save(); updateHeader(); refreshMock();
    }
    if (t.matches('textarea[data-wid]')) {
      var id = t.getAttribute('data-wid');
      state.writing[id] = t.value; updateWC(id);
      if (t.value.trim().length > 0) {
        var task = id.indexOf('t1') === 0 ? 'w1' : 'w2';
        state.done[task === 'w1' ? 'W1' : 'W2'] = wordCountOf(id) >= (task === 'w1' ? W.task1.minWords : W.task2.minWords);
      }
      save(); updateHeader(); refreshMock();
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('select[data-q]')) {
      state.answers[t.getAttribute('data-q')] = t.value;
      t.classList.remove('ok', 'bad');
      var card1 = t.closest('[data-qcard]');
      var fb1 = card1 ? card1.querySelector('[data-fbslot]') : null;
      if (fb1) fb1.innerHTML = '';
      save(); updateHeader(); refreshMock();
    }
    if (t.matches('input[data-wchk]')) {
      var task = t.getAttribute('data-wchk'), idx = +t.getAttribute('data-idx');
      var arr = state.checklist[task] || [];
      arr[idx] = t.checked;
      state.checklist[task] = arr;
      var n = arr.filter(Boolean).length;
      state.done[task === 't1' ? 'W1' : 'W2'] = n > 0;
      updateScores(); save();
    }
    if (t.matches('input[data-self]')) {
      state.self[+t.getAttribute('data-self')] = t.checked;
      updateScores(); save();
    }
  });

  /* ---------- init ---------- */
  function boot() {
    renderHome();
    renderListening();
    renderReading();
    renderWriting();
    renderSpeaking();
    renderVocab();
    renderMock();
    setTab('home');
    /* restore graded views */
    Object.keys(state.checked).forEach(function (ctx) {
      if (state.checked[ctx]) {
        questionsOf(ctx).forEach(function (q) { markCard(q, ctx); });
        if (ctx.charAt(0) === 'R') { var p = R.passages[+ctx.slice(1) - 1]; if (p) applyHighlights(ctx, p); }
      }
    });
    updateScores();
    /* writing word counts */
    W.task1.prompts.concat(W.task2.prompts).forEach(function (p) { updateWC(p.id); });
  }
  boot();
})();
