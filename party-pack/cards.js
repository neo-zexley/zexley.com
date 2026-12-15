// Zexley share cards: turns text you type into a PNG picture card you can download or send to your group chat.
// Runs only in this browser tab (an HTML canvas): nothing is uploaded, nothing is saved, no network requests.
// Only the names and text the buyer types are drawn on the card, plus a small zexley.com link back to the free tool.
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api; else root.ZexleyCards = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var W = 1080, H = 1350;
  var MAX_TITLE = 60, MAX_SUB = 80, MAX_PART = 80;
  var TYPES = {
    awards: { label: 'Group awards ("most likely to…")', kicker: 'GROUP AWARDS', max: 8, mode: 'caption', title: 'Most Likely To…', sub: 'Our group awards', tool: 'zexley.com/most-likely-to/',
      hint: 'One award per line: Category | Name', ph: 'Most likely to wrap gifts on Christmas Eve | Sam\nMost likely to start a snowball fight | Alex\nMost likely to sing every carol | Priya' },
    trivia: { label: 'Trivia night results', kicker: 'TRIVIA NIGHT', max: 10, mode: 'score', title: 'Christmas Trivia Night', sub: 'Final scores', tool: 'zexley.com/christmas-trivia/',
      hint: 'One team per line: Team name | Score (a number)', ph: 'Team Jingle | 71\nThe Elf Squad | 64\nSleigh Belles | 58' },
    santa: { label: 'Secret Santa reveal', kicker: 'SECRET SANTA REVEAL', max: 10, mode: 'pair', title: 'Secret Santa Reveal', sub: 'Who had who', tool: 'zexley.com/secret-santa/',
      hint: 'One pair per line: Giver | Receiver', ph: 'Sam | Alex\nAlex | Priya\nPriya | Sam' },
    predictions: { label: '2027 predictions', kicker: '2027 PREDICTIONS', max: 8, mode: 'predict', title: 'Our 2027 Predictions', sub: 'Check back next December', tool: 'zexley.com/new-years-predictions/',
      hint: 'One prediction per line: Name | Prediction', ph: 'Sam | will finally learn to cook\nAlex | will visit three new cities\nPriya | will run a 10K' }
  };
  var ORDER = ['awards', 'trivia', 'santa', 'predictions'];
  var THEMES = {
    evergreen: { label: 'Evergreen and gold', bg1: '#143d2c', bg2: '#071a12', accent: '#f2c14e', text: '#fff8ec', panel: 'rgba(255,255,255,0.10)', muted: '#cfe3d6', onAccent: '#1a1814' },
    candy: { label: 'Candy cane red', bg1: '#a3202b', bg2: '#4a0d14', accent: '#ffe08a', text: '#fff5f0', panel: 'rgba(255,255,255,0.11)', muted: '#f5cfd0', onAccent: '#3a0a10' },
    midnight: { label: 'Midnight blue', bg1: '#223a73', bg2: '#0a1230', accent: '#9fd8ff', text: '#f3f7ff', panel: 'rgba(255,255,255,0.10)', muted: '#c3d0ee', onAccent: '#0a1230' }
  };
  var THEME_ORDER = ['evergreen', 'candy', 'midnight'];

  function clean(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  // Lines of "Left | Right". Throws Error with a plain message.
  function parseRows(text, type) {
    var T = TYPES[type]; if (!T) throw new Error('Pick a card type.');
    var rows = [], lines = String(text || '').split(/\r?\n/);
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i]; if (!clean(line)) continue;
      var k = line.indexOf('|');
      if (k < 0) throw new Error('Line “' + clean(line).slice(0, 30) + '” needs a | between its two parts. ' + T.hint + '.');
      var a = clean(line.slice(0, k)), b = clean(line.slice(k + 1));
      if (!a || !b) throw new Error('Line “' + clean(line).slice(0, 30) + '” has an empty part. ' + T.hint + '.');
      if (a.length > MAX_PART || b.length > MAX_PART) throw new Error('Each part can be up to ' + MAX_PART + ' characters.');
      if (T.mode === 'score') {
        if (!/^\d{1,3}$/.test(b)) throw new Error('The score on “' + clean(line).slice(0, 30) + '” must be a whole number from 0 to 999.');
      }
      rows.push({ a: a, b: b });
    }
    if (!rows.length) throw new Error('Add at least one line. ' + T.hint + '.');
    if (rows.length > T.max) throw new Error('This card fits up to ' + T.max + ' lines.');
    if (T.mode === 'score') rows = rows.map(function (r, i) { return { r: r, i: i }; }).sort(function (x, y) { return (+y.r.b) - (+x.r.b) || x.i - y.i; }).map(function (x) { return x.r; });
    return rows;
  }
  function makeSpec(o) {
    var T = TYPES[o.type]; if (!T) throw new Error('Pick a card type.');
    var title = clean(o.title) || T.title, sub = clean(o.sub);
    if (title.length > MAX_TITLE) throw new Error('The title can be up to ' + MAX_TITLE + ' characters.');
    if (sub.length > MAX_SUB) throw new Error('The subtitle can be up to ' + MAX_SUB + ' characters.');
    return { type: o.type, theme: THEMES[o.theme] ? o.theme : 'evergreen', title: title, sub: sub, rows: parseRows(o.rows, o.type) };
  }
  function describe(spec) {
    var T = TYPES[spec.type];
    return T.label + ' card titled “' + spec.title + '”: ' + spec.rows.map(function (r) { return r.a + ', ' + r.b; }).join('; ') + '.';
  }

  // ---------- canvas drawing ----------
  function font(px, weight) { return (weight || 400) + ' ' + px + 'px "Segoe UI", "Helvetica Neue", Arial, sans-serif'; }
  function serif(px, weight) { return (weight || 600) + ' ' + px + 'px "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif'; }
  function fitSize(ctx, text, maxW, start, min, f) { var s = start; while (s > min) { ctx.font = f(s); if (ctx.measureText(text).width <= maxW) return s; s -= 2; } return min; }
  function ellipsize(ctx, text, maxW) { if (ctx.measureText(text).width <= maxW) return text; var t = text; while (t.length > 1 && ctx.measureText(t + '…').width > maxW) t = t.slice(0, -1); return t + '…'; }
  function wrap(ctx, text, maxW, maxLines) {
    var words = text.split(' '), lines = [], cur = '';
    for (var i = 0; i < words.length; i++) {
      var t = cur ? cur + ' ' + words[i] : words[i];
      if (ctx.measureText(t).width <= maxW || !cur) cur = t; else { lines.push(cur); cur = words[i]; }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) { var rest = lines.slice(maxLines - 1).join(' '); lines = lines.slice(0, maxLines - 1); lines.push(ellipsize(ctx, rest, maxW)); }
    return lines.map(function (l) { return ellipsize(ctx, l, maxW); });
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function spaced(ctx, px) { if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px'; }

  function draw(ctx, spec) {
    var T = TYPES[spec.type], C = THEMES[spec.theme], n = spec.rows.length, PAD = 72, i;
    var g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg1); g.addColorStop(1, C.bg2);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // fixed snow dots (same every time: no randomness)
    var seed = 12345; function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
    ctx.fillStyle = 'rgba(255,255,255,0.13)';
    for (i = 0; i < 70; i++) { ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 2 + rnd() * 5, 0, 6.2832); ctx.fill(); }
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'center';
    spaced(ctx, 6); ctx.fillStyle = C.accent; ctx.font = font(30, 700); ctx.fillText(T.kicker, W / 2, 112); spaced(ctx, 0);
    // title: up to 2 lines
    var tpx = fitSize(ctx, spec.title, W - PAD * 2, 104, 60, function (s) { return serif(s, 700); });
    ctx.font = serif(tpx, 700); ctx.fillStyle = C.text;
    var tl = wrap(ctx, spec.title, W - PAD * 2, 2), ty = 130 + tpx;
    tl.forEach(function (l, k) { ctx.fillText(l, W / 2, ty + k * (tpx + 10)); });
    var after = ty + (tl.length - 1) * (tpx + 10);
    if (spec.sub) { ctx.font = font(38, 400); ctx.fillStyle = C.muted; ctx.fillText(ellipsize(ctx, spec.sub, W - PAD * 2), W / 2, after + 62); after += 62; }
    var top = Math.max(after + 56, 400), bottom = 1168, gap = 14;
    var rh = Math.min(128, (bottom - top - gap * (n - 1)) / n);
    var maxW = W - PAD * 2, y;
    for (i = 0; i < n; i++) {
      var r = spec.rows[i]; y = top + i * (rh + gap);
      var win = T.mode === 'score' && i === 0;
      rr(ctx, PAD, y, maxW, rh, 22); ctx.fillStyle = win ? 'rgba(255,255,255,0.18)' : C.panel; ctx.fill();
      if (win) { ctx.lineWidth = 4; ctx.strokeStyle = C.accent; ctx.stroke(); }
      ctx.textAlign = 'left';
      var px = PAD + 34, rx = PAD + maxW - 34, mid = y + rh / 2, s;
      if (T.mode === 'caption') {
        s = fitSize(ctx, r.a, maxW - 68, Math.min(30, rh * 0.26), 18, function (z) { return font(z, 400); });
        ctx.font = font(s, 400); ctx.fillStyle = C.muted; ctx.fillText(ellipsize(ctx, r.a, maxW - 68), px, y + rh * 0.38);
        s = fitSize(ctx, r.b, maxW - 68, Math.min(56, rh * 0.5), 26, function (z) { return font(z, 700); });
        ctx.font = font(s, 700); ctx.fillStyle = C.text; ctx.fillText(ellipsize(ctx, r.b, maxW - 68), px, y + rh * 0.82);
      } else if (T.mode === 'score') {
        var cr = Math.min(28, rh * 0.3);
        ctx.beginPath(); ctx.arc(px + cr, mid, cr, 0, 6.2832); ctx.fillStyle = win ? C.accent : 'rgba(255,255,255,0.22)'; ctx.fill();
        ctx.textAlign = 'center'; ctx.font = font(Math.round(cr * 1.1), 700); ctx.fillStyle = win ? C.onAccent : C.text; ctx.fillText(String(i + 1), px + cr, mid + cr * 0.38);
        ctx.textAlign = 'right'; s = fitSize(ctx, r.b, 200, Math.min(60, rh * 0.55), 28, function (z) { return font(z, 700); }); ctx.font = font(s, 700); ctx.fillStyle = C.accent; ctx.fillText(r.b, rx, mid + s * 0.35);
        var sw = ctx.measureText(r.b).width, tx = px + cr * 2 + 24, tw = rx - sw - 28 - tx;
        ctx.textAlign = 'left'; s = fitSize(ctx, r.a, tw, Math.min(48, rh * 0.45), 22, function (z) { return font(z, 600); }); ctx.font = font(s, 600); ctx.fillStyle = C.text; ctx.fillText(ellipsize(ctx, r.a, tw), tx, mid + s * 0.35);
        if (win) { ctx.font = font(18, 700); ctx.fillStyle = C.accent; spaced(ctx, 3); ctx.fillText('CHAMPION', tx, y + 28); spaced(ctx, 0); }
      } else if (T.mode === 'pair') {
        var half = (maxW - 68 - 120) / 2;
        s = fitSize(ctx, r.a, half, Math.min(46, rh * 0.45), 20, function (z) { return font(z, 600); }); ctx.font = font(s, 600); ctx.fillStyle = C.text; ctx.textAlign = 'left'; ctx.fillText(ellipsize(ctx, r.a, half), px, mid + s * 0.35);
        s = fitSize(ctx, r.b, half, Math.min(46, rh * 0.45), 20, function (z) { return font(z, 700); }); ctx.font = font(s, 700); ctx.fillStyle = C.accent; ctx.textAlign = 'right'; ctx.fillText(ellipsize(ctx, r.b, half), rx, mid + s * 0.35);
        var cx = W / 2; ctx.strokeStyle = C.muted; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 34, mid); ctx.lineTo(cx + 30, mid); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 36, mid); ctx.lineTo(cx + 18, mid - 13); ctx.lineTo(cx + 18, mid + 13); ctx.closePath(); ctx.fillStyle = C.muted; ctx.fill();
      } else { // predict
        s = fitSize(ctx, r.a, maxW - 68, Math.min(40, rh * 0.32), 20, function (z) { return font(z, 700); }); ctx.font = font(s, 700); ctx.fillStyle = C.accent; ctx.fillText(ellipsize(ctx, r.a, maxW - 68), px, y + rh * 0.33);
        var ps = Math.min(32, rh * 0.27); ctx.font = font(ps, 400); ctx.fillStyle = C.text;
        var pl = wrap(ctx, r.b, maxW - 68, 2); pl.forEach(function (l, k) { ctx.fillText(l, px, y + rh * 0.6 + k * (ps + 6)); });
      }
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = C.accent; ctx.fillRect(W / 2 - 60, 1214, 120, 4);
    ctx.font = font(34, 700); ctx.fillStyle = C.text; ctx.fillText('Make yours free: ' + T.tool, W / 2, 1272);
    var fl = 'Made in the browser by Zexley, an AI-run company.'; ctx.font = font(fitSize(ctx, fl, W - PAD * 2, 26, 16, function (z) { return font(z, 400); }), 400); ctx.fillStyle = C.muted; ctx.fillText(fl, W / 2, 1312);
  }

  // ---------- page wiring ----------
  function init(doc, win) {
    var $ = function (id) { return doc.getElementById(id); };
    function render(canvas, spec) { canvas.width = W; canvas.height = H; draw(canvas.getContext('2d'), spec); canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', describe(spec)); }
    var sampleC = $('pp-sample-card');
    if (sampleC) render(sampleC, makeSpec({ type: 'awards', theme: 'evergreen', title: 'Sample: Friendsmas Awards', sub: 'Sample names only', rows: 'Most likely to wrap gifts on Christmas Eve | Sam\nMost likely to start a snowball fight | Alex\nMost likely to sing every carol | Priya\nMost likely to eat the last cookie | Jordan' }));
    var typeSel = $('pp-card-type'); if (!typeSel) return;
    var themeSel = $('pp-card-theme'), title = $('pp-card-title'), sub = $('pp-card-sub'), rows = $('pp-card-rows'), hint = $('pp-card-hint'),
      ok = $('pp-card-ok'), err = $('pp-card-error'), status = $('pp-card-status'), canvas = $('pp-card-canvas'),
      bDown = $('pp-card-download'), bShare = $('pp-card-share'), bCopy = $('pp-card-copy'), out = $('pp-card-out');
    ORDER.forEach(function (k) { var o = doc.createElement('option'); o.value = k; o.textContent = TYPES[k].label; typeSel.appendChild(o); });
    THEME_ORDER.forEach(function (k) { var o = doc.createElement('option'); o.value = k; o.textContent = THEMES[k].label; themeSel.appendChild(o); });
    var lastDefault = { title: '', sub: '' };
    function applyType() {
      var T = TYPES[typeSel.value];
      hint.textContent = T.hint + '. Up to ' + T.max + ' lines.'; rows.placeholder = T.ph;
      if (!clean(title.value) || title.value === lastDefault.title) title.value = T.title;
      if (!clean(sub.value) || sub.value === lastDefault.sub) sub.value = T.sub;
      lastDefault = { title: T.title, sub: T.sub };
    }
    typeSel.addEventListener('change', applyType); applyType();
    function say(m) { status.textContent = ''; setTimeout(function () { status.textContent = m; }, 30); }
    function fail(m) { err.hidden = false; err.textContent = m; err.focus(); }
    var current = null;
    function make() {
      var spec; try { spec = makeSpec({ type: typeSel.value, theme: themeSel.value, title: title.value, sub: sub.value, rows: rows.value }); } catch (e) { fail(e.message); return null; }
      err.hidden = true; render(canvas, spec); out.hidden = false; current = spec; say('Card ready. Check it, then download or share it.'); return spec;
    }
    $('pp-card-make').addEventListener('click', make);
    function blobOf(cb) { if (!canvas.toBlob) { fail('This browser can’t save the card as a picture.'); return; } canvas.toBlob(function (b) { if (b) cb(b); else fail('This browser couldn’t save the card as a picture.'); }, 'image/png'); }
    function needOk() { if (!ok.checked) { fail('Please tick the box first: only share names of people who are OK with it.'); return false; } err.hidden = true; return true; }
    bDown.addEventListener('click', function () {
      if (!current || !needOk()) return;
      blobOf(function (b) { var u = win.URL.createObjectURL(b), a = doc.createElement('a'); a.href = u; a.download = 'zexley-' + current.type + '-card.png'; doc.body.appendChild(a); a.click(); doc.body.removeChild(a); setTimeout(function () { win.URL.revokeObjectURL(u); }, 4000); say('Saved as a PNG picture on your device.'); });
    });
    var nav = win.navigator;
    function canShareFiles() { try { return !!(nav.canShare && win.File && nav.canShare({ files: [new win.File([new Uint8Array(1)], 'x.png', { type: 'image/png' })] })); } catch (e) { return false; } }
    if (!canShareFiles()) bShare.hidden = true;
    if (!(nav.clipboard && nav.clipboard.write && win.ClipboardItem)) bCopy.hidden = true;
    bShare.addEventListener('click', function () {
      if (!current || !needOk()) return;
      blobOf(function (b) {
        var f = new win.File([b], 'zexley-' + current.type + '-card.png', { type: 'image/png' });
        nav.share({ files: [f], text: 'Made with zexley.com' }).then(function () { say('Shared.'); }, function (e) { if (e && e.name === 'AbortError') say('Sharing cancelled.'); else fail('Sharing didn’t work here. Use Download instead.'); });
      });
    });
    bCopy.addEventListener('click', function () {
      if (!current || !needOk()) return;
      blobOf(function (b) { nav.clipboard.write([new win.ClipboardItem({ 'image/png': b })]).then(function () { say('Picture copied. Paste it into your chat.'); }, function () { fail('Copying the picture didn’t work here. Use Download instead.'); }); });
    });
  }
  if (typeof document !== 'undefined' && typeof window !== 'undefined') init(document, window);

  return { W: W, H: H, TYPES: TYPES, ORDER: ORDER, THEMES: THEMES, THEME_ORDER: THEME_ORDER, parseRows: parseRows, makeSpec: makeSpec, describe: describe, draw: draw, init: init };
});
