// Zexley Christmas "Would you rather" question generator. Runs only in this browser tab: no network requests, no storage.
// The question list is original, written by Zexley with AI assistance. Each entry is [option A, option B]; each option finishes
// "Would you rather ...". Kept kind and family-safe: nothing about looks, drinking, dating, gross-out or mean content.
// The in-person vote tally lives only in this page's memory and is gone when you leave or refresh.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/would-you-rather/';
  var COUNTS = [1, 5, 10, 20];

  var DATA = {
    classic: {
      label: 'Christmas classic',
      list: [
        ['open one present on Christmas Eve', 'save every present for Christmas morning'],
        ['have snow on Christmas Day', 'have a warm and sunny Christmas Day'],
        ['have a tall tree with a few ornaments', 'have a tiny tree covered in ornaments'],
        ['have hot cocoa by the fire', 'have warm cookies straight from the oven'],
        ['wrap every present perfectly', 'use gift bags for everything'],
        ['hear only one Christmas song all December', 'hear a different Christmas song every hour'],
        ['watch a Christmas movie every night in December', 'go caroling every weekend in December'],
        ['bake cookies all day', 'decorate the house all day'],
        ['see real reindeer up close', 'see the northern lights'],
        ['get one big present', 'get lots of little presents'],
        ['spend Christmas in a snowy cabin', 'spend Christmas at the beach'],
        ['ride in Santa\u2019s sleigh for one night', 'spend a day in Santa\u2019s workshop'],
        ['put the tree up on November 1', 'put the tree up on Christmas Eve'],
        ['have twinkling white lights', 'have bright colorful lights'],
        ['have a gingerbread house you can actually live in', 'have a sleigh you can actually ride'],
        ['always know exactly what to give everyone', 'always get exactly what you wished for'],
        ['sing in a Christmas choir', 'play an instrument in a Christmas band'],
        ['go ice skating on Christmas Eve', 'go sledding on Christmas Day'],
        ['have pancakes for Christmas breakfast', 'have cinnamon rolls for Christmas breakfast'],
        ['make paper snowflakes', 'string popcorn garlands'],
        ['see the lights in a big city', 'drive around looking at lights in your neighborhood'],
        ['write Christmas cards by hand', 'make a video Christmas card'],
        ['have a stocking full of candy', 'have a stocking full of tiny toys and puzzles'],
        ['wake up to a fresh snowfall', 'wake up to the smell of breakfast cooking'],
        ['have Christmas last a whole week', 'have two Christmases a year']
      ]
    },
    family: {
      label: 'Family-friendly (kids)',
      list: [
        ['be one of Santa\u2019s elves for a day', 'be one of Santa\u2019s reindeer for a day'],
        ['have a snowman that comes to life', 'have a teddy bear that can talk'],
        ['build a snow fort', 'build a blanket fort by the tree'],
        ['fly with the reindeer', 'ride a polar bear'],
        ['have a cookie as big as a pizza', 'have a marshmallow as big as a pillow'],
        ['make a gingerbread house', 'decorate sugar cookies'],
        ['visit the North Pole', 'visit a land made of candy'],
        ['have a pet penguin', 'have a pet polar bear cub'],
        ['help Santa deliver presents', 'help the elves make toys'],
        ['have a snow day every week', 'have winter break last a month'],
        ['make snow angels', 'build a whole snowman family'],
        ['open your presents super fast', 'open them slowly to make it last'],
        ['have a talking Christmas tree', 'have an ornament that grants one wish'],
        ['sing Christmas songs in the car', 'play Christmas games at the table'],
        ['have hot cocoa with marshmallows', 'have hot cocoa with whipped cream'],
        ['read a Christmas story with your family', 'watch a Christmas movie with your family'],
        ['meet Santa\u2019s reindeer', 'meet Mrs. Claus'],
        ['wear pajamas all of Christmas Day', 'wear a costume all of Christmas Day'],
        ['have a pet elf who helps with chores', 'have a pet elf who tells jokes'],
        ['hang the ornaments', 'put the star on top of the tree'],
        ['ride a sled pulled by puppies', 'ride a sleigh pulled by ponies'],
        ['have a snowball that never melts', 'have mittens that are always warm'],
        ['find a present hidden in the snow', 'find a present hidden in the tree'],
        ['play in the snow all morning', 'do a big puzzle by the fire all morning'],
        ['help bake Christmas cookies', 'help wrap Christmas presents']
      ]
    },
    friends: {
      label: 'Friends & group chat',
      list: [
        ['send only GIFs in the group chat all December', 'send only voice notes in the group chat all December'],
        ['plan the holiday get-together', 'just show up and bring snacks'],
        ['do Secret Santa with a $10 limit', 'do a white elephant swap with a $25 limit'],
        ['have a movie night with friends', 'have a game night with friends'],
        ['wear matching pajamas in the group photo', 'wear matching holiday hats in the group photo'],
        ['get a group chat message every minute on Christmas', 'get no messages until the 26th'],
        ['go to a holiday market together', 'go ice skating together'],
        ['host Friendsmas', 'be a guest at Friendsmas'],
        ['build a group holiday photo album', 'build a group holiday recipe book'],
        ['have a cookie-baking party', 'have a gingerbread-house contest'],
        ['get a handmade gift from a friend', 'get a gift card from a friend'],
        ['pick the group chat\u2019s holiday theme song', 'pick the group chat\u2019s holiday emoji'],
        ['video call friends on Christmas Day', 'send everyone a long holiday message'],
        ['do a gift swap in person', 'do a gift swap by mail'],
        ['go on a holiday road trip with friends', 'stay in and watch movies with friends'],
        ['play a group chat trivia game', 'play a group chat emoji game'],
        ['have a potluck where everyone brings dessert', 'have a potluck where everyone brings a side dish'],
        ['open gifts one at a time', 'all open gifts at once'],
        ['do a holiday talent show with friends', 'film a holiday music video with friends'],
        ['send a holiday postcard to every friend', 'get a holiday postcard from every friend'],
        ['plan a Christmas Eve party', 'plan a New Year\u2019s Eve party'],
        ['decorate a friend\u2019s door as a surprise', 'leave cookies on a friend\u2019s doorstep'],
        ['share a holiday recipe in the chat', 'share a holiday memory in the chat'],
        ['go caroling with friends', 'go see holiday lights with friends'],
        ['be in charge of the music at the party', 'be in charge of the games at the party']
      ]
    },
    work: {
      label: 'Work-party safe',
      list: [
        ['have a holiday potluck at work', 'have a catered holiday lunch at work'],
        ['do a team gift swap', 'do a team holiday card exchange'],
        ['decorate your workspace with lights', 'decorate your workspace with paper snowflakes'],
        ['have a holiday trivia contest', 'have a holiday cookie contest'],
        ['get an extra day off in December', 'get a long lunch every Friday in December'],
        ['plan the team holiday party', 'pick the music for the team holiday party'],
        ['get a handwritten card from your team', 'get a small gift from your team'],
        ['have the holiday party at lunch', 'have the holiday party after work'],
        ['play holiday bingo at the party', 'play holiday charades at the party'],
        ['bring cookies to share', 'bring a festive snack mix to share'],
        ['volunteer as a team for a day', 'collect gifts for a toy drive as a team'],
        ['have holiday music playing all day at work', 'have a quiet, cozy office with twinkle lights'],
        ['finish all your work before the break', 'come back to a perfectly tidy inbox'],
        ['get a snack basket for the team', 'get a coffee and cocoa bar for the team'],
        ['take a team holiday photo', 'make a team holiday playlist'],
        ['play Secret Santa at work', 'play white elephant at work'],
        ['have the party in the office', 'have the party at a bowling alley'],
        ['give a shout-out to a coworker', 'get a shout-out from a coworker'],
        ['write the team\u2019s holiday card', 'design the team\u2019s holiday card'],
        ['take a team walk to see holiday lights', 'have a team hot cocoa break'],
        ['learn a coworker\u2019s holiday tradition', 'share your own holiday tradition with the team'],
        ['play a team holiday game on a video call', 'play a team holiday game in person'],
        ['get a festive mug from the gift swap', 'get cozy holiday socks from the gift swap'],
        ['start the new year with a clean desk', 'start the new year with a fresh planner'],
        ['have a team breakfast before the break', 'have a team lunch after the break']
      ]
    },
    silly: {
      label: 'Silly',
      list: [
        ['talk only in Christmas song titles for a day', 'sing everything you say for a day'],
        ['be a talking snowman for a day', 'be a singing reindeer for a day'],
        ['have every door you open play Jingle Bells', 'have every step you take crunch like snow'],
        ['ride a giant snowball down a hill', 'ride a sleigh pulled by cats'],
        ['wrap a present the size of a car', 'wrap 100 presents the size of a pea'],
        ['be able to fly like a reindeer', 'be able to slide down any chimney'],
        ['have it snow marshmallows', 'have it rain hot cocoa'],
        ['have a gingerbread man that runs away every morning', 'have a toy soldier that marches around the house'],
        ['have a Christmas tree that dances', 'have ornaments that sing'],
        ['wear a Santa suit for a whole day', 'wear an elf costume for a whole day'],
        ['have a snowman as your teacher', 'have an elf as your coach'],
        ['only eat candy canes for a day', 'only eat gingerbread for a day'],
        ['have a laugh that sounds like sleigh bells', 'have a laugh that sounds like \u201cho ho ho\u201d'],
        ['ride a reindeer to school or work', 'bounce to school or work on a giant candy cane pogo stick'],
        ['live inside a snow globe for a day', 'live inside a toy shop for a day'],
        ['have a snowball fight with penguins', 'have a dance-off with elves'],
        ['turn into a gingerbread cookie for an hour', 'turn into a candy cane for an hour'],
        ['have a Christmas tree on your ceiling', 'have a Christmas tree in your bathtub'],
        ['have Santa as your next-door neighbor', 'have an elf as your roommate'],
        ['only be able to whisper on Christmas', 'only be able to shout on Christmas'],
        ['ice skate everywhere you go', 'sled everywhere you go'],
        ['have a snowman that follows you around', 'have a little cloud that snows only on you'],
        ['have a hat that plays Christmas music', 'have mittens that glow in the dark'],
        ['trade places with Santa for a day', 'trade places with a reindeer for a day'],
        ['have a cookie jar that refills itself', 'have a stocking that refills itself']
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
  // Question ids are "vibe:index" so a question is the same item whichever list it is drawn from.
  function pool(vibe) {
    var keys = vibe === 'mix' ? ORDER : [DATA[vibe] ? vibe : 'classic'], out = [];
    keys.forEach(function (k) { DATA[k].list.forEach(function (_, i) { out.push(k + ':' + i); }); });
    return out;
  }
  function get(id) { var p = String(id).split(':'), x = DATA[p[0]].list[+p[1]]; return { a: x[0], b: x[1] }; }
  function vibeLabel(vibe) { return vibe === 'mix' ? 'Mix' : (DATA[vibe] || DATA.classic).label; }
  function question(id) { var x = get(id); return 'Would you rather (A) ' + x.a + ' or (B) ' + x.b + '?'; }
  // Pick n different questions: unseen ones first; if fewer than n are unseen, fill with ones not on screen (`avoid`), then anything left.
  function pick(vibe, n, seen, avoid) {
    var p = pool(vibe), s = seen || {}, a = avoid || {}, fresh = [], mid = [], old = [];
    p.forEach(function (x) { (!s[x] ? fresh : (!a[x] ? mid : old)).push(x); });
    shuffle(fresh); shuffle(mid); shuffle(old);
    return fresh.concat(mid, old).slice(0, Math.min(n, p.length));
  }
  function listText(ids, vibe) {
    var one = ids.length === 1;
    var lines = ['\ud83c\udf84 Christmas would you rather (' + vibeLabel(vibe) + ')! Reply with A or B' + (one ? ':' : ' for each, like 1A 2B 3A:')];
    ids.forEach(function (id, i) { lines.push(one ? question(id) : (i + 1) + '. ' + question(id)); });
    return lines.join('\n');
  }

  var state = { vibe: 'classic', count: 10, items: [], seen: {}, current: 0, tally: { a: 0, b: 0 } };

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
    var r = document.querySelector('input[name="wyr-vibe"]:checked');
    state.vibe = r && (DATA[r.value] || r.value === 'mix') ? r.value : 'classic';
    var c = parseInt($('wyr-count').value, 10);
    state.count = COUNTS.indexOf(c) >= 0 ? c : 10;
  }
  function optEl(letter, text) {
    var s = document.createElement('span'), l = document.createElement('span');
    s.className = 'wyr-opt'; l.className = 'wyr-letter'; l.textContent = letter;
    s.appendChild(l); s.appendChild(document.createTextNode(' ' + text));
    return s;
  }
  function renderTally() {
    $('wyr-ca').textContent = String(state.tally.a);
    $('wyr-cb').textContent = String(state.tally.b);
    $('wyr-tally').textContent = 'A: ' + state.tally.a + ' \u00b7 B: ' + state.tally.b;
  }
  function renderCurrent() {
    var has = state.items.length > 0;
    $('wyr-current').textContent = has ? (state.items.length > 1 ? (state.current + 1) + ' of ' + state.items.length + ': ' : '') + 'Would you rather\u2026' : 'Press Get questions first.';
    $('wyr-play').hidden = !has;
    if (has) { var x = get(state.items[state.current]); $('wyr-ta').textContent = x.a; $('wyr-tb').textContent = x.b; }
    $('wyr-next').hidden = state.items.length < 2;
    state.tally = { a: 0, b: 0 }; renderTally();
  }
  function renderList() {
    var ol = $('wyr-list'); ol.textContent = '';
    state.items.forEach(function (id) {
      var x = get(id), li = document.createElement('li'), lead = document.createElement('span'), or = document.createElement('span');
      li.className = 'wyr-item';
      lead.className = 'wyr-lead'; lead.textContent = 'Would you rather';
      or.className = 'wyr-or'; or.textContent = 'or';
      li.appendChild(lead); li.appendChild(optEl('A', x.a)); li.appendChild(or); li.appendChild(optEl('B', x.b + '?'));
      ol.appendChild(li);
    });
    $('wyr-result-h').textContent = (state.items.length === 1 ? 'Your question' : 'Your questions') + ': ' + vibeLabel(state.vibe);
    $('wyr-result').hidden = false; $('wyr-more').hidden = false; $('wyr-copy').hidden = false;
    state.current = 0; renderCurrent();
  }
  function generate(more) {
    var prevVibe = state.vibe;
    readForm();
    if (!more || prevVibe !== state.vibe) state.seen = {};
    var avoid = {};
    if (more) state.items.forEach(function (x) { avoid[x] = true; });
    var unseen = pool(state.vibe).filter(function (x) { return !state.seen[x]; }).length;
    state.items = pick(state.vibe, state.count, state.seen, avoid);
    // When the list is used up, a new round starts.
    if (unseen < state.items.length) state.seen = {};
    state.items.forEach(function (x) { state.seen[x] = true; });
    renderList();
    status('wyr-status', more ? 'Here ' + (state.items.length === 1 ? 'is a new one.' : 'are ' + state.items.length + ' new ones.') : '');
  }
  function vote(k) {
    if (!state.items.length) return;
    state.tally[k] += 1; renderTally();
  }
  function resetVotes() { state.tally = { a: 0, b: 0 }; renderTally(); status('wyr-pstatus', 'Votes reset.'); }
  function next() {
    if (state.items.length < 2) return;
    state.current = (state.current + 1) % state.items.length;
    renderCurrent();
    status('wyr-pstatus', '');
  }
  function share() {
    var data = { title: 'Christmas would you rather questions', text: 'Free Christmas \u201cwould you rather\u201d questions for the group chat or a holiday party.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('wyr-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status('wyr-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status('wyr-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyWyr = { DATA: DATA, ORDER: ORDER, pool: pool, get: get, pick: pick, question: question, listText: listText, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL, state: state };
  if (!document.getElementById('wyr-form')) return;
  $('wyr-form').addEventListener('submit', function (e) { e.preventDefault(); generate(false); });
  $('wyr-more').addEventListener('click', function () { generate(true); });
  $('wyr-copy').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(listText(state.items, state.vibe), function (ok) { status('wyr-status', ok ? 'Copied. Paste it into the group chat.' : 'Couldn\u2019t copy automatically. Select the list and copy it.'); });
  });
  $('wyr-va').addEventListener('click', function () { vote('a'); });
  $('wyr-vb').addEventListener('click', function () { vote('b'); });
  $('wyr-reset').addEventListener('click', resetVotes);
  $('wyr-next').addEventListener('click', next);
  $('wyr-share').addEventListener('click', share);
})();
