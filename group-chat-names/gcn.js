// Zexley group chat name generator. Runs only in this browser tab: no network requests, no storage.
// The name lists and templates are original, written by Zexley with AI assistance.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/group-chat-names/';
  var MAX_WORDS = 3, MAX_WORD_LEN = 24;

  // {w} is replaced by one of the words the visitor typed.
  var DATA = {
    friends: {
      label: 'friends', emoji: ['✨', '🫶', '🍕', '🎉', '😎'],
      names: ['Plan B Collective', 'Left on Read Society', 'Snack Run Committee', 'The Group Text Gazette', 'Maybe Next Weekend', 'Professional Overthinkers', 'Main Character Meeting', 'Couch Summit', 'The Inside Joke Archive', 'Weekend Strategists', 'Night Owls Union', 'Memes & Moral Support', 'The Friendship Department', 'Unofficial Fan Club', 'Brunch Then Nap', 'Running Commentary', 'Voice Memo Hall of Fame', 'The Long Story Short Club'],
      templates: ['The {w} Society', '{w} Crew', 'Team {w}', '{w} Headquarters', 'The {w} Situation', '{w} & Co.', 'Certified {w} Fans', 'The {w} Files', '{w} Appreciation Club', 'Friends of {w}', '{w} Forever', 'The Official {w} Thread']
    },
    family: {
      label: 'family', emoji: ['🏡', '❤️', '🍝', '🌳', '☕'],
      names: ['The Reply-All Relatives', 'Home Team', 'Leftovers Committee', 'The Family Newsletter', 'Who Has the Tupperware?', 'Thumbs Up From Mom', 'The Group Photo Squad', 'Kitchen Table Talk', 'Cousins Unlimited', 'The Family Calendar', 'Grandkids Update Line', 'Sunday Dinner Planning', 'Family Memes Department', 'Rooted & Related', 'The Relatives Roundtable', 'Birthday Reminder Service', 'Group Hug Hotline', 'Family Group Text (Official)'],
      templates: ['The {w} Family Thread', '{w} Family HQ', 'House of {w}', 'The {w} Clan', '{w} Family Reunion', 'The {w} Times', '{w} Family Group Text', 'All Things {w}', 'The {w} Bunch', 'Team {w} Family', '{w} Family Recipes', 'The {w} Crew at Home']
    },
    work: {
      label: 'work and coworkers', emoji: ['💼', '☕', '📊', '🚀', '✅'],
      names: ['Standup Sit-Down', 'Meeting Could Be a Message', 'The Coffee Run', 'Sprint Snacks', 'Shout-Out Station', 'Agenda Optional', 'The Lunch Committee', 'Spreadsheet Society', 'Deadline Dashboard', 'Quick Sync Squad', 'The Hallway Chat', 'Calendar Wranglers', 'Small Wins Club', 'The Idea Parking Lot', 'Status: Caffeinated', 'Brainstorm Lounge', 'Friday Recap Room', 'Second Coffee Club'],
      templates: ['Team {w}', '{w} Squad', 'The {w} Desk', '{w} Ops', '{w} Huddle', '{w} Project Room', 'The {w} Lunch Club', '{w} Coffee Crew', '{w} Wins', '{w} Quick Sync', 'Project {w}', '{w} Taskforce']
    },
    roommates: {
      label: 'roommates', emoji: ['🏠', '🧺', '🍳', '🔑', '🛋️'],
      names: ['Chore Chart Committee', 'House Meeting Minutes', 'Who Ate My Leftovers?', 'The Wi-Fi Password', 'Rent Day Reminders', 'Fridge Space Negotiations', 'Quiet Hours Council', 'Shared Grocery Run', 'Package Watch', 'Trash Night Alliance', 'Thermostat Diplomacy', 'The Spare Key Club', 'Dish Rack Dynasty', 'Couch Custody', 'Home Sweet Group Chat', 'Laundry Day Logistics', 'Late Night Kitchen', 'The Doorbell Crew'],
      templates: ['{w} House', 'The {w} Apartment', '{w} Street Roomies', 'Casa {w}', '{w} Roommate Council', 'The {w} Flat', 'Life at {w}', '{w} Residents', '{w} House Meeting', 'The {w} Household', '{w} Chore Chart', 'Roomies of {w}']
    },
    couples: {
      label: 'couples and two of us', emoji: ['💞', '🥂', '🌙', '🍿', '💌'],
      names: ['Two of a Kind', 'Party of Two', 'The Dynamic Duo', 'Us Two', 'Plus One', 'Partners in Snacks', 'Date Night Planning', 'Two Peas Texting', 'Our Little Corner', 'Table for Two', 'Good Morning Club (Members: 2)', 'Grocery List for Two', 'Matching Socks', 'Pancakes for Two', 'Our Shared Calendar', 'Weekend Plans, Party of 2', 'Duo Headquarters', 'Couch for Two'],
      templates: ['{w} & Me', 'Team {w}', 'The {w} Duo', '{w}, Party of Two', '{w} Date Night', 'Our {w} Era', '{w} Adventures', 'Table for Two: {w}', '{w} Pair', 'Just Us and {w}', '{w} Forever', 'Two of Us: {w}']
    },
    trip: {
      label: 'trips and travel', emoji: ['✈️', '🧳', '🗺️', '🚗', '🌴'],
      names: ['Boarding Group Chat', 'Checked Bags Only', 'Gate Change Alerts', 'The Itinerary Desk', 'Snacks for the Road', 'Shotgun Rotation', 'Window Seat Club', 'Sunscreen Reminders', 'The Packing Committee', 'Postcard Crew', 'Pit Stop Planners', 'Map Readers Anonymous', 'Countdown to Takeoff', 'Detour Society', 'Trip Photo Dump', 'Jet Lag Support Line', 'Carry-On Collective', 'Souvenir Hunters'],
      templates: ['{w} or Bust', '{w} Bound', 'Destination: {w}', '{w} Getaway', 'Road to {w}', '{w} Trip Crew', 'Postcards from {w}', '{w} Adventure Club', 'The {w} Itinerary', 'See You in {w}', '{w} Weekend', 'Wheels Up: {w}']
    },
    sports: {
      label: 'sports and fantasy leagues', emoji: ['🏈', '⚽', '🏀', '🏆', '📋'],
      names: ['Bench Talk', 'Fourth Quarter Feelings', 'Halftime Report', 'Friendly Trash Talk', 'Box Score Buddies', 'Draft Day Diaries', 'Lineup Lock Panic', 'Bye Week Blues', 'Trade Rumors Desk', 'Playoff Hopefuls', "Commissioner's Office", 'Starting Lineup Chat', 'Fantasy Points Anonymous', 'Waivers & Worries', 'Pregame Snacks', 'Sideline Reporters', 'Rebuilding Year', 'The Scoreboard'],
      templates: ['{w} FC', '{w} Fantasy League', '{w} All-Stars', 'The {w} Draft', '{w} Sports Desk', '{w} Game Day', '{w} Dynasty', '{w} Rec League', '{w} Tailgate Crew', 'Team {w}', 'The {w} Trophy Hunt', "{w} Pick'em League"]
    },
    holiday: {
      label: 'holidays and Christmas', emoji: ['🎄', '🎁', '❄️', '🍪', '⛄'],
      names: ['Jingle All the Chat', 'Elf Logistics', 'Gift Wrap Command Center', 'Cookie Swap Central', 'Twinkle Light Committee', 'Tacky Sweater Summit', 'Stocking Stuffer Squad', 'The Nice List', 'Merry Group Text', 'Snow Day Planning', 'Tinsel Town Hall', 'Holiday Movie Marathon', 'The Gingerbread Guild', 'Wrapping Paper Shortage', 'Sleigh Bell Squad', 'Reindeer Games', 'Festive Chaos', 'Deck the Chats'],
      templates: ['{w} Christmas Crew', 'A Very {w} Christmas', "{w}'s Workshop", '{w} Holiday HQ', 'Merry {w}', '{w} Secret Santa', '{w} Cookie Exchange', 'Jingle {w}', '{w} Friendsmas', 'The {w} Nice List', '{w} Holiday Party', 'Home for the Holidays: {w}']
    },
    newyear: {
      label: "New Year's", emoji: ['🎆', '🥂', '🎉', '⏳', '✨'],
      names: ['Countdown Committee', 'Midnight Toast Crew', 'Fresh Start Club', 'Resolution Check-In', 'New Year Planning Desk', 'Confetti Cleanup Crew', 'The Ball Drop', '2027 Loading', 'Year in Review Room', 'Goals for 2027', 'Auld Lang Group Chat', 'First Week of January', 'Sparkling Plans', 'The Big Countdown', 'Fresh Calendar Energy', 'Bring On 2027', 'Clean Slate Society', 'Cheers to 2027'],
      templates: ['{w} New Year Crew', '{w} Countdown', '{w} 2027', 'Cheers, {w}', '{w} Resolutions Club', '{w} Fresh Start', '{w} at Midnight', '{w} Year in Review', '{w} Confetti Club', '{w} NYE Plans', 'Goodbye 2026, Hello {w}', 'New Year, Same {w}']
    }
  };

  function randInt(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = randInt(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Simple filter: keep letters, numbers, spaces and a few joining marks, so a typed word is
  // only ever inserted as plain text. No HTML, no links, and nothing is checked against a server.
  function cleanWords(text) {
    var out = [], seen = {};
    String(text || '').split(/[,\n;]+/).forEach(function (raw) {
      var w = raw.replace(/[^\p{L}\p{N}\s'’&.\-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, MAX_WORD_LEN).trim();
      if (!w || seen[w.toLowerCase()] || out.length >= MAX_WORDS) return;
      if (w === w.toLowerCase()) w = w.replace(/(^|[\s\-])(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); });
      seen[w.toLowerCase()] = true; out.push(w);
    });
    return out;
  }

  function generate(vibe, words, count, emoji) {
    var d = DATA[vibe] || DATA.friends, out = [], seen = {};
    function add(n) { var k = n.toLowerCase(); if (seen[k]) return false; seen[k] = true; out.push(n); return true; }
    if (words.length) {
      var tpl = shuffle(d.templates.slice()), want = Math.min(tpl.length, Math.max(words.length, Math.ceil(count * 0.6)));
      for (var i = 0; i < want; i++) add(tpl[i].replace('{w}', words[i % words.length]));
    }
    var pool = shuffle(d.names.slice());
    for (var j = 0; j < pool.length && out.length < count; j++) add(pool[j]);
    out = shuffle(out.slice(0, count));
    if (emoji) out = out.map(function (n) { return d.emoji[randInt(d.emoji.length)] + ' ' + n; });
    return out;
  }

  function status(msg) { var s = $('gcn-status'); s.textContent = ''; setTimeout(function () { s.textContent = msg; }, 30); }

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

  function render(list) {
    var ul = $('gcn-list'); ul.textContent = '';
    list.forEach(function (n) {
      var li = document.createElement('li'), span = document.createElement('span'), b = document.createElement('button');
      span.className = 'gcn-name'; span.textContent = n;
      b.type = 'button'; b.className = 'btn btn-ghost gcn-copy'; b.textContent = 'Copy';
      b.setAttribute('aria-label', 'Copy ' + n);
      b.addEventListener('click', function () {
        copyText(n, function (ok) {
          if (ok) { b.textContent = 'Copied'; status('Copied: ' + n); setTimeout(function () { b.textContent = 'Copy'; }, 1500); }
          else status('Couldn’t copy automatically. Select the name and copy it.');
        });
      });
      li.appendChild(span); li.appendChild(b); ul.appendChild(li);
    });
    $('gcn-result').hidden = false;
  }

  function run(e) {
    if (e) e.preventDefault();
    var vibe = $('gcn-vibe').value, words = cleanWords($('gcn-words').value);
    var count = parseInt($('gcn-count').value, 10) || 10;
    var list = generate(vibe, words, count, $('gcn-emoji').checked);
    render(list);
    $('gcn-result-h').textContent = list.length + ' name ideas for ' + (DATA[vibe] || DATA.friends).label;
    $('gcn-more').hidden = false;
  }

  function share() {
    var data = { title: 'Group chat name generator', text: 'Free group chat name generator: pick a vibe, add an inside joke, copy a name.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status(ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status(ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyGcn = { DATA: DATA, cleanWords: cleanWords, generate: generate, SHARE_URL: SHARE_URL };
  if (!document.getElementById('gcn-form')) return;
  $('gcn-form').addEventListener('submit', run);
  $('gcn-more').addEventListener('click', function () { run(); });
  $('gcn-share').addEventListener('click', share);
  run();
})();
