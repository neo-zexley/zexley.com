// Zexley Christmas charades generator. Runs only in this browser tab: no network requests, no storage.
// The prompt list was selected and written by Zexley with AI assistance. Each entry is [prompt, kind]: kind is 'movie' or 'song'
// (titles only, no lyrics) or 'act' (a Christmas thing or action). Kept family-friendly.
// The card position, hidden/shown prompt and round timer live only in this page's memory and are gone when you leave or refresh.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/christmas-charades/';
  var COUNTS = [1, 5, 10, 20];
  var TIMES = [30, 60, 90, 120];

  var DATA = {
    movies: {
      label: 'Movies',
      list: [
        ['Home Alone', 'movie'],
        ['Home Alone 2: Lost in New York', 'movie'],
        ['Elf', 'movie'],
        ['The Polar Express', 'movie'],
        ['A Christmas Story', 'movie'],
        ['It\u2019s a Wonderful Life', 'movie'],
        ['Miracle on 34th Street', 'movie'],
        ['How the Grinch Stole Christmas', 'movie'],
        ['The Santa Clause', 'movie'],
        ['Jingle All the Way', 'movie'],
        ['The Nightmare Before Christmas', 'movie'],
        ['A Charlie Brown Christmas', 'movie'],
        ['The Muppet Christmas Carol', 'movie'],
        ['Klaus', 'movie'],
        ['Arthur Christmas', 'movie'],
        ['White Christmas', 'movie'],
        ['The Snowman', 'movie'],
        ['A Christmas Carol', 'movie'],
        ['The Grinch', 'movie'],
        ['Fred Claus', 'movie'],
        ['Noelle', 'movie'],
        ['The Christmas Chronicles', 'movie'],
        ['Christmas with the Kranks', 'movie'],
        ['Prancer', 'movie'],
        ['Ernest Saves Christmas', 'movie'],
        ['The Year Without a Santa Claus', 'movie'],
        ['Jingle Jangle: A Christmas Journey', 'movie'],
        ['Santa Claus: The Movie', 'movie'],
        ['Mickey\u2019s Once Upon a Christmas', 'movie'],
        ['Olaf\u2019s Frozen Adventure', 'movie']
      ]
    },
    songs: {
      label: 'Songs',
      list: [
        ['Jingle Bells', 'song'],
        ['Deck the Halls', 'song'],
        ['Silent Night', 'song'],
        ['Joy to the World', 'song'],
        ['O Christmas Tree', 'song'],
        ['We Wish You a Merry Christmas', 'song'],
        ['Here Comes Santa Claus', 'song'],
        ['Santa Claus Is Coming to Town', 'song'],
        ['Rudolph the Red-Nosed Reindeer', 'song'],
        ['Frosty the Snowman', 'song'],
        ['Let It Snow', 'song'],
        ['Winter Wonderland', 'song'],
        ['Jingle Bell Rock', 'song'],
        ['Rockin\u2019 Around the Christmas Tree', 'song'],
        ['All I Want for Christmas Is You', 'song'],
        ['Last Christmas', 'song'],
        ['Feliz Navidad', 'song'],
        ['Silver Bells', 'song'],
        ['The Little Drummer Boy', 'song'],
        ['Up on the Housetop', 'song'],
        ['A Holly Jolly Christmas', 'song'],
        ['It\u2019s Beginning to Look a Lot Like Christmas', 'song'],
        ['Have Yourself a Merry Little Christmas', 'song'],
        ['The Twelve Days of Christmas', 'song'],
        ['Sleigh Ride', 'song'],
        ['Blue Christmas', 'song'],
        ['Carol of the Bells', 'song'],
        ['Run Rudolph Run', 'song'],
        ['Jolly Old Saint Nicholas', 'song'],
        ['Wonderful Christmastime', 'song']
      ]
    },
    things: {
      label: 'Christmas things & actions',
      list: [
        ['untangling a big knot of Christmas lights', 'act'],
        ['wrapping a present with way too much tape', 'act'],
        ['reaching up to set the star on the tree', 'act'],
        ['building a gingerbread house that keeps falling down', 'act'],
        ['caroling door to door in the cold', 'act'],
        ['hanging stockings by the fireplace', 'act'],
        ['rolling out and cutting Christmas cookies', 'act'],
        ['politely opening a gift you don\u2019t want', 'act'],
        ['a nutcracker cracking a nut', 'act'],
        ['Santa stuck in the chimney', 'act'],
        ['last-minute Christmas Eve shopping', 'act'],
        ['putting together a toy with no instructions', 'act'],
        ['signing and stamping a stack of Christmas cards', 'act'],
        ['sipping hot cocoa that is still too hot', 'act'],
        ['shoveling the driveway after a big snow', 'act'],
        ['checking the naughty-or-nice list twice', 'act'],
        ['wearing matching family pajamas for a photo', 'act'],
        ['sneaking downstairs to peek at the presents', 'act'],
        ['hiding presents at the back of the closet', 'act'],
        ['writing a very long letter to Santa', 'act'],
        ['dozing off in a chair after the big holiday meal', 'act'],
        ['a Christmas parade float waving to the crowd', 'act'],
        ['holding a wrapped box up to your ear and rattling it', 'act'],
        ['climbing a ladder to hang lights on the roof', 'act'],
        ['a toy soldier marching', 'act'],
        ['ringing sleigh bells', 'act'],
        ['dragging a real tree into the house', 'act'],
        ['a white elephant gift being stolen', 'act'],
        ['taking a family photo where nobody looks at the camera', 'act'],
        ['leaving cookies and milk out for Santa', 'act']
      ]
    },
    kids: {
      label: 'Family-friendly (kids)',
      list: [
        ['a snowman melting in the sun', 'act'],
        ['a reindeer flying', 'act'],
        ['Santa laughing \u201cho ho ho\u201d', 'act'],
        ['an elf making toys', 'act'],
        ['a penguin waddling on the ice', 'act'],
        ['a polar bear', 'act'],
        ['building a snowman', 'act'],
        ['throwing a snowball', 'act'],
        ['opening a present', 'act'],
        ['a Christmas tree', 'act'],
        ['a jack-in-the-box', 'act'],
        ['a rocking horse', 'act'],
        ['a teddy bear', 'act'],
        ['a gingerbread man running away', 'act'],
        ['eating a cookie', 'act'],
        ['a bell ringing', 'act'],
        ['putting on mittens', 'act'],
        ['catching snowflakes on your tongue', 'act'],
        ['making a snow angel', 'act'],
        ['a toy train going around the tree', 'act'],
        ['a twinkling star', 'act'],
        ['a present that\u2019s too heavy to lift', 'act'],
        ['a sleepy kid waiting up for Santa', 'act'],
        ['a reindeer with a glowing nose', 'act'],
        ['hanging an ornament', 'act'],
        ['a wobbly ice skater', 'act'],
        ['sliding down a hill on a sled', 'act'],
        ['a dancing snowman', 'act'],
        ['a wind-up robot toy', 'act'],
        ['playing a toy drum', 'act']
      ]
    }
  };
  var ORDER = ['movies', 'songs', 'things', 'kids'];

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
  // Prompt ids are "category:index" so a prompt is the same item whichever list it is drawn from.
  function pool(cat) {
    var keys = cat === 'mix' ? ORDER : [DATA[cat] ? cat : 'movies'], out = [];
    keys.forEach(function (k) { DATA[k].list.forEach(function (_, i) { out.push(k + ':' + i); }); });
    return out;
  }
  function get(id) { var p = String(id).split(':'), x = DATA[p[0]].list[+p[1]]; return { text: x[0], kind: x[1] }; }
  function catLabel(cat) { return cat === 'mix' ? 'Mix' : (DATA[cat] || DATA.movies).label; }
  function words(text) { return text.split(/\s+/).filter(Boolean).length; }
  function wordsText(n) { return n + (n === 1 ? ' word' : ' words'); }
  // Hint the actor can sign before acting: the kind (movie / song / act it out) and the number of words.
  function hint(id) {
    var x = get(id), k = x.kind === 'movie' ? 'Movie' : x.kind === 'song' ? 'Song' : 'Act it out';
    return k + ' \u00b7 ' + wordsText(words(x.text));
  }
  function line(id) {
    var x = get(id), n = wordsText(words(x.text));
    return x.text + ' (' + (x.kind === 'movie' ? 'movie, ' : x.kind === 'song' ? 'song, ' : '') + n + ')';
  }
  // Pick n different prompts: unseen ones first; if fewer than n are unseen, fill with ones not on screen (`avoid`), then anything left.
  function pick(cat, n, seen, avoid) {
    var p = pool(cat), s = seen || {}, a = avoid || {}, fresh = [], mid = [], old = [];
    p.forEach(function (x) { (!s[x] ? fresh : (!a[x] ? mid : old)).push(x); });
    shuffle(fresh); shuffle(mid); shuffle(old);
    return fresh.concat(mid, old).slice(0, Math.min(n, p.length));
  }
  function listText(ids, cat) {
    var one = ids.length === 1;
    var lines = ['\ud83c\udf84 Christmas charades (' + catLabel(cat) + '): act ' + (one ? 'it' : 'each one') + ' out, no talking!'];
    ids.forEach(function (id, i) { lines.push(one ? line(id) : (i + 1) + '. ' + line(id)); });
    return lines.join('\n');
  }
  function clock(secs) { return Math.floor(secs / 60) + ':' + (secs % 60 < 10 ? '0' : '') + (secs % 60); }

  var state = { cat: 'movies', count: 10, items: [], seen: {}, current: 0, shown: false, listHidden: false,
    timer: { secs: 60, endAt: 0, running: false, handle: null } };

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
    var r = document.querySelector('input[name="cha-cat"]:checked');
    state.cat = r && (DATA[r.value] || r.value === 'mix') ? r.value : 'movies';
    var c = parseInt($('cha-count').value, 10);
    state.count = COUNTS.indexOf(c) >= 0 ? c : 10;
  }
  function readTime() {
    var t = parseInt($('cha-time').value, 10);
    state.timer.secs = TIMES.indexOf(t) >= 0 ? t : 60;
  }

  // Round timer: counts down from the picked number of seconds; kept only in page memory.
  function renderTimer(left) {
    $('cha-clock').textContent = clock(left);
    $('cha-clock').className = 'cha-clock' + (left === 0 && !state.timer.running ? ' cha-up' : '');
    $('cha-start').textContent = state.timer.running ? 'Restart timer' : 'Start timer';
    $('cha-stop').hidden = !state.timer.running;
  }
  function tick() {
    var t = state.timer;
    if (!t.running) return;
    var left = Math.max(0, Math.ceil((t.endAt - Date.now()) / 1000));
    if (left === 0) {
      t.running = false; clearInterval(t.handle); t.handle = null;
      renderTimer(0); status('cha-tstatus', 'Time\u2019s up!');
      return;
    }
    renderTimer(left);
  }
  function startTimer() {
    var t = state.timer; readTime();
    if (t.handle) clearInterval(t.handle);
    t.endAt = Date.now() + t.secs * 1000; t.running = true;
    t.handle = setInterval(tick, 250);
    renderTimer(t.secs); status('cha-tstatus', '');
  }
  function stopTimer(msg) {
    var t = state.timer; readTime();
    if (t.handle) clearInterval(t.handle);
    t.handle = null; t.running = false; t.endAt = 0;
    renderTimer(t.secs); status('cha-tstatus', msg || '');
  }

  function renderCard() {
    var has = state.items.length > 0;
    $('cha-play').hidden = !has;
    $('cha-card-intro').textContent = has ? '' : 'Press Get prompts first.';
    $('cha-card-intro').hidden = has;
    if (has) {
      var id = state.items[state.current];
      $('cha-card-meta').textContent = (state.items.length > 1 ? 'Card ' + (state.current + 1) + ' of ' + state.items.length + ' \u00b7 ' : '') + hint(id);
      $('cha-card-text').textContent = get(id).text;
    }
    $('cha-card-text').hidden = !state.shown;
    $('cha-card-hidden').hidden = state.shown;
    $('cha-reveal').textContent = state.shown ? 'Hide prompt' : 'Show prompt';
    $('cha-reveal').setAttribute('aria-expanded', state.shown ? 'true' : 'false');
    $('cha-next').hidden = state.items.length < 2;
  }
  function renderList() {
    var ol = $('cha-list'); ol.textContent = '';
    state.items.forEach(function (id) {
      var x = get(id), li = document.createElement('li'), t = document.createElement('span'), h = document.createElement('span');
      li.className = 'cha-item';
      t.className = 'cha-text'; t.textContent = x.text;
      h.className = 'cha-hint'; h.textContent = hint(id);
      li.appendChild(t); li.appendChild(h);
      ol.appendChild(li);
    });
    $('cha-result-h').textContent = (state.items.length === 1 ? 'Your prompt' : 'Your prompts') + ': ' + catLabel(state.cat);
    $('cha-result').hidden = false; $('cha-more').hidden = false; $('cha-copy').hidden = false; $('cha-hidelist').hidden = false;
    setListHidden(false);
    state.current = 0; state.shown = false; renderCard();
  }
  function setListHidden(h) {
    state.listHidden = h; $('cha-list').hidden = h;
    $('cha-hidelist').textContent = h ? 'Show list' : 'Hide list';
    $('cha-hidelist').setAttribute('aria-pressed', h ? 'true' : 'false');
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
    if (state.timer.running) stopTimer();
    renderList();
    status('cha-status', more ? 'Here ' + (state.items.length === 1 ? 'is a new one.' : 'are ' + state.items.length + ' new ones.') : '');
  }
  function reveal() {
    if (!state.items.length) return;
    state.shown = !state.shown; renderCard();
  }
  function next() {
    if (state.items.length < 2) return;
    state.current = (state.current + 1) % state.items.length;
    state.shown = false;
    if (state.timer.running) stopTimer();
    renderCard();
    status('cha-pstatus', 'Next card. Hand the phone to the next actor.');
  }
  function share() {
    var data = { title: 'Christmas charades generator', text: 'Free Christmas charades ideas: movies, songs and things to act out at a holiday party.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('cha-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status('cha-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status('cha-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyCha = { DATA: DATA, ORDER: ORDER, pool: pool, get: get, pick: pick, hint: hint, line: line, words: words, listText: listText, clock: clock, randInt: randInt, shuffle: shuffle, tick: tick, SHARE_URL: SHARE_URL, state: state };
  if (!document.getElementById('cha-form')) return;
  $('cha-form').addEventListener('submit', function (e) { e.preventDefault(); generate(false); });
  $('cha-more').addEventListener('click', function () { generate(true); });
  $('cha-copy').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(listText(state.items, state.cat), function (ok) { status('cha-status', ok ? 'Copied. Paste it wherever you keep the game list.' : 'Couldn\u2019t copy automatically. Select the list and copy it.'); });
  });
  $('cha-hidelist').addEventListener('click', function () { setListHidden(!state.listHidden); });
  $('cha-reveal').addEventListener('click', reveal);
  $('cha-next').addEventListener('click', next);
  $('cha-start').addEventListener('click', startTimer);
  $('cha-stop').addEventListener('click', function () { stopTimer('Timer stopped.'); });
  $('cha-time').addEventListener('change', function () { if (!state.timer.running) { readTime(); renderTimer(state.timer.secs); } });
  $('cha-share').addEventListener('click', share);
})();
