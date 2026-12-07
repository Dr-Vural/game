/* Тогуз коргоол: kurallar, yapay rakip ve arayüz */
(function () {
  'use strict';

  var CUKUR = 9;
  var TOPLAM = 162;
  var KAZANMA = 82;

  var METIN = {
    ky: {
      sayfaBasligi: 'Тогуз коргоол', anaSayfa: 'Башкы бет', turkDunyasi: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Тогуз коргоол', altBaslik: 'Кыргыз элинин салттуу акыл оюну. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', kazan: 'Казан', tuz: 'туз',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу',
      siraSende: 'Сиздин кезегиңиз: өз уяларыңыздын бирин тандаңыз.',
      siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...',
      kazandi: '{ad} жеңди! {a} : {b}', berabere: 'Тең чыкты: 81 : 81',
      tuzOldu: '{ad} туз алды!', kural: [
        'Ар бир оюнчунун 9 уясы бар, ар бир уяда 9 коргоол турат. Бардыгы 162 коргоол.',
        'Жүрүш: өз уяңыздан бирин тандайсыз. Андагы бардык коргоолдорду алып, биринчисин ошол эле уяга, калганын саат жебесине каршы бирден кийинки уяларга таштайсыз. Уяда бир гана коргоол болсо, ал кийинки уяга өтөт.',
        'Акыркы коргоол каршылаштын уясына түшүп, андагы сан жуп болуп калса, ал уядагы бардык коргоолдор сиздин казаныңызга өтөт.',
        'Акыркы коргоол каршылаштын уясына түшүп, сан 3 болсо, ал уя сиздин тузуңуз болот. Ар бир оюнчу бир гана туз ала алат; 9-уя туз боло албайт; каршылаштын тузу менен бир катардагы уя да туз боло албайт. Тузга түшкөн ар бир коргоол анын ээсинин казанына барат.',
        '82 же андан көп коргоол чогулткан оюнчу жеңет. 81 : 81 болсо, тең чыгат. Жүрүшкө коргоол калбаса, оюн бүтөт жана каршылаш өз тарабындагы коргоолдорду алат.'
      ]
    },
    ru: {
      sayfaBasligi: 'Тогуз коргоол', anaSayfa: 'Главная', turkDunyasi: 'Игры тюркского мира',
      baslik: 'Тогуз коргоол', altBaslik: 'Традиционная кыргызская логическая игра. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный',
      yeniOyun: 'Новая игра', kurallar: 'Правила', kazan: 'Казан', tuz: 'туз',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2',
      siraSende: 'Ваш ход: выберите одну из своих лунок.',
      siraOyuncu: 'Ходит {ad}.', dusunuyor: 'Компьютер думает...',
      kazandi: 'Победа: {ad}! {a} : {b}', berabere: 'Ничья: 81 : 81',
      tuzOldu: '{ad} получает туз!', kural: [
        'У каждого игрока 9 лунок, в каждой по 9 коргоолов. Всего 162 коргоола.',
        'Ход: выберите свою лунку. Возьмите все коргоолы, первый положите обратно в ту же лунку, остальные по одному в следующие лунки против часовой стрелки. Если в лунке один коргоол, он переходит в следующую лунку.',
        'Если последний коргоол попал в лунку соперника и число в ней стало чётным, все коргоолы из этой лунки идут в ваш казан.',
        'Если последний коргоол попал в лунку соперника и там стало 3, лунка становится вашим тузом. У каждого игрока только один туз; 9-я лунка не может стать тузом; лунка напротив туза соперника тоже. Всё, что попадает в туз, идёт в казан его владельца.',
        'Побеждает тот, кто собрал 82 и более. При 81 : 81 ничья. Если ходить нечем, игра заканчивается и соперник забирает коргоолы со своей стороны.'
      ]
    },
    tr: {
      sayfaBasligi: 'Toguz Korgool', anaSayfa: 'Ana sayfa', turkDunyasi: 'Türk Dünyası Oyunları',
      baslik: 'Toguz Korgool', altBaslik: 'Kırgızların geleneksel akıl oyunu. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', kazan: 'Kazan', tuz: 'tuz',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu',
      siraSende: 'Sıra sende: kendi çukurlarından birini seç.',
      siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...',
      kazandi: '{ad} kazandı! {a} : {b}', berabere: 'Berabere: 81 : 81',
      tuzOldu: '{ad} tuz aldı!', kural: [
        'Her oyuncunun 9 çukuru, her çukurda 9 taş (korgool) vardır. Toplam 162 taş.',
        'Hamle: kendi çukurlarından birini seçersin. İçindeki bütün taşları alır, ilkini aynı çukura, kalanları saat yönünün tersine birer birer sonraki çukurlara bırakırsın. Çukurda tek taş varsa o taş bir sonraki çukura geçer.',
        'Son taş rakibin çukuruna düşer ve oradaki sayı çift olursa, o çukurdaki bütün taşlar senin kazanına geçer.',
        'Son taş rakibin çukuruna düşer ve sayı 3 olursa, o çukur senin tuzun olur. Her oyuncu yalnız bir tuz alabilir; 9. çukur tuz olamaz; rakibin tuzunun karşısındaki çukur da olamaz. Tuza düşen her taş sahibinin kazanına gider.',
        '82 ya da daha fazla taş toplayan kazanır. 81 : 81 beraberliktir. Hamle yapacak taş kalmazsa oyun biter, rakip kendi tarafındaki taşları alır.'
      ]
    },
    en: {
      sayfaBasligi: 'Toguz Korgool', anaSayfa: 'Home', turkDunyasi: 'Games of the Turkic World',
      baslik: 'Toguz Korgool', altBaslik: 'The traditional Kyrgyz strategy game. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard',
      yeniOyun: 'New game', kurallar: 'Rules', kazan: 'Kazan', tuz: 'tuz',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2',
      siraSende: 'Your move: pick one of your holes.',
      siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...',
      kazandi: '{ad} wins! {a} : {b}', berabere: 'Draw: 81 : 81',
      tuzOldu: '{ad} takes a tuz!', kural: [
        'Each player has 9 holes with 9 stones (korgool) in each, 162 stones in total.',
        'A move: pick one of your holes. Take all its stones, put the first one back into the same hole and the rest one by one into the following holes, counterclockwise. If the hole holds a single stone, it moves to the next hole.',
        'If the last stone lands in an opponent\'s hole and makes its count even, all stones in that hole go to your kazan.',
        'If the last stone lands in an opponent\'s hole and makes it exactly 3, that hole becomes your tuz. Each player may own only one tuz; the 9th hole cannot become a tuz, nor can the hole opposite the opponent\'s tuz. Every stone that falls into a tuz goes to its owner\'s kazan.',
        'The first to collect 82 or more wins; 81 : 81 is a draw. If a player has no stones to move, the game ends and the opponent takes the stones on their own side.'
      ]
    }
  };

  /* ---------- Kurallar (saf durum işlemleri) ---------- */

  function baslangic() {
    var c = [];
    for (var i = 0; i < CUKUR * 2; i++) c.push(9);
    return { c: c, k: [0, 0], tuz: [-1, -1], sira: 0, bitti: false };
  }

  function kopya(d) {
    return { c: d.c.slice(), k: d.k.slice(), tuz: d.tuz.slice(), sira: d.sira, bitti: d.bitti };
  }

  function sahibi(i) { return i < CUKUR ? 0 : 1; }

  function yasalHamleler(d) {
    var h = [], bas = d.sira * CUKUR;
    for (var i = bas; i < bas + CUKUR; i++) if (d.c[i] > 0) h.push(i);
    return h;
  }

  // Taşı bırak; tuza düşerse sahibinin kazanına gider
  function birak(d, pos, kayit) {
    if (d.tuz[0] === pos) d.k[0]++;
    else if (d.tuz[1] === pos) d.k[1]++;
    else d.c[pos]++;
    if (kayit) kayit.push(pos);
  }

  // Hamleyi uygular; olay bilgisi döndürür
  function oyna(d, i, kayit) {
    var p = d.sira, rakip = 1 - p;
    var n = d.c[i], pos;
    d.c[i] = 0;
    if (n === 1) {
      pos = (i + 1) % (CUKUR * 2);
      birak(d, pos, kayit);
    } else {
      pos = i;
      for (var s = 0; s < n; s++) {
        if (s > 0) pos = (pos + 1) % (CUKUR * 2);
        birak(d, pos, kayit);
      }
    }
    var olay = { son: pos, alinan: 0, tuz: false };
    if (sahibi(pos) === rakip && d.tuz[0] !== pos && d.tuz[1] !== pos) {
      var adet = d.c[pos];
      if (adet % 2 === 0) {
        d.k[p] += adet; d.c[pos] = 0; olay.alinan = adet;
      } else if (adet === 3 && d.tuz[p] === -1) {
        var yerel = pos % CUKUR;
        var rakipTuzYerel = d.tuz[rakip] === -1 ? -1 : d.tuz[rakip] % CUKUR;
        if (yerel !== CUKUR - 1 && yerel !== rakipTuzYerel) {
          d.tuz[p] = pos; d.k[p] += 3; d.c[pos] = 0; olay.alinan = 3; olay.tuz = true;
        }
      }
    }
    d.sira = rakip;
    bitisKontrol(d);
    return olay;
  }

  function bitisKontrol(d) {
    if (d.k[0] >= KAZANMA || d.k[1] >= KAZANMA || (d.k[0] === 81 && d.k[1] === 81)) {
      d.bitti = true; return;
    }
    if (yasalHamleler(d).length === 0) {
      // Sırası gelen oynayamıyor: rakip kendi tarafındaki taşları alır
      var diger = 1 - d.sira, bas = diger * CUKUR;
      for (var i = bas; i < bas + CUKUR; i++) { d.k[diger] += d.c[i]; d.c[i] = 0; }
      d.bitti = true;
    }
  }

  /* ---------- Yapay rakip: alfa-beta budamalı negamax ---------- */

  function degerlendir(d, p) {
    var r = 1 - p;
    if (d.bitti) {
      if (d.k[p] > d.k[r]) return 10000 + d.k[p];
      if (d.k[p] < d.k[r]) return -10000 - d.k[r];
      return 0;
    }
    var puan = (d.k[p] - d.k[r]) * 10;
    if (d.tuz[p] !== -1) puan += 40 + (CUKUR - 1 - d.tuz[p] % CUKUR) * 3;
    if (d.tuz[r] !== -1) puan -= 40 + (CUKUR - 1 - d.tuz[r] % CUKUR) * 3;
    // Kendi tarafında taş tutmak hareket serbestliği sağlar
    var benim = 0, onun = 0;
    for (var i = 0; i < CUKUR; i++) { benim += d.c[p * CUKUR + i]; onun += d.c[r * CUKUR + i]; }
    puan += (benim - onun) * 0.5;
    return puan;
  }

  function negamax(d, derinlik, alfa, beta) {
    if (derinlik === 0 || d.bitti) return degerlendir(d, d.sira);
    var hamleler = yasalHamleler(d), en = -Infinity;
    for (var j = 0; j < hamleler.length; j++) {
      var y = kopya(d);
      oyna(y, hamleler[j]);
      var v = -negamax(y, derinlik - 1, -beta, -alfa);
      if (v > en) en = v;
      if (en > alfa) alfa = en;
      if (alfa >= beta) break;
    }
    return en;
  }

  function enIyiHamle(d, seviye) {
    var derinlik = seviye === 1 ? 1 : (seviye === 2 ? 4 : 8);
    var hamleler = yasalHamleler(d), sonuc = [];
    for (var j = 0; j < hamleler.length; j++) {
      var y = kopya(d);
      oyna(y, hamleler[j]);
      sonuc.push({ h: hamleler[j], v: -negamax(y, derinlik - 1, -Infinity, Infinity) });
    }
    sonuc.sort(function (a, b) { return b.v - a.v; });
    // Kolay seviyede ara sıra en iyi olmayan hamleyi seç
    if (seviye === 1 && sonuc.length > 1 && Math.random() < 0.45) {
      return sonuc[1 + Math.floor(Math.random() * Math.min(3, sonuc.length - 1))].h;
    }
    var esit = sonuc.filter(function (s) { return s.v === sonuc[0].v; });
    return esit[Math.floor(Math.random() * esit.length)].h;
  }

  /* ---------- Arayüz ---------- */

  var O = window.Ortak;
  var durum = baslangic();
  var gorunen = kopya(durum);
  var mesgul = false;
  var sonHamle = -1, sonDusen = -1;
  var mesaj = '';
  var oyunNo = 0;

  var $ = function (id) { return document.getElementById(id); };

  function mod() { return $('mod').value; }
  var cv = window.Cevrimici;
  var gonderildi = false;
  function cevrimici() { return mod() === 'cevrimici'; }
  // Sunucu durumunu kendi bakış açımıza çevir: biz her zaman alttaki (0) oyuncuyuz
  function gorus(d, koltuk) {
    if (!koltuk) return kopya(d);
    var c = [];
    for (var i = 0; i < 18; i++) c.push(d.c[(i + 9) % 18]);
    var tuz = [d.tuz[1], d.tuz[0]].map(function (t) { return t === -1 ? -1 : (t + 9) % 18; });
    return { c: c, k: [d.k[1], d.k[0]], tuz: tuz, sira: 1 - d.sira, bitti: d.bitti };
  }
  function seviye() { return parseInt($('seviye').value, 10); }

  function oyuncuAdi(p) {
    if (cevrimici()) {
      var s = cv.son, o = s && s.oyuncular ? s.oyuncular[p === 0 ? s.koltuk : 1 - s.koltuk] : null;
      return o ? o.ad : (p === 0 ? O.t('sen') : '...');
    }
    if (mod() === 'ai') return p === 0 ? O.t('sen') : O.t('bilgisayar');
    return p === 0 ? O.t('oyuncu1') : O.t('oyuncu2');
  }

  function avatarMetni(p) {
    if (!cevrimici()) return '';
    var s = cv.son, o = s && s.oyuncular ? s.oyuncular[p === 0 ? s.koltuk : 1 - s.koltuk] : null;
    return o ? cv.avatar(o.av) + ' ' : '';
  }

  function bicim(s, v) {
    return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; });
  }

  function taslarHtml(n, enCok) {
    var h = '', goster = Math.min(n, enCok);
    for (var i = 0; i < goster; i++) h += '<i></i>';
    return h;
  }

  function cukurHtml(i) {
    var d = gorunen, n = d.c[i];
    var tuzSahibi = d.tuz[0] === i ? 0 : (d.tuz[1] === i ? 1 : -1);
    var oynanabilir = !mesgul && !durum.bitti && sahibi(i) === durum.sira && durum.c[i] > 0 &&
      !(mod() === 'ai' && durum.sira === 1) &&
      !(cevrimici() && (gonderildi || durum.sira !== 0 || !cv.benimSiram()));
    var sinif = 'tk-cukur' + (oynanabilir ? ' oynanir' : '') + (i === sonHamle ? ' son-hamle' : '') +
      (i === sonDusen ? ' son-dusen' : '') + (tuzSahibi >= 0 ? ' tuz' : '');
    return '<button class="' + sinif + '" data-i="' + i + '"' + (oynanabilir ? '' : ' tabindex="-1"') +
      ' aria-label="' + (i % CUKUR + 1) + ': ' + n + '">' +
      '<span class="tk-no">' + (i % CUKUR + 1) + '</span>' +
      (tuzSahibi >= 0 ? '<span class="tk-tuz-isaret">✕</span>' :
        '<span class="tk-taslar">' + taslarHtml(n, 30) + '</span>') +
      '<b class="tk-sayi">' + (tuzSahibi >= 0 ? O.t('tuz') : n) + '</b></button>';
  }

  function ciz() {
    var ust = '', alt = '';
    for (var i = CUKUR * 2 - 1; i >= CUKUR; i--) ust += cukurHtml(i);
    for (var j = 0; j < CUKUR; j++) alt += cukurHtml(j);
    $('ustSira').innerHTML = ust;
    $('altSira').innerHTML = alt;
    for (var p = 0; p < 2; p++) {
      var kz = $('kazan' + p);
      kz.querySelector('.tk-kazan-sayi').textContent = gorunen.k[p];
      kz.querySelector('.tk-kazan-taslar').innerHTML = taslarHtml(gorunen.k[p], 82);
    }
    $('adUst').textContent = avatarMetni(1) + oyuncuAdi(1);
    $('adAlt').textContent = avatarMetni(0) + oyuncuAdi(0);
    var aktif = durum.bitti ? -1 : durum.sira;
    $('siraUst').className = 'tk-sira' + (aktif === 1 ? ' aktif' : '');
    $('siraAlt').className = 'tk-sira' + (aktif === 0 ? ' aktif' : '');
    $('durum').textContent = mesaj || durumMetni();
  }

  function durumMetni() {
    if (cevrimici()) {
      var s = cv.son;
      if (!s || !s.durum) return '';
      if (s.sonuc && s.sonuc.neden === 'teslim') {
        return bicim(O.t('cvTeslimOldu'), { ad: oyuncuAdi(s.sonuc.kazanan === s.koltuk ? 1 : 0) });
      }
      if (!durum.bitti) return durum.sira === 0 ? O.t('siraSende') : bicim(O.t('cvSiraRakipte'), { ad: oyuncuAdi(1) });
    }
    if (durum.bitti) {
      if (durum.k[0] === durum.k[1]) return O.t('berabere');
      var g = durum.k[0] > durum.k[1] ? 0 : 1;
      return bicim(O.t('kazandi'), { ad: oyuncuAdi(g), a: durum.k[g], b: durum.k[1 - g] });
    }
    if (mod() === 'ai') return durum.sira === 0 ? O.t('siraSende') : O.t('dusunuyor');
    return bicim(O.t('siraOyuncu'), { ad: oyuncuAdi(durum.sira) });
  }

  function hamleYap(i, bitince) {
    if (mesgul || durum.bitti) return;
    mesgul = true;
    var buOyun = oyunNo;
    var kayit = [];
    var oynayan = durum.sira;
    var once = kopya(durum);
    var olay = oyna(durum, i, kayit);
    // Animasyon: taşları tek tek bırak
    gorunen = once;
    gorunen.c[i] = 0;
    sonHamle = i; sonDusen = -1; mesaj = '';
    var adim = 0;
    var hiz = kayit.length > 20 ? 45 : 110;
    function sonraki() {
      if (buOyun !== oyunNo) return;
      if (adim < kayit.length) {
        birak(gorunen, kayit[adim], null);
        sonDusen = kayit[adim];
        adim++;
        ciz();
        setTimeout(sonraki, hiz);
        return;
      }
      setTimeout(function () {
        if (buOyun !== oyunNo) return;
        gorunen = kopya(durum);
        if (olay.tuz) mesaj = bicim(O.t('tuzOldu'), { ad: oyuncuAdi(oynayan) });
        mesgul = false;
        ciz();
        if (olay.tuz) setTimeout(function () { if (buOyun === oyunNo) { mesaj = ''; ciz(); } }, 1600);
        if (bitince) bitince();
        siraKontrol();
      }, olay.alinan ? 280 : 60);
    }
    ciz();
    setTimeout(sonraki, hiz);
  }

  function siraKontrol() {
    if (durum.bitti || mod() !== 'ai' || durum.sira !== 1) return;
    var buOyun = oyunNo;
    mesgul = true; ciz();
    setTimeout(function () {
      if (buOyun !== oyunNo) return;
      var h = enIyiHamle(durum, seviye());
      mesgul = false;
      hamleYap(h);
    }, 450);
  }

  function yeniOyun() {
    oyunNo++;
    durum = baslangic();
    gorunen = kopya(durum);
    mesgul = false; sonHamle = -1; sonDusen = -1; mesaj = '';
    $('seviyeKutu').style.display = mod() === 'ai' ? '' : 'none';
    $('cevrimici').hidden = !cevrimici();
    $('yeni').style.display = cevrimici() ? 'none' : '';
    if (cevrimici() && !cv.aktif) cv.ciz();
    if (!cevrimici() && cv.aktif) cv.ayril();
    ciz();
  }

  // Sunucudan gelen oda mesajı
  function cvMesaj(m, once) {
    gonderildi = false;
    if (!m) { if (cevrimici()) { oyunNo++; durum = baslangic(); gorunen = kopya(durum); mesgul = false; sonHamle = sonDusen = -1; ciz(); } return; }
    if (!m.durum) { ciz(); return; }
    var hedef = gorus(m.durum, m.koltuk);
    if (m.tip === 'hamle' && once && once.durum && once.hamleNo === m.hamleNo - 1 && !mesgul) {
      oyunNo++;
      durum = gorus(once.durum, m.koltuk);
      gorunen = kopya(durum);
      hamleYap((m.i + 9 * m.koltuk) % 18, function () { durum = hedef; gorunen = kopya(durum); ciz(); });
      return;
    }
    if (mesgul) return; // animasyon bitince zaten eşitlenecek
    oyunNo++;
    durum = hedef; gorunen = kopya(durum);
    if (m.yeniOyun) { sonHamle = -1; sonDusen = -1; }
    ciz();
  }

  function kurallariCiz() {
    var k = O.t('kural'), h = '';
    for (var i = 0; i < k.length; i++) h += '<p>' + k[i] + '</p>';
    $('kuralMetni').innerHTML = h;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.tk-cukur.oynanir');
    if (!b) return;
    var i = parseInt(b.getAttribute('data-i'), 10);
    if (cevrimici()) {
      var s = cv.son;
      gonderildi = true; ciz();
      cv.gonder({ tip: 'hamle', i: (i + 9 * s.koltuk) % 18, hamleNo: s.hamleNo });
      return;
    }
    hamleYap(i);
  });
  $('yeni').addEventListener('click', yeniOyun);
  $('mod').addEventListener('change', yeniOyun);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar');
    k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  cv.metinEkle(METIN);
  cv.kur({ oyun: 'toguz', O: O, panel: $('cevrimici'), mesaj: cvMesaj });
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

  // Test için dışarı açılan kural çekirdeği
  window.ToguzKural = { baslangic: baslangic, oyna: oyna, yasalHamleler: yasalHamleler, enIyiHamle: enIyiHamle, kopya: kopya };
})();
