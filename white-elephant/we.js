// Zexley white elephant gift exchange helper. Runs only in this browser tab: no network requests, no storage.
// The page copy and rules card were written by Zexley with AI assistance.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/white-elephant/';
  var MAX_PLAYERS = 100, MAX_NAME = 40;

  // Uniform random integer in [0, n) from the browser's secure random numbers (rejection sampling, no modulo bias).
  function randInt(n) {
    var c = window.crypto || window.msCrypto, buf = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n, x;
    if (!c || !c.getRandomValues) return Math.floor(Math.random() * n);
    do { c.getRandomValues(buf); x = buf[0]; } while (x >= lim);
    return x % n;
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = randInt(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // A new random order. If `prev` is given (and there are 2+ players), the result is guaranteed to differ from it.
  function drawOrder(players, prev) {
    var out, tries = 0;
    do { out = shuffle(players.slice()); tries++; }
    while (prev && players.length > 1 && out.join('\u0000') === prev.join('\u0000') && tries < 1000);
    return out;
  }
  function cleanName(s) {
    return String(s).replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME).trim();
  }
  // Names: one per line or separated by commas. Returns {names, error}.
  function parseNames(text) {
    var names = String(text || '').split(/[\n,]+/).map(cleanName).filter(function (n) { return n.length > 0; });
    if (names.length === 0) return { names: [], error: '' };
    if (names.length < 2) return { names: names, error: 'Add at least 2 players.' };
    if (names.length > MAX_PLAYERS) return { names: names, error: 'That\u2019s more than ' + MAX_PLAYERS + ' players. Split into smaller games.' };
    var seen = {};
    for (var i = 0; i < names.length; i++) {
      var k = names[i].toLowerCase();
      if (seen[k]) return { names: names, error: 'Two players are called \u201c' + names[i] + '\u201d. Add an initial so you can tell them apart.' };
      seen[k] = true;
    }
    return { names: names, error: '' };
  }
  // Steal rules: limit 0 = no limit. A gift can be stolen while its count is below the limit.
  function canSteal(count, limit) { return !limit || count < limit; }
  function isFrozen(count, limit) { return !!limit && count >= limit; }

  var state = { mode: 'names', players: [], order: null, steals: [] };

  function status(msg) { var s = $('we-status'); s.textContent = ''; setTimeout(function () { s.textContent = msg; }, 30); }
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

  function limit() { return parseInt($('we-limit').value, 10) || 0; }
  function ruleLines() {
    var L = limit(), out = [];
    out.push('On your turn: open a new gift, or steal one that\u2019s already open.');
    out.push('If your gift is stolen, open a new gift or steal a different one.');
    if ($('we-noback').checked) out.push('No stealing straight back the gift that was just taken from you.');
    out.push(L ? 'A gift is frozen after its ' + (L === 2 ? '2nd' : '3rd') + ' steal and stays with whoever has it.' : 'No steal limit: any opened gift can be stolen.');
    if ($('we-final').checked) out.push('When every gift is open, player 1 gets one final swap with any gift that isn\u2019t frozen.');
    return out;
  }
  function renderRules() {
    var ul = $('we-rulelist'); ul.textContent = '';
    ruleLines().forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ul.appendChild(li); });
    renderSwapNote();
    renderTracker();
  }
  function label(i) { return state.mode === 'names' ? state.order[i] : 'Seat ' + (i + 1); }
  function renderSwapNote() {
    var p = $('we-swapnote');
    if (!state.order || !$('we-final').checked) { p.hidden = true; p.textContent = ''; return; }
    p.hidden = false;
    p.textContent = state.mode === 'names'
      ? 'Final swap: when every gift is open, ' + state.order[0] + ' (player 1) gets one last swap with any gift that isn\u2019t frozen.'
      : 'Final swap: when every gift is open, whoever has number 1 gets one last swap with any gift that isn\u2019t frozen.';
  }
  function renderOrder() {
    var ol = $('we-order'); ol.textContent = '';
    state.order.forEach(function (v, i) {
      var li = document.createElement('li'), n = document.createElement('span'), w = document.createElement('span');
      n.className = 'we-num'; w.className = 'we-who';
      if (state.mode === 'names') { n.textContent = '#' + (i + 1); w.textContent = v; }
      else { n.textContent = '#' + v; w.textContent = 'Seat ' + (i + 1); }
      li.appendChild(n); li.appendChild(w); ol.appendChild(li);
    });
    $('we-result-h').textContent = state.mode === 'names' ? 'Turn order (' + state.order.length + ' players)' : 'Numbers for ' + state.order.length + ' seats';
    $('we-result-intro').textContent = state.mode === 'names'
      ? 'Player #1 goes first, then #2, and so on.'
      : 'Go around the room from any agreed starting seat: the first person gets the first number shown, the next person the second, and so on. Number 1 goes first.';
    $('we-result').hidden = false;
    renderSwapNote();
  }
  function orderText() {
    if (!state.order) return '';
    var lines = ['White elephant turn order:'];
    state.order.forEach(function (v, i) { lines.push(state.mode === 'names' ? (i + 1) + '. ' + v : 'Seat ' + (i + 1) + ': #' + v); });
    lines.push('', 'House rules:');
    ruleLines().forEach(function (t) { lines.push('- ' + t); });
    return lines.join('\n');
  }

  function readPlayers() {
    var text = $('we-names').value, parsed = parseNames(text);
    if (parsed.names.length) {
      if (parsed.error) return { error: parsed.error };
      return { mode: 'names', players: parsed.names };
    }
    var c = parseInt($('we-count').value, 10);
    if (!c) return { error: 'Type the players\u2019 names, or just enter how many people are playing.' };
    if (c < 2 || c > MAX_PLAYERS) return { error: 'Enter a number of players from 2 to ' + MAX_PLAYERS + '.' };
    var nums = []; for (var i = 1; i <= c; i++) nums.push(i);
    return { mode: 'count', players: nums };
  }
  function showError(msg) { var e = $('we-error'); e.textContent = msg; e.hidden = !msg; if (msg) e.focus(); }

  function draw(e, redraw) {
    if (e) e.preventDefault();
    var r = readPlayers();
    if (r.error) { showError(r.error); return; }
    showError('');
    var same = redraw && state.order && state.mode === r.mode && state.players.join('\u0000') === r.players.join('\u0000');
    state.mode = r.mode; state.players = r.players;
    state.order = drawOrder(r.players, same ? state.order : null);
    renderOrder();
    $('we-redraw').hidden = false; $('we-copy').hidden = false;
    if (state.steals.length !== state.players.length && !$('we-tracker-box').hidden) resetTracker();
    status(redraw ? 'New order drawn.' : 'Order drawn.');
  }

  // Steal tracker (in memory only).
  function resetTracker() {
    var n = state.players.length || parseInt($('we-count').value, 10) || 0;
    state.steals = []; for (var i = 0; i < n; i++) state.steals.push(0);
    var ul = $('we-tracker'); ul.textContent = '';
    state.steals.forEach(function (_, i) {
      var li = document.createElement('li'), inp = document.createElement('input'), cnt = document.createElement('span'),
        plus = document.createElement('button'), minus = document.createElement('button');
      inp.type = 'text'; inp.maxLength = 40; inp.autocomplete = 'off'; inp.spellcheck = false;
      inp.placeholder = 'Gift ' + (i + 1); inp.setAttribute('aria-label', 'Name for gift ' + (i + 1) + ' (optional)');
      cnt.className = 'we-count'; cnt.setAttribute('aria-live', 'polite');
      plus.type = 'button'; plus.className = 'btn btn-ghost we-steal'; plus.textContent = '+ Steal';
      minus.type = 'button'; minus.className = 'btn btn-ghost we-undo'; minus.textContent = 'Undo';
      plus.setAttribute('aria-label', 'Add a steal to gift ' + (i + 1)); minus.setAttribute('aria-label', 'Undo a steal on gift ' + (i + 1));
      plus.addEventListener('click', function () { steal(i); });
      minus.addEventListener('click', function () { if (state.steals[i] > 0) { state.steals[i]--; renderTracker(); } });
      li.appendChild(inp); li.appendChild(cnt); li.appendChild(plus); li.appendChild(minus); ul.appendChild(li);
    });
    renderTracker();
  }
  function steal(i) {
    var L = limit();
    if (!canSteal(state.steals[i], L)) { status('That gift is frozen. It stays where it is.'); return false; }
    state.steals[i]++;
    renderTracker();
    if (isFrozen(state.steals[i], L)) status('Gift ' + (i + 1) + ' is now frozen after ' + state.steals[i] + ' steals.');
    return true;
  }
  function renderTracker() {
    var L = limit(), lis = $('we-tracker').children;
    for (var i = 0; i < lis.length; i++) {
      var c = state.steals[i] || 0, fr = isFrozen(c, L);
      lis[i].className = fr ? 'frozen' : '';
      lis[i].querySelector('.we-count').textContent = c + (c === 1 ? ' steal' : ' steals') + (fr ? ' \u00b7 frozen' : '');
      lis[i].querySelector('.we-steal').disabled = fr;
      lis[i].querySelector('.we-undo').disabled = c === 0;
    }
  }
  function startTracker() {
    var n = state.players.length || parseInt($('we-count').value, 10) || parseNames($('we-names').value).names.length;
    if (!n || n < 2) { status('Draw the turn order first, or enter how many people are playing.'); return; }
    if (!state.players.length) { var p = []; for (var k = 0; k < n; k++) p.push(k + 1); state.players = p; }
    $('we-tracker-box').hidden = false; $('we-track-start').textContent = 'Reset the steal tracker';
    resetTracker();
    status('Steal tracker ready for ' + state.steals.length + ' gifts.');
  }

  function share() {
    var data = { title: 'White elephant gift exchange helper', text: 'Free white elephant number generator: draw the turn order, pick house rules, track steals.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status(ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status(ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyWe = { shuffle: shuffle, drawOrder: drawOrder, parseNames: parseNames, cleanName: cleanName, canSteal: canSteal, isFrozen: isFrozen, randInt: randInt, SHARE_URL: SHARE_URL, state: state, orderText: orderText };
  if (!document.getElementById('we-form')) return;
  $('we-form').addEventListener('submit', function (e) { draw(e, false); });
  $('we-redraw').addEventListener('click', function () { draw(null, true); });
  $('we-copy').addEventListener('click', function () {
    var t = orderText(); if (!t) return;
    copyText(t, function (ok) { status(ok ? 'Turn order and rules copied. Paste them into the group chat.' : 'Couldn\u2019t copy automatically. Select the order and copy it.'); });
  });
  $('we-share').addEventListener('click', share);
  $('we-limit').addEventListener('change', renderRules);
  $('we-final').addEventListener('change', renderRules);
  $('we-noback').addEventListener('change', renderRules);
  $('we-track-start').addEventListener('click', startTracker);
  renderRules();
})();
