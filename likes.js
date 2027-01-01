/* 시선마루 기사 공감 — 전 독자 합산 실시간 카운터 (2027-01-01)
   카운터: Abacus (https://abacus.jasoncameron.dev) · 이름공간 siseonmaru-com · 키 = 기사 id
     - 읽기   GET /get/siseonmaru-com/<id>   (0이거나 없는 기사는 404 → 숫자 숨김)
     - 누르기 GET /hit/siseonmaru-com/<id>   (+1, 새 값을 돌려줌)
   Abacus는 공개 감소(/down)를 제공하지 않으므로 이미 누른 기사는 다시 세지 않고
   "공감해 주셨어요" 안내만 유지합니다(가짜 감소 없음).
   한 번 누른 표시는 localStorage 의 siseonmaru_liked_<id> 에 남겨 재방문에도 유지합니다.
   GA4: article_like 이벤트 (article_id, article_title, event_category: 'engagement') */
(function () {
  'use strict';

  var API_BASE = 'https://abacus.jasoncameron.dev';
  var NAMESPACE = 'siseonmaru-com';
  var STORE_PREFIX = 'siseonmaru_liked_';
  var VERSION = '20270101-likebtn';

  var HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';

  function isValidCount(v) {
    return typeof v === 'number' && isFinite(v) && v >= 0;
  }

  function formatCount(n) {
    try { return Number(n).toLocaleString('ko-KR'); }
    catch (err) { return String(n); }
  }

  function getStored(id) {
    try { return window.localStorage.getItem(STORE_PREFIX + id) === '1'; }
    catch (err) { return false; }
  }

  function setStored(id) {
    try { window.localStorage.setItem(STORE_PREFIX + id, '1'); }
    catch (err) { /* 저장을 막아 둔 브라우저에서는 이번 방문 동안만 유지 */ }
  }

  function counterURL(action, id) {
    return API_BASE + '/' + action + '/' + NAMESPACE + '/' + encodeURIComponent(id) + '?t=' + Date.now();
  }

  /* 현재 숫자 읽기 — 없으면 404 → 0, 연결 실패 → null(숫자를 숨긴 채 버튼만) */
  function readCount(id, done) {
    if (typeof window.fetch !== 'function') { done(null); return; }
    window.fetch(counterURL('get', id), { method: 'GET', cache: 'no-store' })
      .then(function (res) {
        if (res.status === 404) return { value: 0 };
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        done(data && isValidCount(data.value) ? data.value : null);
      })
      .catch(function () { done(null); });
  }

  /* 공감 +1 — 성공하면 새 값을 돌려줍니다 */
  function hitCount(id, done) {
    if (typeof window.fetch !== 'function') { done(false, null); return; }
    window.fetch(counterURL('hit', id), { method: 'GET', cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        if (data && isValidCount(data.value)) done(true, data.value);
        else done(false, null);
      })
      .catch(function () { done(false, null); });
  }

  function pageTitle() {
    var og = document.querySelector('meta[property="og:title"]');
    var t = og ? (og.getAttribute('content') || '') : '';
    if (!t) t = document.title || '';
    return t.replace(/^\s*시선마루\s*[·|]\s*/, '').trim();
  }

  function articleIdFromPage() {
    var canon = document.querySelector('link[rel="canonical"]');
    var href = canon ? (canon.getAttribute('href') || '') : '';
    var m = href.match(/\/article\/([^\/?#]+)\/?/);
    if (m) {
      try { return decodeURIComponent(m[1]); } catch (err) { return m[1]; }
    }
    var p = (window.location.pathname || '').match(/\/article\/([^\/?#]+)\/?/);
    if (p) {
      try { return decodeURIComponent(p[1]); } catch (err) { return p[1]; }
    }
    return '';
  }

  /* anchor(.sharebar) 바로 위에 공감 버튼을 끼워 넣습니다 */
  function mount(anchor, opts) {
    if (!anchor || !anchor.parentNode) return null;
    opts = opts || {};
    var id = String(opts.id || '').trim();
    if (!id) return null;
    var title = String(opts.title || pageTitle() || document.title || '').trim();

    /* 같은 기사 버튼이 이미 있으면 지우고 새로 그립니다 */
    var parent = anchor.parentNode;
    Array.prototype.forEach.call(parent.querySelectorAll('.article-like'), function (old) {
      if (old.getAttribute('data-like-id') === id) old.parentNode.removeChild(old);
    });

    var section = document.createElement('section');
    section.className = 'article-like';
    section.setAttribute('data-like-id', id);
    section.setAttribute('aria-label', '이 기사 공감');

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'likebtn';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', '이 기사에 공감하기');

    var heart = document.createElement('span');
    heart.className = 'likebtn__heart';
    heart.setAttribute('aria-hidden', 'true');
    heart.innerHTML = HEART_SVG;

    var label = document.createElement('span');
    label.className = 'likebtn__label';
    label.textContent = '공감';

    var count = document.createElement('span');
    count.className = 'likebtn__count';
    count.hidden = true;

    btn.appendChild(heart);
    btn.appendChild(label);
    btn.appendChild(count);

    var note = document.createElement('span');
    note.className = 'likebtn__note';
    note.setAttribute('role', 'status');
    note.setAttribute('aria-live', 'polite');

    section.appendChild(btn);
    section.appendChild(note);
    parent.insertBefore(section, anchor);

    var state = {
      id: id,
      title: title,
      liked: getStored(id),
      count: null,
      busy: false,
      failed: false
    };

    function render() {
      btn.classList.toggle('is-liked', state.liked);
      btn.setAttribute('aria-pressed', state.liked ? 'true' : 'false');
      btn.setAttribute('aria-label', state.liked ? '공감한 기사예요' : '이 기사에 공감하기');
      if (state.count !== null && state.count > 0) {
        count.hidden = false;
        count.textContent = formatCount(state.count);
      } else {
        count.hidden = true;
        count.textContent = '';
      }
      if (state.liked) note.textContent = '공감해 주셨어요';
      else if (state.failed) note.textContent = '지금은 공감을 저장하지 못했어요. 잠시 후 다시 눌러 주세요.';
      else note.textContent = '';
    }

    function pulseNote() {
      if (!note.textContent) return;
      note.classList.remove('is-pulse');
      void note.offsetWidth;
      note.classList.add('is-pulse');
    }

    btn.addEventListener('click', function () {
      if (state.busy) return;
      if (state.liked) {
        /* 재클릭: 내려가지 않고 차분하게 안내만 합니다 */
        render();
        pulseNote();
        return;
      }
      state.busy = true;
      state.failed = false;
      btn.classList.add('is-busy');
      hitCount(state.id, function (ok, value) {
        state.busy = false;
        btn.classList.remove('is-busy');
        if (!ok) {
          state.failed = true;
          render();
          pulseNote();
          return;
        }
        state.count = value;
        state.liked = true;
        setStored(state.id);
        render();

        heart.classList.remove('is-pop');
        void heart.offsetWidth;
        heart.classList.add('is-pop');

        if (typeof window.gtag === 'function') {
          window.gtag('event', 'article_like', {
            article_id: state.id,
            article_title: state.title,
            event_category: 'engagement'
          });
        }
      });
    });

    render();

    /* 이미 누른 기사라면 새로 세지 않고 현재 숫자만 확인합니다 */
    readCount(state.id, function (value) {
      if (value === null) return;
      state.count = value;
      render();
    });

    return section;
  }

  /* 정적 기사 페이지: canonical 의 /article/<id>/ 를 읽어 퍼가기 바 위에 스스로 붙입니다.
     앱(index.html)은 기사 읽기 창을 열 때 window.SiseonmaruLike.mount(...) 를 직접 부릅니다. */
  function autoMount() {
    if (document.querySelector('.article-like')) return;
    var anchors = document.querySelectorAll('.sharebar');
    if (!anchors.length) return;
    var id = articleIdFromPage();
    if (!id) return;
    mount(anchors[0], { id: id, title: pageTitle() });
  }

  window.SiseonmaruLike = {
    mount: mount,
    autoMount: autoMount,
    namespace: NAMESPACE,
    version: VERSION
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})();
