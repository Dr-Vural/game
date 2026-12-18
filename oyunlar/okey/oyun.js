/* Okey: dört kişilik masa, üç bilgisayar oyuncu */
(function () {
  'use strict';

  var K = window.OkeyKural, Z = window.OkeyZeka, O = window.Ortak;
  var SATIR = 2, SUTUN = 13, YUVA = SATIR * SUTUN;

  var METIN = {
    ky: {
      sayfaBasligi: 'Окей', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Окей', altBaslik: 'Таштарды катар жана топ кылып тизип, колуңду биринчи бүтүр. Үч компьютер оюнчуга каршы. Жарнамасыз жана акысыз.',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер',
      seriDiz: 'Катар боюнча тиз', ciftDiz: 'Жуп боюнча тиз', at: 'Ташта', yeniEl: 'Кийинки кол',
      sen: 'Сиз', rakipler: ['Айбек', 'Гүлнара', 'Нурлан'], deste: 'Ортодо', gosterge: 'Көрсөткүч', okey: 'Окей',
      puanlar: 'Упайлар', el: 'Кол',
      cek: 'Ортодон же сол жактагы оюнчу ташталган таштан алыңыз.', atSec: 'Ташталчу ташты тандап, «Ташта» баскычын басыңыз.',
      oynuyor: '{ad} жүрүп жатат...', kazandi: '{ad} колун бүтүрдү! +{p} упай.', kazandiCift: '{ad} жуптар менен бүтүрдү! +{p} упай.',
      okeyle: ' Акыркы таш окей болду, упай эки эсе.', bitmedi: 'Ортодо таш калган жок: кол тең бүттү.', sen_kazandin: 'Куттуктайбыз! Сиз бүтүрдүңүз. +{p} упай.',
      diz: 'Ташты басып тандаңыз, анан башка орунду басып жылдырыңыз.',
      kural: [
        'Оюнда 106 таш бар: төрт түс, 1ден 13кө чейин, ар биринен экиден жана эки жалган окей.',
        'Көрсөткүч таштан бир чоң ошол эле түстөгү таш окей болот (13 болсо, окей 1). Окей каалаган таштын ордуна жүрөт. Жалган окей окей таштын өзү катары колдонулат.',
        'Баштаган оюнчу 15 таш алып, биринчи бир ташты таштайт. Кийин ар бир оюнчу ортодон же сол жагындагы оюнчу ташталган таштан бирди алып, бирди таштайт. Кезек оңго өтөт.',
        'Колундагы 14 ташты пер кылган оюнчу утат: бир сандагы ар түрдүү түстөгү 3-4 таш же бир түстөгү катар келген кеминде 3 таш (12-13-1 да болот). 7 жуп да колду бүтүрөт.',
        'Упай: кадимки бүтүрүү 2, жуптар 4; акыркы ташталган таш окей болсо, эки эсе. Ортодо таш калбаса, кол тең бүтөт.'
      ]
    },
    ru: {
      sayfaBasligi: 'Окей', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Окей', altBaslik: 'Собирайте камни в ряды и группы и первыми закройте руку. Против трёх компьютерных игроков. Без рекламы и бесплатно.',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', yeniOyun: 'Новая игра', kurallar: 'Правила',
      seriDiz: 'Разложить рядами', ciftDiz: 'Разложить парами', at: 'Сбросить', yeniEl: 'Следующая раздача',
      sen: 'Вы', rakipler: ['Айбек', 'Гульнара', 'Нурлан'], deste: 'В центре', gosterge: 'Индикатор', okey: 'Окей',
      puanlar: 'Очки', el: 'Раздача',
      cek: 'Возьмите камень из центра или камень, сброшенный игроком слева.', atSec: 'Выберите камень и нажмите «Сбросить».',
      oynuyor: 'Ходит {ad}...', kazandi: '{ad} закрыл(а) руку! +{p} очк.', kazandiCift: '{ad} закрыл(а) руку парами! +{p} очк.',
      okeyle: ' Последним сброшен окей, очки удваиваются.', bitmedi: 'В центре не осталось камней: ничья.', sen_kazandin: 'Поздравляем! Вы закрыли руку. +{p} очк.',
      diz: 'Нажмите на камень, затем на другое место, чтобы переставить его.',
      kural: [
        'В игре 106 камней: четыре цвета, числа от 1 до 13, по два каждого, и два ложных окея.',
        'Окей: камень того же цвета, что индикатор, на единицу больше (после 13 идёт 1). Окей заменяет любой камень. Ложный окей используется как сам камень-окей.',
        'Начинающий получает 15 камней и первым сбрасывает один. Далее каждый берёт камень из центра или сброшенный игроком слева и сбрасывает один. Ход переходит направо.',
        'Побеждает тот, кто разложит 14 камней на комбинации: 3-4 камня одного числа разных цветов или не меньше 3 камней одного цвета подряд (12-13-1 тоже можно). Семь пар тоже закрывают руку.',
        'Очки: обычное закрытие 2, парами 4; если последним сброшен окей, очки удваиваются. Если в центре кончились камни, раздача заканчивается вничью.'
      ]
    },
    tr: {
      sayfaBasligi: 'Okey', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Okey', altBaslik: 'Taşlarını seri ve grup olarak diz, elini ilk sen bitir. Üç bilgisayar oyuncuya karşı. Reklamsız ve ücretsiz.',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', yeniOyun: 'Yeni oyun', kurallar: 'Kurallar',
      seriDiz: 'Seri diz', ciftDiz: 'Çift diz', at: 'Taş at', yeniEl: 'Sonraki el',
      sen: 'Sen', rakipler: ['Aybek', 'Gülnara', 'Nurlan'], deste: 'Ortada', gosterge: 'Gösterge', okey: 'Okey',
      puanlar: 'Puanlar', el: 'El',
      cek: 'Ortadan ya da solundaki oyuncunun attığı taştan çek.', atSec: 'Atacağın taşı seç ve «Taş at» düğmesine bas.',
      oynuyor: '{ad} oynuyor...', kazandi: '{ad} elini bitirdi! +{p} puan.', kazandiCift: '{ad} çiftten bitirdi! +{p} puan.',
      okeyle: ' Son taş okey atıldı, puan iki katı.', bitmedi: 'Ortada taş kalmadı: el berabere bitti.', sen_kazandin: 'Tebrikler! Elini bitirdin. +{p} puan.',
      diz: 'Bir taşa dokunup seç, sonra başka bir yere dokunarak taşı.',
      kural: [
        'Oyunda 106 taş vardır: dört renk, 1\'den 13\'e kadar, her birinden ikişer ve iki sahte okey.',
        'Gösterge taşının aynı renkte bir fazlası okeydir (13 ise okey 1). Okey her taşın yerine geçer. Sahte okey, okey taşının kendisi olarak kullanılır.',
        'Başlayan oyuncu 15 taş alır ve ilk taşı atar. Sonra her oyuncu ortadan ya da solundakinin attığı taştan birini çeker, bir taş atar. Sıra sağa geçer.',
        'Elindeki 14 taşı per yapan kazanır: aynı sayıda farklı renkte 3-4 taş ya da aynı renkte art arda en az 3 taş (12-13-1 de olur). Yedi çift de eli bitirir.',
        'Puan: normal bitiş 2, çiftten bitiş 4; son atılan taş okeyse iki katı. Ortada taş kalmazsa el berabere biter.'
      ]
    },
    en: {
      sayfaBasligi: 'Okey', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Okey', altBaslik: 'Arrange your tiles into runs and sets and be the first to finish your hand. Against three computer players. No ads, free.',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', yeniOyun: 'New game', kurallar: 'Rules',
      seriDiz: 'Sort by runs', ciftDiz: 'Sort by pairs', at: 'Discard', yeniEl: 'Next hand',
      sen: 'You', rakipler: ['Aybek', 'Gulnara', 'Nurlan'], deste: 'Pool', gosterge: 'Indicator', okey: 'Okey',
      puanlar: 'Points', el: 'Hand',
      cek: 'Draw from the pool or take the tile discarded by the player on your left.', atSec: 'Select a tile and press «Discard».',
      oynuyor: '{ad} is playing...', kazandi: '{ad} finished the hand! +{p} points.', kazandiCift: '{ad} finished with pairs! +{p} points.',
      okeyle: ' The last discard was the okey, points doubled.', bitmedi: 'The pool is empty: the hand is a draw.', sen_kazandin: 'Well done! You finished your hand. +{p} points.',
      diz: 'Tap a tile to select it, then tap another place to move it.',
      kural: [
        'There are 106 tiles: four colours numbered 1 to 13, two of each, plus two false jokers.',
        'The okey is the tile of the indicator\'s colour one number higher (after 13 comes 1). The okey replaces any tile. A false joker is used as the okey tile itself.',
        'The first player gets 15 tiles and discards first. Then each player draws from the pool or takes the tile discarded by the player on the left, and discards one. Play passes to the right.',
        'You win when your 14 tiles form combinations: 3-4 tiles of the same number in different colours, or at least 3 consecutive tiles of one colour (12-13-1 is allowed). Seven pairs also finish the hand.',
        'Points: a normal finish 2, pairs 4; doubled if the last discard is the okey. If the pool runs out, the hand is a draw.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var m = null, raf = [], secili = -1, yeniTas = -1, oyunNo = 0, mesaj = '', puanlar = [0, 0, 0, 0], elNo = 0, baslayan = 0, alinanlar = [[], [], [], []];

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function ad(s) { return s === 0 ? O.t('sen') : O.t('rakipler')[s - 1]; }

  function rafEl() { return raf.filter(function (k) { return k != null; }); }

  /* ---------- Taş çizimi ---------- */
  function tasHtml(kod, ek) {
    if (kod == null) return '';
    if (kod === K.SAHTE) return '<span class="ok-tas sahte' + (ek || '') + '"><b>✦</b></span>';
    var r = (kod / 13) | 0, n = kod % 13 + 1;
    return '<span class="ok-tas r' + r + (m && kod === m.okey ? ' joker' : '') + (ek || '') + '"><b>' + n + '</b><i></i></span>';
  }

  /* ---------- El akışı ---------- */
  function yeniOyun() { puanlar = [0, 0, 0, 0]; elNo = 0; baslayan = Math.floor(Math.random() * 4); yeniEl(); }

  function yeniEl() {
    oyunNo++; elNo++;
    m = K.yeniEl(baslayan);
    baslayan = (baslayan + 1) % 4;
    alinanlar = [[], [], [], []];
    raf = []; for (var i = 0; i < YUVA; i++) raf.push(null);
    m.eller[0].forEach(function (k, i) { raf[i] = k; });
    seriDiz();
    secili = -1; yeniTas = -1; mesaj = '';
    ciz(); sira();
  }

  function sira() {
    if (m.bitti) { ciz(); return; }
    if (m.sira === 0) { ciz(); return; }
    var no = oyunNo;
    ciz();
    setTimeout(function () { if (no === oyunNo) bilgisayar(m.sira); }, 650);
  }

  function bilgisayar(s) {
    var el = m.eller[s], sev = seviye();
    if (!m.cekti) {
      var sol = m.atilan[(s + 3) % 4], tas = sol.length ? sol[sol.length - 1] : null;
      if (Z.alsinMi(el, tas, m.okey, sev)) { el.push(sol.pop()); alinanlar[s].push(tas); }
      else {
        if (!m.deste.length) { berabere(); return; }
        el.push(m.deste.pop());
      }
      m.cekti = true;
      ciz();
      var no = oyunNo;
      setTimeout(function () { if (no === oyunNo) bilgisayar(s); }, 450);
      return;
    }
    var sonraki = (s + 1) % 4;
    var tehlike = function (k) {
      return alinanlar[sonraki].some(function (a) {
        if (a === K.SAHTE || k === K.SAHTE) return false;
        return a % 13 === k % 13 || ((a / 13 | 0) === (k / 13 | 0) && Math.abs(a % 13 - k % 13) <= 1);
      });
    };
    var a = Z.atilacak(el, m.okey, sev, tehlike);
    var at = el.splice(a.i, 1)[0];
    tasAt(s, at, a.bitti);
  }

  function tasAt(s, kod, bitti) {
    m.atilan[s].push(kod);
    if (bitti) {
      var p = bitti === 'cift' ? 4 : 2;
      if (kod === m.okey) p *= 2;
      puanlar[s] += p;
      m.bitti = true; m.kazanan = s; m.puan = p; m.tur = bitti;
      var t = s === 0 ? O.t('sen_kazandin') : O.t(bitti === 'cift' ? 'kazandiCift' : 'kazandi');
      mesaj = bicim(t, { ad: ad(s), p: p }) + (kod === m.okey ? O.t('okeyle') : '');
      ciz(); return;
    }
    m.sira = (s + 1) % 4; m.cekti = false;
    sira();
  }

  function berabere() { m.bitti = true; m.kazanan = -1; mesaj = O.t('bitmedi'); ciz(); }

  /* ---------- İnsan oyuncu ---------- */
  function benimSiram() { return m && !m.bitti && m.sira === 0; }

  function cek(kaynak) {
    if (!benimSiram() || m.cekti) return;
    var kod;
    if (kaynak === 'sol') {
      var sol = m.atilan[3]; if (!sol.length) return;
      kod = sol.pop();
    } else {
      if (!m.deste.length) { berabere(); return; }
      kod = m.deste.pop();
    }
    var bos = raf.indexOf(null);
    raf[bos] = kod; yeniTas = bos; secili = bos;
    m.cekti = true; mesaj = '';
    ciz();
  }

  function at() {
    if (!benimSiram() || !m.cekti || secili < 0 || raf[secili] == null) return;
    var kod = raf[secili];
    raf[secili] = null; secili = -1; yeniTas = -1;
    var el = rafEl();
    m.eller[0] = el;
    tasAt(0, kod, K.bitmis(el, m.okey));
  }

  function yuvaTikla(i) {
    if (!m) return;
    if (secili < 0) { if (raf[i] != null) secili = i; }
    else if (secili === i) secili = -1;
    else { var t = raf[i]; raf[i] = raf[secili]; raf[secili] = t; secili = -1; yeniTas = -1; }
    ciz();
  }

  // Otomatik diziliş: seri (renk ve sayı) ya da çift
  function seriDiz() {
    var el = rafEl(), ok = m.okey;
    el.sort(function (a, b) {
      var ea = K.etkin(a, ok), eb = K.etkin(b, ok);
      if (ea < 0) ea = 99; if (eb < 0) eb = 99;
      return ea - eb;
    });
    yerlestir(el);
  }
  function ciftDiz() {
    var el = rafEl(), ok = m.okey, say = {};
    el.forEach(function (k) { var e = K.etkin(k, ok); say[e] = (say[e] || 0) + 1; });
    el.sort(function (a, b) {
      var ea = K.etkin(a, ok), eb = K.etkin(b, ok);
      var ca = ea < 0 ? 3 : say[ea] >= 2 ? 0 : 1, cb = eb < 0 ? 3 : say[eb] >= 2 ? 0 : 1;
      if (ca !== cb) return ca - cb;
      return (ea % 13) - (eb % 13) || ea - eb;
    });
    yerlestir(el);
  }
  // Renk değişince boşluk bırakarak yerleştir
  function yerlestir(el) {
    for (var i = 0; i < YUVA; i++) raf[i] = null;
    var y = 0, onceki = null, bosluk = YUVA - el.length;
    el.forEach(function (k) {
      var e = K.etkin(k, m.okey);
      if (onceki != null && bosluk > 0 && ayir(onceki, e)) { y++; bosluk--; }
      raf[y++] = k; onceki = e;
    });
    secili = -1; yeniTas = -1;
  }
  var ciftModu = false;
  function ayir(a, b) {
    if (a < 0 || b < 0) return a !== b;
    if (ciftModu) return a !== b;
    return ((a / 13) | 0) !== ((b / 13) | 0) || b % 13 - a % 13 > 1;
  }

  /* ---------- Çizim ---------- */
  function ciz() {
    if (!m) return;
    // Raf
    var h = '';
    for (var i = 0; i < YUVA; i++) {
      h += '<button class="ok-yuva' + (i === secili ? ' secili' : '') + (i === yeniTas ? ' yeni' : '') + '" data-i="' + i + '">' + tasHtml(raf[i]) + '</button>';
    }
    $('raf').innerHTML = h;
    // Rakipler
    for (var s = 1; s < 4; s++) {
      $('ad' + s).textContent = '🤖 ' + ad(s);
      $('say' + s).textContent = m.eller[s].length;
      $('oy' + s).classList.toggle('aktif', !m.bitti && m.sira === s);
    }
    $('ad0').textContent = ad(0);
    $('oy0').classList.toggle('aktif', !m.bitti && m.sira === 0);
    // Atılanlar
    for (var a = 0; a < 4; a++) {
      var l = m.atilan[a];
      $('atilan' + a).innerHTML = (l.length ? tasHtml(l[l.length - 1]) : '') + (l.length > 1 ? '<em>' + l.length + '</em>' : '');
    }
    var cekebilir = benimSiram() && !m.cekti;
    $('atilan3').classList.toggle('alinir', cekebilir && m.atilan[3].length > 0);
    $('deste').classList.toggle('alinir', cekebilir);
    $('desteSay').textContent = m.deste.length;
    $('gosterge').innerHTML = tasHtml(m.gosterge);
    $('okeyTas').innerHTML = tasHtml(m.okey);
    $('atBtn').disabled = !(benimSiram() && m.cekti && secili >= 0 && raf[secili] != null);
    $('yeniElBtn').hidden = !m.bitti;
    // Puanlar
    var p = '';
    for (var k = 0; k < 4; k++) p += '<li><span>' + (k ? '🤖 ' : '') + ad(k) + '</span><b>' + puanlar[k] + '</b></li>';
    $('puanListe').innerHTML = p;
    $('elNo').textContent = elNo;
    // Durum
    var t = mesaj;
    if (!m.bitti) {
      if (m.sira === 0) t = (mesaj ? mesaj + ' ' : '') + O.t(m.cekti ? 'atSec' : 'cek');
      else t = bicim(O.t('oynuyor'), { ad: ad(m.sira) });
    }
    $('durum').textContent = t;
  }

  /* ---------- Kurulum ---------- */
  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '<li>' + O.t('diz') + '</li></ul>';
  }
  $('raf').addEventListener('click', function (e) {
    var b = e.target.closest('.ok-yuva');
    if (b) yuvaTikla(+b.getAttribute('data-i'));
  });
  $('raf').addEventListener('dblclick', function (e) {
    var b = e.target.closest('.ok-yuva');
    if (b && benimSiram() && m.cekti && raf[+b.getAttribute('data-i')] != null) { secili = +b.getAttribute('data-i'); at(); }
  });
  $('deste').addEventListener('click', function () { cek('deste'); });
  $('atilan3').addEventListener('click', function () { cek('sol'); });
  $('atilan0').addEventListener('click', at);
  $('atBtn').addEventListener('click', at);
  $('seriBtn').addEventListener('click', function () { if (m) { ciftModu = false; seriDiz(); ciz(); } });
  $('ciftBtn').addEventListener('click', function () { if (m) { ciftModu = true; ciftDiz(); ciftModu = false; ciz(); } });
  $('yeniElBtn').addEventListener('click', yeniEl);
  $('yeni').addEventListener('click', yeniOyun);
  try { var ka = JSON.parse(localStorage.getItem('vmt-okey-ayar') || '{}'); if (ka.seviye) $('seviye').value = ka.seviye; } catch (e) {}
  $('seviye').addEventListener('change', function () {
    try { localStorage.setItem('vmt-okey-ayar', JSON.stringify({ seviye: $('seviye').value })); } catch (e) {}
  });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); ciz(); });
  O.kur(METIN);
  yeniOyun();

  window.OkeyOyun = { durum: function () { return m; }, raf: function () { return raf; }, cek: cek, at: at, sec: function (i) { secili = i; ciz(); } };
})();
