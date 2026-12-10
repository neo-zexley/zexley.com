// Zexley Secret Santa name drawer. Runs only in this browser tab: no network requests, no storage.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MAX_NAME = 60, MAX_PEOPLE = 100;

  function b64urlEncode(obj) {
    var bytes = new TextEncoder().encode(JSON.stringify(obj)), bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(s) {
    s = s.replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  }
  function randInt(n) { // unbiased 0..n-1
    var buf = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n;
    do { crypto.getRandomValues(buf); } while (buf[0] >= lim);
    return buf[0] % n;
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = randInt(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function key(s) { return s.toLocaleLowerCase(); }

  function parseNames(text) {
    var seen = {}, out = [], lines = text.split(/\r?\n|,/);
    for (var i = 0; i < lines.length; i++) {
      var n = lines[i].replace(/\s+/g, ' ').trim();
      if (!n) continue;
      if (n.length > MAX_NAME) throw new Error('“' + n.slice(0, 20) + '…” is longer than ' + MAX_NAME + ' characters.');
      if (seen[key(n)]) throw new Error('“' + n + '” is on the list twice. Add a last initial so each name is different.');
      seen[key(n)] = true; out.push(n);
    }
    if (out.length < 3) throw new Error('Add at least 3 names, one per line.');
    if (out.length > MAX_PEOPLE) throw new Error('This page draws up to ' + MAX_PEOPLE + ' names at once.');
    return out;
  }
  function parsePairs(text, names) {
    var idx = {}, pairs = [];
    names.forEach(function (n, i) { idx[key(n)] = i; });
    text.split(/\r?\n/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      var parts = line.split(/\s*(?:,|&|\+|\band\b)\s*/i).filter(Boolean);
      if (parts.length !== 2) throw new Error('Write each pair as two names, like “Sam, Alex”: ' + line);
      var a = idx[key(parts[0].trim())], b = idx[key(parts[1].trim())];
      if (a === undefined || b === undefined) throw new Error('Both names in “' + line + '” must also be in the list of people.');
      pairs.push([a, b]);
    });
    return pairs;
  }
  // Uniform among valid draws: shuffle and retry until nobody has themselves or an excluded partner.
  function draw(n, pairs) {
    var bad = {};
    pairs.forEach(function (p) { bad[p[0] + ':' + p[1]] = bad[p[1] + ':' + p[0]] = true; });
    var base = []; for (var i = 0; i < n; i++) base.push(i);
    for (var tries = 0; tries < 50000; tries++) {
      var r = shuffle(base.slice()), ok = true;
      for (var g = 0; g < n && ok; g++) if (r[g] === g || bad[g + ':' + r[g]]) ok = false;
      if (ok) return r;
    }
    return null;
  }

  function linkFor(payload) {
    return location.origin + location.pathname + '#r=' + b64urlEncode(payload);
  }

  function showError(msg) { var e = $('ss-error'); e.textContent = msg; e.hidden = !msg; if (msg) e.focus(); }

  function onDraw(ev) {
    ev.preventDefault(); showError('');
    var names, pairs, res;
    try { names = parseNames($('ss-names').value); pairs = parsePairs($('ss-pairs').value, names); }
    catch (e) { showError(e.message); return; }
    res = draw(names.length, pairs);
    if (!res) { showError('No draw works with those pairs. Remove a pair or add more people.'); return; }
    var info = { e: $('ss-event').value.trim().slice(0, 80), b: $('ss-budget').value.trim().slice(0, 40), d: $('ss-date').value.trim().slice(0, 40) };
    var list = $('ss-links'); list.textContent = '';
    names.forEach(function (giver, g) {
      var url = linkFor({ v: 1, g: giver, r: names[res[g]], e: info.e, b: info.b, d: info.d });
      var li = document.createElement('li');
      var label = document.createElement('span'); label.className = 'ss-who'; label.textContent = 'Link for ' + giver;
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn btn-ghost ss-copy';
      btn.textContent = 'Copy link'; btn.setAttribute('aria-label', 'Copy the private link for ' + giver);
      btn.addEventListener('click', function () {
        var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy link'; }, 1500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link:', url); });
        else window.prompt('Copy this link:', url);
      });
      li.appendChild(label); li.appendChild(btn);
      if (navigator.share) {
        var sh = document.createElement('button'); sh.type = 'button'; sh.className = 'btn btn-ghost ss-copy'; sh.textContent = 'Share';
        sh.setAttribute('aria-label', 'Share the private link for ' + giver);
        sh.addEventListener('click', function () { navigator.share({ title: 'Your Secret Santa', text: 'Hi ' + giver + ', here is your Secret Santa link. Open it when nobody is looking:', url: url }).catch(function () {}); });
        li.appendChild(sh);
      }
      list.appendChild(li);
    });
    $('ss-result').hidden = false;
    $('ss-result-h').focus();
  }

  function showReveal(p) {
    $('ss-maker').hidden = true; $('ss-reveal').hidden = false;
    $('ss-hi').textContent = 'Hi ' + p.g + '!';
    var ev = p.e ? ' for ' + p.e : '';
    $('ss-intro').textContent = 'You have a Secret Santa draw' + ev + '. Make sure nobody is looking at your screen, then press the button.';
    $('ss-show').addEventListener('click', function () {
      $('ss-name').textContent = p.r;
      var extra = [];
      if (p.b) extra.push('Budget: ' + p.b);
      if (p.d) extra.push('Swap date: ' + p.d);
      $('ss-extra').textContent = extra.join(' · ');
      $('ss-answer').hidden = false; $('ss-show').hidden = true; $('ss-name').focus();
    });
  }

  function init() {
    var m = /^#r=([A-Za-z0-9_-]{4,4000})$/.exec(location.hash);
    if (m) {
      try {
        var p = b64urlDecode(m[1]);
        if (p && typeof p.g === 'string' && typeof p.r === 'string' && p.g && p.r) {
          ['g', 'r', 'e', 'b', 'd'].forEach(function (k) { p[k] = typeof p[k] === 'string' ? p[k].slice(0, 80) : ''; });
          showReveal(p); return;
        }
      } catch (e) { /* fall through to a clear message */ }
      $('ss-badlink').hidden = false;
    }
    $('ss-form').addEventListener('submit', onDraw);
  }
  window.addEventListener('hashchange', function () { location.reload(); });
  init();
})();
