/* Kerpiç: düşen tuğla bulmacası, arayüz ve oyun döngüsü */
(function () {
  'use strict';

  var K = window.KerpicKural, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Керпич', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Керпич', altBaslik: 'Түшкөн кыштарды жайгаштырып, катарларды толтур. Жарнамасыз жана акысыз.',
      ilkSeviye: 'Баштапкы деңгээл', yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', duraklat: 'Тыныгуу', devam: 'Улантуу',
      puan: 'Упай', satir: 'Катар', seviye: 'Деңгээл', rekor: 'Рекорд', siradaki: 'Кийинки',
      durdu: 'Тыныгуу. Улантуу үчүн басыңыз.', bitti: 'Оюн бүттү! Упайыңыз: {puan}', yeniRekor: 'Жаңы рекорд!',
      oyna: 'Оюн уланууда.', baslat: 'Баштоо',
      kural: [
        'Кыштар тактанын үстүнөн бирден түшөт. Аларды солго-оңго жылдырып, айландырып жайгаштырыңыз.',
        'Бир катар толук толгондо ал жок болот жана упай аласыз. Бир убакта канча көп катар өчсө, ошончо көп упай.',
        'Ар 10 катарда деңгээл көтөрүлөт, кыштар тезирээк түшөт.',
        'Кыш тактанын эң үстүнө чейин жетсе, оюн бүтөт.',
        'Баскычтар: ← → жылдыруу, ↑ же X айландыруу, Z тескери айландыруу, ↓ ылдамдатуу, боштук дароо түшүрүү, P тыныгуу. Телефондо тактанын астындагы баскычтарды колдонуңуз.'
      ]
    },
    ru: {
      sayfaBasligi: 'Кирпич', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Кирпич', altBaslik: 'Укладывайте падающие кирпичи и заполняйте ряды. Без рекламы и бесплатно.',
      ilkSeviye: 'Начальный уровень', yeniOyun: 'Новая игра', kurallar: 'Правила', duraklat: 'Пауза', devam: 'Продолжить',
      puan: 'Очки', satir: 'Ряды', seviye: 'Уровень', rekor: 'Рекорд', siradaki: 'Следующий',
      durdu: 'Пауза. Нажмите, чтобы продолжить.', bitti: 'Игра окончена! Ваши очки: {puan}', yeniRekor: 'Новый рекорд!',
      oyna: 'Игра идёт.', baslat: 'Старт',
      kural: [
        'Кирпичи падают сверху по одному. Двигайте их влево и вправо и поворачивайте, чтобы уложить.',
        'Заполненный ряд исчезает и приносит очки. Чем больше рядов сразу, тем больше очков.',
        'Каждые 10 рядов уровень растёт, и кирпичи падают быстрее.',
        'Игра заканчивается, когда кирпичи доходят до самого верха.',
        'Клавиши: ← → сдвиг, ↑ или X поворот, Z обратный поворот, ↓ ускорить, пробел сбросить, P пауза. На телефоне используйте кнопки под полем.'
      ]
    },
    tr: {
      sayfaBasligi: 'Kerpiç', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Kerpiç', altBaslik: 'Düşen tuğlaları yerleştir, sıraları doldur. Reklamsız ve ücretsiz.',
      ilkSeviye: 'Başlangıç seviyesi', yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', duraklat: 'Duraklat', devam: 'Devam',
      puan: 'Puan', satir: 'Sıra', seviye: 'Seviye', rekor: 'Rekor', siradaki: 'Sıradaki',
      durdu: 'Duraklatıldı. Devam etmek için dokunun.', bitti: 'Oyun bitti! Puanınız: {puan}', yeniRekor: 'Yeni rekor!',
      oyna: 'Oyun sürüyor.', baslat: 'Başla',
      kural: [
        'Tuğlalar tahtanın üstünden birer birer düşer. Onları sağa sola kaydırıp döndürerek yerleştirin.',
        'Dolan sıra silinir ve puan kazanırsınız. Aynı anda ne kadar çok sıra silinirse puan o kadar artar.',
        'Her 10 sırada seviye yükselir, tuğlalar daha hızlı düşer.',
        'Tuğlalar tahtanın en üstüne ulaşırsa oyun biter.',
        'Tuşlar: ← → kaydır, ↑ ya da X döndür, Z ters döndür, ↓ hızlandır, boşluk hemen düşür, P duraklat. Telefonda tahtanın altındaki düğmeleri kullanın.'
      ]
    },
    en: {
      sayfaBasligi: 'Kerpich', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Kerpich', altBaslik: 'Stack the falling bricks and fill the rows. No ads, free.',
      ilkSeviye: 'Starting level', yeniOyun: 'New game', kurallar: 'Rules', duraklat: 'Pause', devam: 'Resume',
      puan: 'Score', satir: 'Rows', seviye: 'Level', rekor: 'Best', siradaki: 'Next',
      durdu: 'Paused. Tap to resume.', bitti: 'Game over! Your score: {puan}', yeniRekor: 'New best score!',
      oyna: 'Game on.', baslat: 'Start',
      kural: [
        'Bricks fall from the top one at a time. Slide them left and right and turn them to fit.',
        'A full row disappears and scores points. The more rows you clear at once, the more points you get.',
        'Every 10 rows the level goes up and the bricks fall faster.',
        'The game ends when the bricks reach the very top.',
        'Keys: ← → move, ↑ or X turn, Z turn back, ↓ speed up, space drop, P pause. On a phone, use the buttons under the board.'
      ]
    }
  };

  // Tuğla renkleri: kerpiç, firuze, safran, lacivert, nar, zeytin, erik
  var RENK = [null, '#c2410c', '#0d9488', '#ca8a04', '#1d4ed8', '#be123c', '#4d7c0f', '#7e22ce'];

  var $ = function (id) { return document.getElementById(id); };
  var tahta = $('tahta'), ctx = tahta.getContext('2d'), onTuval = $('siradaki'), onCtx = onTuval.getContext('2d');
  var d = null, durdu = false, basladi = false, sonZaman = 0, birikim = 0, yereDegdi = 0, kaydirmaSay = 0, silAnim = null, istek = 0;
  var REKOR_ANAHTAR = 'vmt-kerpic-rekor';

  function rekor() { try { return parseInt(localStorage.getItem(REKOR_ANAHTAR), 10) || 0; } catch (e) { return 0; } }
  function rekorYaz(p) { try { localStorage.setItem(REKOR_ANAHTAR, String(p)); } catch (e) {} }
  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }

  /* ---------- Çizim ---------- */
  var hucre = 30;
  function boyutla() {
    var dpr = window.devicePixelRatio || 1;
    var kutu = tahta.parentElement.getBoundingClientRect();
    var genis = Math.min(kutu.width, 360);
    var dugmeler = document.querySelector('.kp-dugmeler');
    var alt = dugmeler && getComputedStyle(dugmeler).display !== 'none' ? 100 : 40;
    var ust = kutu.top + window.scrollY;
    var yuksek = Math.max(320, window.innerHeight - Math.min(ust, 260) - alt);
    hucre = Math.max(14, Math.floor(Math.min(genis / K.EN, yuksek / (K.BOY - K.GIZLI))));
    tahta.style.width = hucre * K.EN + 'px'; tahta.style.height = hucre * (K.BOY - K.GIZLI) + 'px';
    tahta.width = hucre * K.EN * dpr; tahta.height = hucre * (K.BOY - K.GIZLI) * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var on = 18;
    onTuval.style.width = on * 4 + 'px'; onTuval.style.height = on * 7 + 'px';
    onTuval.width = on * 4 * dpr; onTuval.height = on * 7 * dpr;
    onCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ciz();
  }

  function tugla(c, x, y, s, renk, saydam) {
    c.globalAlpha = saydam || 1;
    c.fillStyle = renk;
    c.fillRect(x + 1, y + 1, s - 2, s - 2);
    // Kerpiç dokusu: üstte açık, altta koyu kenar ve ortada küçük bir motif
    c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(x + 1, y + 1, s - 2, Math.max(2, s * .12));
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 1, y + s - 1 - Math.max(2, s * .12), s - 2, Math.max(2, s * .12));
    if (s >= 16) {
      var m = s / 2, r = s * .16;
      c.fillStyle = 'rgba(255,255,255,.35)';
      c.beginPath(); c.moveTo(x + m, y + m - r); c.lineTo(x + m + r, y + m); c.lineTo(x + m, y + m + r); c.lineTo(x + m - r, y + m); c.closePath(); c.fill();
    }
    c.globalAlpha = 1;
  }

  function ciz() {
    if (!d) return;
    var W = hucre * K.EN, H = hucre * (K.BOY - K.GIZLI);
    ctx.fillStyle = getComputedStyle(tahta).getPropertyValue('--zemin') || '#2b1d12';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,.05)'; ctx.lineWidth = 1;
    for (var x = 1; x < K.EN; x++) { ctx.beginPath(); ctx.moveTo(x * hucre + .5, 0); ctx.lineTo(x * hucre + .5, H); ctx.stroke(); }
    for (var y = 1; y < K.BOY - K.GIZLI; y++) { ctx.beginPath(); ctx.moveTo(0, y * hucre + .5); ctx.lineTo(W, y * hucre + .5); ctx.stroke(); }
    for (y = K.GIZLI; y < K.BOY; y++) for (x = 0; x < K.EN; x++) {
      var c = d.g[y][x];
      if (c) tugla(ctx, x * hucre, (y - K.GIZLI) * hucre, hucre, RENK[c], d.bitti ? .55 : 1);
    }
    if (silAnim) {
      var t = Math.min(1, (performance.now() - silAnim.bas) / 180);
      ctx.fillStyle = 'rgba(255,244,214,' + (0.85 * (1 - t)) + ')';
      silAnim.satirlar.forEach(function (r) { ctx.fillRect(0, (r - K.GIZLI) * hucre, W, hucre); });
      if (t >= 1) silAnim = null;
    }
    if (!d.bitti && d.parca) {
      var p = d.parca, gy = K.golgeY(d), i, j;
      for (i = 0; i < p.m.length; i++) for (j = 0; j < p.m.length; j++) {
        if (!p.m[i][j]) continue;
        var yy = gy + i - K.GIZLI;
        if (yy >= 0) { ctx.strokeStyle = RENK[p.t]; ctx.globalAlpha = .55; ctx.lineWidth = 2; ctx.strokeRect((p.x + j) * hucre + 2, yy * hucre + 2, hucre - 4, hucre - 4); ctx.globalAlpha = 1; }
      }
      for (i = 0; i < p.m.length; i++) for (j = 0; j < p.m.length; j++) {
        if (!p.m[i][j]) continue;
        var py = p.y + i - K.GIZLI;
        if (py >= 0) tugla(ctx, (p.x + j) * hucre, py * hucre, hucre, RENK[p.t]);
      }
    }
    if (durdu && !d.bitti) {
      ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fff'; ctx.font = '800 ' + Math.round(hucre * .7) + 'px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(basladi ? '❚❚' : '▶', W / 2, H / 2);
    }
    onCiz();
  }

  function onCiz() {
    var s = 18;
    onCtx.clearRect(0, 0, s * 4, s * 7);
    for (var k = 0; k < 2; k++) {
      var t = d.siradaki[k]; if (!t) continue;
      var m = K.BICIM[t], ust = k * s * 3.5, minX = 9, maxX = -1, minY = 9, maxY = -1;
      for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) if (m[y][x]) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
      var ox = (4 - (maxX - minX + 1)) * s / 2 - minX * s, oy = ust + (3 - (maxY - minY + 1)) * s / 2 - minY * s + s * .25;
      for (y = 0; y < m.length; y++) for (x = 0; x < m.length; x++) if (m[y][x]) tugla(onCtx, ox + x * s, oy + y * s, s, RENK[t], k ? .6 : 1);
    }
  }

  function bilgi() {
    $('puan').textContent = d.puan.toLocaleString();
    $('satir').textContent = d.satir;
    $('seviyeDeger').textContent = d.seviye;
    $('rekor').textContent = Math.max(rekor(), d.puan).toLocaleString();
    $('duraklat').textContent = O.t(!basladi ? 'baslat' : durdu ? 'devam' : 'duraklat');
    $('duraklat').disabled = d.bitti;
    var durum = $('durum');
    if (d.bitti) {
      var yeni = d.puan > 0 && d.puan >= rekor() && d.yeniRekor;
      durum.textContent = bicim(O.t('bitti'), { puan: d.puan.toLocaleString() }) + (yeni ? ' ' + O.t('yeniRekor') : '');
    } else durum.textContent = durdu && basladi ? O.t('durdu') : '';
  }

  /* ---------- Oyun döngüsü ---------- */
  function sonuc(silinen) {
    yereDegdi = 0; kaydirmaSay = 0;
    if (silinen) silAnim = { bas: performance.now(), satirlar: d.silinenSatirlar.slice() };
    if (d.bitti) {
      if (d.puan > rekor()) { rekorYaz(d.puan); d.yeniRekor = true; }
    }
    bilgi();
  }

  function adim(zaman) {
    istek = 0;
    if (!d || d.bitti || durdu) { ciz(); return; }
    var dt = Math.min(100, zaman - (sonZaman || zaman)); sonZaman = zaman;
    birikim += dt;
    var aralik = K.hiz(d.seviye);
    while (birikim >= aralik) {
      birikim -= aralik;
      if (!K.in1(d)) break;
    }
    if (!K.inebilir(d)) {
      if (!yereDegdi) yereDegdi = zaman;
      else if (zaman - yereDegdi > 450 || kaydirmaSay > 14) { sonuc(K.kilitle(d)); birikim = 0; }
    } else yereDegdi = 0;
    ciz();
    istek = requestAnimationFrame(adim);
  }

  function calistir() { if (!istek) { sonZaman = 0; istek = requestAnimationFrame(adim); } }

  function hareketSonrasi() { if (yereDegdi) { yereDegdi = performance.now(); kaydirmaSay++; } ciz(); }

  var EYLEM = {
    sol: function () { if (K.kay(d, -1)) hareketSonrasi(); },
    sag: function () { if (K.kay(d, 1)) hareketSonrasi(); },
    cevir: function () { if (K.dondur(d, 1)) hareketSonrasi(); },
    tersCevir: function () { if (K.dondur(d, -1)) hareketSonrasi(); },
    asagi: function () { if (K.in1(d)) { d.puan += 1; birikim = 0; bilgi(); ciz(); } },
    dusur: function () { sonuc(K.sertDus(d)); birikim = 0; ciz(); }
  };

  function eylem(ad) {
    if (!d || d.bitti) return;
    if (durdu) { if (ad === 'duraklat') duraklatDegis(); return; }
    if (ad === 'duraklat') { duraklatDegis(); return; }
    EYLEM[ad]();
  }

  function duraklatDegis() {
    if (!d || d.bitti) return;
    durdu = !durdu; if (!durdu) basladi = true; bilgi(); ciz();
    if (!durdu) calistir();
  }

  function yeniOyun() {
    d = K.baslangic(parseInt($('ilkSeviye').value, 10) || 1);
    durdu = false; basladi = true; birikim = 0; yereDegdi = 0; kaydirmaSay = 0; silAnim = null;
    bilgi(); ciz(); calistir();
    tahta.focus({ preventScroll: true });
  }

  /* ---------- Girdi ---------- */
  var TUS = { ArrowLeft: 'sol', ArrowRight: 'sag', ArrowUp: 'cevir', KeyX: 'cevir', KeyZ: 'tersCevir', ArrowDown: 'asagi', Space: 'dusur', KeyP: 'duraklat', Escape: 'duraklat' };
  document.addEventListener('keydown', function (e) {
    var hedef = e.target.tagName;
    if (hedef === 'INPUT' || hedef === 'SELECT' || hedef === 'TEXTAREA') return;
    var ad = TUS[e.code]; if (!ad) return;
    e.preventDefault(); eylem(ad);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && d && !d.bitti && !durdu) duraklatDegis(); });

  // Dokunmatik düğmeler: basılı tutunca tekrar eder
  Array.prototype.forEach.call(document.querySelectorAll('[data-eylem]'), function (b) {
    var ad = b.getAttribute('data-eylem'), zaman = null, tekrar = null;
    function bitir() { clearTimeout(zaman); clearInterval(tekrar); zaman = tekrar = null; }
    b.addEventListener('pointerdown', function (e) {
      e.preventDefault(); eylem(ad);
      if (ad === 'sol' || ad === 'sag' || ad === 'asagi') zaman = setTimeout(function () { tekrar = setInterval(function () { eylem(ad); }, 55); }, 170);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (o) { b.addEventListener(o, bitir); });
  });

  // Tahtada parmakla: kaydır, dokun = döndür, aşağı hızlı çek = düşür
  var dokun = null;
  tahta.addEventListener('pointerdown', function (e) {
    if (durdu) { duraklatDegis(); return; }
    dokun = { x: e.clientX, y: e.clientY, t: performance.now(), adim: 0, inen: 0 };
  });
  tahta.addEventListener('pointermove', function (e) {
    if (!dokun || e.pointerType === 'mouse') return;
    var dx = e.clientX - dokun.x, dy = e.clientY - dokun.y, n = Math.trunc(dx / (hucre * .9));
    while (dokun.adim < n) { eylem('sag'); dokun.adim++; }
    while (dokun.adim > n) { eylem('sol'); dokun.adim--; }
    var m = Math.trunc(dy / hucre);
    while (dokun.inen < m) { eylem('asagi'); dokun.inen++; }
  });
  tahta.addEventListener('pointerup', function (e) {
    if (!dokun) return;
    var dx = e.clientX - dokun.x, dy = e.clientY - dokun.y, sure = performance.now() - dokun.t;
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && sure < 300) eylem('cevir');
    else if (dy > 60 && sure < 250 && Math.abs(dy) > Math.abs(dx) * 2) eylem('dusur');
    dokun = null;
  });

  /* ---------- Kurulum ---------- */
  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  $('yeni').addEventListener('click', yeniOyun);
  $('duraklat').addEventListener('click', function () { duraklatDegis(); });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  try { var sv = localStorage.getItem('vmt-kerpic-seviye'); if (sv) $('ilkSeviye').value = sv; } catch (e) {}
  $('ilkSeviye').addEventListener('change', function () { try { localStorage.setItem('vmt-kerpic-seviye', this.value); } catch (e) {} });
  window.addEventListener('resize', boyutla);

  O.dilDegisince(function () { kurallariCiz(); if (d) bilgi(); });
  O.kur(METIN);
  d = K.baslangic(parseInt($('ilkSeviye').value, 10) || 1);
  durdu = true;
  boyutla(); bilgi();

  window.KerpicOyun = { durum: function () { return d; }, eylem: eylem, yeniOyun: yeniOyun };
})();
