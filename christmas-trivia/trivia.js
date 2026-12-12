// Zexley Christmas trivia questions generator. Runs only in this browser tab: no network requests, no storage.
// The question list was written by Zexley with AI assistance, kept family-friendly and limited to well-established facts
// that were checked before publishing. Each entry is [question, answer]. Answers stay hidden until you reveal them.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var SHARE_URL = 'https://zexley.com/christmas-trivia/';
  var COUNTS = [5, 10, 20, 30];

  var DATA = {
    movies: {
      label: 'Movies & songs',
      list: [
        ['In the movie \u201cHome Alone\u201d (1990), what is the name of the boy who is accidentally left at home?', 'Kevin McCallister'],
        ['In \u201cHome Alone\u201d, which city is Kevin\u2019s family flying to when they leave him behind?', 'Paris'],
        ['In \u201cHome Alone\u201d, what are the names of the two burglars Kevin outsmarts?', 'Harry and Marv'],
        ['In \u201cElf\u201d (2003), which actor plays Buddy, a human raised by elves at the North Pole?', 'Will Ferrell'],
        ['In \u201cElf\u201d, Buddy says elves stick to four main food groups. What are they?', 'Candy, candy canes, candy corns and syrup'],
        ['In the 1947 film \u201cMiracle on 34th Street\u201d, which New York department store hires Kris Kringle as its Santa?', 'Macy\u2019s'],
        ['In \u201cIt\u2019s a Wonderful Life\u201d (1946), what is the name of the hero played by James Stewart?', 'George Bailey'],
        ['In \u201cIt\u2019s a Wonderful Life\u201d, what is the name of the angel who comes to help George?', 'Clarence (Clarence Odbody)'],
        ['In \u201cIt\u2019s a Wonderful Life\u201d, what is the name of George\u2019s hometown?', 'Bedford Falls'],
        ['In \u201cA Charlie Brown Christmas\u201d (1965), Lucy wants a big aluminum tree. What kind of tree does Charlie Brown bring back instead?', 'A small, scrawny real tree'],
        ['In the 1964 TV special \u201cRudolph the Red-Nosed Reindeer\u201d, which elf would rather be a dentist than make toys?', 'Hermey'],
        ['In the 1964 \u201cRudolph\u201d TV special, what is the island where unwanted toys live called?', 'The Island of Misfit Toys'],
        ['In the 2004 film \u201cThe Polar Express\u201d, which actor plays the conductor?', 'Tom Hanks'],
        ['In \u201cThe Muppet Christmas Carol\u201d (1992), which Muppet plays Bob Cratchit?', 'Kermit the Frog'],
        ['In \u201cThe Nightmare Before Christmas\u201d, Jack Skellington is the Pumpkin King of which town?', 'Halloween Town'],
        ['In the animated film \u201cKlaus\u201d (2019), what is Jesper\u2019s job in the far-north town of Smeerensburg?', 'Postman (mail carrier)'],
        ['Who wrote the song \u201cWhite Christmas\u201d?', 'Irving Berlin'],
        ['Which singer co-wrote and recorded \u201cAll I Want for Christmas Is You\u201d (1994)?', 'Mariah Carey'],
        ['Who recorded \u201cJingle Bell Rock\u201d in 1957?', 'Bobby Helms'],
        ['Which singer wrote and recorded \u201cFeliz Navidad\u201d (1970)?', 'Jos\u00e9 Feliciano'],
        ['Which duo released \u201cLast Christmas\u201d in 1984?', 'Wham! (George Michael and Andrew Ridgeley)'],
        ['Which singer recorded \u201cRockin\u2019 Around the Christmas Tree\u201d in 1958?', 'Brenda Lee'],
        ['Which song begins \u201cChestnuts roasting on an open fire\u201d?', '\u201cThe Christmas Song\u201d'],
        ['In the song \u201cFrosty the Snowman\u201d, what magic item brings Frosty to life?', 'An old silk hat'],
        ['In \u201cSanta Claus Is Comin\u2019 to Town\u201d, how many times does Santa check his list?', 'Twice'],
        ['In \u201cThe Twelve Days of Christmas\u201d, what is the gift on the first day?', 'A partridge in a pear tree'],
        ['In \u201cThe Twelve Days of Christmas\u201d, how many lords are a-leaping?', 'Ten'],
        ['\u201cSilent Night\u201d was written in which language?', 'German (\u201cStille Nacht\u201d)'],
        ['On Christmas Eve 1818, \u201cSilent Night\u201d was sung in a church in Oberndorf, near Salzburg. Which country is that in today?', 'Austria'],
        ['In the carol \u201cGood King Wenceslas\u201d, the king looks out on the feast of which saint?', 'Saint Stephen (December 26)']
      ]
    },
    world: {
      label: 'Traditions around the world',
      list: [
        ['In the Netherlands, on which evening do many families celebrate Sinterklaas with presents?', 'December 5 (St. Nicholas\u2019 Eve)'],
        ['In Mexico, what are the nine nights of processions before Christmas, acting out Mary and Joseph\u2019s search for a place to stay, called?', 'Las Posadas (December 16 to 24)'],
        ['In Japan, many families have a Christmas meal from which fried chicken chain?', 'KFC (Kentucky Fried Chicken)'],
        ['In Sweden, St. Lucia\u2019s Day is celebrated on which date?', 'December 13'],
        ['In a St. Lucia procession, what does the girl playing Lucia wear on her head?', 'A crown (wreath) of candles'],
        ['In Icelandic tradition, how many Yule Lads visit children in the nights before Christmas?', '13'],
        ['Iceland\u2019s \u201cJ\u00f3lab\u00f3kafl\u00f3\u00f0\u201d (\u201cChristmas book flood\u201d) is about giving what on Christmas Eve?', 'Books'],
        ['What is the German word for the Christmas markets held in towns during Advent?', 'Weihnachtsmarkt (also Christkindlmarkt)'],
        ['Orthodox churches that follow the old Julian calendar, such as in Russia and Serbia, celebrate Christmas on which date?', 'January 7'],
        ['In the UK, Canada and Australia, what is December 26 called?', 'Boxing Day'],
        ['Christmas in Australia falls in which season?', 'Summer'],
        ['In Italy, which kind old witch brings gifts to children on the night before Epiphany?', 'La Befana'],
        ['In Spain, who traditionally bring children gifts on January 6?', 'The Three Kings (los Reyes Magos)'],
        ['What is Santa Claus called in France?', 'P\u00e8re No\u00ebl'],
        ['What do people pull at British Christmas dinners that snaps and holds a paper crown, a joke and a small gift?', 'A Christmas cracker'],
        ['What is the star-shaped Christmas lantern of the Philippines called?', 'A parol'],
        ['What is the nine-day series of Masses before Christmas in the Philippines, from December 16 to 24, called?', 'Simbang Gabi'],
        ['At the Polish Christmas Eve supper (Wigilia), why do many families set an extra place at the table?', 'For an unexpected guest or traveler'],
        ['In the usual Western church calendar, how many Sundays of Advent come before Christmas?', 'Four'],
        ['In Western churches, the feast of Epiphany falls on which date?', 'January 6'],
        ['The poinsettia is named after Joel Roberts Poinsett, a US diplomat to which country, where the plant grows wild?', 'Mexico'],
        ['Santa Claus Village, on the Arctic Circle, is in which town in Finnish Lapland?', 'Rovaniemi'],
        ['What postal code does Canada Post use for letters to Santa?', 'H0H 0H0'],
        ['Which US\u2013Canadian military command \u201ctracks Santa\u201d every Christmas Eve?', 'NORAD (North American Aerospace Defense Command)'],
        ['In which city is the Rockefeller Center Christmas tree?', 'New York City'],
        ['Each year, which country gives London the Christmas tree that stands in Trafalgar Square?', 'Norway (the city of Oslo)'],
        ['On the night before St. Nicholas Day (December 6), what do children in Germany put out to be filled with small treats?', 'Their shoes or boots'],
        ['\u201cFeliz Navidad\u201d means \u201cMerry Christmas\u201d in which language?', 'Spanish'],
        ['\u201cJoyeux No\u00ebl\u201d means \u201cMerry Christmas\u201d in which language?', 'French'],
        ['\u201cMele Kalikimaka\u201d means \u201cMerry Christmas\u201d in which language?', 'Hawaiian']
      ]
    },
    food: {
      label: 'Food & treats',
      list: [
        ['Which French Christmas cake is shaped and decorated like a log?', 'B\u00fbche de No\u00ebl (Yule log cake)'],
        ['Which tall, dome-shaped sweet bread with raisins and candied fruit comes from Milan, Italy?', 'Panettone'],
        ['Which German Christmas fruit bread, dusted with powdered sugar, is linked with the city of Dresden?', 'Stollen'],
        ['What are the soft German spiced Christmas cookies linked with the city of Nuremberg called?', 'Lebkuchen'],
        ['A modern British mince pie is filled with \u201cmincemeat\u201d. What is that mostly made of today?', 'Dried fruit, spices and sugar (usually no meat)'],
        ['What flavor is a classic red-and-white candy cane?', 'Peppermint'],
        ['In the US, what snack do children often leave out for Santa?', 'Milk and cookies'],
        ['Which vegetable do many children leave out for Santa\u2019s reindeer?', 'Carrots'],
        ['In Britain, \u201cStir-up Sunday\u201d, the last Sunday before Advent, is the traditional day to make what?', 'Christmas pudding'],
        ['What small object is traditionally mixed into a British Christmas pudding for luck?', 'A silver coin (often a sixpence)'],
        ['In Japan, what does a typical Christmas cake look like?', 'A sponge cake with whipped cream and strawberries'],
        ['Which corn-dough parcels, steamed in corn husks or banana leaves, are a Christmas favorite in Mexico?', 'Tamales'],
        ['Which Filipino rice cake, cooked in a clay pot lined with banana leaves, is a favorite snack after Simbang Gabi Mass?', 'Bibingka'],
        ['How many dishes are traditionally served at the Polish Christmas Eve supper (Wigilia)?', 'Twelve (and no meat)'],
        ['Before the Polish Christmas Eve supper, families break and share a thin wafer. What is it called?', 'Op\u0142atek'],
        ['Salt cod is a traditional Christmas Eve dinner in which country, where it\u2019s called bacalhau?', 'Portugal'],
        ['Swedish St. Lucia buns (lussekatter) get their yellow color from which spice?', 'Saffron'],
        ['In Denmark, a whole almond is hidden in the Christmas rice pudding. What does the person who finds it get?', 'A prize (the \u201calmond present\u201d)'],
        ['Which meringue dessert topped with cream and fruit is a summer Christmas favorite in Australia and New Zealand?', 'Pavlova'],
        ['Which small green vegetable, like a tiny cabbage, is a fixture of British Christmas dinners?', 'Brussels sprouts'],
        ['Which tart red berry is made into a sauce to go with Christmas turkey?', 'Cranberries'],
        ['In the carol \u201cWe Wish You a Merry Christmas\u201d, what do the singers ask to be brought?', 'Figgy pudding'],
        ['In the poem \u201cA Visit from St. Nicholas\u201d, visions of what danced in the children\u2019s heads?', 'Sugar plums'],
        ['Which ring-shaped sweet bread, with a tiny baby figurine baked inside, is eaten in Mexico on January 6?', 'Rosca de Reyes'],
        ['In Provence, France, how many desserts are traditionally set out after the Christmas Eve meal?', 'Thirteen'],
        ['In the Netherlands, children often get a chocolate shaped like what for Sinterklaas?', 'The letter their name starts with'],
        ['In the Netherlands, what are pepernoten (or kruidnoten), handed out around Sinterklaas?', 'Small spiced cookies'],
        ['In \u201cThe Christmas Song\u201d, what is roasting on an open fire?', 'Chestnuts'],
        ['The Christmas Eve \u201cFeast of the Seven Fishes\u201d is a tradition among which community?', 'Italian Americans'],
        ['Which bird is the usual centerpiece of a traditional British Christmas dinner?', 'Turkey']
      ]
    },
    santa: {
      label: 'Santa, stories & history',
      list: [
        ['How many reindeer pull Santa\u2019s sleigh in the poem \u201cA Visit from St. Nicholas\u201d (\u201c\u2019Twas the Night Before Christmas\u201d)?', 'Eight'],
        ['Finish the line from \u201c\u2019Twas the Night Before Christmas\u201d: \u201cNot a creature was stirring, not even a \u2026\u201d', 'Mouse'],
        ['In \u201c\u2019Twas the Night Before Christmas\u201d, Santa\u2019s little round belly shakes like a bowl full of what?', 'Jelly'],
        ['Finish the reindeer call: \u201cNow, Dasher! now, Dancer! now, Prancer and \u2026\u201d', 'Vixen'],
        ['Who wrote \u201cA Christmas Carol\u201d?', 'Charles Dickens'],
        ['In \u201cA Christmas Carol\u201d, whose ghost visits Scrooge before the three spirits?', 'Jacob Marley, his old business partner'],
        ['In \u201cA Christmas Carol\u201d, what is the name of Scrooge\u2019s clerk?', 'Bob Cratchit'],
        ['In \u201cA Christmas Carol\u201d, which of Bob Cratchit\u2019s children says \u201cGod bless us, every one!\u201d?', 'Tiny Tim'],
        ['What word follows Scrooge\u2019s \u201cBah!\u201d when he grumbles about Christmas?', 'Humbug'],
        ['Who wrote \u201cHow the Grinch Stole Christmas!\u201d?', 'Dr. Seuss'],
        ['At the end of \u201cHow the Grinch Stole Christmas!\u201d, how many sizes does the Grinch\u2019s heart grow?', 'Three'],
        ['What is the name of the Grinch\u2019s dog?', 'Max'],
        ['To the top of which mountain does the Grinch haul the stolen presents?', 'Mount Crumpit'],
        ['In the book \u201cThe Polar Express\u201d, what gift does the boy ask Santa for?', 'A silver bell from Santa\u2019s sleigh'],
        ['Who wrote and illustrated the picture book \u201cThe Polar Express\u201d?', 'Chris Van Allsburg'],
        ['In O. Henry\u2019s story \u201cThe Gift of the Magi\u201d, what does Della sell to buy Jim a present?', 'Her hair'],
        ['In \u201cThe Nutcracker\u201d, whom does the Nutcracker lead his toy soldiers against?', 'The Mouse King (and his mice)'],
        ['Who composed the music for the ballet \u201cThe Nutcracker\u201d?', 'Pyotr Ilyich Tchaikovsky'],
        ['Saint Nicholas, who inspired Santa Claus, was a bishop in Myra. Which country is Myra in today?', 'Turkey'],
        ['The name \u201cSanta Claus\u201d comes from \u201cSinterklaas\u201d, the name for Saint Nicholas in which language?', 'Dutch'],
        ['Rudolph the Red-Nosed Reindeer was created in 1939 by Robert L. May for a booklet from which department store chain?', 'Montgomery Ward'],
        ['In the 1964 TV special, what is the name of Rudolph\u2019s father?', 'Donner'],
        ['In the song \u201cRudolph the Red-Nosed Reindeer\u201d, what does Santa ask Rudolph to do one foggy Christmas Eve?', 'Guide his sleigh'],
        ['\u201cYes, Virginia, there is a Santa Claus\u201d comes from an 1897 editorial in which New York newspaper?', 'The Sun'],
        ['In the Nativity story, which three gifts did the Wise Men bring?', 'Gold, frankincense and myrrh'],
        ['According to the Gospels of Matthew and Luke, in which town was Jesus born?', 'Bethlehem'],
        ['The word \u201cChristmas\u201d comes from an Old English phrase meaning what?', '\u201cChrist\u2019s Mass\u201d'],
        ['In \u201cXmas\u201d, what does the X stand for?', 'The Greek letter chi (X), the start of \u201cChrist\u201d in Greek'],
        ['True or false: female reindeer grow antlers too.', 'True'],
        ['What are wild reindeer usually called in North America?', 'Caribou']
      ]
    }
  };
  var ORDER = ['movies', 'world', 'food', 'santa'];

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
  // A question id is "category:index", so the same question is never confused across categories.
  function pool(cat) {
    if (cat === 'mix') { var all = []; ORDER.forEach(function (k) { all = all.concat(pool(k)); }); return all; }
    var k = DATA[cat] ? cat : ORDER[0];
    return DATA[k].list.map(function (_, i) { return k + ':' + i; });
  }
  function get(id) {
    var p = id.split(':'), d = DATA[p[0]], e = d.list[+p[1]];
    return { id: id, cat: p[0], label: d.label, q: e[0], a: e[1] };
  }
  function catLabel(cat) { return cat === 'mix' ? 'Mix' : (DATA[cat] || DATA[ORDER[0]]).label; }
  // Pick n different questions: unseen ones first; if fewer than n are unseen, fill with ones not on screen (`avoid`), then anything left.
  function pick(cat, n, seen, avoid) {
    var p = pool(cat), s = seen || {}, a = avoid || {}, fresh = [], mid = [], old = [];
    p.forEach(function (x) { (!s[x] ? fresh : (!a[x] ? mid : old)).push(x); });
    shuffle(fresh); shuffle(mid); shuffle(old);
    return fresh.concat(mid, old).slice(0, Math.min(n, p.length));
  }
  function quizText(ids, cat) {
    var lines = ['\ud83c\udf84 Christmas trivia (' + catLabel(cat) + ')! Reply with your answers, no searching:'];
    ids.forEach(function (id, i) { lines.push((i + 1) + '. ' + get(id).q); });
    return lines.join('\n');
  }
  function answersText(ids, cat) {
    var lines = ['\ud83c\udf84 Christmas trivia answers (' + catLabel(cat) + '):'];
    ids.forEach(function (id, i) { lines.push((i + 1) + '. ' + get(id).a); });
    return lines.join('\n');
  }

  var state = { cat: 'mix', count: 10, items: [], seen: {}, open: {} };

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
    var r = document.querySelector('input[name="ctq-cat"]:checked');
    state.cat = r && (DATA[r.value] || r.value === 'mix') ? r.value : 'mix';
    var c = parseInt($('ctq-count').value, 10);
    state.count = COUNTS.indexOf(c) >= 0 ? c : 10;
  }
  function allOpen() { return state.items.length > 0 && state.items.every(function (_, i) { return !!state.open[i]; }); }
  function setOpen(i, open) {
    var ans = $('ctq-a-' + i), btn = $('ctq-b-' + i);
    state.open[i] = open; ans.hidden = !open;
    btn.textContent = open ? 'Hide answer' : 'Reveal answer'; btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function syncAll() {
    var b = $('ctq-revealall'), o = allOpen();
    b.textContent = o ? 'Hide all answers' : 'Reveal all answers'; b.setAttribute('aria-pressed', o ? 'true' : 'false');
  }
  function renderList() {
    var ol = $('ctq-list'); ol.textContent = ''; state.open = {};
    state.items.forEach(function (id, i) {
      var x = get(id), li = document.createElement('li'), qq = document.createElement('span'), meta = document.createElement('span'),
        btn = document.createElement('button'), ans = document.createElement('span');
      li.className = 'ctq-item';
      qq.className = 'ctq-q'; qq.textContent = x.q;
      meta.className = 'ctq-hint'; meta.textContent = x.label; meta.hidden = state.cat !== 'mix';
      ans.className = 'ctq-answer'; ans.id = 'ctq-a-' + i; ans.textContent = x.a; ans.hidden = true;
      btn.type = 'button'; btn.className = 'btn btn-ghost ctq-reveal'; btn.id = 'ctq-b-' + i; btn.textContent = 'Reveal answer';
      btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', ans.id);
      btn.addEventListener('click', function () { setOpen(i, !state.open[i]); syncAll(); });
      li.appendChild(qq); li.appendChild(meta); li.appendChild(btn); li.appendChild(ans);
      ol.appendChild(li);
    });
    $('ctq-result-h').textContent = 'Your questions: ' + catLabel(state.cat);
    $('ctq-result').hidden = false; $('ctq-more').hidden = false;
    ['ctq-copy', 'ctq-copy-a', 'ctq-revealall'].forEach(function (k) { $(k).hidden = false; });
    syncAll();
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
    status('ctq-status', more ? 'Here are ' + state.items.length + ' new questions.' : '');
  }
  function share() {
    var data = { title: 'Christmas trivia questions generator', text: 'Free Christmas trivia questions with the answers hidden until you reveal them.', url: SHARE_URL };
    if (navigator.share) {
      navigator.share(data).then(function () { status('ctq-sstatus', 'Thanks for sharing.'); }, function (err) {
        if (err && err.name === 'AbortError') return;
        copyText(SHARE_URL, function (ok) { status('ctq-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
      });
    } else {
      copyText(SHARE_URL, function (ok) { status('ctq-sstatus', ok ? 'Link copied: ' + SHARE_URL : 'Share this link: ' + SHARE_URL); });
    }
  }

  window.__zexleyCtq = { DATA: DATA, ORDER: ORDER, COUNTS: COUNTS, pool: pool, get: get, pick: pick, quizText: quizText, answersText: answersText, randInt: randInt, shuffle: shuffle, SHARE_URL: SHARE_URL, state: state };
  if (!document.getElementById('ctq-form')) return;
  $('ctq-form').addEventListener('submit', function (e) { e.preventDefault(); generate(false); });
  $('ctq-more').addEventListener('click', function () { generate(true); });
  $('ctq-revealall').addEventListener('click', function () {
    var o = !allOpen(); state.items.forEach(function (_, i) { setOpen(i, o); }); syncAll();
  });
  $('ctq-copy').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(quizText(state.items, state.cat), function (ok) { status('ctq-status', ok ? 'Quiz copied (no answers). Paste it into the group chat.' : 'Couldn\u2019t copy automatically. Select the questions and copy them.'); });
  });
  $('ctq-copy-a').addEventListener('click', function () {
    if (!state.items.length) return;
    copyText(answersText(state.items, state.cat), function (ok) { status('ctq-status', ok ? 'Answers copied. Post them when everyone has answered.' : 'Couldn\u2019t copy automatically. Reveal the answers and copy them.'); });
  });
  $('ctq-share').addEventListener('click', share);
})();
