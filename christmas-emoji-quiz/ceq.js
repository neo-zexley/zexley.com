// Zexley Christmas emoji quiz. Runs only in this browser tab: no network requests, no storage.
// The puzzle list is original, written by Zexley with AI assistance. Answers are titles of well-known Christmas songs and movies
// (titles only, no lyrics) or common Christmas things and traditions. Each entry: [emoji clue, answer]. Text in (brackets) is a note.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/christmas-emoji-quiz/';
  var COUNTS = [5, 10, 20];

  var DATA = {
    songs: {
      label: 'Christmas songs', one: 'Song',
      list: [
        ['\ud83d\udd14\ud83d\udd14\ud83d\udef7', 'Jingle Bells'],
        ['\ud83d\udd14\ud83c\udfb8\ud83e\udd18', 'Jingle Bell Rock'],
        ['\ud83d\udd34\ud83d\udc43\ud83e\udd8c\u2728', 'Rudolph the Red-Nosed Reindeer'],
        ['\u2744\ufe0f\u26c4\ud83c\udfa9', 'Frosty the Snowman'],
        ['\ud83e\udd2b\ud83c\udf03', 'Silent Night'],
        ['\u26aa\ud83c\udf84\u2744\ufe0f', 'White Christmas'],
        ['\ud83d\ude4c\u2744\ufe0f\u2744\ufe0f\u2744\ufe0f', 'Let It Snow! Let It Snow! Let It Snow!'],
        ['\ud83d\ude0a\u27a1\ufe0f\ud83c\udf0d', 'Joy to the World'],
        ['\ud83c\udf85\u27a1\ufe0f\ud83c\udfd8\ufe0f', 'Santa Claus Is Comin\u2019 to Town'],
        ['\u2b06\ufe0f\ud83c\udfe0\ud83e\udd8c\ud83e\udd8c', 'Up on the Housetop'],
        ['\ud83c\udd7e\ufe0f\ud83c\udf84', 'O Christmas Tree'],
        ['\ud83e\udd0f\ud83e\udd41\ud83d\udc66', 'The Little Drummer Boy'],
        ['\ud83d\ude4f\ud83c\udf84\ud83d\udc49\ud83e\uddd1', 'All I Want for Christmas Is You'],
        ['\u23ee\ufe0f\ud83c\udf84\ud83d\udc94', 'Last Christmas'],
        ['\ud83c\uddea\ud83c\uddf8\ud83d\ude0a\ud83c\udf84', 'Feliz Navidad'],
        ['\ud83c\udfb8\ud83d\udd04\ud83c\udf84', 'Rockin\u2019 Around the Christmas Tree'],
        ['\ud83d\ude04\ud83e\udd0f\ud83c\udf84', 'Have Yourself a Merry Little Christmas'],
        ['\ud83e\udd29\u23f0\ud83d\udcc5', 'It\u2019s the Most Wonderful Time of the Year'],
        ['\ud83e\udd29\ud83c\udf84\ud83d\udd70\ufe0f', 'Wonderful Christmastime'],
        ['\ud83d\udef7\ud83d\udc0e', 'Sleigh Ride'],
        ['\ud83d\udd35\ud83c\udf84', 'Blue Christmas'],
        ['\ud83e\udd48\ud83d\udd14', 'Silver Bells'],
        ['\ud83d\udc42\u2753\ud83d\udc42', 'Do You Hear What I Hear?'],
        ['1\ufe0f\u20e32\ufe0f\u20e3\u2600\ufe0f\ud83c\udf84', 'The Twelve Days of Christmas'],
        ['\ud83c\udf20\ud83d\udc49\ud83d\ude04\ud83c\udf84', 'We Wish You a Merry Christmas'],
        ['\ud83d\ude34\ud83d\udc76\ud83c\udf3e\ud83d\udc04', 'Away in a Manger'],
        ['\ud83c\udd7e\ufe0f\ud83d\ude07\ud83c\udf03', 'O Holy Night'],
        ['\ud83c\udfe0\ud83d\udd1c\ud83c\udf84', 'I\u2019ll Be Home for Christmas'],
        ['\ud83c\udfc3\ud83e\udd8c\ud83c\udfc3', 'Run Rudolph Run'],
        ['\ud83c\udf3f\ud83d\udd34\ud83d\ude04\ud83c\udf84', 'A Holly Jolly Christmas'],
        ['3\ufe0f\u20e3\ud83d\udc51\u2b50\ud83d\udc2a', 'We Three Kings'],
        ['\ud83c\udf30\ud83d\udd25', 'The Christmas Song (Chestnuts Roasting on an Open Fire)'],
        ['\ud83d\udc40\ud83c\udf84\ud83c\udf84\ud83c\udf84', 'It\u2019s Beginning to Look a Lot Like Christmas'],
        ['\u2744\ufe0f\ud83e\udd29\ud83c\udfde\ufe0f', 'Winter Wonderland'],
        ['\ud83c\udccf\ud83c\udfdb\ufe0f\ud83c\udf3f', 'Deck the Halls'],
        ['\ud83d\udc42\ud83d\udcef\ud83d\ude07\ud83c\udfa4', 'Hark! The Herald Angels Sing'],
        ['\ud83d\udc47\ud83c\udf84', 'Underneath the Tree']
      ]
    },
    movies: {
      label: 'Christmas movies', one: 'Movie',
      list: [
        ['\ud83c\udfe0\ud83d\udc66\ud83d\ude31', 'Home Alone'],
        ['\ud83c\udfe0\ud83d\udc66\ud83d\uddfd', 'Home Alone 2: Lost in New York'],
        ['\ud83e\udddd\ud83c\udf5d\ud83d\uddfd', 'Elf'],
        ['\ud83d\udc9a\ud83d\ude08\ud83c\udf81\ud83c\udfd8\ufe0f', 'How the Grinch Stole Christmas (or The Grinch)'],
        ['\ud83d\udc3b\u200d\u2744\ufe0f\ud83d\ude82', 'The Polar Express'],
        ['\ud83e\uddb5\ud83d\udca1\ud83d\udc53\ud83c\udf84', 'A Christmas Story'],
        ['\ud83d\ude07\ud83d\udd14\ud83c\udf09', 'It\u2019s a Wonderful Life'],
        ['\u2728\u0033\ufe0f\u20e3\u0034\ufe0f\u20e3\ud83d\udee3\ufe0f', 'Miracle on 34th Street'],
        ['\ud83d\udc80\ud83c\udf83\u27a1\ufe0f\ud83c\udf84', 'The Nightmare Before Christmas'],
        ['\ud83d\udfe4\ud83e\uddd2\ud83d\udc36\ud83c\udf84', 'A Charlie Brown Christmas'],
        ['\ud83c\udf85\ud83d\udcdc\u270d\ufe0f', 'The Santa Clause'],
        ['\ud83d\udd14\ud83d\udcaf\ud83d\udee3\ufe0f\ud83e\uddf8', 'Jingle All the Way'],
        ['\ud83d\udc38\ud83d\udc37\ud83d\udc7b\ud83d\udcd6', 'The Muppet Christmas Carol'],
        ['\ud83d\udc74\ud83d\udcb0\ud83d\udc7b\ud83d\udc7b\ud83d\udc7b', 'A Christmas Carol'],
        ['\ud83d\udc2d\ud83d\udc7b\ud83d\udcd6', 'Mickey\u2019s Christmas Carol'],
        ['\ud83d\udcc5\ud83d\udeab\ud83c\udf85', 'The Year Without a Santa Claus'],
        ['\ud83d\udcee\u2709\ufe0f\ud83e\uddf8\u2744\ufe0f', 'Klaus'],
        ['\ud83c\udfd6\ufe0f\ud83c\udfe8\ud83c\udfb5', 'Holiday Inn'],
        ['\ud83d\udc78\ud83d\udd01\ud83d\udc78', 'The Princess Switch'],
        ['\ud83c\udf84\ud83e\udd34', 'A Christmas Prince'],
        ['\u26c4\ud83e\uddd2\u2708\ufe0f\ud83c\udf19', 'The Snowman (the animated film)'],
        ['\ud83c\udf6c\ud83e\uddaf\ud83c\udfd8\ufe0f\ud83d\udee3\ufe0f', 'Candy Cane Lane'],
        ['\ud83c\udccf\u2744\ufe0f\u26c4', 'Jack Frost'],
        ['\ud83e\udd5c\ud83d\udd28\u0034\ufe0f\u20e3\ud83c\udf0d', 'The Nutcracker and the Four Realms']
      ]
    },
    things: {
      label: 'Christmas things & traditions', one: 'Thing',
      list: [
        ['\ud83c\udf32\ud83d\udca1\u2b50', 'Christmas tree'],
        ['\ud83d\udcc5\ud83d\udeaa\ud83c\udf6b', 'Advent calendar'],
        ['\ud83c\udf6a\ud83c\udfe0\ud83c\udf6c', 'Gingerbread house'],
        ['\ud83c\udf6a\ud83e\uddd1\ud83c\udfc3', 'Gingerbread man'],
        ['\ud83c\udf6c\ud83e\uddaf\ud83c\udf84', 'Candy cane'],
        ['\ud83e\udde6\ud83d\udd25\ud83c\udf81', 'Christmas stocking'],
        ['\u2744\ufe0f\u26be\ud83d\udca5', 'Snowball fight'],
        ['\ud83e\udd22\ud83c\udf84\ud83e\uddf6\ud83d\udc55', 'Ugly Christmas sweater'],
        ['\ud83e\udddd\ud83d\udd1b\ud83d\udcda', 'Elf on the shelf'],
        ['\ud83e\udd2b\ud83c\udf85\ud83c\udf81', 'Secret Santa'],
        ['\ud83d\udc18\u2b1c\ud83c\udf81\ud83d\udd04', 'White elephant gift swap'],
        ['\ud83d\udeaa\ud83c\udfb6\ud83c\udfd8\ufe0f\u2744\ufe0f', 'Christmas caroling'],
        ['\ud83d\udd25\ud83c\udf6b\u2615', 'Hot chocolate'],
        ['\ud83e\udd5b\ud83c\udf6a\ud83c\udf85', 'Milk and cookies for Santa'],
        ['\ud83c\udf85\ud83d\udef7\ud83e\udd8c\ud83e\udd8c', 'Santa\u2019s sleigh'],
        ['\ud83c\udf3f\u2b55\ud83d\udeaa', 'Christmas wreath'],
        ['\ud83c\udfe0\ud83d\udca1\ud83d\udca1\ud83d\udca1\ud83c\udf08', 'Christmas lights'],
        ['\ud83d\udc11\ud83d\udc76\u2b50\ud83d\udc2b', 'Nativity scene'],
        ['\u2b06\ufe0f\ud83e\udded\u2744\ufe0f\ud83c\udf85', 'North Pole'],
        ['\ud83d\ude08\ud83d\ude07\ud83d\udcdc', 'Naughty or nice list'],
        ['\ud83e\udeb5\ud83d\udd25', 'Yule log'],
        ['\ud83c\udf53\ud83c\udf70', 'Fruitcake'],
        ['\ud83e\udd5c\ud83d\udd28\ud83e\ude70', 'The Nutcracker (the ballet)'],
        ['\u2744\ufe0f\ud83d\udd2e\ud83c\udfe0', 'Snow globe'],
        ['\ud83e\udd52\ud83c\udf84', 'Pickle ornament'],
        ['\ud83c\udf81\ud83d\udcdc\u2702\ufe0f', 'Gift wrapping'],
        ['\ud83e\udd4a\ud83d\udce6\ud83d\udcc5', 'Boxing Day'],
        ['\ud83c\udf03\u2b05\ufe0f\ud83c\udf84\ud83d\udcd6', '\u2019Twas the Night Before Christmas (the poem)'],
        ['\u26f8\ufe0f\ud83e\uddca', 'Ice skating'],
        ['\ud83c\udfd7\ufe0f\u26c4', 'Building a snowman'],
        ['\ud83d\udef7\ud83c\udfd4\ufe0f\ud83d\udca8', 'Sledding'],
        ['\u2709\ufe0f\u27a1\ufe0f\ud83c\udf85', 'Letter to Santa'],
        ['\ud83c\udf84\ud83d\udca5\ud83d\udc51', 'Christmas cracker'],
        ['\ud83c\udf85\ud83d\udd28\ud83e\uddf8', 'Santa\u2019s workshop'],
        ['\ud83d\udecd\ufe0f\ud83c\udf85\ud83d\udcf8', 'Photo with Santa'],
        ['\ud83c\udf84\ud83d\udc8c\ud83d\udcec', 'Christmas card'],
        ['\ud83e\udd83\ud83c\udf7d\ufe0f\ud83c\udf84', 'Christmas dinner'],
        ['\ud83c\udf6a\ud83d\udd01\ud83c\udf6a', 'Cookie exchange'],
        ['\ud83c\udf84\ud83d\udc55\ud83d\udc56\ud83d\ude34', 'Christmas pajamas']
      ]
    }
  };
  var ORDER = ['songs', 'movies', 'things'];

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
  // A puzzle id is "category:index", so the same puzzle is never confused across categories.
  function pool(cat) {
    if (cat === 'mix') { var all = []; ORDER.forEach(function (k) { all = all.concat(pool(k)); }); return all; }
    var k = DATA[cat] ? cat : 'songs';
    return DATA[k].list.map(function (_, i) { return k + ':' + i; });
  }
  function get(id) {
    var p = id.split(':'), d = DATA[p[0]], e = d.list[+p[1]];
    var title = e[1].split(' (')[0];
    return { id: id, cat: p[0], kind: d.one, clue: e[0], answer: e[1], words: title.split(/\s+/).length };
  }
  function catLabel(cat) { return cat === 'mix' ? 'Mix' : (DATA[cat] || DATA.songs).label; }
  function hint(x) { return x.kind + ' \u00b7 ' + x.words + (x.words === 1 ? ' word' : ' words'); }
  // Pick n different puzzles: unseen ones first; if fewer than n are unseen, fill with ones not on screen (`avoid`), then anything left.
  function pick(cat, n, seen, avoid) {
    var p = pool(cat), s = seen || {}, a = avoid || {}, fresh = [], mid = [], old = [];
    p.forEach(function (x) { (!s[x] ? fresh : (!a[x] ? mid : old)).push(x); });
    shuffle(fresh); shuffle(mid); shuffle(old);
    return fresh.concat(mid, old).slice(0, Math.min(n, p.length));
  }
  function quizText(ids, cat) {
    var lines = ['\ud83c\udf84 Christmas emoji quiz (' + catLabel(cat) + ')! Guess what each one is and reply with your answers:'];
    ids.forEach(function (id, i) { lines.push((i + 1) + '. ' + get(id).clue); });
    return lines.join('\n');
  }
  function answersText(ids, cat) {
    var lines = ['\ud83c\udf84 Christmas emoji quiz answers (' + catLabel(cat) + '):'];
    ids.forEach(function (id, i) { var x = get(id); lines.push((i + 1) + '. ' + x.clue + ' ' + x.answer); });
    return lines.join('\n');
  }

  var state = { cat: 'songs', count: 10, items: [], seen: {} };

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
    var r = document.querySelector('input[name="ceq-cat"]:checked');
    state.cat = r && (DATA[r.value] || r.value === 'mix') ? r.value : 'songs';
    var c = parseInt($('ceq-count').value, 10);
    state.count = COUNTS.indexOf(c) >= 0 ? c : 10;
  }
  function renderList() {
    var ol = $('ceq-list'); ol.textContent = '';
    state.items.forEach(function (id, i) {
      var x = get(id), li = document.createElement('li'), clue = document.createElement('span'), meta = document.createElement('span'),
        btn = document.createElement('button'), ans = document.createElement('span');
      li.className = 'ceq-item';
      clue.className = 'ceq-clue'; clue.textContent = x.clue; clue.setAttribute('role', 'img'); clue.setAttribute('aria-label', 'Puzzle ' + (i + 1) + ' emoji clue');
      meta.className = 'ceq-hint'; meta.textContent = hint(x);
      ans.className = 'ceq-answer'; ans.id = 'ceq-a-' + i; ans.textContent = x.answer; ans.hidden = true;
      btn.type = 'button'; btn.className = 'btn btn-ghost ceq-reveal'; btn.textContent = 'Reveal answer';
      btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', ans.id);
      btn.addEventListener('click', function () {
        var open = ans.hidden; ans.hidden = !open;
        btn.textContent = open ? 'Hide answer' : 'Reveal answer'; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      li.appendChild(clue); li.appendChild(meta); li.appendChild(btn); li.appendChild(ans);
      ol.appendChild(li);
    });
    $('ceq-result-h').textContent = 'Your puzzles: ' + catLabel(state.cat);
    $('ceq-result').hidden = false; $('ceq-more').hidden = false; $('ceq-copy').hidden = false; $('ceq-copy-a').hidden = false;
  }
  function generate(more) {
    var prevCat = state.cat;
    readForm();
    if (!more || prevCat !== state.cat) state.seen = {};
    var avoid = {};
    if (more) state.items.forEach(function (x) { avoid[x] = true; });
    var unseen = pool(state.cat).filter(function (x) { return !state.seen[x]; }).length;
    state.items = pick(state.cat, state.count, state.seen, avoid);
    // When the list is used up, a new round starts.
    if (unseen < state.items.length) state.seen = {};
    state.items.forEach(function (x) { state.seen[x] = true; });
    renderList();
    status('ceq-status', more ? 'Here are ' + state.items.length + ' new puzzles.' : '');
  }
  function share() {
    var data = { title: 'Christmas emoji quiz', text: 'A free Christmas emoji quiz for the group chat: guess the song, movie or tradition.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('ceq-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status('ceq-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status('ceq-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyCeq = { DATA: DATA, ORDER: ORDER, pool: pool, get: get, pick: pick, hint: hint, quizText: quizText, answersText: answersText, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL, state: state };
  if (!document.getElementById('ceq-form')) return;
  $('ceq-form').addEventListener('submit', function (e) { e.preventDefault(); generate(false); });
  $('ceq-more').addEventListener('click', function () { generate(true); });
  $('ceq-copy').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(quizText(state.items, state.cat), function (ok) { status('ceq-status', ok ? 'Quiz copied (no answers). Paste it into the group chat.' : 'Couldn\u2019t copy automatically. Select the puzzles and copy them.'); });
  });
  $('ceq-copy-a').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(answersText(state.items, state.cat), function (ok) { status('ceq-status', ok ? 'Answers copied. Post them when everyone has guessed.' : 'Couldn\u2019t copy automatically. Reveal the answers and copy them.'); });
  });
  $('ceq-share').addEventListener('click', share);
})();
