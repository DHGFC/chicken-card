(function () {
  'use strict';

  var cfg = window.CARD_CONFIG || {};
  var D = window.MENU_DATA;
  var viewEl = document.getElementById('view');
  var langbar = document.getElementById('langbar');

  /* 圖示(簡易線條圖示,不需要網路) */
  var ICONS = {
    lemon: '<ellipse cx="12" cy="12" rx="8.5" ry="5.5" transform="rotate(-35 12 12)"/><path d="M8.5 9.5l7 5M15 8l-6 8"/>',
    pepper: '<path d="M7 8c0-3 4-4 6-2 4 2 6 6 6 11-5 0-11-2-12-9z"/><path d="M13 6c0-2 1-3 3-3"/>',
    flame: '<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
    leaf: '<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19l8-8"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    back: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'
  };
  function icon(name) {
    var span = document.createElement('span');
    span.style.display = 'inline-flex';
    span.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
    return span;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // 只接受 http / https,或同一網站內的相對路徑;直接雙擊開啟(file://)時同資料夾的頁面也可以
  function safeUrl(u) {
    try {
      var parsed = new URL(u, location.href);
      var p = parsed.protocol;
      if (p === 'http:' || p === 'https:') return parsed.href;
      if (p === 'file:' && location.protocol === 'file:') return parsed.href;
      return '';
    } catch (e) { return ''; }
  }

  // 回到集點卡:帶上暫存的隨機碼,回到同一張卡
  function cardUrl() {
    var base = safeUrl(cfg.CARD_URL || 'index.html');
    if (!base) return '';
    var token = null;
    try { token = sessionStorage.getItem('cardToken'); } catch (e) {}
    if (!token) return base;
    var u = new URL(base);
    u.searchParams.set('t', token);
    return u.href;
  }

  /* 語言 */
  function liveCodes() {
    return D.langs.filter(function (l) { return l.live; }).map(function (l) { return l.code; });
  }
  function initialLang() {
    var live = liveCodes();
    var q = new URLSearchParams(location.search).get('lang');
    var saved = null;
    try { saved = localStorage.getItem('menuLang'); } catch (e) {}
    if (q && live.indexOf(q) > -1) return q;
    if (saved && live.indexOf(saved) > -1) return saved;
    return 'zh';
  }
  var lang = initialLang();

  function setLang(code) {
    lang = code;
    try { localStorage.setItem('menuLang', code); } catch (e) {}
    renderLangbar();
    render();
  }

  function renderLangbar() {
    langbar.textContent = '';
    D.langs.forEach(function (l) {
      var b = el('button', 'lang' + (l.code === lang ? ' on' : ''), l.label);
      b.type = 'button';
      if (l.live) {
        b.addEventListener('click', function () { setLang(l.code); });
      } else {
        b.setAttribute('aria-disabled', 'true');   // 尚未開放:按了沒有反應
      }
      langbar.appendChild(b);
    });
  }

  /* 畫面元件 */
  function dishVars(node, m) {
    node.style.setProperty('--band', m.band);
    node.style.setProperty('--ring', m.ring);
    node.style.setProperty('--dink', m.ink);
    node.style.setProperty('--tagbg', m.tagBg);
    node.style.setProperty('--tagfg', m.tagFg);
  }
  function allergenLine(L, d) {
    var line = el('div', 'allergen');
    line.appendChild(el('b', null, L.allergenLabel));
    line.appendChild(document.createTextNode(d.allergen.join(L.sep)));
    return line;
  }
  function tagList(d) {
    var box = el('div', 'tags');
    d.tags.forEach(function (t) { box.appendChild(el('span', 'tag', t)); });
    return box;
  }
  function ring(m) {
    var r = el('div', 'ring');
    r.appendChild(icon(m.icon));
    return r;
  }

  function showList() {
    var L = D.text[lang];
    var list = el('div', 'list');
    L.dishes.forEach(function (d, i) {
      var m = D.dishes[i];
      var card = el('div', 'dish');
      dishVars(card, m);
      card.appendChild(el('div', 'band'));
      var body = el('div', 'dbody');
      body.appendChild(ring(m));
      var text = el('div', 'dtext');
      text.appendChild(el('h2', 'dname', d.name));
      text.appendChild(tagList(d));
      var row = el('div', 'arow');
      row.appendChild(allergenLine(L, d));
      var about = el('a', 'about', L.about);
      about.href = '#' + m.id;
      about.setAttribute('aria-label', L.ariaAbout + d.name + L.ariaAboutEnd);
      about.appendChild(icon('right'));
      row.appendChild(about);
      text.appendChild(row);
      body.appendChild(text);
      card.appendChild(body);
      list.appendChild(card);
    });
    viewEl.appendChild(list);
    viewEl.appendChild(el('div', 'note', L.note));

    var toCard = el('a', 'tocard');
    toCard.id = 'toCard';
    var cardTarget = cardUrl();
    toCard.href = cardTarget || '#';   // 一個正常的連結:按下去在同一個分頁回到集點卡
    toCard.appendChild(icon('back'));
    toCard.appendChild(document.createTextNode(L.toCard));
    toCard.addEventListener('click', function (e) {
      if (!cardTarget) { e.preventDefault(); return; }
      if (cfg.NAVIGATE) { e.preventDefault(); cfg.NAVIGATE(cardTarget); }   // 測試用的導覽函式
    });
    viewEl.appendChild(toCard);
  }

  function showIntro(i) {
    var L = D.text[lang];
    var d = L.dishes[i];
    var m = D.dishes[i];

    var back = el('a', 'back');
    back.id = 'backBtn';
    back.href = '#';
    back.appendChild(icon('left'));
    back.appendChild(document.createTextNode(L.back));
    viewEl.appendChild(back);

    var hero = el('div', 'hero');
    dishVars(hero, m);
    hero.appendChild(el('div', 'band'));
    var body = el('div', 'dbody');
    body.appendChild(ring(m));
    var text = el('div', 'dtext');
    text.appendChild(el('h2', 'dname', d.name));
    text.appendChild(tagList(d));
    body.appendChild(text);
    hero.appendChild(body);
    viewEl.appendChild(hero);

    viewEl.appendChild(el('h3', 'sect', L.about));
    viewEl.appendChild(el('p', 'intro', d.intro));
    var ablock = el('div', 'ablock');
    ablock.appendChild(allergenLine(L, d));
    viewEl.appendChild(ablock);
  }

  /* 路由:menu.html = 清單;menu.html#vn = 越南風的介紹頁 */
  function currentDish() {
    var h = '';
    try { h = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (e) {}
    for (var i = 0; i < D.dishes.length; i++) {
      if (D.dishes[i].id === h) return i;
    }
    return -1;
  }

  function render() {
    document.documentElement.lang = D.text[lang].htmlLang;
    viewEl.textContent = '';
    var i = currentDish();
    if (i >= 0) showIntro(i); else showList();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  renderLangbar();
  render();
})();
