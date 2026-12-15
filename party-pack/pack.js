// Zexley Holiday Party Pack: printable Secret Santa kit + Christmas trivia night kit.
// Runs only in this browser tab: no network requests. Names you type are never sent or saved.
// The only thing stored on your device is a small "unlocked" marker (a date), after you pay on Stripe's checkout page.
// The unlock is an honor system (see Terms): this page does not verify the payment with Stripe.
// Layouts, questions and games were written by Neo, Zexley's AI, and kept family-friendly.
(function (root, factory) {
  var api = factory(typeof require === 'function' && typeof module === 'object' ? require('./pack-data.js') : root.ZexleyPackData);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.ZexleyPartyPack = api; if (typeof document !== 'undefined') api.init(document, root); }
})(typeof self !== 'undefined' ? self : this, function (DATA) {
  'use strict';

  // ===================== PAYMENT PLACEHOLDER =====================
  // PAYMENT_LINK: the $2.99 Stripe Payment Link for this pack. Its after-payment redirect must be
  //   https://zexley.com/party-pack/?unlocked=1
  // Until a real https://buy.stripe.com/... link is put here, the buy button only says payment is not connected.
  var PAYMENT_LINK = 'https://buy.stripe.com/6oU28r9Sz7bv2R45gOgbm06';
  var PRICE = '$2.99';
  var STORE_KEY = 'zexley-party-pack-v1';
  var TTL_MS = 30 * 24 * 3600000;
  var MAX_NAMES = 40, MAX_NAME_LEN = 40, MIN_NAMES = 2;
  var TAGS_PER_PAGE = 12, WISH_PER_PAGE = 4, CLUES_PER_PAGE = 6, BALLOTS_PER_PAGE = 2;

  function isStripeLink(s) { return /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/.test(String(s || '')); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function chunk(a, n) { var out = []; for (var i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }
  function key(s) { return s.toLocaleLowerCase(); }

  // ---------- names ----------
  // One name per line (commas also split). Throws an Error with a plain message for the page to show.
  function parseNames(text) {
    var seen = {}, out = [], lines = String(text || '').split(/\r?\n|,/);
    for (var i = 0; i < lines.length; i++) {
      var n = lines[i].replace(/\s+/g, ' ').trim();
      if (!n) continue;
      if (n.length > MAX_NAME_LEN) throw new Error('“' + n.slice(0, 20) + '…” is longer than ' + MAX_NAME_LEN + ' characters.');
      if (seen[key(n)]) throw new Error('“' + n + '” is on the list twice. Add a last initial so each name is different.');
      seen[key(n)] = true; out.push(n);
    }
    if (out.length < MIN_NAMES) throw new Error('Add at least ' + MIN_NAMES + ' names, one per line.');
    if (out.length > MAX_NAMES) throw new Error('This kit prints up to ' + MAX_NAMES + ' names at once.');
    return out;
  }

  // ---------- unlock-return storage (a date only; never names) ----------
  // Reads ?unlocked=1 (the Stripe Payment Link's after-payment redirect). Honor system.
  function parseReturn(search) {
    var q = {}; String(search || '').replace(/^\?/, '').split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); try { q[decodeURIComponent(p[0])] = decodeURIComponent(p.slice(1).join('=')); } catch (e) { /* ignore */ } });
    if (q.unlocked === undefined) return null;
    return { paid: q.unlocked === '1' };
  }
  function loadUnlock(storage, now) {
    now = now || Date.now();
    try {
      var rec = JSON.parse(storage.getItem(STORE_KEY));
      if (rec && rec.v === 1 && typeof rec.paidAt === 'number' && typeof rec.expiresAt === 'number' && rec.expiresAt > now) return rec;
    } catch (e) { /* ignore */ }
    return null;
  }
  function saveUnlock(storage, now) {
    now = now || Date.now();
    var rec = { v: 1, paidAt: now, expiresAt: now + TTL_MS };
    try { storage.setItem(STORE_KEY, JSON.stringify(rec)); if (loadUnlock(storage, now)) return rec; } catch (e) { /* ignore */ }
    return null;
  }
  function clearUnlock(storage) { try { storage.removeItem(STORE_KEY); } catch (e) { /* ignore */ } }

  // ---------- sheet builders: each returns an array of page HTML strings (all text escaped) ----------
  function page(cls, inner) { return '<section class="pp-sheet ' + cls + '">' + inner + '</section>'; }
  function foot() { return '<p class="pp-foot">zexley.com · made with AI assistance</p>'; }

  function tagsPages(names, o) {
    o = o || {};
    var ev = esc(o.event || 'Secret Santa');
    var tags = names.map(function (n) {
      return '<div class="pp-tag"><div class="pp-tag-top">' + ev + '</div><div class="pp-tag-label">To:</div><div class="pp-tag-name">' + esc(n) + '</div><div class="pp-tag-from">From: your Secret Santa</div></div>';
    });
    while (tags.length % TAGS_PER_PAGE) tags.push('<div class="pp-tag"><div class="pp-tag-top">' + ev + '</div><div class="pp-tag-label">To:</div><div class="pp-tag-name pp-blank"></div><div class="pp-tag-from">From: your Secret Santa</div></div>');
    return chunk(tags, TAGS_PER_PAGE).map(function (g) { return page('pp-tags', '<h2 class="pp-cut">Gift tags: cut along the dashed lines</h2><div class="pp-tag-grid">' + g.join('') + '</div>' + foot()); });
  }
  function wishLine(label) { return '<p class="pp-wl"><span>' + label + '</span><i></i></p>'; }
  function wishPages(names, o) {
    o = o || {};
    var meta = [o.event, o.budget ? 'Budget: ' + o.budget : '', o.date ? 'Swap date: ' + o.date : ''].filter(Boolean).map(esc).join(' · ');
    var cards = names.map(function (n) {
      return '<div class="pp-wish"><h3>Wish list for ' + esc(n) + '</h3>' + (meta ? '<p class="pp-meta">' + meta + '</p>' : '') +
        wishLine('Favorite snack or drink') + wishLine('Hobbies and interests') + wishLine('Favorite color or store') + wishLine('Please don’t get me') + wishLine('A small thing that would make my day') + '</div>';
    });
    return chunk(cards, WISH_PER_PAGE).map(function (g) { return page('pp-wishes', '<h2 class="pp-cut">Wish-list cards: each person fills in their own, then hands it to the organizer</h2><div class="pp-wish-grid">' + g.join('') + '</div>' + foot()); });
  }
  function cluePages(names) {
    var strips = names.map(function (n) {
      return '<div class="pp-clue"><h3>Clues for ' + esc(n) + ' <small>(from your Secret Santa; write three, tape to the gift)</small></h3>' +
        '<p class="pp-wl"><span>1.</span><i></i></p><p class="pp-wl"><span>2.</span><i></i></p><p class="pp-wl"><span>3.</span><i></i></p></div>';
    });
    return chunk(strips, CLUES_PER_PAGE).map(function (g) { return page('pp-clues', '<h2 class="pp-cut">Clue strips</h2>' + g.join('') + foot()); });
  }
  function ballotPages(names) {
    var cols = names.length > 28 ? 'pp-cols-3 pp-small' : 'pp-cols-3';
    var ballots = names.map(function (me) {
      var others = names.filter(function (n) { return n !== me; });
      return '<div class="pp-ballot"><h3>Guess your Santa: ballot for ' + esc(me) + '</h3><p>Tick who you think is your Secret Santa. One guess.</p><ul class="' + cols + '">' +
        others.map(function (n) { return '<li><span class="pp-box"></span> ' + esc(n) + '</li>'; }).join('') + '</ul>' + wishLine('I think so because') + '</div>';
    });
    return chunk(ballots, BALLOTS_PER_PAGE).map(function (g) { return page('pp-ballots', g.join('') + foot()); });
  }
  function runSheetPage(o) {
    o = o || {};
    var head = [o.event || 'Secret Santa', o.date, o.budget ? 'Budget ' + o.budget : ''].filter(Boolean).map(esc).join(' · ');
    var games = (DATA.santaGames || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('');
    return [page('pp-run', '<h2>Reveal-night run sheet</h2><p class="pp-meta">' + head + '</p>' +
      '<h3>Before the night</h3><ul class="pp-check"><li>Everyone has their private Secret Santa link (from the free draw tool).</li><li>Wish-list cards handed in; gifts wrapped with the printed gift tag.</li><li>Clue strips filled in and taped to each gift.</li><li>One ballot printed for each person.</li></ul>' +
      '<h3>On the night</h3><ol><li>Hand out ballots. Everyone makes one guess before any gift is opened.</li><li>Pile the gifts where everyone can see the tags.</li><li>One person at a time: read the three clues out loud, take guesses, then open the gift and reveal the Santa.</li><li>Count correct ballots at the end and give a silly prize for best guesser.</li></ol>' +
      '<h3>Ten reveal-night games (pick any)</h3><ol class="pp-games">' + games + '</ol>' + foot())];
  }

  function roundIdx(sel) { var n = DATA.trivia.rounds.length; if (sel === undefined || sel === null || sel === 'all') return DATA.trivia.rounds.map(function (_, i) { return i; }); var i = +sel; return (i >= 0 && i < n) ? [i] : []; }
  function triviaGuidePage() {
    var tb = DATA.trivia.tiebreakers.map(function (t, i) { return '<li>' + esc(t[0]) + ' <strong>Answer: ' + esc(t[1]) + '</strong></li>'; }).join('');
    return [page('pp-guide', '<h2>Christmas trivia night: host guide</h2>' +
      '<h3>Set up (5 minutes)</h3><ul><li>Make teams of 2 to 6 people. Give each team a player answer sheet for each round and a pen.</li><li>The host keeps the host answer sheets (with answers). Keep them out of sight.</li></ul>' +
      '<h3>How to play</h3><ol><li>Read each question out loud twice. Teams write one answer on the numbered line.</li><li>After the 20 questions in a round, teams swap sheets with another team and the host reads the answers.</li><li>One point per correct answer. Write each team’s round score on the scoreboard.</li><li>Take a short break between rounds. Five rounds of 20 questions is 100 questions, about 90 minutes with breaks; play any rounds you like.</li><li>After the last round, the highest total wins.</li></ol>' +
      '<h3>Tiebreakers (closest guess wins)</h3><ol>' + tb + '</ol>' +
      '<p class="pp-meta">The questions were written by Neo, an AI, from well-known facts. If an answer looks wrong, check a reliable source and tell us at neo@zexley.com.</p>' + foot())];
  }
  function hostPages(sel) {
    return roundIdx(sel).map(function (i) {
      var r = DATA.trivia.rounds[i];
      return page('pp-host', '<h2>' + esc(r.title) + ' <small>(host copy, with answers)</small></h2><ol class="pp-qa">' +
        r.qs.map(function (qa) { return '<li><span class="pp-q">' + esc(qa[0]) + '</span><span class="pp-a">' + esc(qa[1]) + '</span></li>'; }).join('') + '</ol>' + foot());
    });
  }
  function playerPages(sel) {
    return roundIdx(sel).map(function (i) {
      var r = DATA.trivia.rounds[i], lines = '';
      for (var k = 1; k <= r.qs.length; k++) lines += '<li><i></i></li>';
      return page('pp-player', '<h2>' + esc(r.title) + '</h2><p class="pp-team">Team name: <i></i></p><ol class="pp-lines">' + lines + '</ol><p class="pp-score">Score: ______ / ' + r.qs.length + '</p>' + foot());
    });
  }
  function scoreboardPage() {
    var rounds = DATA.trivia.rounds, head = '<th>Team</th>' + rounds.map(function (_, i) { return '<th>R' + (i + 1) + '</th>'; }).join('') + '<th>Tiebreaker</th><th>Total</th>';
    var rows = ''; for (var t = 0; t < 8; t++) rows += '<tr><td></td>' + rounds.map(function () { return '<td></td>'; }).join('') + '<td></td><td></td></tr>';
    return [page('pp-score-sheet', '<h2>Trivia night scoreboard</h2><table class="pp-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table>' + foot())];
  }
  function sampleTags() { return tagsPages(['Sam', 'Alex', 'Priya'], { event: 'Friendsmas' }).slice(0, 1); }
  function sampleQuestions() {
    var r = DATA.trivia.rounds[0];
    return '<ol class="pp-qa">' + r.qs.slice(0, 3).map(function (qa) { return '<li><span class="pp-q">' + esc(qa[0]) + '</span><span class="pp-a">' + esc(qa[1]) + '</span></li>'; }).join('') + '</ol>';
  }

  // ---------- page wiring ----------
  function init(doc, win) {
    var $ = function (id) { return doc.getElementById(id); };
    if (!$('pp-root')) return;
    var storage = null; try { storage = win.localStorage; } catch (e) { storage = null; }
    var kept = false;
    var rec = storage ? loadUnlock(storage) : null;
    var ret = parseReturn(win.location.search);
    var note = $('pp-unlock-note');

    // buy button
    var buy = $('pp-buy'), buyMsg = $('pp-buy-msg');
    if (isStripeLink(PAYMENT_LINK)) buy.setAttribute('href', PAYMENT_LINK);
    else {
      buy.setAttribute('href', '#pp-buy-msg');
      buy.addEventListener('click', function (e) { e.preventDefault(); buyMsg.hidden = false; buyMsg.textContent = 'Payment isn’t connected in this preview.'; });
    }
    $('pp-sample-tags').innerHTML = sampleTags().join('');
    $('pp-sample-q').innerHTML = sampleQuestions();

    if (ret && ret.paid) {
      var saved = storage ? saveUnlock(storage) : null;
      if (saved) { rec = saved; kept = true; try { win.history.replaceState({}, '', win.location.pathname); } catch (e) { /* ignore */ } }
      else rec = { v: 1, paidAt: Date.now(), expiresAt: Date.now() + TTL_MS };
    } else if (ret && !ret.paid) {
      $('pp-return-msg').hidden = false;
    }
    function fmtDate(t) { try { return new Date(t).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' }); } catch (e) { return ''; } }
    function showState() {
      var on = !!rec;
      $('pp-locked').hidden = on; $('pp-unlocked').hidden = !on;
      if (on) {
        note.textContent = (storage && loadUnlock(storage) ? 'Unlocked in this browser until ' + fmtDate(rec.expiresAt) + '. Print or save your PDFs before then.' :
          'Unlocked for this visit. This browser wouldn’t save the unlock, so bookmark this page’s address (it ends with ?unlocked=1) to come back.');
      }
    }
    showState();
    $('pp-forget').addEventListener('click', function () { if (storage) clearUnlock(storage); rec = null; $('pp-print-area').innerHTML = ''; showState(); try { win.history.replaceState({}, '', win.location.pathname); } catch (e) { /* ignore */ } });

    // builders
    var area = $('pp-print-area'), err = $('pp-error'), status = $('pp-status');
    function opts() { return { event: $('pp-event').value.trim().slice(0, 80), budget: $('pp-budget').value.trim().slice(0, 40), date: $('pp-date').value.trim().slice(0, 40) }; }
    function say(msg) { status.textContent = ''; setTimeout(function () { status.textContent = msg; }, 30); }
    function fail(msg) { err.hidden = false; err.textContent = msg; err.focus(); }
    function show(pages, label) {
      err.hidden = true; area.innerHTML = pages.join('');
      say(label + ': ' + pages.length + (pages.length === 1 ? ' page' : ' pages') + ' ready below. Your print window should open; choose “Save as PDF” to keep a copy.');
      area.setAttribute('tabindex', '-1');
      if (win.print) win.print();
    }
    function withNames(fn, label) {
      return function () {
        var names; try { names = parseNames($('pp-names').value); } catch (e) { fail(e.message); return; }
        show(fn(names, opts()), label);
      };
    }
    $('pp-print-tags').addEventListener('click', withNames(tagsPages, 'Gift tags'));
    $('pp-print-wish').addEventListener('click', withNames(wishPages, 'Wish-list cards'));
    $('pp-print-clues').addEventListener('click', withNames(cluePages, 'Clue strips'));
    $('pp-print-ballots').addEventListener('click', withNames(ballotPages, 'Ballots'));
    $('pp-print-run').addEventListener('click', function () { show(runSheetPage(opts()), 'Run sheet'); });
    $('pp-print-guide').addEventListener('click', function () { show(triviaGuidePage(), 'Host guide'); });
    $('pp-print-host').addEventListener('click', function () { show(hostPages($('pp-round').value), 'Host answer sheets'); });
    $('pp-print-player').addEventListener('click', function () { show(playerPages($('pp-round').value), 'Player answer sheets'); });
    $('pp-print-score').addEventListener('click', function () { show(scoreboardPage(), 'Scoreboard'); });
  }

  return {
    PRICE: PRICE, STORE_KEY: STORE_KEY, TTL_MS: TTL_MS, MAX_NAMES: MAX_NAMES, MIN_NAMES: MIN_NAMES, PAYMENT_LINK: PAYMENT_LINK,
    isStripeLink: isStripeLink, esc: esc, parseNames: parseNames, parseReturn: parseReturn, loadUnlock: loadUnlock, saveUnlock: saveUnlock, clearUnlock: clearUnlock,
    tagsPages: tagsPages, wishPages: wishPages, cluePages: cluePages, ballotPages: ballotPages, runSheetPage: runSheetPage,
    triviaGuidePage: triviaGuidePage, hostPages: hostPages, playerPages: playerPages, scoreboardPage: scoreboardPage, init: init, DATA: DATA
  };
});
