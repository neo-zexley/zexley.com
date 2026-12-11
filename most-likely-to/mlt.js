// Zexley Christmas "Who's most likely to" question generator. Runs only in this browser tab: no network requests, no storage.
// The question list is original, written by Zexley with AI assistance. Every question is meant to be kind and fun to be picked for.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/most-likely-to/';
  var MAX_PEOPLE = 50, MAX_NAME = 40, COUNTS = [1, 5, 10, 20];

  // Each entry finishes the sentence "Who's most likely to ...?"
  var DATA = {
    classic: {
      label: 'Christmas classic',
      list: [
        'open a present before Christmas morning',
        'still have the tree up in February',
        'know every word to every Christmas song',
        'wrap all their presents the night before Christmas',
        'eat the last cookie on the plate',
        'start playing Christmas music in November',
        'cry at a Christmas movie',
        'build the best snowman on the block',
        'forget where they hid the presents',
        'wear a Christmas sweater every day in December',
        'hang the lights a little crooked',
        'leave the fanciest cookies out for Santa',
        'find the pickle ornament first',
        'fall asleep on the couch after Christmas dinner',
        'shake every present to guess what\u2019s inside',
        'buy a gift for themselves while shopping for others',
        'have the most lights on their house',
        'get tangled in the Christmas lights',
        'sing along the loudest to Christmas carols',
        'put up decorations before Halloween is over',
        'bake enough gingerbread for the whole street',
        'watch the same Christmas movie every single year',
        'use way too much tape when wrapping',
        'still be in pajamas at noon on Christmas Day',
        'find the perfect gift on the first try'
      ]
    },
    family: {
      label: 'Family-friendly',
      list: [
        'spot Santa\u2019s sleigh in the sky',
        'make a stack of pancakes on Christmas morning',
        'wake everyone up first on Christmas morning',
        'write the longest letter to Santa',
        'win a snowball fight',
        'give the best hugs at family get-togethers',
        'build the biggest gingerbread house',
        'help in the kitchen without being asked',
        'make up a brand-new Christmas song',
        'laugh the loudest at Grandpa\u2019s jokes',
        'come up with the best name for a snowman',
        'lose a mitten in the snow',
        'play board games all day after Christmas',
        'save the wrapping paper to use again',
        'put on a holiday show for the whole family',
        'try to stay up all night to see Santa',
        'put sprinkles on everything',
        'make the best snow angel',
        'find a present everyone forgot about',
        'tell the best bedtime story on Christmas Eve',
        'hand out the presents from under the tree',
        'dress the family pet up as a reindeer',
        'ask \u201chow many sleeps until Christmas?\u201d every day',
        'make homemade gifts for everyone',
        'leave carrots out for the reindeer'
      ]
    },
    friends: {
      label: 'Friends & group chat',
      list: [
        'send the first \u201cMerry Christmas\u201d in the group chat',
        'answer the gift poll three days late',
        'send a Christmas meme at midnight',
        'organize the whole holiday get-together',
        'change the group chat name to something festive',
        'forget the Secret Santa budget',
        'send 40 photos of their Christmas tree',
        'suggest a matching pajama photo',
        'show up to the party with a homemade dessert',
        'turn the group chat into a gift-idea brainstorm',
        'go quiet in the chat until New Year\u2019s',
        'send a voice note singing a carol',
        'start a holiday movie debate in the chat',
        'post a picture of every holiday meal',
        'plan a group trip and actually book it',
        'remember everyone\u2019s favorite holiday snack',
        'bring a board game nobody knows how to play',
        'send the funniest GIF on Christmas Day',
        'make a shared holiday playlist for the group',
        'suggest a white elephant gift swap',
        'ask \u201cwho\u2019s bringing what?\u201d first',
        'still be wrapping gifts when everyone arrives',
        'give the most thoughtful gift in the group',
        'host next year\u2019s Friendsmas',
        'take the group selfie and get everyone in it'
      ]
    },
    work: {
      label: 'Work-party safe',
      list: [
        'bring homemade treats to the office party',
        'decorate their desk first',
        'wear a festive sweater on a video call',
        'remember everyone\u2019s name at the holiday party',
        'organize the office gift swap',
        'bring the most creative white elephant gift',
        'keep the holiday playlist going',
        'win the office gingerbread contest',
        'send thank-you notes after the holidays',
        'use a holiday mug all December',
        'suggest a team volunteering day',
        'decorate the break room',
        'know the best local spot for hot cocoa',
        'add a snowflake emoji to every message in December',
        'give everyone a handwritten holiday card',
        'finish their to-do list before the holiday break',
        'come back from the break with the best story',
        'host the team holiday trivia game',
        'bring extra snacks for the whole team',
        'set their out-of-office message first',
        'wear a festive hat to the party',
        'have the most festive video call background',
        'invite the newest person on the team to lunch',
        'find a great gift right at the budget',
        'suggest a potluck for the team lunch'
      ]
    },
    silly: {
      label: 'Silly',
      list: [
        'get stuck in the chimney pretending to be Santa',
        'accidentally wrap the TV remote',
        'try to teach a reindeer to fetch',
        'lose a fight with the wrapping paper',
        'give every snowman a full name and backstory',
        'still write a letter to Santa every year',
        'wear reindeer antlers to the grocery store',
        'put a tiny Santa hat on a houseplant',
        'eat dessert before Christmas dinner',
        'have a full conversation with the elf on the shelf',
        'dance to Jingle Bells in the kitchen',
        'try to catch snowflakes on their tongue for an hour',
        'get glitter on everything they touch',
        'build a fort out of empty gift boxes',
        'hum Christmas songs in July',
        'decorate a cactus as a Christmas tree',
        'wear a light-up sweater that actually blinks',
        'challenge Santa to a race',
        'hide in a pile of wrapping paper to surprise everyone',
        'give the snowman sunglasses',
        'use a candy cane as a microphone',
        'wear jingle bells on their shoes all December',
        'lose a cookie dunking it in the milk',
        'rename the reindeer after their friends',
        'try to wrap a present with their eyes closed'
      ]
    }
  };
  var ORDER = ['classic', 'family', 'friends', 'work', 'silly'];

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
  function pool(vibe) {
    if (vibe === 'mix') { var all = []; ORDER.forEach(function (k) { all = all.concat(DATA[k].list); }); return all; }
    return (DATA[vibe] || DATA.classic).list.slice();
  }
  function vibeLabel(vibe) { return vibe === 'mix' ? 'Mix' : (DATA[vibe] || DATA.classic).label; }
  function question(x) { return 'Who\u2019s most likely to ' + x + '?'; }
  // Pick n different entries: unseen ones first; if fewer than n are unseen, fill with ones not on screen (`avoid`), then anything left.
  function pick(vibe, n, seen, avoid) {
    var p = pool(vibe), s = seen || {}, a = avoid || {}, fresh = [], mid = [], old = [];
    p.forEach(function (x) { (!s[x] ? fresh : (!a[x] ? mid : old)).push(x); });
    shuffle(fresh); shuffle(mid); shuffle(old);
    return fresh.concat(mid, old).slice(0, Math.min(n, p.length));
  }
  function cleanName(s) {
    return String(s).replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME).trim();
  }
  // Names: one per line (commas also work). Returns {names, error}.
  function parseNames(text) {
    var names = String(text || '').split(/[\n,]+/).map(cleanName).filter(function (n) { return n.length > 0; });
    if (names.length < 2) return { names: names, error: 'Type at least two names, one per line.' };
    if (names.length > MAX_PEOPLE) return { names: names, error: 'That\u2019s more than ' + MAX_PEOPLE + ' people. Split the group into smaller lists.' };
    var seen = {};
    for (var i = 0; i < names.length; i++) {
      var k = names[i].toLowerCase();
      if (seen[k]) return { names: names, error: 'Two people are called \u201c' + names[i] + '\u201d. Add an initial so you can tell them apart.' };
      seen[k] = true;
    }
    return { names: names, error: '' };
  }
  function listText(items, vibe) {
    var lines = ['\ud83c\udf84 Christmas \u201cwho\u2019s most likely to\u201d (' + vibeLabel(vibe) + ')! Reply with one name for ' + (items.length === 1 ? 'this one:' : 'each:')];
    items.forEach(function (x, i) { lines.push(items.length === 1 ? question(x) : (i + 1) + '. ' + question(x)); });
    return lines.join('\n');
  }

  var state = { vibe: 'classic', count: 10, items: [], seen: {}, current: 0 };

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
    var r = document.querySelector('input[name="mlt-vibe"]:checked');
    state.vibe = r ? r.value : 'classic';
    var c = parseInt($('mlt-count').value, 10);
    state.count = COUNTS.indexOf(c) >= 0 ? c : 10;
  }
  function renderCurrent() {
    var has = state.items.length > 0;
    $('mlt-current').textContent = has ? (state.items.length > 1 ? (state.current + 1) + ' of ' + state.items.length + ': ' : '') + question(state.items[state.current]) : 'Press Get questions first.';
    $('mlt-next').hidden = state.items.length < 2;
    $('mlt-picked').textContent = '';
  }
  function renderList() {
    var ol = $('mlt-list'); ol.textContent = '';
    state.items.forEach(function (t) { var li = document.createElement('li'); li.textContent = question(t); ol.appendChild(li); });
    $('mlt-result-h').textContent = (state.items.length === 1 ? 'Your question' : 'Your questions') + ': ' + vibeLabel(state.vibe);
    $('mlt-result').hidden = false; $('mlt-more').hidden = false; $('mlt-copy').hidden = false;
    state.current = 0; renderCurrent();
  }
  function generate(more) {
    var prevVibe = state.vibe;
    readForm();
    if (!more || prevVibe !== state.vibe) state.seen = {};
    var avoid = {};
    if (more) state.items.forEach(function (x) { avoid[x] = true; });
    var p = pool(state.vibe), unseen = p.filter(function (x) { return !state.seen[x]; }).length;
    state.items = pick(state.vibe, state.count, state.seen, avoid);
    // When the list is used up, a new round starts: the questions from the unseen remainder stay "seen" only in the new round.
    if (unseen < state.items.length) state.seen = {};
    state.items.forEach(function (x) { state.seen[x] = true; });
    renderList();
    status('mlt-status', more ? 'Here ' + (state.items.length === 1 ? 'is a new one.' : 'are ' + state.items.length + ' new ones.') : '');
  }
  function randomPick() {
    var err = $('mlt-perror');
    if (!state.items.length) { err.textContent = 'Press Get questions first, then pick a name.'; err.hidden = false; err.focus(); return; }
    var parsed = parseNames($('mlt-names').value);
    if (parsed.error) { err.textContent = parsed.error; err.hidden = false; err.focus(); return; }
    err.hidden = true; err.textContent = '';
    var name = parsed.names[randInt(parsed.names.length)];
    state.lastPick = name;
    $('mlt-picked').textContent = '\ud83c\udf81 ' + name + '!';
    status('mlt-pstatus', 'Random pick for question ' + (state.current + 1) + ': ' + name + '.');
  }
  function next() {
    if (state.items.length < 2) return;
    state.current = (state.current + 1) % state.items.length;
    renderCurrent();
    status('mlt-pstatus', '');
  }
  function share() {
    var data = { title: 'Christmas \u201cwho\u2019s most likely to\u201d generator', text: 'Free Christmas \u201cwho\u2019s most likely to\u201d questions for the group chat or a holiday party.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('mlt-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status('mlt-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status('mlt-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyMlt = { DATA: DATA, ORDER: ORDER, pool: pool, pick: pick, question: question, parseNames: parseNames, cleanName: cleanName, listText: listText, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL, state: state };
  if (!document.getElementById('mlt-form')) return;
  $('mlt-form').addEventListener('submit', function (e) { e.preventDefault(); generate(false); });
  $('mlt-more').addEventListener('click', function () { generate(true); });
  $('mlt-copy').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(listText(state.items, state.vibe), function (ok) { status('mlt-status', ok ? 'Copied. Paste it into the group chat.' : 'Couldn\u2019t copy automatically. Select the list and copy it.'); });
  });
  $('mlt-play-form').addEventListener('submit', function (e) { e.preventDefault(); randomPick(); });
  $('mlt-next').addEventListener('click', next);
  $('mlt-share').addEventListener('click', share);
})();
