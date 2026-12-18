/* Reversi: arayüz, bilgisayar rakip ve iki kişilik oyun */
(function () {
  'use strict';

  var R = window.ReversiKural, Z = window.ReversiZeka, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Реверси', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Реверси', altBaslik: 'Атаандаштын таштарын курчап, өз түсүңө айландыр. Компьютерге каршы же эки киши. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', renk: 'Түс', siyahRenk: 'Кара (биринчи)', beyazRenk: 'Ак',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка', ipucuGoster: 'Мүмкүн жүрүштөрдү көрсөт',
      sen: 'Сиз', bilgisayar: 'Компьютер', siyah: 'Кара', beyaz: 'Ак',
      siraSen: 'Сиздин кезегиңиз.', siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...',
      pas: '{ad} жүрө албайт, кезек өтөт.', kazandi: '{ad} жеңди! {a}:{b}', berabere: 'Тең чыкты! {a}:{b}',
      kural: [
        'Оюн 8×8 тактада ойнолот. Ортодо эки ак, эки кара таш менен башталат. Кара биринчи жүрөт.',
        'Ташты атаандаштын бир же бир нече ташын өз таштарыңыздын ортосуна калтырган бош уячага коюңуз: түз, туура же кыйгач сызык боюнча.',
        'Курчалган таштар сиздин түсүңүзгө айланат. Бир жүрүштө бир нече багытта таш айландырууга болот.',
        'Жүрүш жок болсо, кезек атаандашка өтөт. Экөө тең жүрө албаса, оюн бүтөт.',
        'Тактада ташы көп оюнчу жеңет.'
      ]
    },
    ru: {
      sayfaBasligi: 'Реверси', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Реверси', altBaslik: 'Окружайте фишки соперника и переворачивайте их в свой цвет. Против компьютера или вдвоём. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', renk: 'Цвет', siyahRenk: 'Чёрные (первыми)', beyazRenk: 'Белые',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить', ipucuGoster: 'Показывать возможные ходы',
      sen: 'Вы', bilgisayar: 'Компьютер', siyah: 'Чёрные', beyaz: 'Белые',
      siraSen: 'Ваш ход.', siraOyuncu: 'Ходят {ad}.', dusunuyor: 'Компьютер думает...',
      pas: '{ad}: нет хода, ход переходит.', kazandi: 'Победа: {ad}! {a}:{b}', berabere: 'Ничья! {a}:{b}',
      kural: [
        'Игра идёт на доске 8×8. В центре стоят две белые и две чёрные фишки. Первыми ходят чёрные.',
        'Ставьте фишку на пустую клетку так, чтобы одна или несколько фишек соперника оказались между ней и вашей фишкой по горизонтали, вертикали или диагонали.',
        'Окружённые фишки переворачиваются в ваш цвет. За один ход можно перевернуть фишки сразу в нескольких направлениях.',
        'Если хода нет, ход переходит к сопернику. Если ходить не могут оба, игра заканчивается.',
        'Побеждает тот, у кого на доске больше фишек.'
      ]
    },
    tr: {
      sayfaBasligi: 'Reversi', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Reversi', altBaslik: 'Rakibin taşlarını kuşat, kendi rengine çevir. Bilgisayara karşı ya da iki kişi. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', renk: 'Renk', siyahRenk: 'Siyah (ilk oynar)', beyazRenk: 'Beyaz',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al', ipucuGoster: 'Olası hamleleri göster',
      sen: 'Sen', bilgisayar: 'Bilgisayar', siyah: 'Siyah', beyaz: 'Beyaz',
      siraSen: 'Sıra sende.', siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...',
      pas: '{ad} hamle yapamıyor, sıra geçti.', kazandi: '{ad} kazandı! {a}:{b}', berabere: 'Berabere! {a}:{b}',
      kural: [
        'Oyun 8×8 tahtada oynanır. Ortada iki beyaz ve iki siyah taşla başlar. İlk hamleyi siyah yapar.',
        'Taşını, rakibin bir ya da daha çok taşı kendi taşınla arasında kalacak biçimde boş bir kareye koy: yatay, dikey ya da çapraz.',
        'Kuşatılan taşlar senin rengine döner. Bir hamlede birden çok yönde taş çevrilebilir.',
        'Hamlen yoksa sıra rakibe geçer. İkisi de oynayamazsa oyun biter.',
        'Tahtada taşı çok olan kazanır.'
      ]
    },
    en: {
      sayfaBasligi: 'Reversi', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Reversi', altBaslik: 'Surround your opponent\'s discs and flip them to your colour. Against the computer or two players. No ads, free.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', renk: 'Colour', siyahRenk: 'Black (moves first)', beyazRenk: 'White',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo', ipucuGoster: 'Show possible moves',
      sen: 'You', bilgisayar: 'Computer', siyah: 'Black', beyaz: 'White',
      siraSen: 'Your move.', siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...',
      pas: '{ad} has no move and passes.', kazandi: '{ad} wins! {a}:{b}', berabere: 'Draw! {a}:{b}',
      kural: [
        'The game is played on an 8×8 board. It starts with two white and two black discs in the centre. Black moves first.',
        'Place a disc on an empty square so that one or more of your opponent\'s discs lie between it and one of your discs, in a row, column or diagonal.',
        'The surrounded discs flip to your colour. One move can flip discs in several directions.',
        'If you have no move, the turn passes. When neither player can move, the game ends.',
        'The player with more discs on the board wins.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, gecmis = [], oyunNo = 0, mesgul = false, insan = 1, sonCevrilen = [], mesaj = '';

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function ai() { return $('mod').value === 'ai'; }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function ad(renk) {
    if (ai()) return renk === insan ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
    return O.t(renk === 1 ? 'siyah' : 'beyaz');
  }
  function insanSirasi() { return d && !d.bitti && !mesgul && (!ai() || d.sira === insan); }

  function yeniOyun() {
    oyunNo++; mesgul = false;
    d = R.baslangic(); gecmis = []; sonCevrilen = []; mesaj = '';
    insan = $('renk').value === '-1' ? -1 : 1;
    ciz(); siraKontrol();
  }

  function oyna(k) {
    var once = d.sira;
    gecmis.push(R.kopya(d));
    sonCevrilen = R.oyna(d, k) || [];
    mesaj = '';
    if (!d.bitti && d.sira === once) mesaj = bicim(O.t('pas'), { ad: ad(-once) });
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
      if (h >= 0) oyna(h);
    }, 450);
  }

  function tikla(k) {
    if (!insanSirasi()) return;
    if (!R.cevrilenler(d.b, k, d.sira).length) return;
    oyna(k);
  }

  function geriAl() {
    if (!gecmis.length || mesgul) return;
    oyunNo++;
    // Bilgisayara karşı oyunda insanın son hamlesine kadar geri gidilir
    var hedef = gecmis.pop();
    if (ai()) while (hedef.sira !== insan && gecmis.length) hedef = gecmis.pop();
    if (ai() && hedef.sira !== insan) { gecmis = []; d = R.baslangic(); siraKontrol(); ciz(); return; }
    d = hedef; sonCevrilen = []; mesaj = '';
    ciz(); durum();
  }

  /* ---------- Çizim ---------- */
  function tahtaKur() {
    var html = '';
    for (var k = 0; k < 64; k++) html += '<button class="rv-k" data-k="' + k + '" aria-label="' + 'abcdefgh'[k & 7] + (8 - (k >> 3)) + '"><span class="rv-tas"></span></button>';
    $('tahta').innerHTML = html;
    $('tahta').addEventListener('click', function (e) {
      var b = e.target.closest('.rv-k');
      if (b) tikla(+b.getAttribute('data-k'));
    });
  }

  function ciz() {
    var kareler = $('tahta').children, olasi = insanSirasi() && $('ipucu').checked ? R.hamleler(d) : [];
    var cevSet = {};
    for (var c = 0; c < sonCevrilen.length; c++) cevSet[sonCevrilen[c]] = 1;
    for (var k = 0; k < 64; k++) {
      var b = kareler[k], v = d.b[k], s = 'rv-k';
      if (olasi.indexOf(k) >= 0) s += ' olasi';
      if (k === d.son) s += ' son';
      b.className = s;
      var tas = b.firstChild, ts = 'rv-tas' + (v === 1 ? ' siyah' : v === -1 ? ' beyaz' : '');
      if (cevSet[k]) ts += ' dondu';
      if (tas.className !== ts) { tas.className = ts; if (cevSet[k]) { void tas.offsetWidth; } }
    }
    var s = R.say(d);
    $('sayiSiyah').textContent = s.siyah; $('sayiBeyaz').textContent = s.beyaz;
    $('adSiyah').textContent = ad(1); $('adBeyaz').textContent = ad(-1);
    $('siraSiyah').className = 'tk-sira' + (!d.bitti && d.sira === 1 ? ' aktif' : '');
    $('siraBeyaz').className = 'tk-sira' + (!d.bitti && d.sira === -1 ? ' aktif' : '');
    $('geriAl').disabled = !gecmis.length;
  }

  function durum() {
    var t;
    if (d.bitti) {
      var s = R.say(d), a = s.siyah, b = s.beyaz;
      t = a === b ? bicim(O.t('berabere'), { a: a, b: b }) : bicim(O.t('kazandi'), { ad: ad(a > b ? 1 : -1), a: Math.max(a, b), b: Math.min(a, b) });
    } else if (mesgul) t = O.t('dusunuyor');
    else if (ai()) t = O.t('siraSen');
    else t = bicim(O.t('siraOyuncu'), { ad: ad(d.sira) });
    $('durum').textContent = (mesaj ? mesaj + ' ' : '') + t;
    ciz();
  }

  /* ---------- Kurulum ---------- */
  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  function ayarGoster() { $('seviyeKutu').hidden = !ai(); $('renkKutu').hidden = !ai(); }
  tahtaKur();
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-reversi-ayar') || '{}');
    if (ka.mod) $('mod').value = ka.mod; if (ka.seviye) $('seviye').value = ka.seviye; if (ka.renk) $('renk').value = ka.renk;
    if (ka.ipucu === false) $('ipucu').checked = false;
  } catch (e) {}
  function ayarKaydet() {
    try { localStorage.setItem('vmt-reversi-ayar', JSON.stringify({ mod: $('mod').value, seviye: $('seviye').value, renk: $('renk').value, ipucu: $('ipucu').checked })); } catch (e) {}
  }
  ['mod', 'seviye', 'renk'].forEach(function (id) {
    $(id).addEventListener('change', function () { ayarKaydet(); ayarGoster(); yeniOyun(); });
  });
  $('ipucu').addEventListener('change', function () { ayarKaydet(); ciz(); });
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

  window.ReversiOyun = { durum: function () { return d; }, tikla: tikla, yeniOyun: yeniOyun };
})();
