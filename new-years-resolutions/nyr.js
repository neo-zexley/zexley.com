// Zexley New Year's resolution generator. Runs only in this browser tab: no network requests, no storage.
// The resolution list is original, written by Zexley with AI assistance. Ideas are suggestions, not health, fitness or money advice.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/new-years-resolutions/';
  var YEAR = 2027, MAX_PEOPLE = 50, MAX_NAME = 40, COUNTS = [1, 3, 5, 10];

  var DATA = {
    health: {
      label: 'Health',
      list: [
        'Take a 10-minute walk after lunch on weekdays.',
        'Keep a water bottle where you work and refill it twice a day.',
        'Put your phone down an hour before bed.',
        'Buy one vegetable you don\u2019t usually buy each week and cook it.',
        'Stretch for five minutes while the coffee brews.',
        'Book the checkup or dentist visit you\u2019ve been putting off.',
        'Try one new kind of movement each month: a class, a trail or a dance video.',
        'Take the stairs whenever it\u2019s three floors or fewer.',
        'Pack your own lunch two days a week.',
        'Go to bed at the same time on weeknights.',
        'Swap one sugary drink a day for water or tea.',
        'Learn three dinners you can cook without a recipe.',
        'Get outside in daylight for a few minutes every morning.',
        'Walk or bike for one errand a week instead of driving.',
        'Keep a fruit bowl where you\u2019ll actually see it.',
        'Find a workout buddy and set a standing weekly time.',
        'Do a short at-home workout three mornings a week.',
        'Stand up and move for a minute every hour you\u2019re at a screen.',
        'Sketch out the week\u2019s meals on Sunday, even roughly.',
        'Try one new healthy recipe a month and rate it out of 10.',
        'Sign up for a fun run or charity walk and work up to it.',
        'Charge your phone outside the bedroom.',
        'Eat one meal a day without a screen.',
        'Ask your doctor which one change would help you most this year.'
      ]
    },
    money: {
      label: 'Money',
      list: [
        'Set up an automatic transfer to savings every payday, even a small one.',
        'Go through every subscription and cancel the ones you forgot about.',
        'Write down every purchase for one month, just to see where it goes.',
        'Wait two days before any non-essential purchase over $50.',
        'Start an emergency fund and give it a name.',
        'Cook at home one more night a week than you do now.',
        'Check your bank and card statements every Sunday.',
        'Make a simple monthly budget with three lines: needs, wants, savings.',
        'List every debt you have with its balance and interest rate, all in one place.',
        'Unsubscribe from store marketing emails.',
        'Set a monthly fun-money amount and spend it guilt-free.',
        'Have one no-spend weekend a month.',
        'Sell or donate three things you no longer use.',
        'Bring coffee from home on weekdays.',
        'Learn how your retirement account works, if you have one.',
        'Look over your credit report once this year and check it\u2019s accurate.',
        'Pick one savings goal with a date on it: a trip, a fund or a big purchase.',
        'Compare prices on one big bill, like phone, internet or insurance, before it renews.',
        'Shop for groceries with a list and stick to it.',
        'Read one beginner-friendly book about personal finance.',
        'Save a little for gifts every month so December is easier.',
        'Have a monthly money check-in with yourself or your partner.',
        'Borrow from the library before buying books, movies or games.',
        'Plan cheap hangouts: picnics, game nights, potlucks.'
      ]
    },
    career: {
      label: 'Career',
      list: [
        'Update your r\u00e9sum\u00e9 now, while you still remember this year\u2019s wins.',
        'Keep a wins note and add one line every Friday.',
        'Ask one person you trust for feedback every three months.',
        'Learn one tool or skill that would make your job easier.',
        'Have coffee or a call with someone outside your team once a month.',
        'Block one hour a week for focused work with notifications off.',
        'Find a mentor, or offer to mentor someone newer than you.',
        'Use all your vacation days this year.',
        'Set a stop time on workdays and keep it most days.',
        'Finish one online course that\u2019s been sitting in your bookmarks.',
        'Speak up at least once in every big meeting.',
        'Clear your inbox to zero once a week.',
        'Write down where you want to be in a year, plus one step toward it.',
        'Go to one event or meetup in your field.',
        'Thank a coworker who helped you, by name, where others can see it.',
        'Start the side project you keep talking about, even 30 minutes a week.',
        'Ask your manager what great work looks like in your role.',
        'Practice the raise or promotion conversation before you have it.',
        'Read one book about your field every few months.',
        'Keep work chat off your phone after hours.',
        'Write tomorrow\u2019s top three tasks before you log off.',
        'Volunteer for one project that stretches you.',
        'Tidy your desk, real or digital, every Friday afternoon.',
        'Share one thing you learned with your team each month.'
      ]
    },
    friends: {
      label: 'Friends & group chat',
      list: [
        'Text one friend you haven\u2019t talked to in a while, every week.',
        'Plan one get-together a month, and actually put a date on it.',
        'Reply to the group chat within a day, even if it\u2019s just an emoji.',
        'Be the first to send birthday wishes in the group chat.',
        'Start a monthly video call with friends who live far away.',
        'Send a voice note instead of a text once a week.',
        'Host a potluck at least once this year.',
        'Make a shared photo album for the year and add to it every month.',
        'Start a group chat book club: one book every two months.',
        'Organize the trip everyone keeps saying \u201cwe should do.\u201d',
        'Ask \u201chow are you, really?\u201d and wait for the answer.',
        'Send a \u201cthis made me think of you\u201d message once a week.',
        'Cheer for friends\u2019 small wins in the chat, not just the big ones.',
        'Take turns picking a new restaurant or caf\u00e9 each month.',
        'Mail a real card or letter to a friend.',
        'Post a fun question in the group chat every Monday.',
        'Introduce two friends who would get along.',
        'Show up for a friend\u2019s thing: a game, a show, a big day.',
        'Keep a list of the group\u2019s inside jokes and bring them back.',
        'Plan a hangout where phones go in a pile for the first hour.',
        'Check in on the quiet one in the group chat.',
        'Make a group playlist where everyone adds one song a month.',
        'Say yes to one invite you\u2019d usually skip.',
        'Pick a January challenge as a group and cheer each other on.'
      ]
    },
    fun: {
      label: 'Fun & silly',
      list: [
        'Learn one card trick and perform it at every party.',
        'Rate every pizza you eat out of 10 and crown a winner in December.',
        'Give a houseplant a name and a birthday.',
        'Learn the full dance to one song.',
        'Try every flavor at your local ice cream shop.',
        'Wave at every dog you meet (and ask before petting).',
        'Master one dramatic movie quote for any occasion.',
        'Take a photo of the sky on the first day of every month.',
        'Build a blanket fort at least once.',
        'Eat breakfast for dinner once a month.',
        'Keep an unofficial ranking of every snack in the house.',
        'Learn to whistle with your fingers.',
        'Wear the fun outfit you\u2019ve been saving for a special occasion.',
        'Do one thing a month you\u2019ve never done, no matter how small.',
        'Learn a tongue twister and say it three times fast on demand.',
        'Host a themed movie night every month.',
        'Mail yourself a postcard from every trip.',
        'Learn a joke in another language.',
        'Bake something ridiculous for no reason at all.',
        'Take a walk with no destination and let a coin flip pick the turns.',
        'Pick a signature karaoke song and practice it.',
        'Bring home one weird souvenir from every place you visit.',
        'Try a fruit you\u2019ve never tasted.',
        'Invent a group chat award and present it at the end of the year.'
      ]
    },
    selfcare: {
      label: 'Self-care',
      list: [
        'Keep one evening a week completely unplanned.',
        'Write down three good things before bed, a few nights a week.',
        'Go somewhere green for a walk once a week.',
        'Say no to one thing a month you don\u2019t have time for.',
        'Unfollow accounts that make you feel worse.',
        'Read for 15 minutes before bed instead of scrolling.',
        'Make your bed every morning, so one thing is done.',
        'Have a weekly reset hour to tidy, plan and breathe.',
        'Take a real lunch break away from your desk.',
        'Try five quiet minutes of breathing or stretching each morning.',
        'Keep a journal, even if it\u2019s one sentence a day.',
        'Book a day off just for yourself.',
        'Turn off notifications you don\u2019t need.',
        'Spend one afternoon a month offline.',
        'Take a long bath or shower with no phone nearby.',
        'Clear out one drawer or shelf each weekend.',
        'Listen to a full album start to finish without doing anything else.',
        'Ask for help sooner when something feels like too much.',
        'Celebrate small progress instead of waiting for big milestones.',
        'Make a comfort playlist for hard days.',
        'Buy yourself flowers or something small that makes your room nicer.',
        'Check in with yourself on the first of every month: what\u2019s working?',
        'Make the counseling or therapy appointment you\u2019ve been meaning to make.',
        'Go to bed when you\u2019re tired instead of starting one more episode.'
      ]
    },
    learn: {
      label: 'Learn something',
      list: [
        'Learn 10 phrases in the language of a place you\u2019d like to visit.',
        'Pick up an instrument and practice 10 minutes a day.',
        'Read one book a month.',
        'Learn to cook one dish from a cuisine you don\u2019t know yet.',
        'Take an online class in something you\u2019re curious about.',
        'Take a first aid class.',
        'Learn to type faster without looking at the keys.',
        'Learn the names of the trees or birds in your neighborhood.',
        'Watch one documentary a month and tell a friend about it.',
        'Learn to sew on a button and fix a hem.',
        'Learn a new board game and teach it to friends.',
        'Draw something for five minutes every day.',
        'Learn how to change a tire and check your car\u2019s oil.',
        'Learn to bake bread from scratch.',
        'Learn the basics of a programming language.',
        'Learn a few chess openings and play one game a week.',
        'Learn to take better photos with your phone.',
        'Visit a museum and learn one exhibit in depth.',
        'Learn to handle small home repairs yourself.',
        'Learn one new word a day.',
        'Listen to a podcast episode on a topic you know nothing about every week.',
        'Learn the history of the town you live in.',
        'Learn to juggle three balls.',
        'Learn the constellations you can see from your window.'
      ]
    }
  };
  var ORDER = ['health', 'money', 'career', 'friends', 'fun', 'selfcare', 'learn'];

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
    return (DATA[vibe] || DATA.health).list.slice();
  }
  function vibeLabel(vibe) { return vibe === 'mix' ? 'Mix of everything' : (DATA[vibe] || DATA.health).label; }
  // Pick n different ideas, preferring ones not in `seen`. If fewer than n unseen ideas are left, the unseen ones come first and the rest are drawn from the others.
  function pick(vibe, n, seen) {
    var p = pool(vibe), s = seen || {}, fresh = [], old = [];
    p.forEach(function (x) { (s[x] ? old : fresh).push(x); });
    shuffle(fresh); shuffle(old);
    return fresh.concat(old).slice(0, Math.min(n, p.length));
  }
  function cleanName(s) {
    return String(s).replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME).trim();
  }
  // Names: one per line. Returns {names, error}.
  function parseNames(text) {
    var names = String(text || '').split(/\n+/).map(cleanName).filter(function (n) { return n.length > 0; });
    if (names.length === 0) return { names: [], error: 'Type at least one name, one per line.' };
    if (names.length > MAX_PEOPLE) return { names: names, error: 'That\u2019s more than ' + MAX_PEOPLE + ' people. Split the group into smaller lists.' };
    var seen = {};
    for (var i = 0; i < names.length; i++) {
      var k = names[i].toLowerCase();
      if (seen[k]) return { names: names, error: 'Two people are called \u201c' + names[i] + '\u201d. Add an initial so you can tell them apart.' };
      seen[k] = true;
    }
    return { names: names, error: '' };
  }
  // One idea per person. Nobody shares an idea unless there are more people than ideas in the vibe; then the list starts over in a new random order.
  function assign(names, vibe) {
    var p = pool(vibe), out = [], bag = [];
    for (var i = 0; i < names.length; i++) {
      if (!bag.length) bag = shuffle(p.slice());
      out.push({ name: names[i], idea: bag.pop() });
    }
    return out;
  }
  function listText(items, vibe) {
    var head = items.length === 1 ? 'A New Year\u2019s resolution idea for ' + YEAR : 'New Year\u2019s resolution ideas for ' + YEAR;
    var lines = [head + ' (' + vibeLabel(vibe) + '):'];
    items.forEach(function (x, i) { lines.push(items.length === 1 ? x : (i + 1) + '. ' + x); });
    if (items.length > 1) lines.push('', 'Which one should I go for?');
    return lines.join('\n');
  }
  function groupText(pairs) {
    var lines = ['Our ' + YEAR + ' resolutions, picked at random:'];
    pairs.forEach(function (x) { lines.push(x.name + ': ' + x.idea); });
    lines.push('', 'Keep yours, swap it or make it your own. Check-in on February 1?');
    return lines.join('\n');
  }

  var state = { vibe: 'health', count: 5, items: [], seen: {}, pairs: [] };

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
    var r = document.querySelector('input[name="nyr-vibe"]:checked');
    state.vibe = r ? r.value : 'health';
    var c = parseInt($('nyr-count').value, 10);
    state.count = COUNTS.indexOf(c) >= 0 ? c : 5;
  }
  function renderList() {
    var ol = $('nyr-list'); ol.textContent = '';
    state.items.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ol.appendChild(li); });
    $('nyr-result-h').textContent = (state.items.length === 1 ? 'Your resolution idea' : 'Your resolution ideas') + ': ' + vibeLabel(state.vibe);
    $('nyr-result').hidden = false; $('nyr-more').hidden = false; $('nyr-copy').hidden = false;
  }
  function generate(more) {
    var prevVibe = state.vibe;
    readForm();
    if (!more || prevVibe !== state.vibe) state.seen = {};
    var p = pool(state.vibe), unseen = p.filter(function (x) { return !state.seen[x]; }).length;
    if (more && unseen < state.count) state.seen = {};
    // On More, also avoid repeating what is on screen right now when the pool allows it.
    var avoid = {}; Object.keys(state.seen).forEach(function (k) { avoid[k] = true; });
    if (more) state.items.forEach(function (x) { avoid[x] = true; });
    state.items = pick(state.vibe, state.count, avoid);
    state.items.forEach(function (x) { state.seen[x] = true; });
    renderList();
    status('nyr-status', more ? 'Here are ' + (state.items.length === 1 ? 'a new one.' : state.items.length + ' new ones.') : '');
  }
  function renderPairs() {
    var ul = $('nyr-pairs'); ul.textContent = '';
    state.pairs.forEach(function (x) {
      var li = document.createElement('li'), b = document.createElement('strong'), s = document.createElement('span');
      b.className = 'nyr-who'; b.textContent = x.name; s.className = 'nyr-idea'; s.textContent = x.idea;
      li.appendChild(b); li.appendChild(s); ul.appendChild(li);
    });
    $('nyr-group-result').hidden = false; $('nyr-reassign').hidden = false; $('nyr-gcopy').hidden = false;
  }
  function groupAssign() {
    readForm();
    var parsed = parseNames($('nyr-names').value), err = $('nyr-gerror');
    if (parsed.error) {
      err.textContent = parsed.error; err.hidden = false; err.focus();
      return;
    }
    err.hidden = true; err.textContent = '';
    state.pairs = assign(parsed.names, state.vibe);
    renderPairs();
    status('nyr-gstatus', 'Picked a ' + vibeLabel(state.vibe).toLowerCase() + ' resolution for each of ' + state.pairs.length + (state.pairs.length === 1 ? ' person.' : ' people.'));
  }

  function share() {
    var data = { title: 'New Year\u2019s resolution generator', text: 'Free New Year\u2019s resolution generator: pick a vibe and get resolution ideas, or give everyone in the group chat one.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('nyr-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status('nyr-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status('nyr-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyNyr = { DATA: DATA, ORDER: ORDER, pool: pool, pick: pick, assign: assign, parseNames: parseNames, cleanName: cleanName, listText: listText, groupText: groupText, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL, state: state };
  if (!document.getElementById('nyr-form')) return;
  $('nyr-form').addEventListener('submit', function (e) { e.preventDefault(); generate(false); });
  $('nyr-more').addEventListener('click', function () { generate(true); });
  $('nyr-copy').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(listText(state.items, state.vibe), function (ok) { status('nyr-status', ok ? 'Copied. Paste it into the group chat.' : 'Couldn\u2019t copy automatically. Select the list and copy it.'); });
  });
  $('nyr-group-form').addEventListener('submit', function (e) { e.preventDefault(); groupAssign(); });
  $('nyr-reassign').addEventListener('click', groupAssign);
  $('nyr-gcopy').addEventListener('click', function () {
    if (!state.pairs.length) return;
    copyText(groupText(state.pairs), function (ok) { status('nyr-gstatus', ok ? 'Copied. Paste it into the group chat.' : 'Couldn\u2019t copy automatically. Select the list and copy it.'); });
  });
  $('nyr-share').addEventListener('click', share);
})();
