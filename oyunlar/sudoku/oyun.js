/* Sudoku: arayüz, notlar, ipucu, süre ve rekor */
(function () {
  'use strict';

  var K = window.SudokuKural, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Судоку', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Судоку', altBaslik: 'Ар бир катарга, тилкеге жана 3×3 чарчыга 1ден 9га чейинки сандарды кой. Жарнамасыз жана акысыз.',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', uzman: 'Чебер',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка', sil: 'Өчүрүү', not: 'Белги', ipucu: 'Жардам',
      hataGoster: 'Каталарды көрсөт', sure: 'Убакыт', hata: 'Ката', rekor: 'Рекорд',
      bitti: 'Куттуктайбыз! Судоку {sure} убакытта чечилди.', yeniRekor: 'Жаңы рекорд!', devamEdiyor: 'Уячаны тандап, сан киргизиңиз.',
      kural: [
        '9×9 тактада ар бир катар, ар бир тилке жана ар бир 3×3 чарчы 1ден 9га чейинки сандарды бир жолудан камтышы керек.',
        'Уячаны тандап, төмөнкү баскычтардан же клавиатурадан сан киргизиңиз. Башынан берилген сандарды өзгөртүүгө болбойт.',
        '«Белги» режиминде уячага бир нече кичине сан жазып, мүмкүн болгон варианттарды белгилей аласыз.',
        '«Жардам» тандалган уячанын (же бош бир уячанын) туура санын ачат. Ар бир табышмактын бир гана чечими бар.'
      ]
    },
    ru: {
      sayfaBasligi: 'Судоку', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Судоку', altBaslik: 'Расставьте цифры от 1 до 9 в каждой строке, столбце и квадрате 3×3. Без рекламы и бесплатно.',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', uzman: 'Мастер',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить', sil: 'Стереть', not: 'Заметки', ipucu: 'Подсказка',
      hataGoster: 'Показывать ошибки', sure: 'Время', hata: 'Ошибки', rekor: 'Рекорд',
      bitti: 'Поздравляем! Судоку решено за {sure}.', yeniRekor: 'Новый рекорд!', devamEdiyor: 'Выберите клетку и введите цифру.',
      kural: [
        'На поле 9×9 в каждой строке, каждом столбце и каждом квадрате 3×3 цифры от 1 до 9 должны встречаться ровно один раз.',
        'Выберите клетку и введите цифру кнопками под полем или с клавиатуры. Исходные цифры менять нельзя.',
        'В режиме «Заметки» можно записать в клетку несколько маленьких цифр-кандидатов.',
        '«Подсказка» открывает верную цифру выбранной (или любой пустой) клетки. У каждой задачи ровно одно решение.'
      ]
    },
    tr: {
      sayfaBasligi: 'Sudoku', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Sudoku', altBaslik: 'Her satıra, sütuna ve 3×3 kutuya 1\'den 9\'a kadar rakamları yerleştir. Reklamsız ve ücretsiz.',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', uzman: 'Usta',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al', sil: 'Sil', not: 'Not', ipucu: 'İpucu',
      hataGoster: 'Hataları göster', sure: 'Süre', hata: 'Hata', rekor: 'Rekor',
      bitti: 'Tebrikler! Sudoku {sure} sürede çözüldü.', yeniRekor: 'Yeni rekor!', devamEdiyor: 'Bir hücre seç ve rakam gir.',
      kural: [
        '9×9 tahtada her satır, her sütun ve her 3×3 kutu 1\'den 9\'a kadar rakamları birer kez içermelidir.',
        'Bir hücre seçip alttaki düğmelerle ya da klavyeyle rakam gir. Baştan verilen rakamlar değiştirilemez.',
        '«Not» kipinde bir hücreye birkaç küçük aday rakam yazabilirsin.',
        '«İpucu» seçili (ya da boş bir) hücrenin doğru rakamını açar. Her bulmacanın tek bir çözümü vardır.'
      ]
    },
    en: {
      sayfaBasligi: 'Sudoku', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Sudoku', altBaslik: 'Place the digits 1 to 9 in every row, column and 3×3 box. No ads, free to play.',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', uzman: 'Expert',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo', sil: 'Erase', not: 'Notes', ipucu: 'Hint',
      hataGoster: 'Show mistakes', sure: 'Time', hata: 'Mistakes', rekor: 'Best',
      bitti: 'Well done! Sudoku solved in {sure}.', yeniRekor: 'New best time!', devamEdiyor: 'Pick a cell and enter a digit.',
      kural: [
        'On the 9×9 board every row, every column and every 3×3 box must contain each digit from 1 to 9 exactly once.',
        'Pick a cell and enter a digit with the buttons below or the keyboard. The given digits cannot be changed.',
        'In Notes mode you can pencil several small candidate digits into a cell.',
        'Hint reveals the correct digit of the selected (or any empty) cell. Every puzzle has exactly one solution.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var KAYIT = 'vmt-sudoku-kayit';
  var d = null, secili = -1, notKipi = false, gecmis = [], sayac = null;

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function sureYaz(sn) { var m = Math.floor(sn / 60), s = sn % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function rekorAl(sv) { try { return parseInt(localStorage.getItem('vmt-sudoku-rekor-' + sv), 10) || 0; } catch (e) { return 0; } }

  function kaydet() { try { localStorage.setItem(KAYIT, JSON.stringify(d)); } catch (e) {} }

  function yeniOyun() {
    var sv = parseInt($('seviye').value, 10) || 2;
    var u = K.uret(sv);
    var notlar = [];
    for (var i = 0; i < 81; i++) notlar.push(0);
    d = { sv: sv, verilen: u.bulmaca.map(function (x) { return x ? 1 : 0; }), g: u.bulmaca.slice(), cozum: u.cozum, notlar: notlar, sure: 0, hata: 0, bitti: false };
    secili = -1; gecmis = [];
    kaydet(); ciz(); bilgi();
  }

  function bitisKontrol() {
    for (var i = 0; i < 81; i++) if (d.g[i] !== d.cozum[i]) return;
    d.bitti = true; secili = -1;
    var r = rekorAl(d.sv), mesaj = bicim(O.t('bitti'), { sure: sureYaz(d.sure) });
    if (!r || d.sure < r) { try { localStorage.setItem('vmt-sudoku-rekor-' + d.sv, String(d.sure)); } catch (e) {} if (r) mesaj += ' ' + O.t('yeniRekor'); }
    $('durum').textContent = mesaj;
    $('tahta').classList.add('cozuldu');
  }

  function yaz(rakam) {
    if (!d || d.bitti || secili < 0 || d.verilen[secili]) return;
    var h = secili;
    gecmis.push({ h: h, g: d.g[h], n: d.notlar[h] });
    if (gecmis.length > 300) gecmis.shift();
    if (notKipi && rakam) {
      if (d.g[h]) return;
      d.notlar[h] ^= 1 << rakam;
    } else {
      d.g[h] = d.g[h] === rakam ? 0 : rakam;
      d.notlar[h] = 0;
      if (d.g[h]) {
        if (d.g[h] !== d.cozum[h]) d.hata++;
        // Aynı satır, sütun ve kutudaki notlardan bu rakam düşülür
        var k = K.KOMSU[h];
        for (var j = 0; j < k.length; j++) d.notlar[k[j]] &= ~(1 << d.g[h]);
      }
    }
    kaydet(); bitisKontrol(); ciz(); bilgi();
  }

  function ipucu() {
    if (!d || d.bitti) return;
    var h = secili;
    if (h < 0 || d.verilen[h] || d.g[h] === d.cozum[h]) {
      var bos = [];
      for (var i = 0; i < 81; i++) if (d.g[i] !== d.cozum[i]) bos.push(i);
      if (!bos.length) return;
      h = bos[Math.floor(Math.random() * bos.length)];
    }
    secili = h;
    var eskiNot = notKipi; notKipi = false;
    if (d.g[h]) d.g[h] = 0;
    yaz(d.cozum[h]);
    notKipi = eskiNot;
    d.sure += 15; kaydet(); bilgi();
  }

  function geriAl() {
    var s = gecmis.pop();
    if (!s || !d || d.bitti) return;
    d.g[s.h] = s.g; d.notlar[s.h] = s.n; secili = s.h;
    kaydet(); ciz(); bilgi();
  }

  /* ---------- Çizim ---------- */
  function tahtaKur() {
    var t = $('tahta'), html = '';
    for (var i = 0; i < 81; i++) html += '<button class="sd-h" data-h="' + i + '" aria-label="' + (K.SATIR[i] + 1) + ',' + (K.SUTUN[i] + 1) + '"></button>';
    t.innerHTML = html;
    t.addEventListener('click', function (e) {
      var b = e.target.closest('.sd-h');
      if (!b || !d || d.bitti) return;
      secili = +b.getAttribute('data-h'); ciz();
    });
    var tus = '';
    for (var r = 1; r <= 9; r++) tus += '<button class="oy-dugme sd-rakam" data-r="' + r + '">' + r + '<small></small></button>';
    $('tuslar').innerHTML = tus;
    $('tuslar').addEventListener('click', function (e) {
      var b = e.target.closest('.sd-rakam');
      if (b) yaz(+b.getAttribute('data-r'));
    });
  }

  function ciz() {
    if (!d) return;
    var hucreler = $('tahta').children, cat = $('hataGoster').checked ? K.catismalar(d.g) : {};
    var sRakam = secili >= 0 ? d.g[secili] : 0;
    for (var i = 0; i < 81; i++) {
      var b = hucreler[i], v = d.g[i], s = 'sd-h';
      if (d.verilen[i]) s += ' verilen';
      if (i === secili) s += ' secili';
      else if (secili >= 0 && (K.SATIR[i] === K.SATIR[secili] || K.SUTUN[i] === K.SUTUN[secili] || K.KUTU[i] === K.KUTU[secili])) s += ' iliskili';
      if (v && sRakam && v === sRakam && i !== secili) s += ' ayni';
      if (v && !d.verilen[i] && $('hataGoster').checked && (cat[i] || v !== d.cozum[i])) s += ' yanlis';
      b.className = s;
      if (v) b.textContent = v;
      else if (d.notlar[i]) {
        var n = '<span class="sd-not">';
        for (var r = 1; r <= 9; r++) n += '<i>' + (d.notlar[i] & (1 << r) ? r : '') + '</i>';
        b.innerHTML = n + '</span>';
      } else b.textContent = '';
    }
    // Tamamlanan rakamların sayısı tuşlarda gösterilir
    var say = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    for (var j = 0; j < 81; j++) if (d.g[j] === d.cozum[j]) say[d.g[j]]++;
    var tuslar = $('tuslar').children;
    for (var t = 0; t < 9; t++) {
      tuslar[t].classList.toggle('tamam', say[t + 1] >= 9);
      tuslar[t].querySelector('small').textContent = 9 - say[t + 1] > 0 ? 9 - say[t + 1] : '';
    }
    $('notBtn').classList.toggle('ana', notKipi);
    $('tahta').classList.toggle('cozuldu', !!d.bitti);
  }

  function bilgi() {
    if (!d) return;
    $('sure').textContent = sureYaz(d.sure);
    $('hata').textContent = d.hata;
    var r = rekorAl(d.sv);
    $('rekor').textContent = r ? sureYaz(r) : '-';
    if (!d.bitti) $('durum').textContent = O.t('devamEdiyor');
  }

  /* ---------- Klavye ---------- */
  document.addEventListener('keydown', function (e) {
    if (!d || d.bitti || e.ctrlKey || e.metaKey || e.altKey) {
      if (d && (e.ctrlKey || e.metaKey) && e.key === 'z') { geriAl(); e.preventDefault(); }
      return;
    }
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    var k = e.key;
    if (k >= '1' && k <= '9') { yaz(+k); e.preventDefault(); return; }
    if (k === 'Backspace' || k === 'Delete' || k === '0') { sil(); e.preventDefault(); return; }
    if (k === 'n' || k === 'N') { notKipi = !notKipi; ciz(); return; }
    var yon = { ArrowUp: -9, ArrowDown: 9, ArrowLeft: -1, ArrowRight: 1 }[k];
    if (yon) {
      e.preventDefault();
      if (secili < 0) secili = 40;
      else {
        var r = K.SATIR[secili], c = K.SUTUN[secili];
        if (yon === -9) r = (r + 8) % 9; else if (yon === 9) r = (r + 1) % 9;
        else if (yon === -1) c = (c + 8) % 9; else c = (c + 1) % 9;
        secili = r * 9 + c;
      }
      ciz();
    }
  });

  function sil() {
    if (!d || d.bitti || secili < 0 || d.verilen[secili] || (!d.g[secili] && !d.notlar[secili])) return;
    gecmis.push({ h: secili, g: d.g[secili], n: d.notlar[secili] });
    d.g[secili] = 0; d.notlar[secili] = 0;
    kaydet(); ciz();
  }

  /* ---------- Kurulum ---------- */
  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  tahtaKur();
  $('yeni').addEventListener('click', yeniOyun);
  $('silBtn').addEventListener('click', sil);
  $('notBtn').addEventListener('click', function () { notKipi = !notKipi; ciz(); });
  $('ipucuBtn').addEventListener('click', ipucu);
  $('geriAl').addEventListener('click', geriAl);
  $('hataGoster').addEventListener('change', function () { try { localStorage.setItem('vmt-sudoku-hata', this.checked ? '1' : '0'); } catch (e) {} ciz(); });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  try {
    var sv = localStorage.getItem('vmt-sudoku-seviye'); if (sv) $('seviye').value = sv;
    if (localStorage.getItem('vmt-sudoku-hata') === '0') $('hataGoster').checked = false;
  } catch (e) {}
  $('seviye').addEventListener('change', function () { try { localStorage.setItem('vmt-sudoku-seviye', this.value); } catch (e) {} yeniOyun(); });

  // Sekme görünürken süre işler
  sayac = setInterval(function () {
    if (d && !d.bitti && !document.hidden) { d.sure++; bilgi(); if (d.sure % 10 === 0) kaydet(); }
  }, 1000);

  O.dilDegisince(function () { kurallariCiz(); bilgi(); });
  O.kur(METIN);
  try {
    var k = JSON.parse(localStorage.getItem(KAYIT) || 'null');
    if (k && k.g && k.g.length === 81 && !k.bitti) { d = k; $('seviye').value = String(k.sv); }
  } catch (e) {}
  if (!d) yeniOyun(); else { ciz(); bilgi(); }

  window.SudokuOyun = { durum: function () { return d; }, yaz: yaz, sec: function (h) { secili = h; ciz(); }, yeniOyun: yeniOyun };
})();
