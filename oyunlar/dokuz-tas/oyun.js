/* Dokuz Taş: arayüz, bilgisayar rakip, iki kişi ve çevrim içi oyun */
(function () {
  'use strict';

  var K = window.DokuzKural, O = window.Ortak, cv = window.Cevrimici;

  var METIN = {
    ky: {
      sayfaBasligi: 'Тогуз таш', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Тогуз таш', altBaslik: 'Компьютерге каршы, бир түзмөктө эки киши же онлайн чыныгы адам менен. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', renk: 'Түс', beyaz: 'Ак', siyah: 'Кара',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу',
      elde: 'колдо {n}',
      siraKoy: 'Сиздин кезегиңиз: бош чекитке таш коюңуз.', siraOyna: 'Сиздин кезегиңиз: ташты тандап, жанындагы бош чекитти басыңыз.',
      siraUc: 'Үч ташыңыз калды: ташты каалаган бош чекитке учура аласыз.', alSec: 'Үч ташты тиздиңиз! Каршылаштын алына турган ташын тандаңыз.',
      siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...',
      kazandi: '{ad} жеңди!', kapali: '{ad} жеңди: каршылаш жүрө албай калды.',
      sessiz: 'Тең: 50 жүрүш бою таш алынган жок.', tekrar: 'Тең: абал үч жолу кайталанды.', beraberlik: 'Тең чыкты.',
      kural: [
        'Ар бир оюнчунун 9 ташы бар. Тактада үч квадрат жана аларды байланыштырган сызыктарда 24 чекит бар. Ак таштар биринчи жүрөт.',
        'Адегенде таштар кезек менен бош чекиттерге коюлат. Бардык таштар коюлгандан кийин таш сызык боюнча жанындагы бош чекитке жылдырылат.',
        'Бир сызыкта үч ташыңызды катар тизсеңиз, каршылаштын бир ташын аласыз. Каршылаштын үчтүгүндөгү таштарды башка ташы калбаса гана алууга болот.',
        'Үч ташы калган оюнчу таштарын каалаган бош чекитке учура алат.',
        'Ташы экиге түшкөн же жүрө албай калган оюнчу утулат. Жылдыруу учурунда 50 жүрүш бою таш алынбаса же абал үч жолу кайталанса, оюн тең бүтөт.'
      ]
    },
    ru: {
      sayfaBasligi: 'Девять камней', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Девять камней', altBaslik: 'Против компьютера, вдвоём на одном устройстве или онлайн с живым соперником. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', renk: 'Цвет', beyaz: 'Белые', siyah: 'Чёрные',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2',
      elde: 'в руке {n}',
      siraKoy: 'Ваш ход: поставьте камень на свободную точку.', siraOyna: 'Ваш ход: выберите камень и соседнюю свободную точку.',
      siraUc: 'У вас осталось три камня: можно перелететь на любую свободную точку.', alSec: 'Три в ряд! Выберите камень соперника, который заберёте.',
      siraOyuncu: 'Ходит {ad}.', dusunuyor: 'Компьютер думает...',
      kazandi: 'Победа: {ad}!', kapali: 'Победа: {ad}, у соперника нет ходов.',
      sessiz: 'Ничья: 50 ходов без взятия.', tekrar: 'Ничья: позиция повторилась три раза.', beraberlik: 'Ничья.',
      kural: [
        'У каждого игрока 9 камней. На доске три квадрата и соединяющие их линии, на них 24 точки. Первыми ходят белые.',
        'Сначала камни по очереди ставятся на свободные точки. Когда все камни поставлены, камень передвигается по линии на соседнюю свободную точку.',
        'Если выстроить три своих камня на одной линии, вы забираете один камень соперника. Камни из тройки соперника можно брать, только если других у него нет.',
        'Игрок, у которого осталось три камня, может перелетать на любую свободную точку.',
        'Проигрывает тот, у кого осталось два камня или нет ходов. Если в фазе передвижения 50 ходов прошли без взятия или позиция повторилась трижды, это ничья.'
      ]
    },
    tr: {
      sayfaBasligi: 'Dokuz Taş', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Dokuz Taş', altBaslik: 'Bilgisayara karşı, aynı cihazda iki kişi ya da çevrim içi gerçek bir rakiple. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', renk: 'Renk', beyaz: 'Beyaz', siyah: 'Siyah',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu',
      elde: 'elde {n}',
      siraKoy: 'Sıra sende: boş bir noktaya taş koy.', siraOyna: 'Sıra sende: bir taşını seç, sonra komşu boş noktaya dokun.',
      siraUc: 'Üç taşın kaldı: taşını istediğin boş noktaya uçurabilirsin.', alSec: 'Üç taşı dizdin! Rakibin alınacak taşını seç.',
      siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...',
      kazandi: '{ad} kazandı!', kapali: '{ad} kazandı: rakip hamle yapamıyor.',
      sessiz: 'Berabere: 50 hamle boyunca taş alınmadı.', tekrar: 'Berabere: konum üç kez tekrarlandı.', beraberlik: 'Berabere.',
      kural: [
        'Her oyuncunun 9 taşı vardır. Tahtada üç iç içe kare ve onları bağlayan çizgiler üzerinde 24 nokta bulunur. İlk hamleyi beyaz yapar.',
        'Önce taşlar sırayla boş noktalara konur. Bütün taşlar konunca taş, çizgi boyunca komşu boş noktaya kaydırılır.',
        'Bir çizgi üzerinde üç taşını yan yana dizersen rakibin bir taşını alırsın. Rakibin üçlü dizisindeki taşlar, başka taşı kalmadıysa alınabilir.',
        'Üç taşı kalan oyuncu taşlarını istediği boş noktaya uçurabilir.',
        'Taşı ikiye düşen ya da hamle yapamayan kaybeder. Kaydırma döneminde 50 hamle boyunca taş alınmazsa ya da konum üç kez tekrarlanırsa oyun berabere biter.'
      ]
    },
    en: {
      sayfaBasligi: 'Nine Stones', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Nine Stones', altBaslik: 'Against the computer, two players on one device, or online against a real opponent. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', renk: 'Colour', beyaz: 'White', siyah: 'Black',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2',
      elde: 'in hand {n}',
      siraKoy: 'Your move: place a stone on an empty point.', siraOyna: 'Your move: pick a stone, then tap the empty point next to it.',
      siraUc: 'You have three stones left: you may fly a stone to any empty point.', alSec: 'Three in a row! Choose the opponent\'s stone to remove.',
      siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...',
      kazandi: '{ad} wins!', kapali: '{ad} wins: the opponent cannot move.',
      sessiz: 'Draw: 50 moves without a capture.', tekrar: 'Draw: the position was repeated three times.', beraberlik: 'Draw.',
      kural: [
        'Each player has 9 stones. The board has three nested squares joined by lines, with 24 points. White moves first.',
        'First the stones are placed one by one on empty points. Once all are placed, a stone slides along a line to a neighbouring empty point.',
        'Lining up three of your stones on one line lets you remove one of your opponent\'s stones. Stones in an opponent\'s row of three can only be taken if no others are left.',
        'A player with three stones left may fly a stone to any empty point.',
        'You lose when you are down to two stones or cannot move. In the sliding phase, 50 moves without a capture or the same position three times is a draw.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, secili = -1, bekleyen = null, gecmis = [], oyunNo = 0, mesgul = false, gonderildi = false;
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
    if (bekleyen) {
      var al = l.filter(function (h) { return h.f === bekleyen.f && h.t === bekleyen.t && h.al === n; })[0];
      if (al) { oyna(al); return; }
      // Alma beklerken başka yere dokunmak seçimi bozar (yerleştirmede geri dönülür)
      bekleyen = null; secili = -1; ciz(); return;
    }
    var f = d.el[d.sira] > 0 ? -1 : secili;
    var adim = l.filter(function (h) { return h.f === f && h.t === n; });
    if (adim.length && (f === -1 || secili !== -1)) {
      if (adim.length === 1 && adim[0].al === -1) { oyna(adim[0]); return; }
      bekleyen = { f: f, t: n }; ciz(); return;
    }
    if (d.el[d.sira] === 0 && l.some(function (h) { return h.f === n; })) secili = secili === n ? -1 : n;
    else secili = -1;
    ciz();
  }

  function oyna(h) {
    secili = -1; bekleyen = null;
    var m = { f: h.f, t: h.t, al: h.al };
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
    oyunNo++; mesgul = false; secili = -1; bekleyen = null;
    if (d.bitti && (d.kazanan === 0 || d.kazanan === 1)) skor[d.kazanan]--;
    d = gecmis.pop();
    if (mod() === 'ai') while (gecmis.length && d.sira !== insanKoltuk) d = gecmis.pop();
    ciz();
    bilgisayarSirasi();
  }

  /* ---------- Bilgisayar rakip ---------- */
  var SEVIYE = { 1: { sure: 60, derin: 2, gurultu: 70 }, 2: { sure: 350, derin: 30, gurultu: 8 }, 3: { sure: 1200, derin: 30, gurultu: 0 } };
  var bitis = 0, dugum = 0, zamanDoldu = false;

  function sonraki(s, h) {
    var b = s.b.slice(), el = s.el.slice(), p = s.sira;
    if (h.f >= 0) b[h.f] = -1; else el[p]--;
    b[h.t] = p;
    if (h.al >= 0) b[h.al] = -1;
    return { b: b, el: el, sira: 1 - p };
  }

  function degerle(s) {
    var p = s.sira, o = 1 - p, b = s.b, puan = 0;
    var tas = [K.sayi(b, 0) + s.el[0], K.sayi(b, 1) + s.el[1]];
    puan += (tas[p] - tas[o]) * 120;
    // Kurulu ve yarım diziler
    for (var i = 0; i < K.DIZILER.length; i++) {
      var dz = K.DIZILER[i], n = [0, 0], bos = 0;
      for (var j = 0; j < 3; j++) { var x = b[dz[j]]; if (x === -1) bos++; else n[x]++; }
      if (n[p] === 3) puan += 18; else if (n[o] === 3) puan -= 18;
      if (n[p] === 2 && bos === 1) puan += 9; else if (n[o] === 2 && bos === 1) puan -= 9;
    }
    // Kaydırma döneminde hareket alanı
    if (!s.el[0] && !s.el[1]) {
      var hk = [0, 0];
      for (var k = 0; k < 24; k++) if (b[k] >= 0) for (var m = 0; m < K.KOMSU[k].length; m++) if (b[K.KOMSU[k][m]] === -1) hk[b[k]]++;
      puan += (hk[p] - hk[o]) * 5;
    }
    // Ara noktalar (çok bağlantılı) değerlidir
    for (var q = 0; q < 24; q++) if (b[q] >= 0 && K.KOMSU[q].length === 4) puan += b[q] === p ? 3 : -3;
    return puan;
  }

  function ara(s, derin, alfa, beta, ply) {
    if ((++dugum & 511) === 0 && Date.now() > bitis) zamanDoldu = true;
    if (zamanDoldu) return 0;
    var p = s.sira;
    if (K.sayi(s.b, p) + s.el[p] < 3) return -100000 + ply;
    var l = K.hamleler(s);
    if (!l.length) return -100000 + ply;
    if (derin <= 0) return degerle(s);
    // Taş alan hamleler önce
    l.sort(function (a, b) { return (b.al >= 0) - (a.al >= 0); });
    var en = -Infinity;
    for (var i = 0; i < l.length; i++) {
      var v = -ara(sonraki(s, l[i]), derin - 1, -beta, -alfa, ply + 1);
      if (zamanDoldu) return 0;
      if (v > en) en = v;
      if (v > alfa) alfa = v;
      if (alfa >= beta) break;
    }
    return en;
  }

  function enIyiHamle(s, seviye) {
    var ay = SEVIYE[seviye] || SEVIYE[3];
    var l = K.hamleler(s);
    if (l.length === 1) return l[0];
    bitis = Date.now() + ay.sure; zamanDoldu = false; dugum = 0;
    var puanlar = l.map(function () { return 0; }), enIyi = l[0];
    for (var derin = 1; derin <= ay.derin; derin++) {
      var yeni = [], alfa = -Infinity, tamam = true;
      for (var i = 0; i < l.length; i++) {
        var v = -ara(sonraki(s, l[i]), derin - 1, -Infinity, -alfa + 1, 1);
        if (zamanDoldu) { tamam = false; break; }
        yeni.push(v);
        if (v > alfa) alfa = v;
      }
      if (!tamam) break;
      var sira = l.map(function (h, j) { return { h: h, p: yeni[j] }; }).sort(function (a, b) { return b.p - a.p; });
      l = sira.map(function (x) { return x.h; }); puanlar = sira.map(function (x) { return x.p; });
      enIyi = l[0];
      if (Math.abs(puanlar[0]) > 90000 || Date.now() > bitis) break;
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
      var h = enIyiHamle({ b: d.b, el: d.el, sira: d.sira }, parseInt($('seviye').value, 10));
      setTimeout(function () {
        if (no !== oyunNo) return;
        mesgul = false;
        gecmis.push(K.kopya(d));
        K.oyna(d, { f: h.f, t: h.t, al: h.al });
        oyunSonu();
        ciz();
      }, 150);
    }, 250);
  }

  /* ---------- Çizim ---------- */
  var ADIM = 100, KENAR = 50;
  function xy(n, cevir) {
    var y = K.YER[n], r = cevir ? 6 - y[0] : y[0], c = cevir ? 6 - y[1] : y[1];
    return [KENAR + c * ADIM, KENAR + r * ADIM];
  }

  function ciz() {
    if (!d) return;
    var v = ben(), o = 1 - v, cevir = renk(v) === 1 && cevrimici();
    var l = uygunlar(), kaynak = {}, hedef = {}, alinir = {};
    var b = d.b.slice();
    if (bekleyen) {
      if (bekleyen.f >= 0) b[bekleyen.f] = -1;
      b[bekleyen.t] = d.sira;
      l.forEach(function (h) { if (h.f === bekleyen.f && h.t === bekleyen.t && h.al >= 0) alinir[h.al] = 1; });
    } else if (l.length) {
      if (d.el[d.sira] > 0) l.forEach(function (h) { hedef[h.t] = 1; });
      else {
        l.forEach(function (h) { kaynak[h.f] = 1; });
        if (secili !== -1) l.forEach(function (h) { if (h.f === secili) hedef[h.t] = 1; });
      }
    }
    var s = '<svg viewBox="0 0 700 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + O.t('baslik') + '">' +
      '<defs><radialGradient id="dtBeyaz" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#efe3c6"/><stop offset="1" stop-color="#cdb98f"/></radialGradient>' +
      '<radialGradient id="dtSiyah" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#5a4d44"/><stop offset=".6" stop-color="#2b2420"/><stop offset="1" stop-color="#120e0b"/></radialGradient></defs>';
    // Çizgiler
    K.DIZILER.forEach(function (dz) {
      var a = xy(dz[0], cevir), c = xy(dz[2], cevir);
      s += '<line class="dt-cizgi" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + c[0] + '" y2="' + c[1] + '"/>';
    });
    // Kurulu diziler (son hamlenin kurduğu)
    if (d.son && d.son.al >= 0 && !bekleyen) {
      K.DIZILER.forEach(function (dz) {
        if (dz.indexOf(d.son.t) < 0) return;
        var p = d.b[d.son.t];
        if (p < 0 || d.b[dz[0]] !== p || d.b[dz[1]] !== p || d.b[dz[2]] !== p) return;
        var a = xy(dz[0], cevir), c = xy(dz[2], cevir);
        s += '<line class="dt-dizi" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + c[0] + '" y2="' + c[1] + '"/>';
      });
    }
    for (var n = 0; n < 24; n++) {
      var q = xy(n, cevir);
      s += '<circle class="dt-nokta" cx="' + q[0] + '" cy="' + q[1] + '" r="11"/>';
      if (d.son && !bekleyen && (d.son.t === n || d.son.f === n)) s += '<circle class="dt-son" cx="' + q[0] + '" cy="' + q[1] + '" r="' + (d.son.t === n ? 40 : 18) + '"/>';
      if (d.son && !bekleyen && d.son.al === n && b[n] === -1) s += '<circle class="dt-alindi" cx="' + q[0] + '" cy="' + q[1] + '" r="26"/>';
      if (b[n] >= 0) {
        var sinif = 'dt-tas r' + renk(b[n]) + (kaynak[n] ? ' kaynak' : '') + (secili === n ? ' secili' : '') + (alinir[n] ? ' alinir' : '') + (bekleyen && n === bekleyen.t ? ' gecici' : '');
        s += '<g class="' + sinif + '"><circle class="c" cx="' + q[0] + '" cy="' + q[1] + '" r="38"/><circle class="g" cx="' + q[0] + '" cy="' + q[1] + '" r="33"/>' +
          '<circle class="h" cx="' + q[0] + '" cy="' + q[1] + '" r="19"/></g>';
      }
      if (hedef[n]) s += '<circle class="dt-hedef" cx="' + q[0] + '" cy="' + q[1] + '" r="15"/>';
      var tik = hedef[n] || kaynak[n] || alinir[n] || (bekleyen && true);
      s += '<circle class="dt-alan-tik' + (tik ? ' tik' : '') + '" data-n="' + n + '" cx="' + q[0] + '" cy="' + q[1] + '" r="46"/>';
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

  // Elde kalan taşlar dolu, alınan taşlar soluk gösterilir
  function elHtml(p) {
    var r = renk(p), h = '', tahtada = K.sayi(d.b, p), alinan = K.TAS - d.el[p] - tahtada;
    for (var i = 0; i < d.el[p]; i++) h += '<i class="r' + r + '"></i>';
    for (var j = 0; j < alinan; j++) h += '<i class="r' + r + ' alindi"></i>';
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
    if (bekleyen) return O.t('alSec');
    var on = mod() === 'iki' ? bicim(O.t('siraOyuncu'), { ad: oyuncuAdi(d.sira) }) + ' ' : '';
    if (d.el[d.sira] > 0) return on + O.t('siraKoy');
    if (K.ucabilir(d, d.sira)) return on + O.t('siraUc');
    return on + O.t('siraOyna');
  }

  /* ---------- Etkileşim ---------- */
  $('tahta').addEventListener('click', function (e) {
    if (!insanSirasi()) return;
    var el = e.target.closest('[data-n]');
    if (!el) { if (secili !== -1 || bekleyen) { secili = -1; bekleyen = null; ciz(); } return; }
    noktaTikla(parseInt(el.getAttribute('data-n'), 10));
  });
  $('geriAl').addEventListener('click', geriAl);
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Escape') { secili = -1; bekleyen = null; ciz(); }
    if ((e.key === 'Backspace' || e.key === 'z') && !$('geriAl').disabled) geriAl();
  });

  /* ---------- Oyun yönetimi ---------- */
  function yeniOyun() {
    oyunNo++; mesgul = false; gonderildi = false; secili = -1; bekleyen = null; gecmis = [];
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
    gonderildi = false; secili = -1; bekleyen = null;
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
  cv.kur({ oyun: 'dokuz', O: O, panel: $('cevrimici'), mesaj: cvMesaj, beraberlik: true });
  O.dilDegisince(function () { kurallariCiz(); ciz(); });
  O.kur(METIN);
  var davet = cv.davetKodu();
  if (davet) $('mod').value = 'cevrimici';
  yeniOyun();
  if (davet) {
    var adKutusu = document.getElementById('cvAd');
    if (adKutusu && adKutusu.value) cv.katil(davet);
    else { var kk = document.getElementById('cvKod'); if (kk) kk.value = davet; }
  }

  window.DokuzOyun = { enIyiHamle: enIyiHamle, degerle: degerle };
})();
