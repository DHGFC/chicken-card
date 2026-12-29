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
  // 只接受 http / https,或同一網站內的相對路徑(例如 menu.html);擋掉 javascript: 等網址。
  // 直接雙擊 index.html 開啟(file://)時,同一個資料夾的 menu.html 也要能開。
  function safeUrl(u) {
    if (!u) return '';
    try {
      var parsed = new URL(u, location.href);
      var p = parsed.protocol;
      if (p === 'http:' || p === 'https:') return parsed.href;
      if (p === 'file:' && location.protocol === 'file:') return parsed.href;
      return '';
    } catch (e) { return ''; }
  }
  var menuUrl = safeUrl(cfg.MENU_URL || 'menu.html');
  menuLink.href = menuUrl || '#';   // 讓 QR 本身就是一個正常的連結,按下去直接跳轉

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
        (function (idx) {
          el.addEventListener('click', function () { demoClick(idx); });
        })(n - 1);
      }
      grid.appendChild(el);
    }
  }

  // 示範模式:一定從第 1 格開始、依序往後蓋。只有「下一格」能蓋,點最後一格可取消。
  function demoClick(i) {
    if (swiped) return;
    if (i === stampedCount) setStamps(stampedCount + 1);
    else if (i === stampedCount - 1) setStamps(stampedCount - 1);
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
    var fromApi = safeUrl(data.menuUrl);
    if (fromApi) { menuUrl = fromApi; menuLink.href = menuUrl; }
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
    // 暫存在這個分頁,讓菜單頁的「回到集點卡」能回到同一張卡(網址上不留隨機碼)
    try { sessionStorage.setItem('cardToken', token); } catch (e) {}
    fetch(cfg.API_URL + '?t=' + encodeURIComponent(token))
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) { showStatus('找不到這張卡,請洽店員。'); return; }
        applyCard(d);
      })
      .catch(function () { showStatus('暫時無法讀取卡片,請稍後再試。'); });
  }

  // 防止點擊背面 QR Code 時被滑動翻卡攔截，直接跳轉到 MENU
  ['pointerdown', 'pointerup', 'mousedown', 'touchstart'].forEach(function (evt) {
    menuLink.addEventListener(evt, function (e) {
      e.stopPropagation();
    });
  });

  menuLink.addEventListener('click', function (e) {
    e.stopPropagation();
    if (!menuUrl) { e.preventDefault(); return; }   // 沒有可用網址:不跳轉
    if (cfg.NAVIGATE) { e.preventDefault(); cfg.NAVIGATE(menuUrl); }   // 測試用的導覽函式
    // 其餘情況交給連結本身,在同一個分頁開啟菜單
  });

  var rot = 0;
  function isBack() { return ((Math.round(rot / 180) % 2) + 2) % 2 === 1; }

  function sync() {
    var back = isBack();
    var frontEl = document.getElementById('front');
    var backEl = document.getElementById('back');
    frontEl.setAttribute('aria-hidden', back ? 'true' : 'false');
    backEl.setAttribute('aria-hidden', back ? 'false' : 'true');
    // 看不到的那一面不能被鍵盤選到(避免在正面時按到背面的 QR)
    frontEl.toggleAttribute('inert', back);
    backEl.toggleAttribute('inert', !back);
    frontEl.style.pointerEvents = back ? 'none' : 'auto';
    backEl.style.pointerEvents = back ? 'auto' : 'none';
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
    if (e.target.closest && e.target.closest('#menuLink')) return;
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