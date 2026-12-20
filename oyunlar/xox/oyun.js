/* XOX: bilgisayara karşı ya da iki kişi */
(function () {
  'use strict';

  var K = window.XoxKural, Z = window.XoxZeka, O = window.Ortak, cv = window.Cevrimici;

  var METIN = {
    ky: {
      sayfaBasligi: 'XOX', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'XOX', altBaslik: 'Белгилериңди бир сызыкка биринчи тиз. Чоң тактада 4 же 5 катар керек. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)', boyut: 'Такта',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер',
      sen: 'Сиз', bilgisayar: 'Компьютер', berabere: 'Тең', senin: 'Сиздин кезек ({b}).', siraOyuncu: '{b} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...',
      kazandin: 'Куттуктайбыз, сиз уттуңуз!', kaybettin: 'Компьютер утту. Дагы бир жолу аракет кылыңыз!', kazandiB: '{b} утту!', beraberlik: 'Тең чыкты.',
      kural: [
        'Оюнчулар кезектешип бош уячага өз белгисин коёт: X же O. Биринчи X жүрөт, ар бир жаңы оюнда баштоочу алмашат.',
        '3×3 тактада 3, 5×5 тактада 4, 7×7 тактада 5 белгини туура, тик же жантык сызыкка биринчи тизген утат.',
        'Такта толуп, эч ким сызык түзө албаса, оюн тең бүтөт.'
      ]
    },
    ru: {
      sayfaBasligi: 'Крестики-нолики (XOX)', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'XOX', altBaslik: 'Первым выстройте свои знаки в линию. На большой доске нужно 4 или 5 в ряд. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)', boyut: 'Доска',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', yeniOyun: 'Новая игра', kurallar: 'Правила',
      sen: 'Вы', bilgisayar: 'Компьютер', berabere: 'Ничьи', senin: 'Ваш ход ({b}).', siraOyuncu: 'Ходит {b}.', dusunuyor: 'Компьютер думает...',
      kazandin: 'Поздравляем, вы победили!', kaybettin: 'Победил компьютер. Попробуйте ещё раз!', kazandiB: 'Победил {b}!', beraberlik: 'Ничья.',
      kural: [
        'Игроки по очереди ставят свой знак, X или O, в пустую клетку. Первым ходит X, в каждой новой партии начинающий меняется.',
        'Побеждает тот, кто первым выстроит в линию по горизонтали, вертикали или диагонали: 3 знака на доске 3×3, 4 на 5×5, 5 на 7×7.',
        'Если доска заполнена, а линии нет, партия заканчивается вничью.'
      ]
    },
    tr: {
      sayfaBasligi: 'XOX', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'XOX', altBaslik: 'İşaretlerini bir çizgiye ilk sen diz. Büyük tahtada 4 ya da 5 sıra gerekir. Bilgisayara karşı, iki kişi ya da çevrim içi, reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)', boyut: 'Tahta',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', yeniOyun: 'Yeni oyun', kurallar: 'Kurallar',
      sen: 'Sen', bilgisayar: 'Bilgisayar', berabere: 'Berabere', senin: 'Sıra sende ({b}).', siraOyuncu: 'Sıra {b} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...',
      kazandin: 'Tebrikler, kazandın!', kaybettin: 'Bilgisayar kazandı. Bir daha dene!', kazandiB: '{b} kazandı!', beraberlik: 'Berabere.',
      kural: [
        'Oyuncular sırayla boş bir kareye kendi işaretini koyar: X ya da O. İlk X oynar; her yeni oyunda başlayan değişir.',
        '3×3 tahtada 3, 5×5 tahtada 4, 7×7 tahtada 5 işareti yatay, dikey ya da çapraz bir çizgiye ilk dizen kazanır.',
        'Tahta dolar ve kimse çizgi kuramazsa oyun berabere biter.'
      ]
    },
    en: {
      sayfaBasligi: 'XOX (Tic-tac-toe)', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'XOX', altBaslik: 'Be the first to line up your marks. Bigger boards need 4 or 5 in a row. No ads, free.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)', boyut: 'Board',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', yeniOyun: 'New game', kurallar: 'Rules',
      sen: 'You', bilgisayar: 'Computer', berabere: 'Draws', senin: 'Your turn ({b}).', siraOyuncu: '{b} to move.', dusunuyor: 'Computer is thinking...',
      kazandin: 'Well done, you won!', kaybettin: 'The computer won. Try again!', kazandiB: '{b} wins!', beraberlik: 'Draw.',
      kural: [
        'Players take turns placing their mark, X or O, in an empty square. X moves first, and the starting player alternates each game.',
        'The first to line up 3 marks on a 3×3 board, 4 on 5×5 or 5 on 7×7, horizontally, vertically or diagonally, wins.',
        'If the board fills up with no line, the game is a draw.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, gonderildi = false, insan = 1, baslayan = 1, skor = { 1: 0, 2: 0, 0: 0 }, bekle = null;
  var SVG = { 1: '<svg viewBox="0 0 100 100"><path class="x" d="M22 22L78 78M78 22L22 78"/></svg>', 2: '<svg viewBox="0 0 100 100"><circle class="o" cx="50" cy="50" r="30"/></svg>' };

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function mod() { return $('mod').value; }
  function boyut() { return parseInt($('boyut').value, 10) || 3; }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function isaret(p) { return p === 1 ? 'X' : 'O'; }
  function cevrimici() { return mod() === 'cevrimici'; }
  // Çevrim içi: sunucu durumu { g, sira (koltuk), beyaz (X'i alan koltuk) }
  function od() { return cv.son && cv.son.durum ? cv.son.durum : null; }
  function koltuk(p) { var o = od(); var b = o ? o.beyaz : 0; return p === 1 ? b : 1 - b; }
  function benim() { var s = cv.son, o = od(); return s && o && s.koltuk !== o.beyaz ? 2 : 1; }
  function oyuncuAdi(p) {
    if (cevrimici()) { var s = cv.son, o = s && s.oyuncular ? s.oyuncular[koltuk(p)] : null; return o ? cv.avatar(o.av) + ' ' + o.ad : (p === benim() ? O.t('sen') : '...'); }
    return mod() === 'ai' ? (p === insan ? O.t('sen') : '🤖 ' + O.t('bilgisayar')) : isaret(p); }

  function yeniOyun() {
    clearTimeout(bekle); gonderildi = false;
    cv.oyun = 'xox' + boyut();
    $('cevrimici').hidden = !cevrimici();
    $('yeni').style.display = cevrimici() ? 'none' : '';
    if (cevrimici()) { $('seviyeKutu').style.display = 'none'; if (!cv.aktif) cv.ciz(); d = od() ? K.kopya(od().g) : K.yeni(boyut()); ciz(); return; }
    if (cv.aktif) cv.ayril();
    d = K.yeni(boyut());
    // X her zaman başlar; insan sırayla X ve O olur
    insan = mod() === 'ai' ? baslayan : 1;
    baslayan = 3 - baslayan;
    $('seviyeKutu').style.display = mod() === 'ai' ? '' : 'none';
    ciz(); bilgisayar();
  }

  function bilgisayar() {
    if (mod() !== 'ai' || d.bitti || d.sira === insan) return;
    bekle = setTimeout(function () { K.oyna(d, Z.hamle(d, seviye())); bitti(); ciz(); }, 420);
  }

  function bitti() { if (d.bitti) skor[d.kazanan]++; }

  function siramMi() {
    if (d.bitti) return false;
    if (cevrimici()) return !gonderildi && cv.benimSiram() && d.sira === benim();
    return mod() !== 'ai' || d.sira === insan;
  }

  function cvMesaj(m) {
    gonderildi = false;
    if (!m || !m.durum) { if (cevrimici()) { d = K.yeni(boyut()); ciz(); } return; }
    d = K.kopya(m.durum.g);
    if ($('boyut').value !== String(d.n)) $('boyut').value = String(d.n);
    if (m.sonuc && (m.sonuc.neden === 'teslim' || m.sonuc.neden === 'anlasma')) d.bitti = true;
    ciz();
  }

  function tikla(i) {
    if (!siramMi()) return;
    if (cevrimici()) {
      var y = K.kopya(d);
      if (!K.oyna(y, i)) return;
      gonderildi = true;
      cv.gonder({ tip: 'hamle', i: i, hamleNo: cv.son.hamleNo });
      d = y; ciz(); return;
    }
    if (!K.oyna(d, i)) return;
    bitti(); ciz(); bilgisayar();
  }

  function ciz() {
    var n = d.n, h = '';
    var benimSira = siramMi();
    for (var i = 0; i < n * n; i++) {
      var v = d.t[i];
      h += '<button class="xo-hucre' + (i === d.son ? ' yeni' : '') + (d.cizgi && d.cizgi.indexOf(i) >= 0 ? ' kazanan' : '') + '" data-i="' + i + '"' + (v || !benimSira ? ' disabled' : '') + ' aria-label="' + (v ? isaret(v) : (((i / n) | 0) + 1) + '-' + (i % n + 1)) + '">' + (v ? SVG[v] : '') + '</button>';
    }
    var t = $('tahta'); t.className = 'xo-tahta n' + n; t.style.gridTemplateColumns = t.style.gridTemplateRows = 'repeat(' + n + ', minmax(0, 1fr))'; t.innerHTML = h;
    var cs = cevrimici() && cv.son && cv.son.skor ? cv.son.skor : null;
    $('skorX').textContent = 'X · ' + oyuncuAdi(1) + ': ' + (cs ? cs[koltuk(1)] : skor[1]);
    $('skorO').textContent = 'O · ' + oyuncuAdi(2) + ': ' + (cs ? cs[koltuk(2)] : skor[2]);
    $('skorB').textContent = O.t('berabere') + ': ' + skor[0];
    $('skorX').classList.toggle('aktif', !d.bitti && d.sira === 1);
    $('skorO').classList.toggle('aktif', !d.bitti && d.sira === 2);
    var m, sn = cevrimici() && cv.son ? cv.son.sonuc : null;
    if (sn && sn.neden === 'teslim') m = bicim(O.t('cvTeslimOldu'), { ad: oyuncuAdi(sn.kazanan === koltuk(1) ? 2 : 1) });
    else if (sn && sn.neden === 'anlasma') m = O.t('beraberlik');
    else if (d.bitti && cevrimici()) m = !d.kazanan ? O.t('beraberlik') : (d.kazanan === benim() ? O.t('kazandin') : bicim(O.t('kazandiB'), { b: oyuncuAdi(d.kazanan) }));
    else if (cevrimici()) m = d.sira === benim() ? bicim(O.t('senin'), { b: isaret(benim()) }) : bicim(O.t('cvSiraRakipte'), { ad: oyuncuAdi(d.sira) });
    else if (d.bitti) {
      if (!d.kazanan) m = O.t('beraberlik');
      else if (mod() === 'ai') m = O.t(d.kazanan === insan ? 'kazandin' : 'kaybettin');
      else m = bicim(O.t('kazandiB'), { b: isaret(d.kazanan) });
    } else if (mod() === 'ai') m = d.sira === insan ? bicim(O.t('senin'), { b: isaret(insan) }) : O.t('dusunuyor');
    else m = bicim(O.t('siraOyuncu'), { b: isaret(d.sira) });
    $('durum').textContent = m;
  }

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }

  $('tahta').addEventListener('click', function (e) { var b = e.target.closest('.xo-hucre'); if (b && !b.disabled) tikla(+b.getAttribute('data-i')); });
  $('yeni').addEventListener('click', yeniOyun);
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-xox-ayar') || '{}');
    ['mod', 'boyut', 'seviye'].forEach(function (k) { if (ka[k] && ka[k] !== 'cevrimici') $(k).value = ka[k]; });
  } catch (e) {}
  ['mod', 'boyut', 'seviye'].forEach(function (k) {
    $(k).addEventListener('change', function () {
      try { localStorage.setItem('vmt-xox-ayar', JSON.stringify({ mod: $('mod').value, boyut: $('boyut').value, seviye: $('seviye').value })); } catch (e) {}
      if (k !== 'seviye') { skor = { 1: 0, 2: 0, 0: 0 }; baslayan = 1; }
      yeniOyun();
    });
  });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); if (d) ciz(); });
  cv.metinEkle(METIN);
  cv.kur({ oyun: 'xox' + boyut(), O: O, panel: $('cevrimici'), mesaj: cvMesaj, beraberlik: true });
  O.kur(METIN);
  var davet = cv.davetKodu();
  if (davet) $('mod').value = 'cevrimici';
  yeniOyun();
  if (davet) {
    var adKutusu = document.getElementById('cvAd');
    if (adKutusu && adKutusu.value) cv.katil(davet);
    else { var kk = document.getElementById('cvKod'); if (kk) kk.value = davet; }
  }

  window.XoxOyun = { durum: function () { return d; }, tikla: tikla };
})();
