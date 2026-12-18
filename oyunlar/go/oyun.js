/* Go: arayüz, bilgisayar rakip, iki kişilik oyun ve sayım */
(function () {
  'use strict';

  var G = window.GoKural, Z = window.GoZeka, O = window.Ortak;
  var SVG = 'http://www.w3.org/2000/svg';

  var METIN = {
    ky: {
      sayfaBasligi: 'Го', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Го', altBaslik: 'Тактада аймак курча, атаандаштын таштарын ал. Компьютерге каршы же эки киши. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', renk: 'Түс', siyahRenk: 'Кара (биринчи)', beyazRenk: 'Ак', boyut: 'Такта',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка', pas: 'Өтүү', teslim: 'Багынуу', onayla: 'Жыйынтыкты бекитүү',
      sen: 'Сиз', bilgisayar: 'Компьютер', siyah: 'Кара', beyaz: 'Ак', esir: 'олжо', komi: 'коми',
      siraSen: 'Сиздин кезегиңиз.', siraOyuncu: '{ad} жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...', pasGecti: '{ad} өттү.',
      sayim: 'Эки оюнчу тең өттү. Өлүк топтор белгиленди: туура эмес болсо, топту басып оңдоңуз, анан жыйынтыкты бекитиңиз.',
      sonuc: '{ad} {fark} упай менен жеңди. Кара {s}, Ак {b}.', teslimOldu: '{ad} багынды. {kazanan} жеңди.',
      kural: [
        'Оюнчулар кезек менен сызыктардын кесилишине таш коюшат. Кара биринчи жүрөт. Коюлган таш жылбайт.',
        'Таштын же туташкан таштар тобунун жанындагы бош кесилиштер анын «дем алуусу». Атаандаш бардык дем алууну жапса, топ тактадан алынат.',
        'Өз ташын дем алуусуз калтыруучу жүрүш (өзүн-өзү өлтүрүү) жана тактанын мурунку абалын кайталаган жүрүш (ко) тыюу салынат.',
        'Жүрүш кылгыңыз келбесе «Өтүү» басыңыз. Эки оюнчу катары менен өтсө, оюн бүтөт.',
        'Эсеп кытай эрежеси менен: тактадагы тирүү таштар жана курчалган бош аймак саналат. Ак кийин жүргөнү үчүн 7,5 упай (коми) алат.'
      ]
    },
    ru: {
      sayfaBasligi: 'Го', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Го', altBaslik: 'Окружайте территорию и захватывайте камни соперника. Против компьютера или вдвоём. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', renk: 'Цвет', siyahRenk: 'Чёрные (первыми)', beyazRenk: 'Белые', boyut: 'Доска',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить', pas: 'Пас', teslim: 'Сдаться', onayla: 'Подтвердить итог',
      sen: 'Вы', bilgisayar: 'Компьютер', siyah: 'Чёрные', beyaz: 'Белые', esir: 'пленные', komi: 'коми',
      siraSen: 'Ваш ход.', siraOyuncu: 'Ходят {ad}.', dusunuyor: 'Компьютер думает...', pasGecti: '{ad}: пас.',
      sayim: 'Оба игрока спасовали. Мёртвые группы отмечены: если неверно, нажмите на группу, затем подтвердите итог.',
      sonuc: 'Победа: {ad}, на {fark} очк. Чёрные {s}, белые {b}.', teslimOldu: '{ad} сдались. Победа: {kazanan}.',
      kural: [
        'Игроки по очереди ставят камни на пересечения линий. Первыми ходят чёрные. Поставленный камень не двигается.',
        'Свободные пересечения рядом с камнем или связанной группой камней — её «дамэ». Если соперник закрыл все дамэ, группа снимается с доски.',
        'Запрещены самоубийственный ход (оставляющий свою группу без дамэ) и ход, повторяющий прежнюю позицию (ко).',
        'Если не хотите ходить, нажмите «Пас». Два паса подряд завершают игру.',
        'Подсчёт по китайским правилам: живые камни на доске плюс окружённая пустая территория. Белые получают 7,5 очка (коми) за то, что ходят вторыми.'
      ]
    },
    tr: {
      sayfaBasligi: 'Go', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Go', altBaslik: 'Tahtada alan kuşat, rakibin taşlarını al. Bilgisayara karşı ya da iki kişi. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', renk: 'Renk', siyahRenk: 'Siyah (ilk oynar)', beyazRenk: 'Beyaz', boyut: 'Tahta',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al', pas: 'Pas', teslim: 'Teslim ol', onayla: 'Sonucu onayla',
      sen: 'Sen', bilgisayar: 'Bilgisayar', siyah: 'Siyah', beyaz: 'Beyaz', esir: 'esir', komi: 'komi',
      siraSen: 'Sıra sende.', siraOyuncu: 'Sıra {ad} oyuncusunda.', dusunuyor: 'Bilgisayar düşünüyor...', pasGecti: '{ad} pas geçti.',
      sayim: 'İki oyuncu da pas geçti. Ölü gruplar işaretlendi: yanlışsa gruba dokunarak düzelt, sonra sonucu onayla.',
      sonuc: '{ad} {fark} puan farkla kazandı. Siyah {s}, Beyaz {b}.', teslimOldu: '{ad} teslim oldu. {kazanan} kazandı.',
      kural: [
        'Oyuncular sırayla çizgilerin kesiştiği noktalara taş koyar. İlk hamleyi siyah yapar. Konan taş yer değiştirmez.',
        'Bir taşın ya da bitişik taş grubunun yanındaki boş noktalar onun «nefesi»dir. Rakip bütün nefesleri kapatırsa grup tahtadan alınır.',
        'Kendi grubunu nefessiz bırakan hamle (intihar) ve tahtanın önceki bir konumunu tekrarlayan hamle (ko) yasaktır.',
        'Hamle yapmak istemezsen «Pas»a bas. İki oyuncu art arda pas geçerse oyun biter.',
        'Sayım Çin usulüyle yapılır: tahtadaki canlı taşlar ve kuşatılan boş alan sayılır. Beyaz ikinci oynadığı için 7,5 puan (komi) alır.'
      ]
    },
    en: {
      sayfaBasligi: 'Go', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Go', altBaslik: 'Surround territory and capture your opponent\'s stones. Against the computer or two players. No ads, free.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', renk: 'Colour', siyahRenk: 'Black (moves first)', beyazRenk: 'White', boyut: 'Board',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo', pas: 'Pass', teslim: 'Resign', onayla: 'Confirm result',
      sen: 'You', bilgisayar: 'Computer', siyah: 'Black', beyaz: 'White', esir: 'captures', komi: 'komi',
      siraSen: 'Your move.', siraOyuncu: '{ad} to move.', dusunuyor: 'The computer is thinking...', pasGecti: '{ad} passed.',
      sayim: 'Both players passed. Dead groups are marked: if something is wrong, tap a group to fix it, then confirm the result.',
      sonuc: '{ad} wins by {fark}. Black {s}, White {b}.', teslimOldu: '{ad} resigned. {kazanan} wins.',
      kural: [
        'Players take turns placing stones on the intersections of the lines. Black moves first. A stone never moves once placed.',
        'The empty points next to a stone or a connected group are its liberties. When the opponent fills all of them, the group is removed.',
        'Suicide (leaving your own group with no liberties) and a move that repeats an earlier position (ko) are not allowed.',
        'If you do not want to move, press Pass. Two passes in a row end the game.',
        'Scoring follows Chinese rules: living stones on the board plus surrounded empty area. White receives 7.5 points (komi) for moving second.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var d = null, gecmis = [], oyunNo = 0, mesgul = false, insan = 1, olu = null, sonuc = null, mesaj = '', hayalet = -1;

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function ai() { return $('mod').value === 'ai'; }
  function ad(renk) {
    if (ai()) return renk === insan ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
    return O.t(renk === 1 ? 'siyah' : 'beyaz');
  }
  function sayimda() { return d && d.bitti && d.neden === 'pas' && !sonuc; }
  function insanSirasi() { return d && !d.bitti && !mesgul && (!ai() || d.sira === insan); }

  function yeniOyun() {
    oyunNo++; mesgul = false; olu = null; sonuc = null; mesaj = ''; hayalet = -1;
    d = G.baslangic(parseInt($('boyut').value, 10) || 9, 7.5);
    gecmis = [];
    insan = $('renk').value === '2' ? 2 : 1;
    tahtaKur(); ciz(); siraKontrol();
  }

  function oyna(p) {
    var once = d.sira;
    var yedek = G.kopya(d);
    if (G.oyna(d, p) === null) return false;
    gecmis.push(yedek);
    mesaj = p === -1 ? bicim(O.t('pasGecti'), { ad: ad(once) }) : '';
    if (d.bitti) { olu = Z.oluTahmin(d); }
    ciz(); siraKontrol();
    return true;
  }

  function siraKontrol() {
    if (d.bitti || !ai() || d.sira === insan) { durum(); return; }
    mesgul = true; durum();
    var no = oyunNo;
    setTimeout(function () {
      Z.dusun(d, parseInt($('seviye').value, 10) || 2, function (p) {
        if (no !== oyunNo) return;
        mesgul = false;
        if (!oyna(p)) oyna(-1);
      });
    }, 200);
  }

  function tikla(p) {
    if (sayimda()) {
      if (!d.b[p]) return;
      // Grubu ölü/canlı arasında çevir
      var g = G.grup(d.b, d.N, p).taslar, yeni = !olu[p];
      for (var i = 0; i < g.length; i++) { if (yeni) olu[g[i]] = 1; else delete olu[g[i]]; }
      ciz(); durum(); return;
    }
    if (!insanSirasi()) return;
    oyna(p);
  }

  function geriAl() {
    if (!gecmis.length) return;
    oyunNo++; mesgul = false; olu = null; sonuc = null; mesaj = '';
    var hedef = gecmis.pop();
    if (ai()) while (hedef.sira !== insan && gecmis.length) hedef = gecmis.pop();
    d = hedef;
    ciz(); siraKontrol();
  }

  function teslim() {
    if (!d || d.bitti) return;
    var kim = ai() ? insan : d.sira;
    oyunNo++; mesgul = false;
    d.bitti = true; d.neden = 'teslim'; d.teslim = kim;
    sonuc = { teslim: kim };
    ciz(); durum();
  }

  function onayla() {
    if (!sayimda()) return;
    var s = G.say(d, olu);
    sonuc = { s: s.siyah, b: s.beyaz };
    ciz(); durum();
  }

  /* ---------- Çizim ---------- */
  function el(ad, ozellik, ebeveyn) {
    var e = document.createElementNS(SVG, ad);
    for (var k in ozellik) e.setAttribute(k, ozellik[k]);
    if (ebeveyn) ebeveyn.appendChild(e);
    return e;
  }

  var adim = 0, kenar = 0, katTas, katIsaret;
  function xy(p) { return [kenar + (p % d.N) * adim, kenar + ((p / d.N) | 0) * adim]; }

  function tahtaKur() {
    var N = d.N, boy = 1000;
    adim = boy / (N + 1); kenar = adim;
    var svg = el('svg', { viewBox: '0 0 ' + boy + ' ' + boy, role: 'img' });
    var defs = el('defs', {}, svg);
    var gs = el('radialGradient', { id: 'goSiyah', cx: '35%', cy: '30%', r: '70%' }, defs);
    el('stop', { offset: '0', 'stop-color': '#6b6560' }, gs); el('stop', { offset: '1', 'stop-color': '#0d0b0a' }, gs);
    var gb = el('radialGradient', { id: 'goBeyaz', cx: '35%', cy: '30%', r: '75%' }, defs);
    el('stop', { offset: '0', 'stop-color': '#ffffff' }, gb); el('stop', { offset: '1', 'stop-color': '#d9cfbd' }, gb);
    var cz = el('g', { class: 'go-cizgi' }, svg);
    for (var i = 0; i < N; i++) {
      var a = kenar + i * adim, son = kenar + (N - 1) * adim;
      el('line', { x1: kenar, y1: a, x2: son, y2: a }, cz);
      el('line', { x1: a, y1: kenar, x2: a, y2: son }, cz);
    }
    // Yıldız noktaları
    var yildiz = N === 9 ? [2, 4, 6] : N === 13 ? [3, 6, 9] : [3, 9, 15];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
      if (N === 9 && (r === 1) !== (c === 1)) continue;
      el('circle', { cx: kenar + yildiz[c] * adim, cy: kenar + yildiz[r] * adim, r: adim * 0.1, class: 'go-yildiz' }, svg);
    }
    // Koordinatlar
    var harf = 'ABCDEFGHJKLMNOPQRST', kg = el('g', { class: 'go-koor' }, svg);
    for (var k = 0; k < N; k++) {
      var t1 = el('text', { x: kenar + k * adim, y: kenar * 0.45 }, kg); t1.textContent = harf[k];
      var t2 = el('text', { x: kenar * 0.4, y: kenar + k * adim }, kg); t2.textContent = N - k;
    }
    katIsaret = el('g', {}, svg);
    katTas = el('g', {}, svg);
    var tik = el('g', {}, svg);
    for (var p = 0; p < N * N; p++) {
      var q = xy(p);
      var rr = el('rect', { x: q[0] - adim / 2, y: q[1] - adim / 2, width: adim, height: adim, class: 'go-tik', 'data-p': p }, tik);
    }
    tik.addEventListener('click', function (e) { var p = e.target.getAttribute('data-p'); if (p != null) tikla(+p); });
    tik.addEventListener('mouseover', function (e) { var p = e.target.getAttribute('data-p'); if (p != null) { hayalet = +p; hayaletCiz(); } });
    tik.addEventListener('mouseleave', function () { hayalet = -1; hayaletCiz(); });
    var kap = $('tahta'); kap.innerHTML = ''; kap.appendChild(svg);
    kap.className = 'go-tahta n' + N;
  }

  var hayaletEl = null;
  function hayaletCiz() {
    if (hayaletEl) { hayaletEl.remove(); hayaletEl = null; }
    if (hayalet < 0 || !insanSirasi() || d.b[hayalet] || !G.yasal(d, hayalet)) return;
    var q = xy(hayalet);
    hayaletEl = el('circle', { cx: q[0], cy: q[1], r: adim * 0.46, fill: d.sira === 1 ? 'url(#goSiyah)' : 'url(#goBeyaz)', class: 'go-hayalet' }, katTas);
  }

  function ciz() {
    if (!d) return;
    katTas.innerHTML = ''; katIsaret.innerHTML = ''; hayaletEl = null;
    var gosterSayim = d.bitti && d.neden === 'pas' && olu;
    var sahip = gosterSayim ? G.say(d, olu).sahip : null;
    for (var p = 0; p < d.N * d.N; p++) {
      var q = xy(p), v = d.b[p];
      if (v) {
        var g = el('g', { class: 'go-tas' + (gosterSayim && olu[p] ? ' olu' : '') }, katTas);
        el('circle', { cx: q[0] + adim * 0.04, cy: q[1] + adim * 0.06, r: adim * 0.47, class: 'go-golge' }, g);
        el('circle', { cx: q[0], cy: q[1], r: adim * 0.47, fill: v === 1 ? 'url(#goSiyah)' : 'url(#goBeyaz)' }, g);
        if (p === d.son && !gosterSayim) el('circle', { cx: q[0], cy: q[1], r: adim * 0.16, class: 'go-son ' + (v === 1 ? 'a' : 'k') }, g);
      }
      if (sahip && (sahip[p] === 1 || sahip[p] === 2) && (!v || olu[p])) {
        el('rect', { x: q[0] - adim * 0.17, y: q[1] - adim * 0.17, width: adim * 0.34, height: adim * 0.34, class: 'go-alan ' + (sahip[p] === 1 ? 's' : 'b') }, katIsaret);
      }
    }
    if (hayalet >= 0) hayaletCiz();
    $('esirSiyah').textContent = d.esir[1]; $('esirBeyaz').textContent = d.esir[2];
    $('adSiyah').textContent = ad(1); $('adBeyaz').textContent = ad(2);
    $('siraSiyah').className = 'tk-sira' + (!d.bitti && d.sira === 1 ? ' aktif' : '');
    $('siraBeyaz').className = 'tk-sira' + (!d.bitti && d.sira === 2 ? ' aktif' : '');
    $('geriAl').disabled = !gecmis.length || mesgul;
    $('pasBtn').disabled = !insanSirasi();
    $('teslimBtn').disabled = d.bitti;
    $('onaylaBtn').hidden = !sayimda();
  }

  function durum() {
    var t;
    if (sonuc && sonuc.teslim) t = bicim(O.t('teslimOldu'), { ad: ad(sonuc.teslim), kazanan: ad(3 - sonuc.teslim) });
    else if (sonuc) {
      var fark = Math.abs(sonuc.s - sonuc.b);
      t = bicim(O.t('sonuc'), { ad: ad(sonuc.s > sonuc.b ? 1 : 2), fark: String(fark).replace('.', O.dil === 'en' ? '.' : ','), s: sonuc.s, b: String(sonuc.b).replace('.', O.dil === 'en' ? '.' : ',') });
    } else if (sayimda()) t = O.t('sayim');
    else if (mesgul) t = O.t('dusunuyor');
    else if (ai()) t = O.t('siraSen');
    else t = bicim(O.t('siraOyuncu'), { ad: ad(d.sira) });
    $('durum').textContent = (mesaj && !d.bitti ? mesaj + ' ' : '') + t;
    ciz();
  }

  /* ---------- Kurulum ---------- */
  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  function ayarGoster() { $('seviyeKutu').hidden = !ai(); $('renkKutu').hidden = !ai(); }
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-go-ayar') || '{}');
    ['mod', 'seviye', 'renk', 'boyut'].forEach(function (id) { if (ka[id]) $(id).value = ka[id]; });
  } catch (e) {}
  ['mod', 'seviye', 'renk', 'boyut'].forEach(function (id) {
    $(id).addEventListener('change', function () {
      var a = {}; ['mod', 'seviye', 'renk', 'boyut'].forEach(function (k) { a[k] = $(k).value; });
      try { localStorage.setItem('vmt-go-ayar', JSON.stringify(a)); } catch (e) {}
      ayarGoster(); yeniOyun();
    });
  });
  $('yeni').addEventListener('click', yeniOyun);
  $('geriAl').addEventListener('click', geriAl);
  $('pasBtn').addEventListener('click', function () { if (insanSirasi()) oyna(-1); });
  $('teslimBtn').addEventListener('click', teslim);
  $('onaylaBtn').addEventListener('click', onayla);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); if (d) durum(); });
  O.kur(METIN);
  ayarGoster();
  yeniOyun();

  window.GoOyun = { durum: function () { return d; }, tikla: tikla, pas: function () { oyna(-1); }, onayla: onayla, yeniOyun: yeniOyun, olu: function () { return olu; } };
})();
