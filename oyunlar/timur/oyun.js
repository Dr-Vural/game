/* Timur satrancı: arayüz, bilgisayar rakip ve iki kişilik oyun */
(function () {
  'use strict';

  var T = window.TimurKural, Z = window.TimurZeka, O = window.Ortak;
  var S = T.S, E = T.E, A = T.A;

  // Taş simgeleri (tür numarasına göre)
  var SIMGE = ['', '♟', '🐘', '🐫', '🛡️', '🐎', '🏰', '🏹', '🦒', '📜', '🗡️', '👑'];
  // Açıklama listesindeki sıra
  var LISTE = [11, 10, 9, 8, 7, 6, 5, 3, 2, 4, 1];

  var METIN = {
    ky: {
      sayfaBasligi: 'Темур шахматы', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Темур шахматы', altBaslik: '11×10 тактадагы улуу шахмат: төө, жираф, дабаба жана башка байыркы фигуралар. Компьютерге каршы же эки киши. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', renk: 'Түс', beyazRenk: 'Ак (биринчи)', siyahRenk: 'Кара',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка', taslar: 'Фигуралар',
      sen: 'Сиз', bilgisayar: 'Компьютер', beyaz: 'Ак', siyah: 'Кара',
      siraSen: 'Сиздин кезегиңиз.', siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...', sah: 'Шах!',
      mat: '{ad} жеңди: мат.', pat: '{ad} жеңди: атаандаштын жүрүшү калган жок.', yalniz: '{ad} жеңди: атаандаштын шаһы жалгыз калды.',
      tekrar: 'Тең чыкты: позиция үч жолу кайталанды.', sessiz: 'Тең чыкты: 50 жүрүштө эч ким таш алган жок.',
      ad: ['', 'Пияда', 'Пил', 'Төө', 'Дабаба', 'Ат', 'Тура', 'Талия', 'Жираф', 'Ферзь', 'Вазир', 'Шах'],
      yuruy: ['', 'бир уяча алдыга жүрөт, кыйгач алат; акыркы катарга жеткенде ферзь болот', 'кыйгач эки уячага секирет',
        'бир-үч түрүндө секирет (аттын узунураагы)', 'түз эки уячага секирет', 'Г түрүндө секирет', 'түз сызык боюнча каалаганча жүрөт',
        'кыйгач кеминде эки уячага жүрөт, жанындагы уяча бош болушу керек', 'бир кыйгач кадам, андан кийин ошол тарапка түз кеминде үч уяча',
        'бир уяча кыйгач', 'бир уяча түз', 'ар тарапка бир уяча'],
      kural: [
        'Темур шахматы Орто Азияда XIV кылымда ойнолгон улуу шахмат. Бул жерде азыркы оюнчулар үчүн жөнөкөйлөтүлгөн түрү берилди.',
        'Такта 11 тик жана 10 туура катардан турат. Ак биринчи жүрөт. Ар бир фигуранын жүрүшү төмөндөгү тизмеде.',
        'Шаһы чабуулда турган оюнчу аны коргоого милдеттүү. Шаһын коргой албай калса (мат), утулат.',
        'Жүрүшү калбаган оюнчу да утулат (байыркы шахматтагыдай). Шаһы жалгыз калган оюнчу да утулат.',
        'Пиядалар эки уячага секирбейт, сепил жок. Позиция үч жолу кайталанса же 50 жүрүштө эч ким таш албаса, тең чыгат.'
      ]
    },
    ru: {
      sayfaBasligi: 'Шахматы Тамерлана', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Шахматы Тамерлана', altBaslik: 'Большие шахматы на доске 11×10: верблюд, жираф, дабаба и другие старинные фигуры. Против компьютера или вдвоём. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', renk: 'Цвет', beyazRenk: 'Белые (первыми)', siyahRenk: 'Чёрные',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить', taslar: 'Фигуры',
      sen: 'Вы', bilgisayar: 'Компьютер', beyaz: 'Белые', siyah: 'Чёрные',
      siraSen: 'Ваш ход.', siraOyuncu: 'Ходят {ad}.', dusunuyor: 'Компьютер думает...', sah: 'Шах!',
      mat: 'Победа: {ad}, мат.', pat: 'Победа: {ad}, у соперника нет хода.', yalniz: 'Победа: {ad}, король соперника остался один.',
      tekrar: 'Ничья: позиция повторилась три раза.', sessiz: 'Ничья: 50 ходов без взятий.',
      ad: ['', 'Пешка', 'Слон', 'Верблюд', 'Дабаба', 'Конь', 'Ладья', 'Талия', 'Жираф', 'Ферзь', 'Визирь', 'Король'],
      yuruy: ['', 'ходит на одно поле вперёд, бьёт по диагонали; на последней горизонтали становится ферзём', 'прыгает на два поля по диагонали',
        'прыгает буквой «один-три» (длинный конь)', 'прыгает на два поля по прямой', 'прыгает буквой «Г»', 'ходит по прямой на любое расстояние',
        'ходит по диагонали минимум на два поля, соседнее поле должно быть свободно', 'шаг по диагонали, затем не меньше трёх полей прямо в ту же сторону',
        'на одно поле по диагонали', 'на одно поле по прямой', 'на одно поле в любую сторону'],
      kural: [
        'Шахматы Тамерлана: большие шахматы, в которые играли в Средней Азии в XIV веке. Здесь дан упрощённый вариант для современных игроков.',
        'Доска: 11 вертикалей и 10 горизонталей. Первыми ходят белые. Ходы фигур приведены в списке ниже.',
        'Игрок обязан защищать короля от шаха. Если защиты нет (мат), он проигрывает.',
        'Игрок без хода тоже проигрывает (как в старинных шахматах). Проигрывает и тот, у кого остался один король.',
        'Пешки не делают двойного шага, рокировки нет. Троекратное повторение или 50 ходов без взятий: ничья.'
      ]
    },
    tr: {
      sayfaBasligi: 'Timur satrancı', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Timur satrancı', altBaslik: '11×10 tahtada büyük satranç: deve, zürafa, debbabe ve başka eski taşlar. Bilgisayara karşı ya da iki kişi. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', renk: 'Renk', beyazRenk: 'Beyaz (ilk oynar)', siyahRenk: 'Siyah',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al', taslar: 'Taşlar',
      sen: 'Sen', bilgisayar: 'Bilgisayar', beyaz: 'Beyaz', siyah: 'Siyah',
      siraSen: 'Sıra sende.', siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...', sah: 'Şah!',
      mat: '{ad} kazandı: mat.', pat: '{ad} kazandı: rakibin hamlesi kalmadı.', yalniz: '{ad} kazandı: rakibin şahı yalnız kaldı.',
      tekrar: 'Berabere: konum üç kez tekrarlandı.', sessiz: 'Berabere: 50 hamledir taş alınmadı.',
      ad: ['', 'Piyon', 'Fil', 'Deve', 'Debbabe', 'At', 'Kale', 'Talia', 'Zürafa', 'Ferz', 'Vezir', 'Şah'],
      yuruy: ['', 'bir kare ileri gider, çapraz alır; son sıraya varınca ferz olur', 'çapraz iki kare sıçrar',
        'bir-üç biçiminde sıçrar (uzun at)', 'düz iki kare sıçrar', 'L biçiminde sıçrar', 'düz çizgide istediği kadar gider',
        'çapraz en az iki kare gider, yanındaki kare boş olmalı', 'bir çapraz adım, sonra aynı yöne düz en az üç kare',
        'bir kare çapraz', 'bir kare düz', 'her yöne bir kare'],
      kural: [
        'Timur satrancı, XIV. yüzyılda Orta Asya\'da oynanan büyük satrançtır. Burada bugünün oyuncuları için sadeleştirilmiş biçimi verildi.',
        'Tahta 11 sütun ve 10 sıradan oluşur. İlk hamleyi beyaz yapar. Taşların yürüyüşü aşağıdaki listededir.',
        'Şahı tehdit altındaki oyuncu onu korumak zorundadır. Koruyamazsa (mat) kaybeder.',
        'Hamlesi kalmayan oyuncu da kaybeder (eski satrançta olduğu gibi). Şahı tek başına kalan oyuncu da kaybeder.',
        'Piyonlar iki kare gitmez, rok yoktur. Konum üç kez tekrarlanırsa ya da 50 hamle boyunca taş alınmazsa oyun berabere biter.'
      ]
    },
    en: {
      sayfaBasligi: 'Tamerlane chess', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Tamerlane chess', altBaslik: 'Great chess on an 11×10 board: camel, giraffe, war engine and other old pieces. Against the computer or two players. No ads, free.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', renk: 'Colour', beyazRenk: 'White (moves first)', siyahRenk: 'Black',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo', taslar: 'Pieces',
      sen: 'You', bilgisayar: 'Computer', beyaz: 'White', siyah: 'Black',
      siraSen: 'Your move.', siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...', sah: 'Check!',
      mat: '{ad} wins by checkmate.', pat: '{ad} wins: the opponent has no move.', yalniz: '{ad} wins: the opponent\'s king is left alone.',
      tekrar: 'Draw: the position was repeated three times.', sessiz: 'Draw: 50 moves without a capture.',
      ad: ['', 'Pawn', 'Elephant', 'Camel', 'War engine', 'Knight', 'Rook', 'Picket', 'Giraffe', 'Ferz', 'Vizier', 'King'],
      yuruy: ['', 'moves one square forward, captures diagonally; becomes a ferz on the last rank', 'leaps two squares diagonally',
        'leaps one-and-three (a long knight)', 'leaps two squares straight', 'leaps in an L shape', 'moves any distance in a straight line',
        'moves at least two squares diagonally; the first square must be empty', 'one diagonal step, then at least three squares straight in the same direction',
        'one square diagonally', 'one square straight', 'one square in any direction'],
      kural: [
        'Tamerlane chess is the great chess played in Central Asia in the 14th century. This is a simplified version for today\'s players.',
        'The board has 11 files and 10 ranks. White moves first. The moves of the pieces are listed below.',
        'A player whose king is in check must protect it. If that is impossible (checkmate), the player loses.',
        'A player with no move also loses (as in old chess). So does a player whose king is left alone.',
        'Pawns have no double step and there is no castling. Threefold repetition or 50 moves without a capture is a draw.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, gecmis = [], oyunNo = 0, mesgul = false, insan = 1, secili = -1, hedefler = [];

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function ai() { return $('mod').value === 'ai'; }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function ad(renk) {
    if (ai()) return renk === insan ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
    return O.t(renk === 1 ? 'beyaz' : 'siyah');
  }
  function insanSirasi() { return d && !d.bitti && !mesgul && (!ai() || d.sira === insan); }
  function ters() { return ai() && insan === -1; }

  function yeniOyun() {
    oyunNo++; mesgul = false;
    d = T.baslangic(); gecmis = []; secili = -1; hedefler = [];
    insan = $('renk').value === '-1' ? -1 : 1;
    tahtaKur(); ciz(); siraKontrol();
  }

  function oyna(h) {
    gecmis.push(T.kopya(d));
    T.oyna(d, h);
    secili = -1; hedefler = [];
    ciz(); siraKontrol();
  }

  function siraKontrol() {
    if (d.bitti || !ai() || d.sira === insan) { durum(); return; }
    mesgul = true; durum();
    var no = oyunNo;
    setTimeout(function () {
      if (no !== oyunNo) return;
      var h = Z.sec(d, seviye());
      mesgul = false;
      if (h) oyna(h);
    }, 350);
  }

  function tikla(k) {
    if (!insanSirasi()) return;
    for (var i = 0; i < hedefler.length; i++) if (hedefler[i].t === k) { oyna(hedefler[i]); return; }
    var x = d.b[k];
    if (x && (x > 0) === (d.sira > 0) && k !== secili) {
      secili = k;
      hedefler = T.hamleler(d).filter(function (h) { return h.f === k; });
    } else { secili = -1; hedefler = []; }
    ciz();
  }

  function geriAl() {
    if (!gecmis.length || mesgul) return;
    oyunNo++;
    var hedef = gecmis.pop();
    if (ai()) while (hedef.sira !== insan && gecmis.length) hedef = gecmis.pop();
    if (ai() && hedef.sira !== insan) { gecmis = []; d = T.baslangic(); secili = -1; hedefler = []; ciz(); siraKontrol(); return; }
    d = hedef; secili = -1; hedefler = [];
    ciz(); durum();
  }

  /* ---------- Çizim ---------- */
  function tahtaKur() {
    var html = '', sutun = 'abcdefghijk';
    for (var i = 0; i < A; i++) {
      var k = ters() ? A - 1 - i : i, r = (k / E) | 0, c = k % E;
      var koyu = (r + c) % 2 ? ' koyu' : '';
      html += '<button class="tm-k' + koyu + '" data-k="' + k + '" aria-label="' + sutun[c] + (S - r) + '"><span class="tm-tas"></span></button>';
    }
    $('tahta').innerHTML = html;
  }

  function ciz() {
    var kareler = $('tahta').children, hedefSet = {}, sahKare = -1;
    for (var i = 0; i < hedefler.length; i++) hedefSet[hedefler[i].t] = 1;
    if (!d.bitti && T.sahta(d)) sahKare = T.sahYeri(d.b, d.sira);
    for (var j = 0; j < kareler.length; j++) {
      var b = kareler[j], k = +b.getAttribute('data-k'), x = d.b[k], s = 'tm-k' + (((k / E | 0) + k % E) % 2 ? ' koyu' : '');
      if (d.son && (k === d.son.f || k === d.son.t)) s += ' son';
      if (k === secili) s += ' secili';
      if (hedefSet[k]) s += x ? ' hedef al' : ' hedef';
      if (k === sahKare) s += ' sahta';
      if (b.className !== s) b.className = s;
      var tas = b.firstChild, ts = 'tm-tas' + (x > 0 ? ' beyaz' : x < 0 ? ' siyah' : '');
      if (Math.abs(x) === 1) ts += ' piyon';
      var sim = x ? SIMGE[Math.abs(x)] : '';
      if (tas.className !== ts) tas.className = ts;
      if (tas.textContent !== sim) tas.textContent = sim;
      b.title = x ? O.t('ad')[Math.abs(x)] : '';
    }
    $('adBeyaz').textContent = ad(1); $('adSiyah').textContent = ad(-1);
    $('siraBeyaz').className = 'tk-sira' + (!d.bitti && d.sira === 1 ? ' aktif' : '');
    $('siraSiyah').className = 'tk-sira' + (!d.bitti && d.sira === -1 ? ' aktif' : '');
    $('geriAl').disabled = !gecmis.length;
  }

  function durum() {
    var t;
    if (d.bitti) {
      if (d.kazanan) t = bicim(O.t(d.neden), { ad: ad(d.kazanan) });
      else t = O.t(d.neden);
    } else if (mesgul) t = O.t('dusunuyor');
    else {
      t = ai() ? O.t('siraSen') : bicim(O.t('siraOyuncu'), { ad: ad(d.sira) });
      if (T.sahta(d)) t = O.t('sah') + ' ' + t;
    }
    $('durum').textContent = t;
    ciz();
  }

  /* ---------- Kurulum ---------- */
  function kurallariCiz() {
    var adlar = O.t('ad'), yur = O.t('yuruy');
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
    $('tasListesi').innerHTML = LISTE.map(function (n) {
      return '<li><span class="tm-tas beyaz' + (n === 1 ? ' piyon' : '') + '">' + SIMGE[n] + '</span><span><b>' + adlar[n] + '</b>: ' + yur[n] + '</span></li>';
    }).join('');
  }
  function ayarGoster() { $('seviyeKutu').hidden = !ai(); $('renkKutu').hidden = !ai(); }
  $('tahta').addEventListener('click', function (e) {
    var b = e.target.closest('.tm-k');
    if (b) tikla(+b.getAttribute('data-k'));
  });
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-timur-ayar') || '{}');
    if (ka.mod) $('mod').value = ka.mod; if (ka.seviye) $('seviye').value = ka.seviye; if (ka.renk) $('renk').value = ka.renk;
  } catch (e) {}
  function ayarKaydet() {
    try { localStorage.setItem('vmt-timur-ayar', JSON.stringify({ mod: $('mod').value, seviye: $('seviye').value, renk: $('renk').value })); } catch (e) {}
  }
  ['mod', 'seviye', 'renk'].forEach(function (id) {
    $(id).addEventListener('change', function () { ayarKaydet(); ayarGoster(); yeniOyun(); });
  });
  $('yeni').addEventListener('click', yeniOyun);
  $('geriAl').addEventListener('click', geriAl);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); if (d) durum(); });
  O.kur(METIN);
  ayarGoster();
  yeniOyun();

  window.TimurOyun = { durum: function () { return d; }, tikla: tikla, yeniOyun: yeniOyun };
})();
