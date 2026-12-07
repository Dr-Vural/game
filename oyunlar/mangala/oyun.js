/* Mangala: kurallar, yapay rakip ve arayüz */
(function () {
  'use strict';

  // 0-5: alttaki oyuncunun kuyuları, 6: onun hazinesi; 7-12: üstteki oyuncunun kuyuları, 13: onun hazinesi
  var HAZINE = [6, 13];
  var TOPLAM = 48;

  var METIN = {
    ky: {
      sayfaBasligi: 'Мангала', anaSayfa: 'Башкы бет', turkDunyasi: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Мангала', altBaslik: 'Анадолунун салттуу таш оюну. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу',
      siraSende: 'Сиздин кезегиңиз: өз уяларыңыздын бирин тандаңыз.',
      siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...', tekrar: '{ad} дагы бир жолу жүрөт!',
      kazandi: '{ad} жеңди! {a} : {b}', berabere: 'Тең чыкты: 24 : 24',
      kural: [
        'Ар бир оюнчунун 6 уясы жана бир казынасы бар. Ар бир уяда 4 таш турат, бардыгы 48 таш.',
        'Жүрүш: өз уяңыздан бирин тандайсыз. Андагы бардык таштарды алып, биринчисин ошол эле уяга, калганын саат жебесине каршы бирден таштайсыз. Өз казынаңызга да таш түшөт, каршылаштыкына түшпөйт. Уяда бир гана таш болсо, ал кийинки уяга өтөт.',
        'Акыркы таш өз казынаңызга түшсө, дагы бир жолу жүрөсүз.',
        'Акыркы таш каршылаштын уясына түшүп, андагы сан жуп болсо, ал таштардын баары сиздин казынаңызга өтөт.',
        'Акыркы таш өз тарабыңыздагы бош уяга түшсө жана карама-каршы уяда таш болсо, экөөнүн тең таштары сиздин казынаңызга өтөт.',
        'Бир оюнчунун уяларындагы таштар түгөнгөндө оюн бүтөт. Таштарын биринчи бүтүргөн оюнчу каршылаштын тарабындагы бардык таштарды алат. Көп таш чогулткан жеңет.'
      ]
    },
    ru: {
      sayfaBasligi: 'Мангала', anaSayfa: 'Главная', turkDunyasi: 'Игры тюркского мира',
      baslik: 'Мангала', altBaslik: 'Традиционная анатолийская игра с камнями. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный',
      yeniOyun: 'Новая игра', kurallar: 'Правила',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2',
      siraSende: 'Ваш ход: выберите одну из своих лунок.',
      siraOyuncu: 'Ходит {ad}.', dusunuyor: 'Компьютер думает...', tekrar: '{ad} ходит ещё раз!',
      kazandi: 'Победа: {ad}! {a} : {b}', berabere: 'Ничья: 24 : 24',
      kural: [
        'У каждого игрока 6 лунок и сокровищница. В каждой лунке 4 камня, всего 48.',
        'Ход: выберите свою лунку. Возьмите все камни, первый положите обратно в ту же лунку, остальные по одному против часовой стрелки. В свою сокровищницу камень кладётся, в сокровищницу соперника нет. Если в лунке один камень, он переходит в следующую лунку.',
        'Если последний камень попал в вашу сокровищницу, вы ходите ещё раз.',
        'Если последний камень попал в лунку соперника и число в ней стало чётным, все эти камни идут в вашу сокровищницу.',
        'Если последний камень попал в пустую лунку на вашей стороне, а в лунке напротив есть камни, камни из обеих лунок идут в вашу сокровищницу.',
        'Игра заканчивается, когда у одного из игроков кончаются камни в лунках. Кто первым опустошил свою сторону, забирает все камни со стороны соперника. Побеждает тот, у кого больше камней.'
      ]
    },
    tr: {
      sayfaBasligi: 'Mangala', anaSayfa: 'Ana sayfa', turkDunyasi: 'Türk Dünyası Oyunları',
      baslik: 'Mangala', altBaslik: 'Anadolu\'nun geleneksel taş oyunu. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu',
      siraSende: 'Sıra sende: kendi kuyularından birini seç.',
      siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...', tekrar: '{ad} bir kez daha oynuyor!',
      kazandi: '{ad} kazandı! {a} : {b}', berabere: 'Berabere: 24 : 24',
      kural: [
        'Her oyuncunun 6 kuyusu ve bir hazinesi vardır. Her kuyuda 4 taş bulunur, toplam 48 taş.',
        'Hamle: kendi kuyularından birini seçersin. İçindeki bütün taşları alır, ilkini aynı kuyuya, kalanları saat yönünün tersine birer birer bırakırsın. Kendi hazinene taş bırakılır, rakibin hazinesine bırakılmaz. Kuyuda tek taş varsa o taş bir sonraki kuyuya geçer.',
        'Son taş kendi hazinene düşerse bir kez daha oynarsın.',
        'Son taş rakibin kuyusuna düşer ve oradaki sayı çift olursa, o taşların hepsi senin hazinene geçer.',
        'Son taş kendi tarafındaki boş bir kuyuya düşer ve karşısındaki kuyuda taş varsa, iki kuyudaki taşlar da senin hazinene geçer.',
        'Bir oyuncunun kuyularındaki taşlar bitince oyun biter. Taşlarını ilk bitiren oyuncu, rakibin tarafındaki bütün taşları alır. Çok taş toplayan kazanır.'
      ]
    },
    en: {
      sayfaBasligi: 'Mangala', anaSayfa: 'Home', turkDunyasi: 'Games of the Turkic World',
      baslik: 'Mangala', altBaslik: 'The traditional Anatolian stone game. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard',
      yeniOyun: 'New game', kurallar: 'Rules',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2',
      siraSende: 'Your move: pick one of your pits.',
      siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...', tekrar: '{ad} moves again!',
      kazandi: '{ad} wins! {a} : {b}', berabere: 'Draw: 24 : 24',
      kural: [
        'Each player has 6 pits and a treasury. Each pit starts with 4 stones, 48 in total.',
        'A move: pick one of your pits. Take all its stones, put the first one back into the same pit and the rest one by one counterclockwise. Stones go into your own treasury but skip the opponent\'s. If the pit holds a single stone, it moves to the next pit.',
        'If your last stone lands in your treasury, you move again.',
        'If your last stone lands in an opponent\'s pit and makes its count even, all those stones go to your treasury.',
        'If your last stone lands in an empty pit on your side and the opposite pit has stones, the stones of both pits go to your treasury.',
        'The game ends when one player\'s pits are empty. The player who empties their side first takes all the stones left on the opponent\'s side. Most stones wins.'
      ]
    }
  };

  /* ---------- Kurallar ---------- */

  function baslangic() {
    var c = [];
    for (var i = 0; i < 14; i++) c.push(i === 6 || i === 13 ? 0 : 4);
    return { c: c, sira: 0, bitti: false };
  }
  function kopya(d) { return { c: d.c.slice(), sira: d.sira, bitti: d.bitti }; }
  function kuyuMu(i) { return i !== 6 && i !== 13; }
  function sahibi(i) { return i <= 6 ? 0 : 1; }
  function karsi(i) { return 12 - i; }

  function yasalHamleler(d) {
    var h = [], bas = d.sira === 0 ? 0 : 7;
    for (var i = bas; i < bas + 6; i++) if (d.c[i] > 0) h.push(i);
    return h;
  }

  function oyna(d, i, kayit) {
    var p = d.sira, rakipHazine = HAZINE[1 - p];
    var n = d.c[i], pos = i;
    d.c[i] = 0;
    function ilerle() { do { pos = (pos + 1) % 14; } while (pos === rakipHazine); }
    if (n === 1) { ilerle(); d.c[pos]++; if (kayit) kayit.push(pos); }
    else {
      for (var s = 0; s < n; s++) {
        if (s > 0) ilerle();
        d.c[pos]++; if (kayit) kayit.push(pos);
      }
    }
    var olay = { tekrar: false, alinan: 0 };
    if (pos === HAZINE[p]) olay.tekrar = true;
    else if (kuyuMu(pos) && sahibi(pos) !== p && d.c[pos] % 2 === 0) {
      olay.alinan = d.c[pos]; d.c[HAZINE[p]] += d.c[pos]; d.c[pos] = 0;
    } else if (kuyuMu(pos) && sahibi(pos) === p && d.c[pos] === 1 && d.c[karsi(pos)] > 0) {
      olay.alinan = 1 + d.c[karsi(pos)];
      d.c[HAZINE[p]] += olay.alinan; d.c[pos] = 0; d.c[karsi(pos)] = 0;
    }
    // Bitiş: bir tarafın kuyuları boşaldıysa
    for (var q = 0; q < 2; q++) {
      var bas = q === 0 ? 0 : 7, top = 0, j;
      for (j = bas; j < bas + 6; j++) top += d.c[j];
      if (top === 0) {
        var obas = q === 0 ? 7 : 0;
        for (j = obas; j < obas + 6; j++) { d.c[HAZINE[q]] += d.c[j]; d.c[j] = 0; }
        d.bitti = true;
        break;
      }
    }
    if (!d.bitti && !olay.tekrar) d.sira = 1 - p;
    return olay;
  }

  /* ---------- Yapay rakip: alfa-beta minimaks (ek hamle sıranın kendisinde kalır) ---------- */

  function degerlendir(d, ben) {
    var fark = d.c[HAZINE[ben]] - d.c[HAZINE[1 - ben]];
    if (d.bitti) return fark > 0 ? 1000 + fark : (fark < 0 ? -1000 + fark : 0);
    var benimTaraf = 0, onunTaraf = 0, bas = ben === 0 ? 0 : 7, obas = ben === 0 ? 7 : 0;
    for (var i = 0; i < 6; i++) { benimTaraf += d.c[bas + i]; onunTaraf += d.c[obas + i]; }
    return fark * 4 + (benimTaraf - onunTaraf) * 0.25;
  }

  function minimaks(d, derinlik, alfa, beta, ben) {
    if (derinlik === 0 || d.bitti) return degerlendir(d, ben);
    var h = yasalHamleler(d), maks = d.sira === ben, en = maks ? -Infinity : Infinity;
    for (var j = 0; j < h.length; j++) {
      var y = kopya(d); oyna(y, h[j]);
      var v = minimaks(y, derinlik - 1, alfa, beta, ben);
      if (maks) { if (v > en) en = v; if (en > alfa) alfa = en; }
      else { if (v < en) en = v; if (en < beta) beta = en; }
      if (alfa >= beta) break;
    }
    return en;
  }

  function enIyiHamle(d, seviye) {
    var derinlik = seviye === 1 ? 1 : (seviye === 2 ? 4 : 9);
    var ben = d.sira, h = yasalHamleler(d), sonuc = [];
    for (var j = 0; j < h.length; j++) {
      var y = kopya(d); oyna(y, h[j]);
      sonuc.push({ h: h[j], v: minimaks(y, derinlik - 1, -Infinity, Infinity, ben) });
    }
    sonuc.sort(function (a, b) { return b.v - a.v; });
    if (seviye === 1 && sonuc.length > 1 && Math.random() < 0.45) {
      return sonuc[1 + Math.floor(Math.random() * Math.min(3, sonuc.length - 1))].h;
    }
    var esit = sonuc.filter(function (s) { return s.v === sonuc[0].v; });
    return esit[Math.floor(Math.random() * esit.length)].h;
  }

  /* ---------- Arayüz ---------- */

  var O = window.Ortak;
  var durum = baslangic(), gorunen = kopya(durum);
  var mesgul = false, sonHamle = -1, sonDusen = -1, mesaj = '', oyunNo = 0;
  var $ = function (id) { return document.getElementById(id); };
  function mod() { return $('mod').value; }
  var cv = window.Cevrimici;
  var gonderildi = false;
  function cevrimici() { return mod() === 'cevrimici'; }
  function gorus(d, koltuk) {
    if (!koltuk) return kopya(d);
    var c = [];
    for (var i = 0; i < 14; i++) c.push(d.c[(i + 7) % 14]);
    return { c: c, sira: 1 - d.sira, bitti: d.bitti };
  }
  function avatarMetni(p) {
    if (!cevrimici()) return '';
    var s = cv.son, o = s && s.oyuncular ? s.oyuncular[p === 0 ? s.koltuk : 1 - s.koltuk] : null;
    return o ? cv.avatar(o.av) + ' ' : '';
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
  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function taslar(n, enCok) {
    var h = '';
    for (var i = 0; i < Math.min(n, enCok); i++) h += '<i class="r' + (i % 4) + '"></i>';
    return h;
  }

  function kuyuHtml(i) {
    var n = gorunen.c[i];
    var oynanabilir = !mesgul && !durum.bitti && sahibi(i) === durum.sira && durum.c[i] > 0 &&
      !(mod() === 'ai' && durum.sira === 1) &&
      !(cevrimici() && (gonderildi || durum.sira !== 0 || !cv.benimSiram()));
    var sinif = 'mg-kuyu' + (oynanabilir ? ' oynanir' : '') + (i === sonHamle ? ' son-hamle' : '') + (i === sonDusen ? ' son-dusen' : '');
    return '<button class="' + sinif + '" data-i="' + i + '"' + (oynanabilir ? '' : ' tabindex="-1"') +
      ' aria-label="' + n + '"><span class="mg-taslar">' + taslar(n, 24) + '</span><b>' + n + '</b></button>';
  }

  function ciz() {
    var ust = '', alt = '', i;
    for (i = 12; i >= 7; i--) ust += kuyuHtml(i);
    for (i = 0; i <= 5; i++) alt += kuyuHtml(i);
    $('ustSira').innerHTML = ust; $('altSira').innerHTML = alt;
    for (var p = 0; p < 2; p++) {
      var hz = $('hazine' + p), n = gorunen.c[HAZINE[p]];
      hz.querySelector('b').textContent = n;
      hz.querySelector('.mg-taslar').innerHTML = taslar(n, TOPLAM);
      hz.classList.toggle('son-dusen', sonDusen === HAZINE[p]);
    }
    $('adUst').textContent = avatarMetni(1) + oyuncuAdi(1); $('adAlt').textContent = avatarMetni(0) + oyuncuAdi(0);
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
      var a = durum.c[6], b = durum.c[13];
      if (a === b) return O.t('berabere');
      var g = a > b ? 0 : 1;
      return bicim(O.t('kazandi'), { ad: oyuncuAdi(g), a: Math.max(a, b), b: Math.min(a, b) });
    }
    if (mod() === 'ai') return durum.sira === 0 ? O.t('siraSende') : O.t('dusunuyor');
    return bicim(O.t('siraOyuncu'), { ad: oyuncuAdi(durum.sira) });
  }

  function hamleYap(i, bitince) {
    if (mesgul || durum.bitti) return;
    mesgul = true;
    var buOyun = oyunNo, kayit = [], oynayan = durum.sira;
    var once = kopya(durum);
    var olay = oyna(durum, i, kayit);
    gorunen = once; gorunen.c[i] = 0;
    sonHamle = i; sonDusen = -1; mesaj = '';
    var adim = 0, hiz = 140;
    function sonraki() {
      if (buOyun !== oyunNo) return;
      if (adim < kayit.length) {
        gorunen.c[kayit[adim]]++; sonDusen = kayit[adim]; adim++;
        ciz(); setTimeout(sonraki, hiz); return;
      }
      setTimeout(function () {
        if (buOyun !== oyunNo) return;
        gorunen = kopya(durum);
        if (olay.tekrar && !durum.bitti) mesaj = bicim(O.t('tekrar'), { ad: oyuncuAdi(oynayan) });
        mesgul = false; ciz();
        if (bitince) bitince();
        if (mesaj) setTimeout(function () { if (buOyun === oyunNo) { mesaj = ''; ciz(); } }, 1400);
        siraKontrol();
      }, olay.alinan ? 320 : 80);
    }
    ciz(); setTimeout(sonraki, hiz);
  }

  function siraKontrol() {
    if (durum.bitti || mod() !== 'ai' || durum.sira !== 1) return;
    var buOyun = oyunNo;
    mesgul = true; ciz();
    setTimeout(function () {
      if (buOyun !== oyunNo) return;
      var h = enIyiHamle(durum, seviye());
      mesgul = false; hamleYap(h);
    }, 550);
  }

  function yeniOyun() {
    oyunNo++;
    durum = baslangic(); gorunen = kopya(durum);
    mesgul = false; sonHamle = -1; sonDusen = -1; mesaj = '';
    $('seviyeKutu').style.display = mod() === 'ai' ? '' : 'none';
    $('cevrimici').hidden = !cevrimici();
    $('yeni').style.display = cevrimici() ? 'none' : '';
    if (cevrimici() && !cv.aktif) cv.ciz();
    if (!cevrimici() && cv.aktif) cv.ayril();
    ciz();
  }

  function cvMesaj(m, once) {
    gonderildi = false;
    if (!m) { if (cevrimici()) { oyunNo++; durum = baslangic(); gorunen = kopya(durum); mesgul = false; sonHamle = sonDusen = -1; ciz(); } return; }
    if (!m.durum) { ciz(); return; }
    var hedef = gorus(m.durum, m.koltuk);
    if (m.tip === 'hamle' && once && once.durum && once.hamleNo === m.hamleNo - 1 && !mesgul) {
      oyunNo++;
      durum = gorus(once.durum, m.koltuk);
      gorunen = kopya(durum);
      hamleYap((m.i + 7 * m.koltuk) % 14, function () { durum = hedef; gorunen = kopya(durum); ciz(); });
      return;
    }
    if (mesgul) return;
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
    var b = e.target.closest && e.target.closest('.mg-kuyu.oynanir');
    if (!b) return;
    var i = parseInt(b.getAttribute('data-i'), 10);
    if (cevrimici()) {
      var s = cv.son;
      gonderildi = true; ciz();
      cv.gonder({ tip: 'hamle', i: (i + 7 * s.koltuk) % 14, hamleNo: s.hamleNo });
      return;
    }
    hamleYap(i);
  });
  $('yeni').addEventListener('click', yeniOyun);
  $('mod').addEventListener('change', yeniOyun);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  cv.metinEkle(METIN);
  cv.kur({ oyun: 'mangala', O: O, panel: $('cevrimici'), mesaj: cvMesaj });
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

  window.MangalaKural = { baslangic: baslangic, oyna: oyna, yasalHamleler: yasalHamleler, enIyiHamle: enIyiHamle, kopya: kopya };
})();
