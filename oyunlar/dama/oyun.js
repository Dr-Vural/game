/* Türk daması: arayüz, bilgisayar rakip, iki kişi ve çevrim içi oyun */
(function () {
  'use strict';

  var K = window.DamaKural, O = window.Ortak, cv = window.Cevrimici;

  var METIN = {
    ky: {
      sayfaBasligi: 'Түрк дойбусу', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Түрк дойбусу', altBaslik: 'Компьютерге каршы, бир түзмөктө эки киши же онлайн чыныгы адам менен. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', renk: 'Түс', beyaz: 'Ак', siyah: 'Кызыл',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу', tas: 'таш',
      siraSende: 'Сиздин кезегиңиз: ташты тандап, баратурган чарчыны басыңыз.', siraOyuncu: '{ad} жүрөт.',
      almaZorunlu: 'Алуу милдеттүү: эң көп таш алган жүрүш гана жүрүлөт.', devam: 'Алууну улантыңыз: кийинки чарчыны басыңыз.',
      dusunuyor: 'Компьютер ойлонуп жатат...', kazandi: '{ad} жеңди!', kapali: '{ad} жеңди: каршылаштын жүрүшү калган жок.',
      birebir: 'Тең: ар биринде бирден таш калды.', damaHamle: 'Тең: 32 жүрүш бою таш алынган жок.', tekrar: 'Тең: абал үч жолу кайталанды.', beraberlik: 'Тең чыкты.',
      kural: [
        'Ар бир оюнчунун 16 ташы бар, алар экинчи жана үчүнчү катарда турат. Ак таштар биринчи жүрөт.',
        'Таш бир чарчы алдыга же капталга жүрөт, артка жүрбөйт. Таштар диагоналдык эмес, түз сызыктар менен жүрөт.',
        'Каршылаштын ташынын артындагы чарчы бош болсо, ташты секирип өтүп аны аласыз. Алуу милдеттүү, жана эң көп таш алган жүрүш тандалышы керек. Алынган таштар ошол замат тактадан алынат.',
        'Акыркы катарга жеткен таш дамка болот. Дамка түз сызык боюнча каалаган аралыкка жүрөт жана алыстан алат, бирок бир алууда артка бурула албайт.',
        'Каршылаштын бардык ташын алган же аны жүрө албай калтырган оюнчу жеңет. Бирден таш калса же 32 жүрүш бою алуу болбосо, же абал үч жолу кайталанса, оюн тең бүтөт.'
      ]
    },
    ru: {
      sayfaBasligi: 'Турецкие шашки', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Турецкие шашки', altBaslik: 'Против компьютера, вдвоём на одном устройстве или онлайн с живым соперником. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', renk: 'Цвет', beyaz: 'Белые', siyah: 'Красные',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2', tas: 'шашек',
      siraSende: 'Ваш ход: выберите шашку и поле, куда её поставить.', siraOyuncu: 'Ходит {ad}.',
      almaZorunlu: 'Взятие обязательно: играется ход, берущий больше всего шашек.', devam: 'Продолжайте взятие: нажмите следующее поле.',
      dusunuyor: 'Компьютер думает...', kazandi: 'Победа: {ad}!', kapali: 'Победа: {ad}, у соперника нет ходов.',
      birebir: 'Ничья: у каждого по одной шашке.', damaHamle: 'Ничья: 32 хода без взятия.', tekrar: 'Ничья: позиция повторилась три раза.', beraberlik: 'Ничья.',
      kural: [
        'У каждого игрока 16 шашек во втором и третьем рядах. Первыми ходят белые.',
        'Шашка ходит на одно поле вперёд или в сторону, назад нельзя. Ходы делаются по прямым, не по диагонали.',
        'Если за шашкой соперника пустое поле, её можно перепрыгнуть и взять. Взятие обязательно, и нужно выбрать ход, берущий больше всего шашек. Взятые шашки снимаются сразу.',
        'Шашка, дошедшая до последнего ряда, становится дамкой. Дамка ходит на любое расстояние по прямой и бьёт издалека, но во время взятия не может развернуться назад.',
        'Побеждает тот, кто взял все шашки соперника или лишил его ходов. Если осталось по одной шашке, 32 хода прошли без взятия или позиция повторилась трижды, это ничья.'
      ]
    },
    tr: {
      sayfaBasligi: 'Türk daması', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Türk daması', altBaslik: 'Bilgisayara karşı, aynı cihazda iki kişi ya da çevrim içi gerçek bir rakiple. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', renk: 'Renk', beyaz: 'Beyaz', siyah: 'Kırmızı',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu', tas: 'taş',
      siraSende: 'Sıra sende: bir taş seç, sonra gideceği kareye dokun.', siraOyuncu: 'Sıra {ad} oyuncusunda.',
      almaZorunlu: 'Almak zorunlu: en çok taş alan hamle oynanır.', devam: 'Almaya devam et: sıradaki kareye dokun.',
      dusunuyor: 'Bilgisayar düşünüyor...', kazandi: '{ad} kazandı!', kapali: '{ad} kazandı: rakibin oynayacak hamlesi kalmadı.',
      birebir: 'Berabere: iki tarafta da birer taş kaldı.', damaHamle: 'Berabere: 32 hamle boyunca taş alınmadı.', tekrar: 'Berabere: konum üç kez tekrarlandı.', beraberlik: 'Berabere.',
      kural: [
        'Her oyuncunun 16 taşı vardır, ikinci ve üçüncü sıraya dizilir. İlk hamleyi beyaz yapar.',
        'Taş bir kare ileri ya da yana gider, geri gidemez. Hamleler çapraz değil düz çizgiler üzerinde yapılır.',
        'Rakip taşın arkasındaki kare boşsa taşın üstünden atlayıp onu alırsın. Almak zorunludur ve en çok taş alan hamle seçilmelidir. Alınan taşlar hemen tahtadan kalkar.',
        'Son sıraya ulaşan taş dama olur. Dama düz çizgide istediği kadar gider ve uzaktan alır; ama bir alma sırasında geri dönemez.',
        'Rakibin bütün taşlarını alan ya da onu hamlesiz bırakan kazanır. Birer taş kalırsa, 32 hamle boyunca alma olmazsa ya da konum üç kez tekrarlanırsa oyun berabere biter.'
      ]
    },
    en: {
      sayfaBasligi: 'Turkish draughts', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Turkish draughts', altBaslik: 'Against the computer, two players on one device, or online against a real opponent. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', renk: 'Colour', beyaz: 'White', siyah: 'Red',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2', tas: 'pieces',
      siraSende: 'Your move: pick a piece, then tap the square it goes to.', siraOyuncu: '{ad} to move.',
      almaZorunlu: 'Capturing is compulsory: the move that takes the most pieces must be played.', devam: 'Keep capturing: tap the next square.',
      dusunuyor: 'The computer is thinking...', kazandi: '{ad} wins!', kapali: '{ad} wins: the opponent has no moves left.',
      birebir: 'Draw: one piece each.', damaHamle: 'Draw: 32 moves without a capture.', tekrar: 'Draw: the position was repeated three times.', beraberlik: 'Draw.',
      kural: [
        'Each player has 16 pieces on the second and third rows. White moves first.',
        'A man moves one square forward or sideways, never backwards. Moves are along straight lines, not diagonals.',
        'If the square behind an enemy piece is empty, jump over it to capture it. Capturing is compulsory, and you must choose the move that takes the most pieces. Captured pieces are removed at once.',
        'A man that reaches the last row becomes a king. A king moves any distance in a straight line and captures from afar, but cannot turn back during a capture.',
        'You win by capturing all enemy pieces or leaving the opponent without a move. One piece each, 32 moves without a capture, or the same position three times is a draw.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, yol = [], gecmis = [], oyunNo = 0, mesgul = false, gonderildi = false;
  var skor = [0, 0], insanKoltuk = 0;

  function mod() { return $('mod').value; }
  function cevrimici() { return mod() === 'cevrimici'; }
  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  // Alt taraftaki koltuk
  function ben() {
    if (cevrimici()) { var s = cv.son; return s && typeof s.koltuk === 'number' ? s.koltuk : 0; }
    if (mod() === 'ai') return insanKoltuk;
    return 0;
  }
  function koltukRengi(p) { return p === (d.beyaz || 0) ? 1 : -1; }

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
  function uyanlar() {
    if (!insanSirasi()) return [];
    return K.hamleler(d).filter(function (h) {
      for (var i = 0; i < yol.length; i++) if (h.yol[i] !== yol[i]) return false;
      return true;
    });
  }

  function kareTikla(k) {
    var u = uyanlar();
    if (!u.length && yol.length) { yol = []; u = uyanlar(); }
    // Sıradaki adım mı?
    if (yol.length) {
      var sonraki = u.filter(function (h) { return h.yol.length > yol.length && h.yol[yol.length] === k; });
      if (sonraki.length) {
        yol.push(k);
        var tam = sonraki.filter(function (h) { return h.yol.length === yol.length; });
        if (tam.length && sonraki.length === tam.length) { oyna(tam[0]); return; }
        ciz(); return;
      }
    }
    // Yeni taş seçimi (alma ortasında taş değiştirilemez)
    if (yol.length > 1) return;
    var tumu = K.hamleler(d);
    if (tumu.some(function (h) { return h.yol[0] === k; })) yol = [k];
    else yol = [];
    ciz();
  }

  function oyna(h) {
    yol = [];
    if (cevrimici()) {
      var s = cv.son;
      gonderildi = true;
      cv.gonder({ tip: 'hamle', i: h.yol, hamleNo: s.hamleNo });
      d = K.kopya(d); K.oyna(d, h.yol);
      ciz();
      return;
    }
    gecmis.push(K.kopya(d));
    K.oyna(d, h.yol);
    oyunSonu();
    ciz();
    bilgisayarSirasi();
  }

  function oyunSonu() {
    if (!d.bitti) return;
    if (d.kazanan === 0 || d.kazanan === 1) skor[d.kazanan]++;
  }

  function geriAl() {
    if (!gecmis.length || cevrimici()) return;
    oyunNo++; mesgul = false; yol = [];
    if (d.bitti && (d.kazanan === 0 || d.kazanan === 1)) skor[d.kazanan]--;
    d = gecmis.pop();
    if (mod() === 'ai') while (gecmis.length && d.sira !== insanKoltuk) d = gecmis.pop();
    ciz();
    bilgisayarSirasi();
  }

  /* ---------- Bilgisayar rakip ---------- */
  var SEVIYE = { 1: { sure: 60, derin: 2, gurultu: 90 }, 2: { sure: 350, derin: 30, gurultu: 12 }, 3: { sure: 1100, derin: 30, gurultu: 0 } };
  var bitis = 0, dugum = 0, zamanDoldu = false;

  // Yalnız tahta ve sıra ile çalışan hızlı uygulama (beraberlik kuralları aramada yok sayılır)
  function sonraki(s, h) {
    var b = s.b.slice(), f = h.yol[0], t = h.yol[h.yol.length - 1], x = b[f];
    b[f] = 0;
    for (var i = 0; i < h.al.length; i++) b[h.al[i]] = 0;
    if (x === 1 && t < 8) x = 2;
    if (x === -1 && t >= 56) x = -2;
    b[t] = x;
    return { b: b, sira: 1 - s.sira, beyaz: s.beyaz };
  }

  function degerle(s) {
    // Beyaz açısından puan, sonra sıradaki tarafa çevrilir
    var p = 0, b = s.b, beyazSay = 0, siyahSay = 0;
    for (var i = 0; i < 64; i++) {
      var x = b[i];
      if (!x) continue;
      var r = i >> 3, c = i & 7, merkez = (c === 0 || c === 7) ? -4 : 0;
      if (x === 1) { beyazSay++; p += 100 + (6 - r) * (r <= 2 ? 9 : 5) + merkez; }
      else if (x === -1) { siyahSay++; p -= 100 + (r - 1) * (r >= 5 ? 9 : 5) + merkez; }
      else if (x === 2) { beyazSay++; p += 330; }
      else { siyahSay++; p -= 330; }
    }
    // Önde olan taraf taş değişimini sever
    if (beyazSay !== siyahSay) p += (beyazSay - siyahSay) * (40 - Math.min(beyazSay + siyahSay, 32));
    return K.renk(s) === 1 ? p : -p;
  }

  function ara(s, derin, alfa, beta, ply) {
    if ((++dugum & 1023) === 0 && Date.now() > bitis) zamanDoldu = true;
    if (zamanDoldu) return 0;
    var l = K.hamleler(s);
    if (!l.length) return -100000 + ply;
    var alma = l[0].al.length > 0;
    if (derin <= 0 && !(alma && derin > -8)) return degerle(s);
    // Almalar önce, sonra terfiye yakın hamleler
    if (!alma && l.length > 1) l.sort(function (a, b) { return siralaPuan(s, b) - siralaPuan(s, a); });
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
  function siralaPuan(s, h) {
    var t = h.yol[h.yol.length - 1], x = s.b[h.yol[0]];
    if (Math.abs(x) === 2) return 0;
    var r = t >> 3;
    return x > 0 ? 7 - r : r;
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
      puanlar = yeni;
      // Bir sonraki derinlikte en iyi hamle önce aransın
      var sira = l.map(function (h, j) { return { h: h, p: puanlar[j] }; }).sort(function (a, b) { return b.p - a.p; });
      l = sira.map(function (x) { return x.h; }); puanlar = sira.map(function (x) { return x.p; });
      enIyi = l[0];
      if (Math.abs(puanlar[0]) > 90000) break;
      if (Date.now() > bitis) break;
    }
    if (ay.gurultu) {
      var en = -Infinity, sec = null;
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
      var h = enIyiHamle({ b: d.b, sira: d.sira, beyaz: d.beyaz }, parseInt($('seviye').value, 10));
      setTimeout(function () {
        if (no !== oyunNo) return;
        mesgul = false;
        gecmis.push(K.kopya(d));
        K.oyna(d, h.yol);
        oyunSonu();
        ciz();
      }, 120);
    }, 260);
  }

  /* ---------- Çizim ---------- */
  function ciz() {
    if (!d) return;
    var v = ben(), o = 1 - v, cevir = koltukRengi(v) === -1;
    var u = uyanlar(), kaynak = {}, hedef = {}, yolda = {};
    if (!yol.length) u.forEach(function (h) { kaynak[h.yol[0]] = 1; });
    else {
      kaynak[yol[0]] = 1;
      u.forEach(function (h) { if (h.yol.length > yol.length) hedef[h.yol[yol.length]] = 1; });
      yol.forEach(function (k) { yolda[k] = 1; });
    }
    // Seçili taşın gösterimi: yol ortasında taş son karede görünür
    var b = d.b.slice();
    if (yol.length > 1) {
      var x = b[yol[0]]; b[yol[0]] = 0; b[yol[yol.length - 1]] = x;
    }
    var son = {}, alinan = {};
    if (d.son && !yol.length) { d.son.yol.forEach(function (k) { son[k] = 1; }); d.son.al.forEach(function (k) { alinan[k] = 1; }); }
    var h = '';
    for (var g = 0; g < 64; g++) {
      var k = cevir ? 63 - g : g, r = k >> 3, c = k & 7, x2 = b[k];
      var sinif = 'dm-kare' + ((r + c) % 2 ? ' k1' : '') + (son[k] ? ' son' : '') + (alinan[k] && !x2 ? ' alindi' : '') +
        (kaynak[k] && !yol.length ? ' kaynak' : '') + (yol.length && k === yol[yol.length - 1] ? ' secili' : '') +
        (hedef[k] ? ' hedef' : '') + (yolda[k] && k !== yol[yol.length - 1] ? ' yolda' : '');
      var ic = '';
      if (x2) ic = '<i class="dm-tas r' + (x2 > 0 ? 1 : -1) + (Math.abs(x2) === 2 ? ' dama' : '') + '"></i>';
      if ((g & 7) === 7) ic += '<span class="dm-no sut">' + (8 - r) + '</span>';
      if (g >= 56) ic += '<span class="dm-no sat">' + 'abcdefgh'[c] + '</span>';
      h += '<div class="' + sinif + '" data-k="' + k + '">' + ic + '</div>';
    }
    $('tahta').innerHTML = h;

    $('adUst').textContent = oyuncuAdi(o); $('adAlt').textContent = oyuncuAdi(v);
    $('renkUst').className = 'dm-renk r' + koltukRengi(o); $('renkAlt').className = 'dm-renk r' + koltukRengi(v);
    var say = [0, 0];
    for (var i = 0; i < 64; i++) if (d.b[i]) say[(d.b[i] > 0) === (koltukRengi(0) === 1) ? 0 : 1]++;
    $('sayUst').textContent = say[o] + ' ' + O.t('tas'); $('sayAlt').textContent = say[v] + ' ' + O.t('tas');
    var sk = cevrimici() && cv.son && cv.son.skor ? cv.son.skor : skor;
    $('skorUst').textContent = sk[o]; $('skorAlt').textContent = sk[v];
    var aktif = d.bitti ? -1 : d.sira;
    $('siraUst').className = 'tk-sira' + (aktif === o ? ' aktif' : '');
    $('siraAlt').className = 'tk-sira' + (aktif === v ? ' aktif' : '');
    $('geriAl').style.display = cevrimici() ? 'none' : '';
    $('geriAl').disabled = !gecmis.length || mesgul;
    $('durum').textContent = durumMetni();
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
      if (d.kazanan === -1) return O.t(d.neden === 'birebir' || d.neden === 'damaHamle' || d.neden === 'tekrar' ? d.neden : 'beraberlik');
      return bicim(O.t(d.neden === 'kapali' ? 'kapali' : 'kazandi'), { ad: oyuncuAdi(d.kazanan) });
    }
    if (mod() === 'ai' && d.sira !== insanKoltuk) return O.t('dusunuyor');
    if (cevrimici() && d.sira !== ben()) return bicim(O.t('cvSiraRakipte'), { ad: oyuncuAdi(d.sira) });
    if (yol.length > 1) return O.t('devam');
    var l = K.hamleler(d), on = l.length && l[0].al.length ? O.t('almaZorunlu') + ' ' : '';
    if (mod() === 'iki') return on + bicim(O.t('siraOyuncu'), { ad: oyuncuAdi(d.sira) });
    return on + O.t('siraSende');
  }

  /* ---------- Etkileşim ---------- */
  $('tahta').addEventListener('click', function (e) {
    if (!insanSirasi()) return;
    var el = e.target.closest('[data-k]');
    if (!el) return;
    kareTikla(parseInt(el.getAttribute('data-k'), 10));
  });
  $('geriAl').addEventListener('click', geriAl);
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Escape') { yol = []; ciz(); }
    if ((e.key === 'Backspace' || e.key === 'z') && !$('geriAl').disabled) geriAl();
  });

  /* ---------- Oyun yönetimi ---------- */
  function yeniOyun() {
    oyunNo++; mesgul = false; gonderildi = false; yol = []; gecmis = [];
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
    gonderildi = false; yol = [];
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
  cv.kur({ oyun: 'dama', O: O, panel: $('cevrimici'), mesaj: cvMesaj, beraberlik: true });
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

  window.DamaOyun = { enIyiHamle: enIyiHamle, degerle: degerle };
})();
