(function () {
  'use strict';

  var cfg = window.CARD_CONFIG || {};
  var TOTAL = 21;
  var BLUE = [1, 3, 8, 9, 10];
  var WHITE = [2];

  var demoMode = !cfg.API_URL;
  var stampedCount = 0;
  var stampEls = [];
  var swiped = false;

  var grid = document.getElementById('grid');
  var scene = document.getElementById('scene');
  var card = document.getElementById('card');
  var statusEl = document.getElementById('status');
  var menuLink = document.getElementById('menuLink');
  function isHttp(u) { return /^https?:\/\//i.test(u || ''); }
  var menuUrl = isHttp(cfg.MENU_URL) ? cfg.MENU_URL : '';

  function colorClass(n) {
    if (BLUE.indexOf(n) > -1) return 'blue';
    if (WHITE.indexOf(n) > -1) return 'white';
    return 'red';
  }

  function buildGrid() {
    for (var n = 1; n <= TOTAL; n++) {
      var el = document.createElement('div');
      el.className = 'stamp ' + colorClass(n) + (demoMode ? ' demo' : '');
      el.textContent = n;
      el.setAttribute('aria-label', '第 ' + n + ' 格');
      stampEls.push(el);
      if (demoMode) {
        (function (node) {
          node.addEventListener('click', function () {
            if (swiped) return;
            node.classList.toggle('on');
          });
        })(el);
      }
      grid.appendChild(el);
    }
  }

  function setStamps(count) {
    stampedCount = Math.max(0, Math.min(TOTAL, parseInt(count, 10) || 0));
    stampEls.forEach(function (el, i) {
      el.classList.toggle('on', i < stampedCount);
    });
  }

  function formatExpires(value) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
    if (!m) return '有效期限 ____ / ____ / ____ 止';
    return '有效期限 ' + m[1] + ' / ' + m[2] + ' / ' + m[3] + ' 止';
  }

  function applyCard(data) {
    document.getElementById('cardNo').textContent = data.displayNo || '---';
    document.getElementById('expires').textContent = formatExpires(data.expires);
    setStamps(data.stamps);
    if (isHttp(data.menuUrl)) menuUrl = data.menuUrl;
  }

  function showStatus(msg) { statusEl.textContent = msg; }

  function load() {
    if (demoMode) {
      applyCard(cfg.DEMO || { displayNo: '001', stamps: 5, expires: '' });
      return;
    }
    var token = new URLSearchParams(location.search).get('t');
    if (!token) {
      showStatus('請從店家提供的連結開啟這張卡。');
      return;
    }
    fetch(cfg.API_URL + '?t=' + encodeURIComponent(token))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) { showStatus('找不到這張卡,請洽店員。'); return; }
        applyCard(d);
      })
      .catch(function () { showStatus('暫時無法讀取卡片,請稍後再試。'); });
  }

  menuLink.addEventListener('click', function (e) {
    if (swiped || !menuUrl) { e.preventDefault(); return; }
    e.preventDefault();
    window.open(menuUrl, '_blank', 'noopener');
  });

  var rot = 0;
  function isBack() { return ((Math.round(rot / 180) % 2) + 2) % 2 === 1; }

  function sync() {
    var back = isBack();
    document.getElementById('front').setAttribute('aria-hidden', back ? 'true' : 'false');
    document.getElementById('back').setAttribute('aria-hidden', back ? 'false' : 'true');
    document.getElementById('btnFront').classList.toggle('current', !back);
    document.getElementById('btnBack').classList.toggle('current', back);
  }

  function turn(dir) {
    rot += dir * 180;
    card.style.transform = 'rotateY(' + rot + 'deg)';
    sync();
  }

  var startX = null;
  scene.addEventListener('pointerdown', function (e) {
    startX = e.clientX;
    scene.style.cursor = 'grabbing';
  });
  scene.addEventListener('pointerup', function (e) {
    scene.style.cursor = 'grab';
    if (startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) {
      swiped = true;
      turn(dx > 0 ? 1 : -1);
      setTimeout(function () { swiped = false; }, 300);
    }
  });
  scene.addEventListener('pointercancel', function () {
    startX = null;
    scene.style.cursor = 'grab';
  });
  scene.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });

  document.getElementById('btnFront').addEventListener('click', function () { if (isBack()) turn(1); });
  document.getElementById('btnBack').addEventListener('click', function () { if (!isBack()) turn(1); });

  buildGrid();
  sync();
  load();
})();
