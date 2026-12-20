/* Üç Taş: arayüz, bilgisayar rakip, iki kişi ve çevrim içi oyun */
(function () {
  'use strict';

  var K = window.UcKural, O = window.Ortak, cv = window.Cevrimici;

  var METIN = {
    ky: {
      sayfaBasligi: 'Үч таш', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Үч таш', altBaslik: 'Компьютерге каршы же бир түзмөктө эки киши. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', renk: 'Түс', beyaz: 'Ак', siyah: 'Кара',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу',
      siraKoy: 'Сиздин кезегиңиз: бош чекитке таш коюңуз.', siraIlk: 'Сиздин кезегиңиз: таш коюңуз. Биринчи ташты ортого коюуга болбойт.',
      siraOyna: 'Сиздин кезегиңиз: ташты тандап, жанындагы бош чекитти басыңыз.',
      siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...',
      kazandi: '{ad} жеңди: үч таш бир сызыкта!', kapali: '{ad} жеңди: каршылаш жүрө албай калды.',
      sessiz: 'Тең: 50 жүрүштө эч ким жеңген жок.', tekrar: 'Тең: абал үч жолу кайталанды.', beraberlik: 'Тең чыкты.',
      kural: [
        'Ар бир оюнчунун 3 ташы бар. Тактада 9 чекит бар, алар туурасынан, тигинен жана эки кыйгач сызык менен байланышкан. Ак таштар биринчи жүрөт.',
        'Адегенде таштар кезек менен бош чекиттерге коюлат. Оюндун эң биринчи ташын ортого коюуга болбойт.',
        'Бардык таштар коюлгандан кийин таш сызык боюнча жанындагы бош чекитке жылдырылат. Таштын үстүнөн секирүүгө болбойт.',
        'Үч ташын бир сызыкка (туурасынан, тигинен же кыйгач) биринчи тизген оюнчу жеңет. Жүрө албай калган оюнчу утулат.',
        'Жылдыруу учурунда 50 жүрүштө эч ким жеңбесе же абал үч жолу кайталанса, оюн тең бүтөт.'
      ]
    },
    ru: {
      sayfaBasligi: 'Три камня', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Три камня', altBaslik: 'Против компьютера или вдвоём на одном устройстве. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', renk: 'Цвет', beyaz: 'Белые', siyah: 'Чёрные',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2',
      siraKoy: 'Ваш ход: поставьте камень на свободную точку.', siraIlk: 'Ваш ход: поставьте камень. Первый камень нельзя ставить в центр.',
      siraOyna: 'Ваш ход: выберите камень и соседнюю свободную точку.',
      siraOyuncu: 'Ходит {ad}.', dusunuyor: 'Компьютер думает...',
      kazandi: 'Победа: {ad}, три камня в ряд!', kapali: 'Победа: {ad}, у соперника нет ходов.',
      sessiz: 'Ничья: за 50 ходов никто не победил.', tekrar: 'Ничья: позиция повторилась три раза.', beraberlik: 'Ничья.',
      kural: [
        'У каждого игрока 3 камня. На доске 9 точек, соединённых горизонтальными, вертикальными и двумя диагональными линиями. Первыми ходят белые.',
        'Сначала камни по очереди ставятся на свободные точки. Самый первый камень игры нельзя ставить в центр.',
        'Когда все камни поставлены, камень передвигается по линии на соседнюю свободную точку. Перепрыгивать через камни нельзя.',
        'Побеждает тот, кто первым выстроит три своих камня на одной линии (по горизонтали, вертикали или диагонали). Игрок без ходов проигрывает.',
        'Если в фазе передвижения за 50 ходов никто не победил или позиция повторилась трижды, это ничья.'
      ]
    },
    tr: {
      sayfaBasligi: 'Üç Taş', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Üç Taş', altBaslik: 'Bilgisayara karşı ya da aynı cihazda iki kişi. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', renk: 'Renk', beyaz: 'Beyaz', siyah: 'Siyah',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu',
      siraKoy: 'Sıra sende: boş bir noktaya taş koy.', siraIlk: 'Sıra sende: taş koy. İlk taş ortaya konamaz.',
      siraOyna: 'Sıra sende: bir taşını seç, sonra komşu boş noktaya dokun.',
      siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...',
      kazandi: '{ad} kazandı: üç taş bir çizgide!', kapali: '{ad} kazandı: rakip hamle yapamıyor.',
      sessiz: 'Berabere: 50 hamlede kimse kazanamadı.', tekrar: 'Berabere: konum üç kez tekrarlandı.', beraberlik: 'Berabere.',
      kural: [
        'Her oyuncunun 3 taşı vardır. Tahtada yatay, dikey ve iki çapraz çizgiyle birbirine bağlı 9 nokta bulunur. İlk hamleyi beyaz yapar.',
        'Önce taşlar sırayla boş noktalara konur. Oyunun ilk taşı ortaya konamaz.',
        'Bütün taşlar konunca taş, çizgi boyunca komşu boş noktaya kaydırılır. Taşın üstünden atlanmaz.',
        'Üç taşını bir çizgi üzerine (yatay, dikey ya da çapraz) ilk dizen kazanır. Hamle yapamayan oyuncu kaybeder.',
        'Kaydırma döneminde 50 hamlede kimse kazanamazsa ya da konum üç kez tekrarlanırsa oyun berabere biter.'
      ]
    },
    en: {
      sayfaBasligi: 'Three Stones', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Three Stones', altBaslik: 'Against the computer or two players on one device. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', renk: 'Colour', beyaz: 'White', siyah: 'Black',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2',
      siraKoy: 'Your move: place a stone on an empty point.', siraIlk: 'Your move: place a stone. The first stone may not go in the centre.',
      siraOyna: 'Your move: pick a stone, then tap the empty point next to it.',
      siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...',
      kazandi: '{ad} wins: three stones in a line!', kapali: '{ad} wins: the opponent cannot move.',
      sessiz: 'Draw: nobody won in 50 moves.', tekrar: 'Draw: the position was repeated three times.', beraberlik: 'Draw.',
      kural: [
        'Each player has 3 stones. The board has 9 points joined by horizontal, vertical and two diagonal lines. White moves first.',
        'First the stones are placed one by one on empty points. The very first stone of the game may not go in the centre.',
        'Once all stones are placed, a stone slides along a line to a neighbouring empty point. Jumping over stones is not allowed.',
        'The first player to line up three stones on one line (across, down or diagonally) wins. A player who cannot move loses.',
        'In the sliding phase, 50 moves without a winner or the same position three times is a draw.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, secili = -1, gecmis = [], oyunNo = 0, mesgul = false, gonderildi = false;
  var skor = [0, 0], insanKoltuk = 0;

  function mod() { return $('mod').value; }
  function cevrimici() { return mod() === 'cevrimici'; }
  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function ben() {
    if (cevrimici()) { var s = cv.son; return s && typeof s.koltuk === 'number' ? s.koltuk : 0; }
    if (mod() === 'ai') return insanKoltuk;
    return 0;
  }
  // Renk: 0 beyaz, 1 siyah
  function renk(p) { return p === (d.beyaz || 0) ? 0 : 1; }

  function oyuncuAdi(p) {
    if (cevrimici()) {
      var s = cv.son, o = s && s.oyuncular ? s.oyuncular[p] : null;
      return o ? cv.avatar(o.av) + ' ' + o.ad : (p === ben() ? O.t('sen') : '...');
    }
    if (mod() === 'ai') return p === insanKoltuk ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
    return p === 0 ? O.t('oyuncu1') : O.t('oyuncu2');
  }

  function insanSirasi() {
    if (!d || d.bitti || mesgul) return false;
    if (mod() === 'ai') return d.sira === insanKoltuk;
    if (cevrimici()) return !gonderildi && cv.benimSiram() && d.sira === ben();
    return true;
  }

  /* ---------- Hamle seçimi ---------- */
  function uygunlar() { return insanSirasi() ? K.hamleler(d) : []; }

  function noktaTikla(n) {
    var l = uygunlar();
    if (!l.length) return;
    var f = d.el[d.sira] > 0 ? -1 : secili;
    var h = l.filter(function (x) { return x.f === f && x.t === n; })[0];
    if (h && (f === -1 || secili !== -1)) { oyna(h); return; }
    if (d.el[d.sira] === 0 && l.some(function (x) { return x.f === n; })) secili = secili === n ? -1 : n;
    else secili = -1;
    ciz();
  }

  function oyna(h) {
    secili = -1;
    var m = { f: h.f, t: h.t };
    if (cevrimici()) {
      var s = cv.son;
      gonderildi = true;
      cv.gonder({ tip: 'hamle', i: m, hamleNo: s.hamleNo });
      d = K.kopya(d); K.oyna(d, m);
      ciz();
      return;
    }
    gecmis.push(K.kopya(d));
    K.oyna(d, m);
    oyunSonu();
    ciz();
    bilgisayarSirasi();
  }

  function oyunSonu() {
    if (d.bitti && (d.kazanan === 0 || d.kazanan === 1)) skor[d.kazanan]++;
  }

  function geriAl() {
    if (!gecmis.length || cevrimici()) return;
    oyunNo++; mesgul = false; secili = -1;
    if (d.bitti && (d.kazanan === 0 || d.kazanan === 1)) skor[d.kazanan]--;
    d = gecmis.pop();
    if (mod() === 'ai') while (gecmis.length && d.sira !== insanKoltuk) d = gecmis.pop();
    ciz();
    bilgisayarSirasi();
  }

  /* ---------- Bilgisayar rakip ---------- */
  // Kolayda sığ arama ve bol rastgelelik, zorda derin arama (bu küçük tahtada neredeyse kusursuz oyun)
  var SEVIYE = { 1: { sure: 60, derin: 1, gurultu: 60 }, 2: { sure: 300, derin: 4, gurultu: 6 }, 3: { sure: 900, derin: 40, gurultu: 0 } };
  var KAZANC = 100000, bitis = 0, dugum = 0, zamanDoldu = false, tablo = null;

  function sonraki(s, h) {
    var b = s.b.slice(), el = s.el.slice(), p = s.sira;
    if (h.f >= 0) b[h.f] = -1; else el[p]--;
    b[h.t] = p;
    return { b: b, el: el, sira: 1 - p, hamleSay: s.hamleSay + 1 };
  }

  function degerle(s) {
    var p = s.sira, o = 1 - p, b = s.b, puan = 0;
    for (var i = 0; i < K.DIZILER.length; i++) {
      var dz = K.DIZILER[i], n = [0, 0], bos = 0;
      for (var j = 0; j < 3; j++) { var x = b[dz[j]]; if (x === -1) bos++; else n[x]++; }
      if (n[p] === 2 && bos === 1) puan += 12; else if (n[o] === 2 && bos === 1) puan -= 12;
    }
    if (b[K.ORTA] === p) puan += 6; else if (b[K.ORTA] === o) puan -= 6;
    if (!s.el[0] && !s.el[1]) {
      var hk = [0, 0];
      for (var k = 0; k < 9; k++) if (b[k] >= 0) for (var m = 0; m < K.KOMSU[k].length; m++) if (b[K.KOMSU[k][m]] === -1) hk[b[k]]++;
      puan += (hk[p] - hk[o]) * 3;
    }
    return puan;
  }

  function ara(s, derin, alfa, beta, ply) {
    if ((++dugum & 1023) === 0 && Date.now() > bitis) zamanDoldu = true;
    if (zamanDoldu) return 0;
    // Bir önceki hamle dizi kurduysa sıradaki oyuncu kaybetmiştir
    if (K.dizi(s.b, 1 - s.sira)) return -KAZANC + ply;
    var l = K.hamleler(s);
    if (!l.length) return -KAZANC + ply;
    if (derin <= 0) return degerle(s);
    var ak = s.sira + s.b.join(',') + s.el.join(',') + (s.hamleSay === 0 ? '!' : '');
    var kayit = tablo[ak];
    if (kayit && kayit.derin >= derin && kayit.alfa <= alfa && kayit.beta >= beta) return kayit.v;
    var en = -Infinity, a0 = alfa;
    for (var i = 0; i < l.length; i++) {
      var v = -ara(sonraki(s, l[i]), derin - 1, -beta, -alfa, ply + 1);
      if (zamanDoldu) return 0;
      if (v > en) en = v;
      if (v > alfa) alfa = v;
      if (alfa >= beta) break;
    }
    // Yalnız tam pencereli (kesin) sonuçlar saklanır; mat mesafesi ply'ye bağlı olduğundan kazanç sonuçları saklanmaz
    if (Math.abs(en) < KAZANC - 1000 && en > a0 && en < beta) tablo[ak] = { derin: derin, v: en, alfa: -Infinity, beta: Infinity };
    return en;
  }

  function enIyiHamle(s, seviye) {
    var ay = SEVIYE[seviye] || SEVIYE[3];
    var l = K.hamleler(s);
    if (l.length === 1) return l[0];
    // Rastgele sıra: eşit hamleler arasında oyun her seferinde farklı gelişsin
    for (var r = l.length - 1; r > 0; r--) { var q = Math.floor(Math.random() * (r + 1)), t = l[r]; l[r] = l[q]; l[q] = t; }
    bitis = Date.now() + ay.sure; zamanDoldu = false; dugum = 0; tablo = {};
    var puanlar = l.map(function () { return 0; }), enIyi = l[0];
    for (var derin = 1; derin <= ay.derin; derin++) {
      var yeni = [], tamam = true;
      for (var i = 0; i < l.length; i++) {
        var v = -ara(sonraki(s, l[i]), derin - 1, -Infinity, Infinity, 1);
        if (zamanDoldu) { tamam = false; break; }
        yeni.push(v);
      }
      if (!tamam) break;
      var sira = l.map(function (h, j) { return { h: h, p: yeni[j] }; }).sort(function (a, b) { return b.p - a.p; });
      l = sira.map(function (x) { return x.h; }); puanlar = sira.map(function (x) { return x.p; });
      enIyi = l[0];
      if (puanlar[0] > KAZANC - 1000 || Date.now() > bitis) break;
    }
    if (ay.gurultu) {
      var en = -Infinity, sec = enIyi;
      for (var j = 0; j < l.length; j++) {
        var p = puanlar[j] + Math.random() * ay.gurultu;
        if (p > en) { en = p; sec = l[j]; }
      }
      return sec;
    }
    return enIyi;
  }

  function bilgisayarSirasi() {
    if (mod() !== 'ai' || !d || d.bitti || d.sira === insanKoltuk) return;
    mesgul = true; ciz();
    var no = oyunNo;
    setTimeout(function () {
      if (no !== oyunNo) return;
      var h = enIyiHamle({ b: d.b, el: d.el, sira: d.sira, hamleSay: d.hamleSay }, parseInt($('seviye').value, 10));
      setTimeout(function () {
        if (no !== oyunNo) return;
        mesgul = false;
        gecmis.push(K.kopya(d));
        K.oyna(d, { f: h.f, t: h.t });
        oyunSonu();
        ciz();
      }, 150);
    }, 300);
  }

  /* ---------- Çizim ---------- */
  var ADIM = 240, KENAR = 110;
  function xy(n, cevir) {
    var r = Math.floor(n / 3), c = n % 3;
    if (cevir) { r = 2 - r; c = 2 - c; }
    return [KENAR + c * ADIM, KENAR + r * ADIM];
  }

  function ciz() {
    if (!d) return;
    var v = ben(), o = 1 - v, cevir = renk(v) === 1 && cevrimici();
    var l = uygunlar(), kaynak = {}, hedef = {};
    if (l.length) {
      if (d.el[d.sira] > 0) l.forEach(function (h) { hedef[h.t] = 1; });
      else {
        l.forEach(function (h) { kaynak[h.f] = 1; });
        if (secili !== -1) l.forEach(function (h) { if (h.f === secili) hedef[h.t] = 1; });
      }
    }
    var s = '<svg viewBox="0 0 700 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + O.t('baslik') + '">' +
      '<defs><radialGradient id="dtBeyaz" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#efe3c6"/><stop offset="1" stop-color="#cdb98f"/></radialGradient>' +
      '<radialGradient id="dtSiyah" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#5a4d44"/><stop offset=".6" stop-color="#2b2420"/><stop offset="1" stop-color="#120e0b"/></radialGradient></defs>';
    K.DIZILER.forEach(function (dz) {
      var a = xy(dz[0], cevir), c = xy(dz[2], cevir);
      s += '<line class="dt-cizgi" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + c[0] + '" y2="' + c[1] + '"/>';
    });
    if (d.bitti && d.dizi) {
      var a = xy(d.dizi[0], cevir), c = xy(d.dizi[2], cevir);
      s += '<line class="dt-dizi" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + c[0] + '" y2="' + c[1] + '"/>';
    }
    for (var n = 0; n < 9; n++) {
      var q = xy(n, cevir);
      s += '<circle class="dt-nokta" cx="' + q[0] + '" cy="' + q[1] + '" r="14"/>';
      if (d.son && (d.son.t === n || d.son.f === n)) s += '<circle class="dt-son" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (d.son.t === n ? 66 : 24) + '"/>';
      if (d.b[n] >= 0) {
        var sinif = 'dt-tas r' + renk(d.b[n]) + (kaynak[n] ? ' kaynak' : '') + (secili === n ? ' secili' : '');
        s += '<g class="' + sinif + '"><circle class="c" cx="' + q[0] + '" cy="' + q[1] + '" r="62"/><circle class="g" cx="' + q[0] + '" cy="' + q[1] + '" r="55"/>' +
          '<circle class="h" cx="' + q[0] + '" cy="' + q[1] + '" r="32"/></g>';
      }
      if (hedef[n]) s += '<circle class="dt-hedef" cx="' + q[0] + '" cy="' + q[1] + '" r="22"/>';
      var tik = hedef[n] || kaynak[n];
      s += '<circle class="dt-alan-tik' + (tik ? ' tik' : '') + '" data-n="' + n + '" cx="' + q[0] + '" cy="' + q[1] + '" r="90"/>';
    }
    s += '</svg>';
    $('tahta').innerHTML = s;

    $('adUst').textContent = oyuncuAdi(o); $('adAlt').textContent = oyuncuAdi(v);
    $('elUst').innerHTML = elHtml(o); $('elAlt').innerHTML = elHtml(v);
    var sk = cevrimici() && cv.son && cv.son.skor ? cv.son.skor : skor;
    $('skorUst').textContent = sk[o]; $('skorAlt').textContent = sk[v];
    var aktif = d.bitti ? -1 : d.sira;
    $('siraUst').className = 'tk-sira' + (aktif === o ? ' aktif' : '');
    $('siraAlt').className = 'tk-sira' + (aktif === v ? ' aktif' : '');
    $('geriAl').style.display = cevrimici() ? 'none' : '';
    $('geriAl').disabled = !gecmis.length || mesgul;
    $('durum').textContent = durumMetni();
  }

  // Elde kalan taşlar dolu, tahtadakiler soluk gösterilir
  function elHtml(p) {
    var r = renk(p), h = '';
    for (var i = 0; i < K.TAS; i++) h += '<i class="r' + r + (i < d.el[p] ? '' : ' alindi') + '"></i>';
    return h;
  }

  function durumMetni() {
    if (!d) return '';
    if (cevrimici()) {
      var s = cv.son;
      if (!s || !s.durum) return '';
      if (s.sonuc && s.sonuc.neden === 'teslim') return bicim(O.t('cvTeslimOldu'), { ad: oyuncuAdi(1 - s.sonuc.kazanan) });
      if (s.sonuc && s.sonuc.neden === 'anlasma') return O.t('beraberlik');
    }
    if (d.bitti) {
      if (d.kazanan === -1) return O.t(d.neden === 'sessiz' || d.neden === 'tekrar' ? d.neden : 'beraberlik');
      return bicim(O.t(d.neden === 'kapali' ? 'kapali' : 'kazandi'), { ad: oyuncuAdi(d.kazanan) });
    }
    if (mod() === 'ai' && d.sira !== insanKoltuk) return O.t('dusunuyor');
    if (cevrimici() && d.sira !== ben()) return bicim(O.t('cvSiraRakipte'), { ad: oyuncuAdi(d.sira) });
    var on = mod() === 'iki' ? bicim(O.t('siraOyuncu'), { ad: oyuncuAdi(d.sira) }) + ' ' : '';
    if (d.el[d.sira] > 0) return on + O.t(d.hamleSay === 0 ? 'siraIlk' : 'siraKoy');
    return on + O.t('siraOyna');
  }

  /* ---------- Etkileşim ---------- */
  $('tahta').addEventListener('click', function (e) {
    if (!insanSirasi()) return;
    var el = e.target.closest('[data-n]');
    if (!el) { if (secili !== -1) { secili = -1; ciz(); } return; }
    noktaTikla(parseInt(el.getAttribute('data-n'), 10));
  });
  $('geriAl').addEventListener('click', geriAl);
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Escape') { secili = -1; ciz(); }
    if ((e.key === 'Backspace' || e.key === 'z') && !$('geriAl').disabled) geriAl();
  });

  /* ---------- Oyun yönetimi ---------- */
  function yeniOyun() {
    oyunNo++; mesgul = false; gonderildi = false; secili = -1; gecmis = [];
    $('seviyeKutu').style.display = mod() === 'ai' ? '' : 'none';
    $('renkKutu').style.display = mod() === 'ai' ? '' : 'none';
    $('cevrimici').hidden = !cevrimici();
    $('yeni').style.display = cevrimici() ? 'none' : '';
    if (cevrimici()) { if (!cv.aktif) cv.ciz(); d = cv.son && cv.son.durum ? cv.son.durum : K.baslangic(); ciz(); return; }
    if (cv.aktif) cv.ayril();
    d = K.baslangic();
    insanKoltuk = mod() === 'ai' ? parseInt($('renk').value, 10) || 0 : 0;
    ciz();
    bilgisayarSirasi();
  }

  function cvMesaj(m) {
    gonderildi = false; secili = -1;
    if (!m || !m.durum) { if (cevrimici()) { oyunNo++; d = K.baslangic(); ciz(); } return; }
    oyunNo++;
    d = JSON.parse(JSON.stringify(m.durum));
    if (m.sonuc && (m.sonuc.neden === 'teslim' || m.sonuc.neden === 'anlasma' || m.sonuc.neden === 'sure')) d.bitti = true;
    ciz();
  }

  function kurallariCiz() {
    var k = O.t('kural'), h = '';
    for (var i = 0; i < k.length; i++) h += '<p>' + k[i] + '</p>';
    $('kuralMetni').innerHTML = h;
  }

  $('yeni').addEventListener('click', yeniOyun);
  $('mod').addEventListener('change', function () { skor = [0, 0]; yeniOyun(); });
  $('renk').addEventListener('change', function () { skor = [0, 0]; yeniOyun(); });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  cv.metinEkle(METIN);
  cv.kur({ oyun: 'uctas', O: O, panel: $('cevrimici'), mesaj: cvMesaj, beraberlik: true });
  O.dilDegisince(function () { kurallariCiz(); ciz(); });
  O.kur(METIN);
  // Çevrim içi seçenek sayfada yoksa davet bağlantısı yok sayılır
  var davet = document.querySelector('#mod option[value="cevrimici"]') ? cv.davetKodu() : null;
  if (davet) $('mod').value = 'cevrimici';
  yeniOyun();
  if (davet) {
    var adKutusu = document.getElementById('cvAd');
    if (adKutusu && adKutusu.value) cv.katil(davet);
    else { var kk = document.getElementById('cvKod'); if (kk) kk.value = davet; }
  }

  window.UcOyun = { enIyiHamle: enIyiHamle, degerle: degerle };
})();
