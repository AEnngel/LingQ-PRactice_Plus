/* ============================================================================
   🔤 묵음 흐리게 보기 토글 — Silent Letters (assets/silent-letters.css)
   - <button id="slToggle"> 을 누르면 <html class="sl-on"> 을 켜고 끕니다.
   - 켜면 영어 원문 문장(.sent .en 등)만 Silent Letters 글꼴로 바뀌어
     묵음 글자가 흐리게 보입니다. 한글은 그대로.
   - 상태는 localStorage 'sl-fade-v1' 에 저장돼 두 페이지(액센트 섀도잉·BBC 공부)
     에서 같은 설정을 씁니다. 기본은 OFF.
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'sl-fade-v1';
  var root = document.documentElement;

  function read() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function save(on) {
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { }
  }
  function paint(on) {
    root.classList.toggle('sl-on', on);
    var b = document.getElementById('slToggle');
    if (b) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = on ? '묵음 흐리게 보기 켜짐 — 누르면 끕니다' : '묵음 흐리게 보기 꺼짐 — 누르면 켭니다';
    }
  }

  /* 문서를 그리기 전에 저장된 상태를 바로 반영(깜빡임 방지) */
  paint(read());

  function bind() {
    paint(root.classList.contains('sl-on')); /* 버튼이 생긴 뒤 상태 글자·aria 반영 */
    var b = document.getElementById('slToggle');
    if (!b) return;
    b.addEventListener('click', function () {
      var on = !root.classList.contains('sl-on');
      paint(on);
      save(on);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
