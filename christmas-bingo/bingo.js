// Zexley Christmas bingo card generator. Runs only in this browser tab: no network requests, no storage.
// The square lists were written by Zexley with AI assistance and kept kind and family-friendly.
// A set of cards is rebuilt from three things kept only after the # in the page's link: the theme, a random seed and the number of cards.
// Browsers do not send the part after # to the website.
(function () {
  'use strict';
  var SHARE_URL = 'https://zexley.com/christmas-bingo/';
  var MAX_CARDS = 30, SQUARES = 24, FREE = 12;

  var THEMES = {
    classic: {
      label: 'Classic Christmas words',
      list: [
        'Snowman', 'Candy cane', 'Reindeer', 'Stocking', 'Wreath', 'Gingerbread', 'Sleigh', 'Ornament',
        'Mittens', 'Hot cocoa', 'Snowflake', 'North Pole', 'Elf', 'Tinsel', 'Jingle bells', 'Fireplace',
        'Present', 'Bow', 'Star', 'Angel', 'Carols', 'Chimney', 'Holly', 'Pinecone',
        'Scarf', 'Sled', 'Snow globe', 'Fairy lights', 'Nutcracker', 'Christmas tree', 'Wrapping paper', 'Cookies',
        'Milk for Santa', 'Carrot for the reindeer', 'Advent calendar', 'Poinsettia', 'Ice skates', 'Wish list', 'Snowball', 'Polar bear'
      ]
    },
    movies: {
      label: 'Christmas movie bingo',
      list: [
        'Snow starts falling at just the right moment', 'Someone moves back to their hometown', 'A big-city job vs. a small town',
        'A Christmas tree lot', 'Cookie decorating scene', 'Matching holiday sweaters', 'A snowball fight', 'Ice skating scene',
        'Someone doesn\u2019t like Christmas (at first)', 'A mysterious stranger who might be Santa', 'A train or bus through the snow',
        'A town festival or tree lighting', 'Hot cocoa with marshmallows', 'A kid writes a letter to Santa', 'Someone is stuck far from home for the holidays',
        'A sleigh bell rings', 'A snow globe close-up', 'A dog in a holiday sweater', 'A family recipe saves the day', 'A last-minute gift rush',
        'Carolers at the door', 'Someone learns the real meaning of Christmas', 'A cozy fireplace scene', 'A wish that comes true',
        'Gingerbread house contest', 'A Christmas Eve deadline', 'A heartfelt speech', 'Someone gets snowed in', 'A surprise visit home',
        'Lights go up on the whole street', 'Someone wears a Santa hat', 'A holiday market', 'Twinkling lights fill the screen',
        'A misplaced gift or mixed-up delivery', 'An elf or helper with a big job', 'Someone runs through the snow', 'A neighbor goes all out with decorations',
        'Everyone sings together', 'A grumpy character softens', 'It ends on Christmas morning'
      ]
    },
    family: {
      label: 'Family gathering bingo',
      list: [
        'Someone asks how school or work is going', 'A dish arrives covered in foil', 'Someone takes a group photo', 'A board game or card game comes out',
        'Someone naps on the couch', 'Someone says \u201cThis is delicious\u201d', 'A story from when someone was little', 'Someone helps wash the dishes',
        'A kid shows off a new toy', 'Someone wears a festive sweater', 'Someone brings a dessert', 'A video call with family far away',
        'The same holiday song plays twice', 'Someone gets a second plate', 'Someone asks for a recipe', 'Pets get a treat',
        'Someone finds their name tag or seat', 'Leftovers get packed up to take home', 'A thank-you before the meal', 'Someone wears pajamas all day',
        'Someone laughs until they cry', 'Someone arrives a little late', 'A gift is wrapped in a funny way', 'Someone says \u201cWe should do this more often\u201d',
        'A baby or toddler steals the show', 'Someone tells the same joke as last year', 'Someone tries a new dish', 'Hugs at the door',
        'Someone helps set the table', 'A walk after dinner', 'Someone asks for the Wi-Fi password', 'An old photo album comes out',
        'Someone puts on a holiday movie', 'Two people bring the same dish', 'Someone shares good news', 'Kids play outside',
        'Someone says \u201cI\u2019m so full\u201d', 'Someone hums along to a carol', 'A thank-you for the cook', 'Someone falls asleep before midnight'
      ]
    },
    chat: {
      label: 'Group chat & video call bingo',
      list: [
        'Someone posts a photo of their tree', 'A pet appears on camera', 'Someone talks while on mute', 'Someone\u2019s video freezes',
        'Someone says \u201cCan you hear me?\u201d', 'Someone joins wearing a Santa hat', 'A festive background', 'Someone shares a photo of food they made',
        'Someone sends a holiday GIF', 'Someone says happy holidays to everyone', 'A voice message', 'Someone shares a travel update',
        'Someone shows off their holiday sweater', 'Someone posts a snow photo', 'Someone shares a childhood holiday memory', 'A kid waves at the camera',
        'Someone sends a heart emoji', 'Someone shares a favorite holiday song', 'Someone asks what everyone is doing on the 25th', 'Someone recommends a holiday movie',
        'Someone posts their pet in a costume', 'Two people talk at the same time', 'Someone joins from a car or train', 'Someone holds a mug up to the camera',
        'Someone shares a cookie photo', 'Someone says they finished wrapping', 'Someone posts a throwback photo', 'Someone sends a snowman emoji',
        'Someone says \u201cMiss you all\u201d', 'Someone shows their decorations', 'Someone plays music for the group', 'Someone suggests a game',
        'Someone gives a toast with cocoa or tea', 'Someone shares a photo of the view outside', 'Someone thanks the group', 'Someone sends a sparkle emoji',
        'Someone says \u201cLet\u2019s do this again soon\u201d', 'Someone shares a recipe', 'Everyone waves goodbye', 'Someone posts a screenshot of the call'
      ]
    }
  };
  var ORDER = ['classic', 'movies', 'family', 'chat'];
  function isTheme(t) { return ORDER.indexOf(t) >= 0; }

  // Seeded random numbers: the same theme + seed always makes the same cards (cyrb53-style string hash -> mulberry32).
  function hashSeed(str) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) { var ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    return h1 >>> 0;
  }
  function rng(seedStr) {
    var a = hashSeed(String(seedStr));
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleWith(a, r) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // Fresh randomness (not reproducible) for new seeds and the caller's draw order.
  function randInt(n) {
    var c = (typeof window !== 'undefined' && (window.crypto || window.msCrypto)) || (typeof crypto !== 'undefined' ? crypto : null), buf = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n, x;
    if (!c || !c.getRandomValues) return Math.floor(Math.random() * n);
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= lim);
    return x % n;
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = randInt(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  var SEED_CHARS = 'abcdefghjkmnpqrstuvwxyz23456789';
  function newSeed() { var s = ''; for (var i = 0; i < 8; i++) s += SEED_CHARS.charAt(randInt(SEED_CHARS.length)); return s; }

  // Card = 25 cells (row by row); cell 12 is the free center (null). The other 24 are item indexes into the theme list.
  // Cards in one set are all different: if a card would use exactly the same 24 squares as an earlier card, it is drawn again.
  function makeCards(theme, seed, n) {
    var list = THEMES[theme].list, r = rng(theme + ':' + seed), cards = [], keys = {};
    n = Math.max(1, Math.min(MAX_CARDS, n | 0));
    while (cards.length < n) {
      var idx = shuffleWith(list.map(function (_, i) { return i; }), r).slice(0, SQUARES);
      var key = idx.slice().sort(function (x, y) { return x - y; }).join(',');
      if (keys[key]) continue;
      keys[key] = true;
      idx.splice(FREE, 0, null);
      cards.push(idx);
    }
    return cards;
  }
  // The caller draws every square in the theme exactly once, in a fresh random order.
  function callerOrder(theme) { return shuffle(THEMES[theme].list.map(function (_, i) { return i; })); }
  var LINES = (function () {
    var L = [], i, j;
    for (i = 0; i < 5; i++) { var row = [], col = []; for (j = 0; j < 5; j++) { row.push(i * 5 + j); col.push(j * 5 + i); } L.push(row, col); }
    L.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
    return L;
  })();
  function hasBingo(marked) { return LINES.some(function (l) { return l.every(function (c) { return c === FREE || marked[c]; }); }); }

  // Link format: #t=<theme>&s=<seed>&n=<cards>[&c=<one card>]. Anything else in the hash is ignored.
  function makeHash(theme, seed, n, c) { return '#t=' + theme + '&s=' + seed + '&n=' + n + (c ? '&c=' + c : ''); }
  function parseHash(h) {
    var m = /^#t=([a-z]+)&s=([a-z0-9]{4,16})&n=(\d{1,2})(?:&c=(\d{1,2}))?$/.exec(String(h || ''));
    if (!m || !isTheme(m[1])) return null;
    var n = +m[3], c = m[4] ? +m[4] : 0;
    if (n < 1 || n > MAX_CARDS || (m[4] && (c < 1 || c > n))) return null;
    return { theme: m[1], seed: m[2], n: n, c: c };
  }

  var API = { THEMES: THEMES, ORDER: ORDER, MAX_CARDS: MAX_CARDS, FREE: FREE, LINES: LINES, rng: rng, hashSeed: hashSeed, makeCards: makeCards, callerOrder: callerOrder,
    hasBingo: hasBingo, makeHash: makeHash, parseHash: parseHash, newSeed: newSeed, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL };
  if (typeof window === 'undefined') { if (typeof module !== 'undefined') module.exports = API; return; }

  // ---------- page ----------
  var $ = function (id) { return document.getElementById(id); };
  var state = { theme: 'classic', seed: '', n: 4, only: 0, cards: [], marks: [], calls: [], called: 0 };
  API.state = state;
  window.__zexleyCbg = API;
  if (!$('cbg-form')) return;

  function status(id, msg) { var s = $(id); s.textContent = ''; setTimeout(function () { s.textContent = msg; }, 30); }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea'), ok = false;
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
    document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    } else done(fallbackCopy(text));
  }
  function readForm() {
    var r = document.querySelector('input[name="cbg-theme"]:checked');
    state.theme = r && isTheme(r.value) ? r.value : 'classic';
    var n = parseInt($('cbg-count').value, 10);
    state.n = n >= 1 && n <= MAX_CARDS ? n : 4;
  }
  function setForm() {
    var r = $('cbg-t-' + state.theme); if (r) r.checked = true;
    $('cbg-count').value = String(state.n);
  }
  function linkFor(c) { return SHARE_URL + makeHash(state.theme, state.seed, state.n, c); }

  function renderCards() {
    var wrap = $('cbg-cards'), list = THEMES[state.theme].list, label = THEMES[state.theme].label;
    wrap.textContent = ''; state.marks = [];
    wrap.className = 'cbg-cards' + (state.theme === 'classic' ? '' : ' cbg-long');
    state.cards.forEach(function (card, k) {
      if (state.only && state.only !== k + 1) { state.marks.push(null); return; }
      var marks = {}; state.marks.push(marks);
      var art = document.createElement('article'), h = document.createElement('h3'), grid = document.createElement('div'), foot = document.createElement('p');
      art.className = 'cbg-card'; art.id = 'cbg-card-' + (k + 1);
      h.className = 'cbg-card-h'; h.textContent = 'Christmas bingo \u00b7 Card ' + (k + 1) + ' of ' + state.n;
      grid.className = 'cbg-grid'; grid.setAttribute('role', 'grid'); grid.setAttribute('aria-label', 'Card ' + (k + 1) + ', 5 by 5, free center');
      ['B', 'I', 'N', 'G', 'O'].forEach(function (ch) { var d = document.createElement('div'); d.className = 'cbg-head'; d.setAttribute('aria-hidden', 'true'); d.textContent = ch; grid.appendChild(d); });
      card.forEach(function (item, i) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'cbg-cell'; b.dataset.cell = String(i);
        if (item === null) { b.className += ' cbg-free is-marked'; b.textContent = 'FREE'; b.disabled = true; b.setAttribute('aria-label', 'Free square'); }
        else {
          b.textContent = list[item]; b.setAttribute('aria-pressed', 'false');
          b.addEventListener('click', function () {
            marks[i] = !marks[i]; b.classList.toggle('is-marked', !!marks[i]); b.setAttribute('aria-pressed', marks[i] ? 'true' : 'false');
            var win = hasBingo(marks); art.classList.toggle('has-bingo', win);
            if (win) status('cbg-status', 'Bingo on card ' + (k + 1) + '! Check the squares against the caller list.');
          });
        }
        grid.appendChild(b);
      });
      foot.className = 'cbg-card-foot'; foot.textContent = label + ' \u00b7 set ' + state.seed + ' \u00b7 zexley.com/christmas-bingo';
      art.appendChild(h); art.appendChild(grid); art.appendChild(foot);
      wrap.appendChild(art);
    });
    $('cbg-result-h').textContent = state.only ? 'Your card: ' + label + ' (card ' + state.only + ' of ' + state.n + ')' : 'Your cards: ' + label + ' (' + state.n + (state.n === 1 ? ' card' : ' cards') + ')';
    $('cbg-result').hidden = false;
    $('cbg-showall').hidden = !state.only;
    $('cbg-caller').hidden = !!state.only;
  }
  function resetCaller() {
    state.calls = callerOrder(state.theme); state.called = 0;
    $('cbg-current').textContent = 'Press Call next to draw the first square.';
    $('cbg-called').textContent = ''; $('cbg-left').textContent = state.calls.length + ' squares left to call.';
    $('cbg-next').disabled = false;
    renderCallerSheet();
  }
  function renderCallerSheet() {
    var ol = $('cbg-sheet'), list = THEMES[state.theme].list;
    ol.textContent = '';
    list.map(function (s) { return s; }).sort(function (a, b) { return a.localeCompare(b); }).forEach(function (s) { var li = document.createElement('li'); li.textContent = s; ol.appendChild(li); });
    $('cbg-sheet-h').textContent = 'Caller checklist: ' + THEMES[state.theme].label + ' (' + list.length + ' squares)';
  }
  function callNext() {
    if (state.called >= state.calls.length) return;
    var s = THEMES[state.theme].list[state.calls[state.called++]];
    $('cbg-current').textContent = state.called + '. ' + s;
    var li = document.createElement('li'); li.textContent = s; $('cbg-called').appendChild(li);
    var left = state.calls.length - state.called;
    $('cbg-left').textContent = left ? left + (left === 1 ? ' square left to call.' : ' squares left to call.') : 'Every square has been called.';
    if (!left) $('cbg-next').disabled = true;
  }
  function show(fromHash) {
    state.cards = makeCards(state.theme, state.seed, state.n);
    renderCards(); resetCaller();
    var h = makeHash(state.theme, state.seed, state.n, state.only);
    if (location.hash !== h) history.replaceState(null, '', h);
    if (!fromHash) status('cbg-status', 'Made ' + state.n + (state.n === 1 ? ' card' : ' different cards') + '. The link in your address bar now opens this same set.');
  }
  function generate() { readForm(); state.seed = newSeed(); state.only = 0; show(false); }
  function fromHash() {
    var p = parseHash(location.hash);
    if (!p) { if (location.hash && location.hash !== '#') status('cbg-status', 'That bingo link isn\u2019t complete, so here\u2019s a fresh start. Pick a theme and press Make cards.'); return; }
    state.theme = p.theme; state.seed = p.seed; state.n = p.n; state.only = p.c; setForm(); show(true);
    status('cbg-status', p.c ? 'This is card ' + p.c + ' of ' + p.n + '. Tap a square when it\u2019s called.' : 'Opened the set of ' + p.n + ' cards from the link.');
  }
  function playerLinks() {
    var lines = ['\ud83c\udf84 Christmas bingo (' + THEMES[state.theme].label + ')! Tap one number, keep that card and tap squares as they\u2019re called. Free center.'];
    for (var c = 1; c <= state.n; c++) lines.push('Card ' + c + ': ' + linkFor(c));
    return lines.join('\n');
  }

  $('cbg-form').addEventListener('submit', function (e) { e.preventDefault(); generate(); });
  $('cbg-print').addEventListener('click', function () { document.body.classList.remove('cbg-print-sheet'); window.print(); });
  $('cbg-print-sheet').addEventListener('click', function () { document.body.classList.add('cbg-print-sheet'); window.print(); });
  window.addEventListener('afterprint', function () { document.body.classList.remove('cbg-print-sheet'); });
  $('cbg-perpage').addEventListener('change', function () { document.body.setAttribute('data-perpage', $('cbg-perpage').value === '4' ? '4' : ($('cbg-perpage').value === '1' ? '1' : '2')); });
  $('cbg-copy-set').addEventListener('click', function () {
    var u = linkFor(0); copyText(u, function (ok) { status('cbg-status', ok ? 'Link to this set copied. It opens the same ' + state.n + (state.n === 1 ? ' card.' : ' cards.') : 'Copy this link: ' + u); });
  });
  $('cbg-copy-players').addEventListener('click', function () {
    var t = playerLinks(); copyText(t, function (ok) { status('cbg-status', ok ? 'Card links copied. Paste them into the group chat; each player taps one number.' : 'Couldn\u2019t copy automatically. Use Copy link to this set instead.'); });
  });
  $('cbg-showall').addEventListener('click', function () { state.only = 0; show(true); status('cbg-status', 'Showing all ' + state.n + ' cards.'); });
  $('cbg-next').addEventListener('click', callNext);
  $('cbg-restart').addEventListener('click', function () { resetCaller(); status('cbg-cstatus', 'New calling round: the squares will come up in a new order.'); });
  $('cbg-share').addEventListener('click', function () {
    var data = { title: 'Christmas bingo card generator', text: 'Free printable Christmas bingo cards with a caller list.', url: SHARE_URL };
    var fb = function () { copyText(SHARE_URL, function (ok) { status('cbg-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); }); };
    if (navigator.share) navigator.share(data).then(function () { status('cbg-sstatus', 'Thanks for sharing.'); }, function (err) { if (!(err && err.name === 'AbortError')) fb(); });
    else fb();
  });
  window.addEventListener('hashchange', fromHash);
  document.body.setAttribute('data-perpage', '2');
  fromHash();
})();
