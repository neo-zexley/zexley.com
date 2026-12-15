// Zexley 2027 predictions game for friends. Runs only in this browser tab: no network requests, no storage, no cookies.
// The prediction list was written by Zexley with AI assistance and kept kind. Predictions are just for fun: they are picked at
// random and are not based on anything about the people named. Names never leave the page unless you copy or share them yourself.
// A share link keeps the names and their predictions after the # sign (encoded, not encrypted). Browsers don't send that part to the site.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/new-years-predictions/';
  var MIN_NAMES = 2, MAX_NAMES = 20, MAX_NAME = 30, LINK_VERSION = 1;

  var DATA = {
    chat: {
      label: 'Group chat',
      list: [
        'will finally reply to the group chat within an hour',
        'is most likely to send the first \u201cHappy New Year\u201d of 2028',
        'will start a group chat tradition everyone keeps',
        'is most likely to rename the group chat at least twice',
        'will send the voice note everyone replays',
        'will post the photo of the year in here',
        'is most likely to remember everyone\u2019s birthday without a reminder',
        'will finally make the plans this chat keeps talking about',
        'is most likely to send a meme at exactly the right moment',
        'will start the chat\u2019s longest-running inside joke of 2027',
        'is most likely to bring the chat back to life after a quiet week',
        'will be the first to reply \u201cI\u2019m in\u201d to every plan',
        'will send more emoji in here than anyone else in 2027',
        'is most likely to share a song that becomes the group\u2019s anthem',
        'will make a poll that gets a vote from every single person in the chat',
        'is most likely to send a good-morning message nobody expects',
        'will find the perfect reaction emoji for every message',
        'is most likely to send a long message that starts with \u201cOK, so\u2026\u201d',
        'will keep a daily message streak going for a whole month',
        'is most likely to pin the message that saves the day',
        'will finally set up the shared photo album',
        'is most likely to send the chat a recipe everyone actually tries',
        'will reply to a message from three weeks ago like it was yesterday',
        'is most likely to organize the group\u2019s next video call',
        'will become the chat\u2019s official fact-checker',
        'is most likely to send the funniest typo of 2027',
        'will start a weekly thread the whole chat looks forward to',
        'is most likely to have a sticker for every occasion',
        'will be the one who remembers this predictions game next December',
        'is most likely to make the whole chat laugh on a Monday morning'
      ]
    },
    hobbies: {
      label: 'Hobbies & skills',
      list: [
        'is most likely to start a new hobby by March',
        'will learn to cook a dish from a country they\u2019ve never visited',
        'will finish a jigsaw puzzle with at least 1,000 pieces',
        'is most likely to learn a magic trick and show it off at every get-together',
        'will grow a plant that makes it through the whole year',
        'will learn all the words to a song in another language',
        'is most likely to bake something the group keeps asking for',
        'will read a book and then recommend it to everyone',
        'is most likely to pick up a musical instrument',
        'will learn to juggle three things at once',
        'is most likely to start a collection of something delightfully random',
        'will take up knitting, crochet or another craft',
        'is most likely to become the group\u2019s board game champion',
        'will learn a dance routine from start to finish',
        'is most likely to learn a new card game and teach it to everyone',
        'will try painting and frame the result',
        'will learn a few phrases in a new language',
        'is most likely to perfect a signature snack',
        'will start a photo project and stick with it',
        'is most likely to finish a crossword without any help',
        'will build or fix something with their own two hands',
        'is most likely to learn to make fresh pasta from scratch',
        'will try mini golf, bowling or another new game just for fun',
        'is most likely to start a book club that actually meets',
        'will learn to solve a puzzle cube',
        'is most likely to find a podcast and get the whole chat hooked',
        'will write a short story, a poem or a song',
        'is most likely to win a trivia night',
        'will learn to draw a cartoon of everyone in the chat',
        'is most likely to master the perfect pancake flip'
      ]
    },
    adventures: {
      label: 'Adventures & plans',
      list: [
        'will visit a place they\u2019ve always talked about',
        'is most likely to organize the group\u2019s next meetup',
        'will go to a concert or show they talk about for weeks',
        'is most likely to try a restaurant nobody else has heard of',
        'will watch a sunrise on purpose',
        'will go on a spontaneous day trip',
        'is most likely to discover a new favorite local spot',
        'will host a game night that becomes a tradition',
        'is most likely to plan a picnic on the one sunny day',
        'will try a food they swore they\u2019d never eat',
        'is most likely to start the group\u2019s next holiday tradition',
        'will take a road trip with a perfect playlist',
        'will finally visit the museum everyone keeps mentioning',
        'is most likely to host a themed movie night',
        'will go stargazing and spot a shooting star',
        'is most likely to say yes to an adventure on short notice',
        'will walk to a view that\u2019s worth every step',
        'is most likely to get the whole group into one photo at last',
        'will go to a festival they\u2019ve never been to',
        'is most likely to plan a surprise for someone in this chat',
        'will see snow, sand, or both in the same year',
        'is most likely to find the coziest caf\u00e9 in town',
        'will try an escape room and get out with time to spare',
        'is most likely to turn an ordinary weekend into a story',
        'will spend a whole day with their phone switched off (and enjoy it)',
        'is most likely to take the group on a mystery outing',
        'will try camping or a night under the stars',
        'is most likely to plan next New Year\u2019s Eve before February',
        'will visit a friend in another city',
        'is most likely to get lost somewhere new and love it'
      ]
    },
    everyday: {
      label: 'Everyday wins',
      list: [
        'will finally clear their inbox, even if only for a day',
        'is most likely to keep their New Year\u2019s resolution past February',
        'will make a playlist for every mood',
        'is most likely to become a morning person, at least on weekends',
        'will find the perfect gift for someone well before the last minute',
        'is most likely to rearrange a room and love the result',
        'will finally watch the series everyone keeps recommending',
        'is most likely to send a handwritten card just because',
        'will win rock, paper, scissors three times in a row',
        'is most likely to find a new favorite snack',
        'will make someone\u2019s day with a random compliment',
        'is most likely to finish a project they started years ago',
        'will learn everyone\u2019s coffee or tea order by heart',
        'is most likely to have the most organized calendar in the chat',
        'will laugh so hard at a movie they have to pause it',
        'is most likely to make friends with every dog in the neighborhood',
        'will take a photo that ends up as everyone\u2019s phone background',
        'is most likely to discover a song before everyone else does',
        'will keep a journal for a whole month',
        'will finally find the thing they lost in 2026',
        'is most likely to make a new friend in an unexpected place',
        'will try a new breakfast every week for a month',
        'is most likely to give the advice everyone ends up taking',
        'will cook a whole meal without checking the recipe once',
        'is most likely to tidy up their camera roll at last',
        'will be the calmest person at the next group dinner',
        'is most likely to start a small, kind tradition for the people around them',
        'will have at least one perfectly lazy Sunday',
        'is most likely to tell a joke so silly it becomes a classic',
        'will celebrate a small win and get the whole chat cheering'
      ]
    }
  };
  var ORDER = ['chat', 'hobbies', 'adventures', 'everyday'];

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
  // A prediction id is "theme:index", so the same prediction is never confused across themes.
  function pool(theme) {
    if (theme === 'mix') { var all = []; ORDER.forEach(function (k) { all = all.concat(pool(k)); }); return all; }
    var k = DATA[theme] ? theme : ORDER[0];
    return DATA[k].list.map(function (_, i) { return k + ':' + i; });
  }
  function valid(id) {
    var p = typeof id === 'string' ? id.split(':') : [], d = DATA[p[0]];
    return p.length === 2 && !!d && /^\d{1,3}$/.test(p[1]) && +p[1] < d.list.length;
  }
  function get(id) { var p = id.split(':'); return { id: id, theme: p[0], label: DATA[p[0]].label, text: DATA[p[0]].list[+p[1]] }; }
  function themeLabel(t) { return t === 'mix' ? 'Mix' : (DATA[t] || DATA[ORDER[0]]).label; }
  // Clean one name: drop control/format characters and the characters that would break a copied line, collapse spaces, trim.
  function cleanName(s) {
    return String(s).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u2064\ufeff]/g, '').replace(/\s+/g, ' ').trim();
  }
  // Names are separated by new lines or commas. Returns {names} or {error}.
  function parseNames(text) {
    var raw = String(text || '').split(/[\n,]+/).map(cleanName).filter(function (s) { return s.length > 0; });
    var seen = {}, dup = null, long = null;
    raw.forEach(function (n) { var k = n.toLocaleLowerCase(); if (seen[k] && !dup) dup = n; seen[k] = true; if (n.length > MAX_NAME && !long) long = n; });
    if (raw.length < MIN_NAMES) return { error: 'Add at least ' + MIN_NAMES + ' names, one per line or separated by commas.' };
    if (raw.length > MAX_NAMES) return { error: 'That\u2019s ' + raw.length + ' names. The game takes up to ' + MAX_NAMES + ' at a time.' };
    if (long) return { error: 'Keep each name to ' + MAX_NAME + ' characters or fewer. Try a first name or nickname.' };
    if (dup) return { error: '\u201c' + dup + '\u201d is in the list twice. Add an initial so everyone has a different name.' };
    return { names: raw };
  }
  // Pick n different predictions: ones not used yet in this game first, then ones not on screen (`avoid`), then anything left.
  function pick(theme, n, used, avoid) {
    var p = pool(theme), u = used || {}, a = avoid || {}, fresh = [], mid = [], old = [];
    p.forEach(function (x) { (!u[x] ? fresh : (!a[x] ? mid : old)).push(x); });
    shuffle(fresh); shuffle(mid); shuffle(old);
    return fresh.concat(mid, old).slice(0, Math.min(n, p.length));
  }
  function line(name, id) { return name + ' ' + get(id).text + '.'; }
  function copyTextFor(names, ids) {
    var lines = ['\ud83d\udd2e Our 2027 predictions! Save this, and next December we\u2019ll check which ones came true (one point each):'];
    names.forEach(function (n, i) { lines.push((i + 1) + '. ' + line(n, ids[i])); });
    return lines.join('\n');
  }
  // Share link: names + prediction ids, base64url-encoded JSON after "#p=". Encoded, not encrypted; never sent to the server.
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
  function linkFor(names, ids, theme) { return SHARE_URL + '#p=' + b64urlEncode({ v: LINK_VERSION, t: theme, n: names, p: ids }); }
  // Returns {names, ids, theme} for a valid link hash, null for no link, or false for a broken link.
  function readHash(hash) {
    if (!hash || hash === '#') return null;
    var m = /^#p=([A-Za-z0-9_-]{4,6000})$/.exec(hash);
    if (!m) return false;
    try {
      var o = b64urlDecode(m[1]);
      if (!o || o.v !== LINK_VERSION || !Array.isArray(o.n) || !Array.isArray(o.p) || o.n.length !== o.p.length) return false;
      var names = o.n.map(function (x) { return typeof x === 'string' ? cleanName(x) : ''; });
      var chk = parseNames(names.join('\n'));
      if (chk.error || chk.names.length !== names.length) return false;
      if (!o.p.every(valid)) return false;
      var uniq = {}; if (!o.p.every(function (x) { if (uniq[x]) return false; uniq[x] = true; return true; })) return false;
      var theme = o.t === 'mix' || DATA[o.t] ? o.t : 'mix';
      return { names: names, ids: o.p.slice(), theme: theme };
    } catch (e) { return false; }
  }

  var state = { theme: 'mix', names: [], ids: [], used: {}, fromLink: false };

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
  function readTheme() {
    var r = document.querySelector('input[name="nyp-theme"]:checked');
    return r && (DATA[r.value] || r.value === 'mix') ? r.value : 'mix';
  }
  function setTheme(t) { var r = $('nyp-t-' + t); if (r) r.checked = true; }
  // If the page was opened from a share link, take the link out of the address bar once the group starts a new game.
  function clearLink() {
    if (location.hash && window.history && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    state.fromLink = false; $('nyp-fromlink').hidden = true;
  }
  function render() {
    var ol = $('nyp-list'); ol.textContent = '';
    state.names.forEach(function (n, i) {
      var li = document.createElement('li'), who = document.createElement('strong'), what = document.createElement('span'), btn = document.createElement('button');
      li.className = 'nyp-item';
      who.className = 'nyp-name'; who.textContent = n;
      what.className = 'nyp-text'; what.id = 'nyp-p-' + i; what.textContent = ' ' + get(state.ids[i]).text + '.';
      btn.type = 'button'; btn.className = 'btn btn-ghost nyp-swap'; btn.id = 'nyp-s-' + i; btn.textContent = 'Swap';
      btn.setAttribute('aria-label', 'Swap ' + n + '\u2019s prediction');
      btn.addEventListener('click', function () { swap(i); });
      var p = document.createElement('p'); p.className = 'nyp-line'; p.appendChild(who); p.appendChild(what);
      li.appendChild(p); li.appendChild(btn); ol.appendChild(li);
    });
    $('nyp-result-h').textContent = 'Your 2027 predictions';
    $('nyp-result').hidden = false;
    ['nyp-reshuffle', 'nyp-copy', 'nyp-link'].forEach(function (k) { $(k).hidden = false; });
  }
  function deal(names, theme, keepUsed) {
    var avoid = {};
    if (keepUsed) state.ids.forEach(function (x) { avoid[x] = true; }); else state.used = {};
    var unused = pool(theme).filter(function (x) { return !state.used[x]; }).length;
    var ids = pick(theme, names.length, state.used, avoid);
    if (keepUsed && state.ids.length === ids.length) {
      // Reshuffle: try not to give anyone the prediction they just had.
      for (var tries = 0; tries < 20 && ids.some(function (x, i) { return x === state.ids[i]; }); tries++) shuffle(ids);
    }
    if (unused < ids.length) state.used = {};
    ids.forEach(function (x) { state.used[x] = true; });
    state.names = names.slice(); state.ids = ids; state.theme = theme;
  }
  function generate(e) {
    if (e) e.preventDefault();
    var r = parseNames($('nyp-names').value), theme = readTheme();
    if (r.error) { $('nyp-error').textContent = r.error; $('nyp-error').hidden = false; $('nyp-names').setAttribute('aria-invalid', 'true'); $('nyp-names').focus(); return; }
    $('nyp-error').hidden = true; $('nyp-names').removeAttribute('aria-invalid');
    var same = state.ids.length && state.theme === theme && state.names.join('\n') === r.names.join('\n');
    clearLink();
    deal(r.names, theme, !!same);
    render();
    status('nyp-status', same ? 'New predictions for everyone.' : 'Predictions ready for ' + r.names.length + ' friends.');
  }
  function swap(i) {
    if (!state.ids.length) return;
    clearLink();
    var onScreen = {}; state.ids.forEach(function (x) { onScreen[x] = true; });
    var p = pool(state.theme), cand = p.filter(function (x) { return !onScreen[x] && !state.used[x]; });
    if (!cand.length) { state.used = {}; state.ids.forEach(function (x) { state.used[x] = true; }); cand = p.filter(function (x) { return !onScreen[x]; }); }
    if (!cand.length) return;
    var id = cand[randInt(cand.length)];
    state.ids[i] = id; state.used[id] = true;
    $('nyp-p-' + i).textContent = ' ' + get(id).text + '.';
    status('nyp-status', 'New prediction for ' + state.names[i] + '.');
  }
  function share() {
    var data = { title: '2027 predictions game for friends', text: 'A free New Year\u2019s Eve game: type your friends\u2019 names and get a kind 2027 prediction for each one.', url: SHARE_URL };
    var done = function (ok) { status('nyp-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); };
    if (navigator.share) {
      navigator.share(data).then(function () { status('nyp-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, done);
      });
    } else copyText(SHARE_URL, done);
  }
  function openLink() {
    var r = readHash(location.hash);
    if (r === null) return;
    if (r === false) { $('nyp-badlink').hidden = false; return; }
    $('nyp-badlink').hidden = true;
    state.used = {}; r.ids.forEach(function (x) { state.used[x] = true; });
    state.names = r.names; state.ids = r.ids; state.theme = r.theme; state.fromLink = true;
    $('nyp-names').value = r.names.join('\n'); setTheme(r.theme);
    render(); $('nyp-fromlink').hidden = false;
  }

  window.__zexleyNyp = { DATA: DATA, ORDER: ORDER, pool: pool, get: get, valid: valid, pick: pick, parseNames: parseNames, cleanName: cleanName, copyTextFor: copyTextFor, linkFor: linkFor, readHash: readHash, b64urlEncode: b64urlEncode, b64urlDecode: b64urlDecode, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL, MIN_NAMES: MIN_NAMES, MAX_NAMES: MAX_NAMES, MAX_NAME: MAX_NAME, state: state };
  if (!document.getElementById('nyp-form')) return;
  $('nyp-form').addEventListener('submit', generate);
  $('nyp-reshuffle').addEventListener('click', function () { generate(null); });
  $('nyp-copy').addEventListener('click', function () {
    if (!state.ids.length) return;
    copyText(copyTextFor(state.names, state.ids), function (ok) { status('nyp-status', ok ? 'Predictions copied. Paste them into the group chat, and save a copy for next December.' : 'Couldn\u2019t copy automatically. Select the predictions and copy them.'); });
  });
  $('nyp-link').addEventListener('click', function () {
    if (!state.ids.length) return;
    var url = linkFor(state.names, state.ids, state.theme);
    copyText(url, function (ok) { status('nyp-status', ok ? 'Link copied. It opens these same predictions; the names are inside the link, so share it only with the group.' : 'Couldn\u2019t copy automatically. Copy this link: ' + url); });
  });
  $('nyp-share').addEventListener('click', share);
  window.addEventListener('hashchange', openLink);
  openLink();
})();
