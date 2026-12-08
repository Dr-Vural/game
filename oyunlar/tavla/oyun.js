/* Tavla: arayüz, bilgisayar rakip, iki kişi ve çevrim içi oyun */
(function () {
  'use strict';

  var T = window.TavlaKural, O = window.Ortak, cv = window.Cevrimici, BAR = T.BAR;

  var METIN = {
    ky: {
      sayfaBasligi: 'Нарды', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Нарды', altBaslik: 'Компьютерге каршы, бир түзмөктө эки киши же онлайн чыныгы адам менен. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка', tamam: 'Жүрүштү бүтүрүү ✓',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу', skor: 'Эсеп',
      acilis: 'Биринчи ыргытуу: {a} – {b}. {ad} баштайт.',
      siraSende: 'Сиздин кезегиңиз: ташты тандаңыз, анан баратурган жерди басыңыз.', siraOyuncu: '{ad} жүрөт.',
      bitir: 'Бардык сөөктөр колдонулду: «Жүрүштү бүтүрүү» баскычын басыңыз.', dusunuyor: 'Компьютер ойлонуп жатат...',
      pas: '{ad} жүрө алган жок ({a}-{b}).', kazandi: '{ad} жеңди!', mars: '{ad} марс менен жеңди! (2 упай)',
      cvSiraRakipte: '{ad} жүрөт...',
      kural: [
        'Ар бир оюнчунун 15 ташы бар. Сөөктөр ыргытылат жана таштар ошол сандарга жараша үйгө карай жылдырылат. Бардык таштарын биринчи болуп тактадан чыгарган оюнчу жеңет.',
        'Ар бир сөөк өзүнчө жүрүш. Кош (мисалы 4-4) түшсө, ошол сан төрт жолу жүрүлөт. Мүмкүн болушунча көп сөөк колдонулушу керек; бир гана сөөк колдонулса, чоңу колдонулат.',
        'Каршылаштын эки же андан көп ташы турган жерге барууга болбойт. Каршылаштын жалгыз ташы турган жерге барсаңыз, ал таш сынат жана ортого (барга) чыгат.',
        'Сынган ташы бар оюнчу адегенде ал ташты каршылаштын үйүнө киргизиши керек.',
        'Бардык таштар үйгө (акыркы алты жер) киргенде, таштарды чыгарып баштайсыз.',
        'Каршылаш бир да ташын чыгара электе бардык таштарын чыгарсаңыз, бул марс: 2 упай.'
      ]
    },
    ru: {
      sayfaBasligi: 'Нарды', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Нарды', altBaslik: 'Против компьютера, вдвоём на одном устройстве или онлайн с живым соперником. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить', tamam: 'Завершить ход ✓',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2', skor: 'Счёт',
      acilis: 'Первый бросок: {a} – {b}. Начинает {ad}.',
      siraSende: 'Ваш ход: выберите шашку, затем поле, куда её поставить.', siraOyuncu: 'Ходит {ad}.',
      bitir: 'Все кости сыграны: нажмите «Завершить ход».', dusunuyor: 'Компьютер думает...',
      pas: '{ad} не может ходить ({a}-{b}).', kazandi: 'Победа: {ad}!', mars: '{ad} побеждает с марсом! (2 очка)',
      cvSiraRakipte: 'Ходит {ad}...',
      kural: [
        'У каждого игрока 15 шашек. Бросаются кости, и шашки двигаются к дому на выпавшие числа. Побеждает тот, кто первым выведет все шашки с доски.',
        'Каждая кость это отдельный ход. При дубле (например, 4-4) число ходится четыре раза. Нужно сыграть как можно больше костей; если можно сыграть только одну, играется большая.',
        'Нельзя ставить шашку на поле, где стоят две или больше шашки соперника. Если на поле одна шашка соперника, она бьётся и уходит на бар.',
        'Игрок с битой шашкой сначала должен ввести её в дом соперника.',
        'Когда все шашки в доме (последние шесть полей), можно выводить их с доски.',
        'Если вы вывели все шашки, а соперник ещё ни одной, это марс: 2 очка.'
      ]
    },
    tr: {
      sayfaBasligi: 'Tavla', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Tavla', altBaslik: 'Bilgisayara karşı, aynı cihazda iki kişi ya da çevrim içi gerçek bir rakiple. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al', tamam: 'Hamleyi bitir ✓',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu', skor: 'Skor',
      acilis: 'Açılış zarı: {a} – {b}. {ad} başlıyor.',
      siraSende: 'Sıra sende: bir pul seç, sonra gideceği haneye dokun.', siraOyuncu: 'Sıra {ad} oyuncusunda.',
      bitir: 'Bütün zarlar oynandı: «Hamleyi bitir» düğmesine bas.', dusunuyor: 'Bilgisayar düşünüyor...',
      pas: '{ad} oynayamadı ({a}-{b}).', kazandi: '{ad} kazandı!', mars: '{ad} mars yaptı! (2 puan)',
      cvSiraRakipte: 'Sıra {ad} oyuncusunda...',
      kural: [
        'Her oyuncunun 15 pulu vardır. Zarlar atılır ve pullar gelen sayılar kadar eve doğru ilerletilir. Bütün pullarını ilk toplayan kazanır.',
        'Her zar ayrı bir hamledir. Çift gelirse (örneğin 4-4) o sayı dört kez oynanır. Olabildiğince çok zar oynanmalıdır; yalnız biri oynanabiliyorsa büyük olan oynanır.',
        'Rakibin iki ya da daha çok pulu olan haneye gidilemez. Rakibin tek pulu olan haneye gelirsen o pul kırılır ve ortaya (bara) çıkar.',
        'Kırık pulu olan oyuncu önce o pulu rakibin evine sokmalıdır.',
        'Bütün pullar eve (son altı hane) girince pullar toplanmaya başlanır.',
        'Rakip hiç pul toplamadan bütün pullarını toplarsan mars olur: 2 puan.'
      ]
    },
    en: {
      sayfaBasligi: 'Backgammon', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Backgammon', altBaslik: 'Against the computer, two players on one device, or online against a real opponent. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo', tamam: 'Finish move ✓',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2', skor: 'Score',
      acilis: 'Opening roll: {a} – {b}. {ad} starts.',
      siraSende: 'Your move: pick a checker, then tap where it goes.', siraOyuncu: '{ad} to move.',
      bitir: 'All dice played: press «Finish move».', dusunuyor: 'The computer is thinking...',
      pas: '{ad} cannot move ({a}-{b}).', kazandi: '{ad} wins!', mars: '{ad} wins a gammon! (2 points)',
      cvSiraRakipte: '{ad} to move...',
      kural: [
        'Each player has 15 checkers. Roll the dice and move your checkers towards home by the numbers rolled. The first to bear off all checkers wins.',
        'Each die is a separate move. A double (for example 4-4) is played four times. You must use as many dice as possible; if only one can be used, it must be the larger.',
        'You cannot land on a point held by two or more enemy checkers. Landing on a single enemy checker hits it and sends it to the bar.',
        'A player with a checker on the bar must bring it back into the opponent\'s home board first.',
        'Once all your checkers are in your home board (the last six points), you may bear them off.',
        'Bearing off all checkers before the opponent has borne off any is a gammon: 2 points.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, tur = null, secili = -1, mesaj = '', oyunNo = 0, mesgul = false, gonderildi = false;
  var skor = [0, 0], gorunen = null;

  function mod() { return $('mod').value; }
  function cevrimici() { return mod() === 'cevrimici'; }
  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function ben() { if (cevrimici()) { var s = cv.son; return s && typeof s.koltuk === 'number' ? s.koltuk : 0; } return 0; }

  function oyuncuAdi(p) {
    if (cevrimici()) {
      var s = cv.son, o = s && s.oyuncular ? s.oyuncular[p] : null;
      return o ? cv.avatar(o.av) + ' ' + o.ad : (p === ben() ? O.t('sen') : '...');
    }
    if (mod() === 'ai') return p === 0 ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
    return p === 0 ? O.t('oyuncu1') : O.t('oyuncu2');
  }

  function insanSirasi() {
    if (!d || d.bitti || mesgul) return false;
    if (mod() === 'ai') return d.sira === 0;
    if (cevrimici()) return !gonderildi && cv.benimSiram() && d.sira === ben();
    return true;
  }

  /* ---------- Tur yönetimi ---------- */
  function turuBaslat() {
    secili = -1;
    if (!d || d.bitti) { tur = null; return; }
    var b = T.turBasi(d);
    tur = { kalan: b.kalan, toplam: b.toplam, adimlar: [], kayit: [], zar: d.zar.slice() };
  }
  function secenekler() {
    if (!tur || !insanSirasi()) return [];
    return T.secenekler(d, d.sira, tur.kalan, tur.adimlar.length, tur.toplam, tur.zar);
  }
  function adimOyna(f, z) {
    var g = T.adimYap(d, d.sira, f, z);
    tur.kayit.push(g); tur.adimlar.push({ f: f, z: z });
    tur.kalan = T.cikar(tur.kalan, z);
    secili = -1;
    ciz();
  }
  function adimGeri() {
    if (!tur || !tur.kayit.length) return;
    var g = tur.kayit.pop(), a = tur.adimlar.pop();
    T.adimGeri(d, g);
    tur.kalan.push(a.z); tur.kalan.sort(function (x, y) { return y - x; });
    secili = -1; ciz();
  }
  function turuBitir() {
    if (!tur || tur.adimlar.length !== tur.toplam) return;
    var adimlar = tur.adimlar.slice();
    for (var i = tur.kayit.length - 1; i >= 0; i--) T.adimGeri(d, tur.kayit[i]);
    if (cevrimici()) {
      var s = cv.son;
      for (var j = 0; j < adimlar.length; j++) T.adimYap(d, d.sira, adimlar[j].f, adimlar[j].z);
      tur.kayit = []; tur.adimlar = []; tur.toplam = 0;
      gonderildi = true;
      cv.gonder({ tip: 'hamle', i: adimlar, hamleNo: s.hamleNo });
      ciz();
      return;
    }
    T.turOyna(d, adimlar);
    sonrasi();
  }

  function sonrasi() {
    mesaj = '';
    if (d.bitti) { skor[d.kazanan] += d.puan; }
    else if (d.paslar && d.paslar.length) {
      var p = d.paslar[d.paslar.length - 1];
      mesaj = bicim(O.t('pas'), { ad: oyuncuAdi(p.p), a: p.zar[0], b: p.zar[1] });
    }
    turuBaslat();
    zarSalla();
    ciz();
    bilgisayarSirasi();
  }

  /* ---------- Bilgisayar ---------- */
  function tumTurlar(c, p) {
    var b = T.turBasi(c), sonuc = [], gorulen = {};
    function anahtar() { return c.k[0].join(',') + '|' + c.k[1].join(',') + '|' + c.bar + '|' + c.cik; }
    function gez(kalan, adimlar) {
      if (adimlar.length === b.toplam) {
        var a = anahtar();
        if (!gorulen[a]) { gorulen[a] = 1; sonuc.push({ adimlar: adimlar.slice(), d: T.kopya(c) }); }
        return;
      }
      var s = T.secenekler(c, p, kalan, adimlar.length, b.toplam, c.zar);
      for (var i = 0; i < s.length; i++) {
        var g = T.adimYap(c, p, s[i].f, s[i].z);
        adimlar.push(s[i]);
        gez(T.cikar(kalan, s[i].z), adimlar);
        adimlar.pop();
        T.adimGeri(c, g);
      }
    }
    gez(b.kalan, []);
    return sonuc;
  }

  var VURUS = [0, 11, 12, 14, 15, 15, 17, 6, 6, 5, 3, 2, 3];
  function degerle(c, p) {
    var o = 1 - p, k = c.k[p], r = c.k[o];
    if (c.cik[p] === 15) return 10000;
    var benimEnUzak = c.bar[p] ? 24 : -1, rakipEnYakin = c.bar[o] ? -1 : 99;
    for (var i = 0; i < 24; i++) {
      if (k[i] && i > benimEnUzak) benimEnUzak = i;
      if (r[23 - i] && i < rakipEnYakin) rakipEnYakin = i;
    }
    var v = (T.pip(c, o) - T.pip(c, p)) * 1.0 + c.cik[p] * 2 - c.cik[o] * 2;
    if (rakipEnYakin > benimEnUzak) return v * 1.6 + c.cik[p] * 3; // yarış: temas yok
    // Kapı (iki ve fazla pul) değerleri, ev kapıları daha değerli
    var dizi = 0, enUzunDizi = 0;
    for (var j = 0; j < 24; j++) {
      if (k[j] >= 2) {
        v += j < 6 ? 5 + j : (j < 12 ? 3 : 1);
        dizi++; if (dizi > enUzunDizi) enUzunDizi = dizi;
      } else dizi = 0;
      if (r[j] >= 2 && 23 - j < 6) v -= 4; // rakibin ev kapıları
    }
    v += enUzunDizi * enUzunDizi * 1.2;
    v += c.bar[o] * 10 - c.bar[p] * 10;
    // Açık (tek) pullar: rakibin vurma olasılığına göre ceza
    for (var t = 0; t < 24; t++) {
      if (k[t] !== 1) continue;
      var olas = 0;
      for (var m = -1; m < t; m++) {
        var kaynak = m === -1 ? c.bar[o] : r[23 - m];
        if (!kaynak) continue;
        var u = t - m;
        if (u >= 1 && u <= 12) olas += VURUS[u];
      }
      if (olas) v -= Math.min(olas, 30) / 36 * (24 - t + 10) * 0.9;
    }
    return v;
  }

  function enIyiTur(c, seviye) {
    var p = c.sira, adaylar = tumTurlar(T.kopya(c), p);
    if (!adaylar.length) return [];
    adaylar.forEach(function (a) { a.v = degerle(a.d, p); });
    adaylar.sort(function (x, y) { return y.v - x.v; });
    if (seviye === 1) {
      var ilk = adaylar.slice(0, Math.max(1, Math.ceil(adaylar.length / 2)));
      return ilk[Math.floor(Math.random() * ilk.length)].adimlar;
    }
    if (seviye === 2 || adaylar.length === 1) return adaylar[0].adimlar;
    // Zor: rakibin 21 olası zarına karşı ortalama sonuç (ilk 10 aday)
    var enIyi = null, enIyiV = -1e9;
    adaylar.slice(0, 10).forEach(function (a) {
      if (a.d.cik[p] === 15) { enIyi = a; enIyiV = 1e9; return; }
      var top = 0, say = 0;
      for (var z1 = 1; z1 <= 6; z1++) for (var z2 = z1; z2 <= 6; z2++) {
        var c2 = T.kopya(a.d); c2.sira = 1 - p; c2.zar = [z1, z2];
        var cevaplar = tumTurlar(c2, 1 - p), en = -1e9;
        for (var i = 0; i < cevaplar.length; i++) { var w = degerle(cevaplar[i].d, 1 - p); if (w > en) en = w; }
        if (!cevaplar.length) en = -degerle(a.d, p);
        var agirlik = z1 === z2 ? 1 : 2;
        top += -en * agirlik; say += agirlik;
      }
      var ort = top / say;
      if (ort > enIyiV) { enIyiV = ort; enIyi = a; }
    });
    return enIyi.adimlar;
  }

  function bilgisayarSirasi() {
    if (mod() !== 'ai' || !d || d.bitti || d.sira !== 1) return;
    var no = oyunNo;
    mesgul = true; ciz();
    setTimeout(function () {
      if (no !== oyunNo) return;
      var adimlar = enIyiTur(d, parseInt($('seviye').value, 10) || 2);
      oynat(adimlar, 1, function () {
        if (no !== oyunNo) return;
        // Görsel adımlar oynandı; gerçek durumu turOyna ile kur
        d = baslangicKopyasi; T.turOyna(d, adimlar); mesgul = false; sonrasi();
      });
    }, 650);
  }

  // Adımları sırayla göster (bilgisayar ya da çevrim içi rakip)
  var baslangicKopyasi = null;
  function oynat(adimlar, p, bitince) {
    var no = oyunNo;
    baslangicKopyasi = T.kopya(d);
    var i = 0;
    (function sonraki() {
      if (no !== oyunNo) return;
      if (i >= adimlar.length) { setTimeout(bitince, 350); return; }
      var a = adimlar[i++];
      T.adimYap(d, p, a.f, a.z);
      if (tur) tur.kalan = T.cikar(tur.kalan, a.z);
      sonHedef = { p: p, t: (a.f === BAR ? 24 : a.f) - a.z };
      ciz();
      setTimeout(sonraki, 420);
    })();
  }
  var sonHedef = null;

  /* ---------- Çizim ---------- */
  // Bakan oyuncunun i. hanesinin ızgara yeri: alt sıra 0-11 (sağdan sola), üst sıra 12-23 (soldan sağa)
  function hucre(i) {
    if (i < 6) return { satir: 3, sutun: 13 - i, alt: true };
    if (i < 12) return { satir: 3, sutun: 6 - (i - 6), alt: true };
    if (i < 18) return { satir: 1, sutun: 1 + (i - 12), alt: false };
    return { satir: 1, sutun: 8 + (i - 18), alt: false };
  }
  function pullar(sayi, renk, alt) {
    var h = '', gor = Math.min(sayi, 5);
    for (var j = 0; j < gor; j++) h += '<i class="tv-pul r' + renk + '"></i>';
    if (sayi > 5) h += '<b class="tv-fazla">' + sayi + '</b>';
    return h;
  }

  function ciz() {
    if (!d) return;
    var v = ben(), o = 1 - v, sec = secenekler();
    var kaynaklar = {}, hedefler = {};
    sec.forEach(function (s) { kaynaklar[s.f] = 1; });
    if (secili !== -1) sec.forEach(function (s) {
      if (s.f !== secili) return;
      var t = (s.f === BAR ? 24 : s.f) - s.z;
      if (t < 0) { if (hedefler.cik == null || s.z < hedefler.cik) hedefler.cik = s.z; }
      else hedefler[t] = s.z;
    });
    // Bakış: alt taraf her zaman v oyuncusu. Sıradaki oyuncunun kendi hanesi v'ye göre çevrilir.
    var h = '';
    for (var i = 0; i < 24; i++) {
      var yer = hucre(i), benim = d.k[v][i], rakip = d.k[o][23 - i];
      var oynayanHane = d.sira === v ? i : 23 - i; // sıradaki oyuncunun bakışında bu hane
      var kaynak = kaynaklar[oynayanHane] && (d.sira === v ? benim : rakip);
      var hedef = hedefler[oynayanHane] != null;
      var sinif = 'tv-hane ' + (yer.alt ? 'alt' : 'ust') + ' c' + (i % 2) +
        (kaynak ? ' kaynak' : '') + (secili === oynayanHane && kaynak ? ' secili' : '') + (hedef ? ' hedef' : '') +
        (sonHedef && ((sonHedef.p === v && sonHedef.t === i) || (sonHedef.p !== v && sonHedef.t === 23 - i)) ? ' son' : '');
      h += '<div class="' + sinif + '" style="grid-row:' + yer.satir + ';grid-column:' + yer.sutun + '" data-h="' + oynayanHane + '">' +
        '<span class="tv-no">' + (i + 1) + '</span><div class="tv-yigin">' +
        (benim ? pullar(benim, v) : '') + (rakip ? pullar(rakip, o) : '') + '</div></div>';
    }
    // Bar: üstte rakip, altta bizim kırık pullar
    var barKaynak = kaynaklar[BAR];
    h += '<div class="tv-bar" style="grid-row:1 / span 3;grid-column:7">' +
      '<div class="tv-bar-yari ust' + (barKaynak && d.sira === o ? ' kaynak' + (secili === BAR ? ' secili' : '') : '') + '" data-h="' + (d.sira === o ? BAR : '') + '">' + pullar(d.bar[o], o) + '</div>' +
      '<div class="tv-bar-yari alt' + (barKaynak && d.sira === v ? ' kaynak' + (secili === BAR ? ' secili' : '') : '') + '" data-h="' + (d.sira === v ? BAR : '') + '">' + pullar(d.bar[v], v) + '</div></div>';
    // Toplanan pullar
    var cikHedef = hedefler.cik != null;
    h += '<div class="tv-cik" style="grid-row:1 / span 3;grid-column:14">' +
      '<div class="tv-cik-yari ust' + (cikHedef && d.sira === o ? ' hedef' : '') + '" data-cik="1">' + cikPullar(d.cik[o], o) + '</div>' +
      '<div class="tv-cik-yari alt' + (cikHedef && d.sira === v ? ' hedef' : '') + '" data-cik="1">' + cikPullar(d.cik[v], v) + '</div></div>';
    // Zarlar
    h += '<div class="tv-orta" style="grid-row:2;grid-column:' + (d.sira === v ? '8 / span 6' : '1 / span 6') + '">' + zarHtml() + '</div>';
    $('tahta').innerHTML = h;

    $('adUst').textContent = oyuncuAdi(o); $('adAlt').textContent = oyuncuAdi(v);
    $('pipUst').textContent = 'pip ' + T.pip(d, o); $('pipAlt').textContent = 'pip ' + T.pip(d, v);
    var sk = cevrimici() && cv.son && cv.son.skor ? cv.son.skor : skor;
    $('skorUst').textContent = sk[o]; $('skorAlt').textContent = sk[v];
    var aktif = d.bitti ? -1 : d.sira;
    $('siraUst').className = 'tk-sira' + (aktif === o ? ' aktif' : '');
    $('siraAlt').className = 'tk-sira' + (aktif === v ? ' aktif' : '');

    var oyn = insanSirasi() && tur;
    $('geriAl').disabled = !(oyn && tur.adimlar.length);
    $('tamam').disabled = !(oyn && tur.adimlar.length === tur.toplam && tur.toplam > 0);
    $('tamam').classList.toggle('ana', !$('tamam').disabled);
    $('durum').textContent = durumMetni();
  }

  function cikPullar(n, renk) {
    var h = '';
    for (var i = 0; i < n; i++) h += '<i class="tv-cikan r' + renk + '"></i>';
    return h;
  }

  var zarSallaniyor = false;
  function zarSalla() { zarSallaniyor = true; setTimeout(function () { zarSallaniyor = false; ciz(); }, 450); }
  var NOKTA = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
  function zarYuz(n, kullanildi) {
    var h = '<span class="tv-zar' + (kullanildi ? ' bitti' : '') + (zarSallaniyor ? ' salla' : '') + '">';
    for (var i = 0; i < 9; i++) h += '<i' + (NOKTA[n].indexOf(i) >= 0 ? ' class="n"' : '') + '></i>';
    return h + '</span>';
  }
  function zarHtml() {
    if (!d || d.bitti || !d.zar.length) return '';
    var tum = T.zarlar(d.zar), kalan = tur ? tur.kalan.slice() : tum.slice(), h = '';
    var renk = 'r' + d.sira;
    for (var i = 0; i < tum.length; i++) {
      var j = kalan.indexOf(tum[i]);
      if (j >= 0) kalan.splice(j, 1);
      h += zarYuz(tum[i], j < 0);
    }
    return '<div class="tv-zarlar ' + renk + '">' + h + '</div>';
  }

  function durumMetni() {
    if (!d) return '';
    if (cevrimici()) {
      var s = cv.son;
      if (!s || !s.durum) return '';
      if (s.sonuc && s.sonuc.neden === 'teslim') return bicim(O.t('cvTeslimOldu'), { ad: oyuncuAdi(1 - s.sonuc.kazanan) });
    }
    if (d.bitti) return bicim(O.t(d.puan === 2 ? 'mars' : 'kazandi'), { ad: oyuncuAdi(d.kazanan) });
    var on = mesaj ? mesaj + ' ' : '';
    if (d.acilis && d.tur === 0 && (!tur || !tur.adimlar.length)) on = bicim(O.t('acilis'), { a: d.acilis[0], b: d.acilis[1], ad: oyuncuAdi(d.sira) }) + ' ';
    if (mod() === 'ai' && d.sira === 1) return on + O.t('dusunuyor');
    if (cevrimici() && d.sira !== ben()) return on + bicim(O.t('cvSiraRakipte'), { ad: oyuncuAdi(d.sira) });
    if (tur && tur.adimlar.length === tur.toplam) return on + O.t('bitir');
    if (mod() === 'iki') return on + bicim(O.t('siraOyuncu'), { ad: oyuncuAdi(d.sira) });
    return on + O.t('siraSende');
  }

  /* ---------- Etkileşim ---------- */
  $('tahta').addEventListener('click', function (e) {
    if (!insanSirasi()) return;
    var cik = e.target.closest('[data-cik]');
    var sec = secenekler();
    if (cik && secili !== -1) {
      var en = null;
      sec.forEach(function (s) { if (s.f === secili && (s.f === BAR ? 24 : s.f) - s.z < 0 && (!en || s.z < en.z)) en = s; });
      if (en) { adimOyna(en.f, en.z); return; }
    }
    var el = e.target.closest('[data-h]');
    if (!el || el.getAttribute('data-h') === '') { secili = -1; ciz(); return; }
    var hn = parseInt(el.getAttribute('data-h'), 10);
    // Hedefe dokunuldu mu?
    if (secili !== -1) {
      var hamle = sec.filter(function (s) { return s.f === secili && (s.f === BAR ? 24 : s.f) - s.z === hn; })[0];
      if (hamle) { adimOyna(hamle.f, hamle.z); return; }
    }
    if (sec.some(function (s) { return s.f === hn; })) {
      // Tek bir hedef varsa doğrudan oyna (çift dokunuş kolaylığı)
      if (secili === hn) {
        var tek = sec.filter(function (s) { return s.f === hn; });
        if (tek.length) { var kucuk = tek.reduce(function (a, b) { return a.z >= b.z ? a : b; }); adimOyna(kucuk.f, kucuk.z); return; }
      }
      secili = hn;
    } else secili = -1;
    ciz();
  });
  $('geriAl').addEventListener('click', adimGeri);
  $('tamam').addEventListener('click', turuBitir);
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'Enter' && !$('tamam').disabled) turuBitir();
    if ((e.key === 'Backspace' || e.key === 'z') && !$('geriAl').disabled) adimGeri();
  });

  /* ---------- Oyun yönetimi ---------- */
  function yeniOyun() {
    oyunNo++; mesgul = false; gonderildi = false; mesaj = ''; sonHedef = null;
    $('seviyeKutu').style.display = mod() === 'ai' ? '' : 'none';
    $('cevrimici').hidden = !cevrimici();
    $('yeni').style.display = cevrimici() ? 'none' : '';
    if (cevrimici()) { if (!cv.aktif) cv.ciz(); d = cv.son && cv.son.durum ? cv.son.durum : bosDurum(); turuBaslat(); ciz(); return; }
    if (cv.aktif) cv.ayril();
    d = T.baslangic();
    turuBaslat(); zarSalla(); ciz();
    bilgisayarSirasi();
  }
  function bosDurum() { var b = T.baslangic(); b.zar = []; b.acilis = null; return b; }

  function cvMesaj(m, once) {
    gonderildi = false;
    if (!m) { if (cevrimici()) { oyunNo++; d = bosDurum(); tur = null; ciz(); } return; }
    if (!m.durum) { d = bosDurum(); tur = null; ciz(); return; }
    var son = m.durum;
    // Rakibin turunu adım adım göster
    if (m.tip === 'hamle' && once && once.durum && once.hamleNo === m.hamleNo - 1 && m.oynayan !== ben() && !mesgul && son.sonTur) {
      oyunNo++;
      d = T.kopya(once.durum); d.acilis = null;
      tur = { kalan: T.zarlar(son.sonTur.zar), toplam: 0, adimlar: [], kayit: [], zar: son.sonTur.zar };
      mesgul = true;
      var no = oyunNo;
      oynat(son.sonTur.adimlar, son.sonTur.p, function () {
        if (no !== oyunNo) return;
        mesgul = false; durumKur(son, m);
      });
      return;
    }
    if (mesgul) return;
    oyunNo++;
    durumKur(son, m);
  }
  function durumKur(son, m) {
    d = JSON.parse(JSON.stringify(son)); mesaj = '';
    if (m.yeniOyun) sonHedef = null;
    if (son.paslar && son.paslar.length) {
      var p = son.paslar[son.paslar.length - 1];
      mesaj = bicim(O.t('pas'), { ad: oyuncuAdi(p.p), a: p.zar[0], b: p.zar[1] });
    }
    if (m.sonuc && m.sonuc.neden === 'teslim') d.bitti = true;
    turuBaslat();
    ciz();
  }

  function kurallariCiz() {
    var k = O.t('kural'), h = '';
    for (var i = 0; i < k.length; i++) h += '<p>' + k[i] + '</p>';
    $('kuralMetni').innerHTML = h;
  }

  $('yeni').addEventListener('click', yeniOyun);
  $('mod').addEventListener('change', function () { skor = [0, 0]; yeniOyun(); });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  cv.metinEkle(METIN);
  cv.kur({ oyun: 'tavla', O: O, panel: $('cevrimici'), mesaj: cvMesaj });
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

  window.TavlaOyun = { enIyiTur: enIyiTur, degerle: degerle, tumTurlar: tumTurlar };
})();
