/* Ordo: saka ile ordodaki aşıkları dışarı at */
(function () {
  'use strict';

  var F = window.OrdoFizik, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Ордо', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Ордо', altBaslik: 'Сака менен тегеректеги ашыктарды атып чыгар. Компьютерге каршы же эки киши. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', asikSay: 'Ашык',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу', puan: 'упай',
      nisan: '{ad}: сакадан кармап артка тартып коё бериңиз. Сакага тийбей басып, турган жериңизди өзгөртүңүз.',
      aiNisan: 'Компьютер мээлеп жатат...', hareket: '...',
      tekrar: '{n} упай! {ad} дагы атат.', gecti: 'Ашык чыккан жок. Кезек: {ad}.', icerde: 'Сака ордодо калды: {ad} бир ашыгын кайра койду.',
      kazandi: '{ad} жеңди! {a}:{b}', berabere: 'Тең! {a}:{b}',
      kural: [
        'Жерге тегерек (ордо) сызылат, ортосуна ашыктар тизилет. Ортодогу кызыл боёлгон ашык хан, ал 3 упай, калгандары 1 упайдан.',
        'Оюнчу ордонун сыртынан чоңураак ашык (сака) менен атат. Ордонун сыртынан чыгарылган ашыктар ошол оюнчуга таандык болот.',
        'Ашык чыгарсаңыз жана сака сыртта калса, дагы атасыз. Ашык чыкпаса, кезек атаандашка өтөт.',
        'Сака ордонун ичинде калса, кезек өтөт. Ошол атууда бир да ашык чыкпаса, утуп алган бир ашыгыңызды ортого кайра коёсуз.',
        'Бардык ашыктар чыккандан кийин көп упай топтогон оюнчу жеңет.',
        'Атуу: сакадан басып, артка тартып коё бериңиз. Канчалык алыс тартсаңыз, ошончолук катуу кетет. Турган жерди алмаштыруу үчүн ордонун сыртындагы башка жерди басыңыз.'
      ]
    },
    ru: {
      sayfaBasligi: 'Ордо', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Ордо', altBaslik: 'Выбивайте альчики из круга битой (сака). Против компьютера или вдвоём. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', asikSay: 'Альчики',
      yeniOyun: 'Новая игра', kurallar: 'Правила',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2', puan: 'очк.',
      nisan: '{ad}: потяните саку назад и отпустите. Нажмите в другом месте за кругом, чтобы сменить позицию.',
      aiNisan: 'Компьютер целится...', hareket: '...',
      tekrar: '{n} очк.! {ad} бьёт снова.', gecti: 'Ничего не выбито. Ход: {ad}.', icerde: 'Сака осталась в круге: {ad} возвращает один альчик.',
      kazandi: 'Победа: {ad}! {a}:{b}', berabere: 'Ничья! {a}:{b}',
      kural: [
        'На земле чертят круг (ордо) и ставят в центр альчики в ряд. Красный альчик в центре — хан, он даёт 3 очка, остальные по 1.',
        'Игрок бьёт из-за круга альчиком побольше (сака). Выбитые за круг альчики достаются ему.',
        'Если вы выбили альчик и сака осталась за кругом, вы бьёте ещё. Если ничего не выбито, ход переходит.',
        'Если сака осталась внутри круга, ход переходит. Если при этом ничего не выбито, вы возвращаете в центр один выигранный альчик.',
        'Когда все альчики выбиты, побеждает тот, у кого больше очков.',
        'Удар: нажмите на саку, потяните назад и отпустите. Чем дальше тянете, тем сильнее удар. Чтобы сменить место, нажмите в другой точке за кругом.'
      ]
    },
    tr: {
      sayfaBasligi: 'Ordo', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Ordo', altBaslik: 'Saka ile halkadaki aşıkları dışarı at. Bilgisayara karşı ya da iki kişi. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', asikSay: 'Aşık',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu', puan: 'puan',
      nisan: '{ad}: sakayı tutup geri çek ve bırak. Yerini değiştirmek için halkanın dışında başka bir yere dokun.',
      aiNisan: 'Bilgisayar nişan alıyor...', hareket: '...',
      tekrar: '{n} puan! {ad} yine atıyor.', gecti: 'Aşık çıkmadı. Sıra: {ad}.', icerde: 'Saka halkada kaldı: {ad} bir aşığını geri koydu.',
      kazandi: '{ad} kazandı! {a}:{b}', berabere: 'Berabere! {a}:{b}',
      kural: [
        'Yere bir halka (ordo) çizilir, ortasına aşıklar dizilir. Ortadaki kırmızı boyalı aşık hândır, 3 puan değerindedir; ötekiler birer puan.',
        'Oyuncu halkanın dışından daha büyük bir aşıkla (saka) atış yapar. Halkanın dışına çıkardığı aşıklar onun olur.',
        'Aşık çıkarır ve saka dışarıda kalırsa yine atarsın. Aşık çıkmazsa sıra rakibe geçer.',
        'Saka halkanın içinde kalırsa sıra geçer. O atışta hiç aşık çıkmadıysa kazandığın bir aşığı ortaya geri koyarsın.',
        'Bütün aşıklar çıkınca en çok puanı toplayan kazanır.',
        'Atış: sakaya dokun, geri çek ve bırak. Ne kadar çekersen o kadar sert gider. Yerini değiştirmek için halkanın dışında başka bir noktaya dokun.'
      ]
    },
    en: {
      sayfaBasligi: 'Ordo', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Ordo', altBaslik: 'Knock the knucklebones out of the ring with your shooter. Against the computer or two players. No ads, free.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', asikSay: 'Bones',
      yeniOyun: 'New game', kurallar: 'Rules',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2', puan: 'pts',
      nisan: '{ad}: grab the shooter, pull back and let go. Tap elsewhere outside the ring to change your spot.',
      aiNisan: 'The computer is aiming...', hareket: '...',
      tekrar: '{n} points! {ad} shoots again.', gecti: 'Nothing knocked out. Turn: {ad}.', icerde: 'The shooter stayed in the ring: {ad} puts one bone back.',
      kazandi: '{ad} wins! {a}:{b}', berabere: 'Draw! {a}:{b}',
      kural: [
        'A ring (ordo) is drawn on the ground and knucklebones are lined up in the middle. The red bone in the centre is the khan, worth 3 points; the others are worth 1.',
        'Players shoot from outside the ring with a bigger knucklebone (the saka). Bones knocked out of the ring belong to the shooter.',
        'If you knock a bone out and your saka ends outside the ring, you shoot again. Otherwise the turn passes.',
        'If your saka stops inside the ring, the turn passes. If that shot knocked nothing out, you also put one of the bones you won back in the middle.',
        'When every bone is out, the player with the most points wins.',
        'Shooting: press the saka, pull back and release. The further you pull, the harder the shot. Tap another spot outside the ring to move.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var tuval = $('tuval'), ctx = tuval.getContext('2d');
  var boy = 600, olcek = 200, merkez = 300;
  var ATIS_R = F.R + 0.16, GUC = 4.2;
  var asiklar = [], saka = null, oyuncular = [], sira = 0, faz = 'nisan', mesaj = '', cekis = null, oyunNo = 0, kazanilan = [[], []];

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function ai() { return $('mod').value === 'ai'; }
  function insanMi() { return !(ai() && sira === 1); }
  function puan(i) { return kazanilan[i].reduce(function (t, x) { return t + (x.han ? 3 : 1); }, 0); }
  function ad(i) { return ai() ? (i === 0 ? O.t('sen') : '🤖 ' + O.t('bilgisayar')) : O.t(i === 0 ? 'oyuncu1' : 'oyuncu2'); }

  function sakaKoy(aci) { saka = { x: Math.cos(aci) * ATIS_R, y: Math.sin(aci) * ATIS_R, vx: 0, vy: 0, r: F.SAKA_R, m: 2.2, saka: true, a: 0, aci: aci }; }

  function yeniOyun() {
    oyunNo++;
    asiklar = F.kur(parseInt($('asikSay').value, 10) || 9);
    kazanilan = [[], []]; sira = 0; mesaj = ''; cekis = null;
    sakaKoy(Math.PI / 2);
    siraBasla();
  }

  function siraBasla() {
    faz = 'nisan';
    if (!saka || Math.hypot(saka.x, saka.y) < ATIS_R - 0.01 || faz === 'yeni') sakaKoy(Math.PI / 2 + (sira ? Math.PI : 0));
    bilgi();
    if (!insanMi()) setTimeout(aiAt, 700);
  }

  function at(vx, vy) {
    if (faz !== 'nisan') return;
    saka.vx = vx; saka.vy = vy;
    faz = 'hareket'; mesaj = '';
    bilgi();
  }

  function hareketBitti() {
    var cikan = asiklar.filter(function (a) { return !a.dis && F.disarida(a); });
    cikan.forEach(function (a) { a.dis = true; a.vx = a.vy = 0; kazanilan[sira].push(a); });
    var kalan = asiklar.filter(function (a) { return !a.dis; });
    var sakaIcerde = !F.disarida(saka), kazanc = cikan.reduce(function (t, x) { return t + (x.han ? 3 : 1); }, 0);
    mesaj = '';
    if (sakaIcerde && !kazanc && kazanilan[sira].length) {
      // Saka halkada kaldı: bir aşık (hân değilse önce sıradan biri) ortaya döner
      var l = kazanilan[sira], idx = l.findIndex(function (x) { return !x.han; });
      if (idx < 0) idx = 0;
      var geri = l.splice(idx, 1)[0];
      geri.dis = false; geri.x = (Math.random() - 0.5) * 0.3; geri.y = (Math.random() - 0.5) * 0.3; geri.vx = geri.vy = 0;
      F.adimla(asiklar.filter(function (a) { return !a.dis; }), 30);
      kalan = asiklar.filter(function (a) { return !a.dis; });
      mesaj = bicim(O.t('icerde'), { ad: ad(sira) });
    }
    if (!kalan.length) { faz = 'bitti'; bilgi(); return; }
    var aci = Math.atan2(saka.y, saka.x);
    if (kazanc > 0 && !sakaIcerde) {
      mesaj = bicim(O.t('tekrar'), { n: kazanc, ad: ad(sira) });
      // Saka durduğu yönde atış halkasına döner
      sakaKoy(aci);
    } else {
      if (!mesaj) mesaj = '';
      sira = 1 - sira;
      mesaj += (mesaj ? ' ' : '') + bicim(O.t('gecti'), { ad: ad(sira) });
      sakaKoy(Math.PI / 2 + (Math.random() - 0.5) * 0.6 + (sira ? Math.PI : 0));
    }
    faz = 'nisan'; bilgi();
    if (!insanMi()) setTimeout(aiAt, 900);
  }

  /* ---------- Bilgisayar ---------- */
  function aiAt() {
    if (faz !== 'nisan' || insanMi()) return;
    var no = oyunNo, sv = parseInt($('seviye').value, 10) || 2;
    var aday = { 1: 6, 2: 22, 3: 60 }[sv], gurultu = { 1: 0.06, 2: 0.022, 3: 0.008 }[sv];
    var kalan = asiklar.filter(function (a) { return !a.dis; }), en = null;
    for (var i = 0; i < aday; i++) {
      var hedef = kalan[Math.floor(Math.random() * kalan.length)];
      // Hedefi merkezden dışarı itecek yönün tersinden vur
      var disYon = Math.atan2(hedef.y, hedef.x) + (Math.random() - 0.5) * 1.2;
      var aci = disYon + Math.PI + (Math.random() - 0.5) * 0.5;
      var s = { x: Math.cos(aci) * ATIS_R, y: Math.sin(aci) * ATIS_R };
      var dx = hedef.x - s.x, dy = hedef.y - s.y, uz = Math.hypot(dx, dy);
      var sapma = (Math.random() - 0.5) * 0.08, yon = Math.atan2(dy, dx) + sapma;
      var hiz = Math.sqrt(2 * 1.15 * uz) + 0.8 + Math.random() * 1.6;
      var r = F.dene(asiklar, s, Math.cos(yon) * hiz, Math.sin(yon) * hiz);
      var deger = r.puan * 10 - (r.sakaIcerde ? 7 : 0) + Math.random();
      if (!en || deger > en.deger) en = { deger: deger, aci: aci, yon: yon, hiz: hiz };
    }
    sakaKoy(en.aci); bilgi();
    setTimeout(function () {
      if (no !== oyunNo) return;
      var yon = en.yon + (Math.random() - 0.5) * 2 * gurultu, hiz = en.hiz * (1 + (Math.random() - 0.5) * gurultu * 3);
      at(Math.cos(yon) * hiz, Math.sin(yon) * hiz);
    }, 650);
  }

  /* ---------- Çizim ---------- */
  function boyutla() {
    var dpr = window.devicePixelRatio || 1;
    boy = Math.min(tuval.parentElement.clientWidth, 640, Math.max(320, window.innerHeight - 200));
    tuval.style.width = boy + 'px'; tuval.style.height = boy + 'px';
    tuval.width = boy * dpr; tuval.height = boy * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    olcek = boy / 2 / 1.32; merkez = boy / 2;
  }
  function E(x) { return merkez + x * olcek; }

  function asikCiz(a, renk) {
    var r = a.r * olcek;
    ctx.save(); ctx.translate(E(a.x), E(a.y)); ctx.rotate(a.a);
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(r * 0.15, r * 0.25, r * 1.15, r * 0.85, 0, 0, Math.PI * 2); ctx.fill();
    // Aşık: belli, iki yanı şişkin bir kemik
    var g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#fffaf0'); g.addColorStop(0.5, renk); g.addColorStop(1, '#6b5640');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-r * 1.1, -r * 0.55);
    ctx.quadraticCurveTo(-r * 1.25, 0, -r * 1.1, r * 0.55);
    ctx.quadraticCurveTo(-r * 0.6, r * 0.95, 0, r * 0.62);
    ctx.quadraticCurveTo(r * 0.6, r * 0.95, r * 1.1, r * 0.55);
    ctx.quadraticCurveTo(r * 1.25, 0, r * 1.1, -r * 0.55);
    ctx.quadraticCurveTo(r * 0.6, -r * 0.95, 0, -r * 0.62);
    ctx.quadraticCurveTo(-r * 0.6, -r * 0.95, -r * 1.1, -r * 0.55);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,40,20,.45)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = 'rgba(80,55,30,.35)'; ctx.beginPath(); ctx.ellipse(0, 0, r * 0.3, r * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function ciz() {
    // Bozkır toprağı
    var g = ctx.createRadialGradient(merkez, merkez, boy * 0.1, merkez, merkez, boy * 0.75);
    g.addColorStop(0, '#c9a571'); g.addColorStop(1, '#9b7442');
    ctx.fillStyle = g; ctx.fillRect(0, 0, boy, boy);
    ctx.fillStyle = 'rgba(80,55,25,.12)';
    for (var i = 0; i < 140; i++) { var x = (i * 97.3) % boy, y = (i * 57.7 * 1.3) % boy; ctx.fillRect(x, y, 2, 2); }
    // Ordo halkası: kazınmış çizgi
    ctx.strokeStyle = 'rgba(70,45,20,.65)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(merkez, merkez, F.R * olcek, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,210,.25)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(merkez, merkez, F.R * olcek + 2, 0, Math.PI * 2); ctx.stroke();
    // Atış halkası
    ctx.setLineDash([3, 9]); ctx.strokeStyle = 'rgba(70,45,20,.3)';
    ctx.beginPath(); ctx.arc(merkez, merkez, ATIS_R * olcek, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);

    for (var a = 0; a < asiklar.length; a++) if (!asiklar[a].dis || faz === 'hareket' && !asiklar[a].uzak && kazanilan[0].indexOf(asiklar[a]) < 0 && kazanilan[1].indexOf(asiklar[a]) < 0) asikCiz(asiklar[a], asiklar[a].han ? '#c2410c' : '#e9dcc3');
    // Saka
    if (saka) {
      asikCiz(saka, '#6d4c2f');
      if (faz === 'nisan' && insanMi() && !cekis) {
        ctx.strokeStyle = 'rgba(253,224,71,.8)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(E(saka.x), E(saka.y), saka.r * olcek * 1.9 + Math.sin(performance.now() / 200) * 2, 0, Math.PI * 2); ctx.stroke();
      }
    }
    // Nişan çizgisi
    if (cekis && cekis.guc > 0) {
      var sx = E(saka.x), sy = E(saka.y), uz = 60 + cekis.guc * 260;
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(cekis.yon) * uz, sy + Math.sin(cekis.yon) * uz); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(120,53,15,.7)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(cekis.px, cekis.py); ctx.stroke();
      // Güç göstergesi
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(12, boy - 22, 120, 10);
      ctx.fillStyle = cekis.guc > 0.85 ? '#dc2626' : '#f59e0b'; ctx.fillRect(12, boy - 22, 120 * cekis.guc, 10);
    }
  }

  function dongu() {
    if (faz === 'hareket') {
      var hepsi = asiklar.filter(function (a) { return !a.dis; }).concat([saka]);
      var r = F.adimla(hepsi, 4);
      if (r.durdu) hareketBitti();
    }
    ciz();
    requestAnimationFrame(dongu);
  }

  function bilgi() {
    var html = '';
    for (var i = 0; i < 2; i++) {
      html += '<div class="or-oyuncu"><span class="tk-sira' + (i === sira && faz !== 'bitti' ? ' aktif' : '') + '"></span><b>' + ad(i) + '</b>' +
        '<span class="or-kazanc">' + kazanilan[i].map(function (x) { return '<i class="' + (x.han ? 'han' : '') + '"></i>'; }).join('') + '</span>' +
        '<span class="or-puan">' + puan(i) + '</span></div>';
    }
    $('oyuncular').innerHTML = html;
    var t;
    if (faz === 'bitti') {
      var a = puan(0), b = puan(1);
      t = a === b ? bicim(O.t('berabere'), { a: a, b: b }) : bicim(O.t('kazandi'), { ad: ad(a > b ? 0 : 1), a: Math.max(a, b), b: Math.min(a, b) });
    } else if (faz === 'hareket') t = mesaj;
    else t = (mesaj ? mesaj + ' ' : '') + (insanMi() ? bicim(O.t('nisan'), { ad: ad(sira) }) : O.t('aiNisan'));
    $('durum').textContent = t;
  }

  /* ---------- Giriş ---------- */
  function nokta(e) {
    var r = tuval.getBoundingClientRect();
    var px = e.clientX - r.left, py = e.clientY - r.top;
    return { px: px, py: py, x: (px - merkez) / olcek, y: (py - merkez) / olcek };
  }
  tuval.addEventListener('pointerdown', function (e) {
    if (faz !== 'nisan' || !insanMi()) return;
    e.preventDefault();
    var p = nokta(e);
    if (Math.hypot(p.x - saka.x, p.y - saka.y) < saka.r * 3) {
      cekis = { guc: 0, yon: 0, px: p.px, py: p.py };
      tuval.setPointerCapture(e.pointerId);
    } else if (Math.hypot(p.x, p.y) > F.R * 0.9) {
      sakaKoy(Math.atan2(p.y, p.x));
    }
  });
  tuval.addEventListener('pointermove', function (e) {
    if (!cekis) return;
    var p = nokta(e), dx = saka.x - p.x, dy = saka.y - p.y, uz = Math.hypot(dx, dy);
    cekis.guc = Math.min(1, uz / 0.6); cekis.yon = Math.atan2(dy, dx); cekis.px = p.px; cekis.py = p.py;
  });
  tuval.addEventListener('pointerup', function () {
    if (!cekis) return;
    var c = cekis; cekis = null;
    if (c.guc < 0.06) return;
    var hiz = 0.6 + c.guc * GUC;
    at(Math.cos(c.yon) * hiz, Math.sin(c.yon) * hiz);
  });
  tuval.addEventListener('pointercancel', function () { cekis = null; });

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  function ayarGoster() { $('seviyeKutu').hidden = !ai(); }
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-ordo-ayar') || '{}');
    ['mod', 'seviye', 'asikSay'].forEach(function (id) { if (ka[id]) $(id).value = ka[id]; });
  } catch (e) {}
  ['mod', 'seviye', 'asikSay'].forEach(function (id) {
    $(id).addEventListener('change', function () {
      var k = {}; ['mod', 'seviye', 'asikSay'].forEach(function (x) { k[x] = $(x).value; });
      try { localStorage.setItem('vmt-ordo-ayar', JSON.stringify(k)); } catch (e) {}
      ayarGoster(); yeniOyun();
    });
  });
  $('yeni').addEventListener('click', yeniOyun);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('resize', boyutla);
  O.dilDegisince(function () { kurallariCiz(); if (saka) bilgi(); });
  O.kur(METIN);
  ayarGoster();
  boyutla();
  yeniOyun();
  requestAnimationFrame(dongu);

  window.OrdoOyun = { durum: function () { return { faz: faz, sira: sira, puan: [puan(0), puan(1)], kalan: asiklar.filter(function (a) { return !a.dis; }).length }; }, at: at, yeniOyun: yeniOyun };
})();
