/* Kök Börü: atlı takımlar ulağı rakibin kazanına ulaştırmaya çalışır (üstten görünüş) */
(function () {
  'use strict';

  var O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Көк бөрү', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Көк бөрү', altBaslik: 'Ат үстүндө улакты талашып, атаандаштын казанына жеткир. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', mod1: '1 × 1 компьютерге каршы', mod3: '3 × 3 компьютерге каршы', modIki: 'Эки киши (клавиатура)',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', sure: 'Убакыт', dk: '{n} мүн',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', basla: 'Баштоо ▶', duraklat: 'Тыныгуу', kap: 'Тартып ал',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу', mavi: 'Көк', kirmizi: 'Кызыл',
      hazir: '«Баштоо» баскычын басыңыз.', gol: '{ad} улакты казанга салды!', kapti: '{ad} улакты тартып алды!', aldi: '{ad} улакты көтөрдү.',
      bitti: 'Оюн бүттү. {ad} жеңди! {a}:{b}', berabere: 'Оюн бүттү. Тең! {a}:{b}', durdu: 'Тыныгуу.',
      kural: [
        'Эки команда талаада. Ортодо улак жатат. Ат менен анын жанынан өтсөңүз, улакты көтөрүп аласыз.',
        'Улакты атаандаштын казанына (талаанын ары жагындагы тегерек) жеткирсеңиз, упай аласыз. Көк шакек сиздин казаныңыз, кызыл шакек атаандаштыкы: улакты кызылга жеткирүү керек.',
        'Улак көтөргөн атчанга жакын барып «Тартып ал» баскычын бассаңыз, улакты тартып алууга аракет кыласыз. Улак көтөргөн ат бир аз жай жүрөт.',
        'Убакыт бүткөндө көп упай алган команда жеңет.',
        'Башкаруу: жебелер же WASD, тартып алуу боштук же J. Эки кишилик оюнда 2-оюнчу жебелер жана Enter менен ойнойт. Телефондо талаанын сол жагын сүйрөп атты башкарып, оң жактагы баскыч менен тартып аласыз.'
      ]
    },
    ru: {
      sayfaBasligi: 'Кок-бору', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Кок-бору', altBaslik: 'Верхом отбивайте тушу козла (улак) и доставьте её в казан соперника. Без рекламы и бесплатно.',
      mod: 'Режим', mod1: '1 × 1 против компьютера', mod3: '3 × 3 против компьютера', modIki: 'Два игрока (клавиатура)',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', sure: 'Время', dk: '{n} мин',
      yeniOyun: 'Новая игра', kurallar: 'Правила', basla: 'Старт ▶', duraklat: 'Пауза', kap: 'Отобрать',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2', mavi: 'Синие', kirmizi: 'Красные',
      hazir: 'Нажмите «Старт».', gol: '{ad}: улак в казане!', kapti: '{ad} отобрали улак!', aldi: '{ad} подхватили улак.',
      bitti: 'Игра окончена. Победа: {ad}! {a}:{b}', berabere: 'Игра окончена. Ничья! {a}:{b}', durdu: 'Пауза.',
      kural: [
        'На поле две команды, в центре лежит улак. Проезжая рядом, всадник подхватывает его.',
        'Доставьте улак в казан соперника (круг в конце поля) и получите очко. Синий круг — ваш казан, красный — казан соперника: улак нужно доставить в красный.',
        'Подъедьте к всаднику с улаком и нажмите «Отобрать», чтобы попытаться вырвать его. Конь с улаком скачет чуть медленнее.',
        'Когда время выйдет, побеждает команда, набравшая больше очков.',
        'Управление: стрелки или WASD, отобрать — пробел или J. В игре вдвоём игрок 2 использует стрелки и Enter. На телефоне ведите коня, перетаскивая палец по левой половине поля, кнопка справа отбирает.'
      ]
    },
    tr: {
      sayfaBasligi: 'Kök Börü', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Kök Börü', altBaslik: 'At sırtında ulağı kap, rakibin kazanına ulaştır. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', mod1: '1 × 1 bilgisayara karşı', mod3: '3 × 3 bilgisayara karşı', modIki: 'İki kişi (klavye)',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', sure: 'Süre', dk: '{n} dk',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', basla: 'Başla ▶', duraklat: 'Duraklat', kap: 'Kap',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu', mavi: 'Mavi', kirmizi: 'Kırmızı',
      hazir: '«Başla» düğmesine bas.', gol: '{ad} ulağı kazana attı!', kapti: '{ad} ulağı kaptı!', aldi: '{ad} ulağı yerden aldı.',
      bitti: 'Oyun bitti. {ad} kazandı! {a}:{b}', berabere: 'Oyun bitti. Berabere! {a}:{b}', durdu: 'Duraklatıldı.',
      kural: [
        'Sahada iki takım vardır, ortada ulak yatar. Atla yanından geçen binici ulağı yerden alır.',
        'Ulağı rakibin kazanına (sahanın öbür ucundaki halka) ulaştırınca puan kazanırsın. Mavi halka senin kazanın, kırmızı halka rakibinki: ulağı kırmızıya ulaştırmalısın.',
        'Ulağı taşıyan biniciye yaklaşıp «Kap» düğmesine basarak ulağı kapmayı denersin. Ulak taşıyan at biraz yavaş gider.',
        'Süre bitince çok puan alan takım kazanır.',
        'Denetim: oklar ya da WASD, kapmak için boşluk ya da J. İki kişilik oyunda 2. oyuncu oklar ve Enter ile oynar. Telefonda sahanın sol yarısında parmağını sürükleyerek atı yönet, sağdaki düğmeyle kap.'
      ]
    },
    en: {
      sayfaBasligi: 'Kok Boru', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Kok Boru', altBaslik: 'On horseback, grab the ulak and carry it to the rival kazan. No ads, free.',
      mod: 'Mode', mod1: '1 × 1 vs computer', mod3: '3 × 3 vs computer', modIki: 'Two players (keyboard)',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', sure: 'Time', dk: '{n} min',
      yeniOyun: 'New game', kurallar: 'Rules', basla: 'Start ▶', duraklat: 'Pause', kap: 'Grab',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2', mavi: 'Blue', kirmizi: 'Red',
      hazir: 'Press Start.', gol: '{ad} scores in the kazan!', kapti: '{ad} grabbed the ulak!', aldi: '{ad} picked up the ulak.',
      bitti: 'Game over. {ad} wins! {a}:{b}', berabere: 'Game over. Draw! {a}:{b}', durdu: 'Paused.',
      kural: [
        'Two teams share the field and the ulak lies in the middle. Ride past it to pick it up.',
        'Carry the ulak into the rival kazan (the ring at the far end) to score. The blue ring is your kazan and the red ring is the rival one: carry the ulak to the red ring.',
        'Ride up to the carrier and press Grab to try to snatch the ulak. A horse carrying the ulak is a little slower.',
        'When time runs out, the team with more points wins.',
        'Controls: arrows or WASD, grab with space or J. In two-player mode player 2 uses the arrows and Enter. On a phone, drag on the left half of the field to steer and use the button on the right to grab.'
      ]
    }
  };

  var EN = 1000, BOY = 600, KAZAN_R = 46, KAZAN_X = 70, AT_R = 17;
  var $ = function (id) { return document.getElementById(id); };
  var tuval = $('tuval'), ctx = tuval.getContext('2d'), olcek = 1;
  var atlar = [], ulak = null, skor = [0, 0], kalan = 0, faz = 'hazir', mesaj = '', mesajSure = 0, sonZaman = 0, dondur = 0;
  var tus = {}, dokunus = null, kapIstek = [false, false];

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function mod() { return $('mod').value; }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function takimAdi(t) {
    if (mod() === 'iki') return O.t(t === 0 ? 'oyuncu1' : 'oyuncu2');
    return t === 0 ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
  }

  function atKur() {
    var n = mod() === 'mod3' ? 3 : 1;
    atlar = [];
    for (var t = 0; t < 2; t++) for (var i = 0; i < n; i++) {
      var x = t === 0 ? 300 : EN - 300, y = BOY / 2 + (n === 1 ? 0 : (i - 1) * 150);
      atlar.push({ t: t, x: x, y: y, vx: 0, vy: 0, yon: t === 0 ? 0 : Math.PI, insan: (t === 0 && i === 0) ? 0 : (mod() === 'iki' && t === 1 && i === 0 ? 1 : -1), bekle: 0, adim: Math.random() * 6, renk: i });
    }
    ulak = { x: EN / 2, y: BOY / 2, tasiyan: null };
  }

  function yeniOyun() {
    skor = [0, 0]; kalan = parseInt($('sure').value, 10) * 60; faz = 'hazir'; mesaj = '';
    atKur(); bilgi(); ciz();
  }

  function basla() {
    if (faz === 'bitti') yeniOyun();
    if (faz === 'oyun') { faz = 'durdu'; bilgi(); return; }
    faz = 'oyun'; sonZaman = performance.now(); bilgi();
  }

  /* ---------- Yapay zekâ ---------- */
  function hedefKazan(t) { return { x: t === 0 ? EN - KAZAN_X : KAZAN_X, y: BOY / 2 }; }
  function kendiKazan(t) { return hedefKazan(1 - t); }
  function mesafe(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }

  function aiYon(a, i) {
    var tasiyan = ulak.tasiyan, h;
    if (tasiyan === a) {
      h = hedefKazan(a.t);
      // En yakın rakipten biraz kaç
      var en = null, ed = 1e9;
      atlar.forEach(function (b) { if (b.t !== a.t) { var dd = mesafe(a, b); if (dd < ed) { ed = dd; en = b; } } });
      var dx = h.x - a.x, dy = h.y - a.y, uz = Math.hypot(dx, dy);
      dx /= uz; dy /= uz;
      if (en && ed < 140 && seviye() > 1) {
        var kx = a.x - en.x, ky = a.y - en.y, ku = Math.hypot(kx, ky) || 1;
        dx += kx / ku * 0.8 * (140 - ed) / 140; dy += ky / ku * 0.8 * (140 - ed) / 140;
      }
      return [dx, dy];
    }
    if (tasiyan && tasiyan.t !== a.t) {
      // Taşıyanın önünü kes: biraz ileriyi hedefle
      var ileri = seviye() * 12;
      h = { x: tasiyan.x + tasiyan.vx * ileri / 10, y: tasiyan.y + tasiyan.vy * ileri / 10 };
      if (mesafe(a, tasiyan) < AT_R * 3.2 && a.bekle <= 0 && Math.random() < 0.04 * seviye()) kapDene(a);
    } else if (tasiyan && tasiyan.t === a.t) {
      // Takım arkadaşı: taşıyana en yakın rakibi engelle
      var tehdit = null, td = 1e9;
      atlar.forEach(function (b) { if (b.t !== a.t) { var dd = mesafe(b, tasiyan); if (dd < td) { td = dd; tehdit = b; } } });
      h = tehdit ? { x: (tehdit.x + tasiyan.x) / 2, y: (tehdit.y + tasiyan.y) / 2 } : hedefKazan(a.t);
    } else {
      // Ulak yerde: en yakın takım üyesi ulağa, öbürleri savunmaya
      var yakin = null, yd = 1e9;
      atlar.forEach(function (b) { if (b.t === a.t) { var dd = mesafe(b, ulak); if (dd < yd) { yd = dd; yakin = b; } } });
      if (yakin === a) h = ulak;
      else { var k = kendiKazan(a.t); h = { x: (ulak.x + k.x) / 2, y: (ulak.y + k.y) / 2 + (a.renk - 1) * 60 }; }
    }
    var x = h.x - a.x, y = h.y - a.y, u = Math.hypot(x, y) || 1;
    return u < 6 ? [0, 0] : [x / u, y / u];
  }

  function kapDene(a) {
    if (a.bekle > 0) return;
    a.bekle = 0.9;
    var t = ulak.tasiyan;
    if (!t || t.t === a.t || mesafe(a, t) > AT_R * 3.4) return;
    var sans = a.insan >= 0 ? 0.5 : [0, 0.3, 0.42, 0.55][seviye()];
    if (Math.random() < sans) {
      ulak.tasiyan = a; t.bekle = 1.1;
      duyur(bicim(O.t('kapti'), { ad: takimAdi(a.t) }));
    }
  }

  function duyur(m) { mesaj = m; mesajSure = 2.2; }

  /* ---------- Güncelleme ---------- */
  function insanYon(n) {
    var x = 0, y = 0;
    if (n === 0) {
      var tekKisi = mod() !== 'iki';
      if (tus.KeyA || tekKisi && tus.ArrowLeft) x--; if (tus.KeyD || tekKisi && tus.ArrowRight) x++;
      if (tus.KeyW || tekKisi && tus.ArrowUp) y--; if (tus.KeyS || tekKisi && tus.ArrowDown) y++;
      if (dokunus && dokunus.dx != null) { x = dokunus.dx; y = dokunus.dy; }
    } else {
      if (tus.ArrowLeft) x--; if (tus.ArrowRight) x++; if (tus.ArrowUp) y--; if (tus.ArrowDown) y++;
    }
    // Dikey çizimde klavye yönleri ekrana göre çevrilir (dokunuş zaten saha koordinatında)
    if (dikey && !(n === 0 && dokunus && dokunus.dx != null)) { var t0 = x; x = -y; y = t0; }
    var u = Math.hypot(x, y);
    return u > 1 ? [x / u, y / u] : [x, y];
  }

  function guncelle(dt) {
    var hizSv = { 1: 0.82, 2: 0.93, 3: 1.02 }[seviye()];
    atlar.forEach(function (a, i) {
      a.bekle -= dt;
      var y = a.insan >= 0 ? insanYon(a.insan) : aiYon(a, i);
      var max = 250 * (a.insan >= 0 ? 1 : hizSv) * (ulak.tasiyan === a ? 0.86 : 1);
      var ivme = 620;
      a.vx += y[0] * ivme * dt; a.vy += y[1] * ivme * dt;
      // Sürtünme
      var s = Math.pow(0.18, dt); a.vx *= s; a.vy *= s;
      var h = Math.hypot(a.vx, a.vy);
      if (h > max) { a.vx *= max / h; a.vy *= max / h; h = max; }
      a.x += a.vx * dt; a.y += a.vy * dt;
      a.x = Math.max(AT_R + 4, Math.min(EN - AT_R - 4, a.x)); a.y = Math.max(AT_R + 4, Math.min(BOY - AT_R - 4, a.y));
      if (h > 20) a.yon = Math.atan2(a.vy, a.vx);
      a.adim += h * dt * 0.06;
      if (a.insan >= 0 && kapIstek[a.insan]) { kapIstek[a.insan] = false; kapDene(a); }
    });
    // Atlar birbirini iter
    for (var i = 0; i < atlar.length; i++) for (var j = i + 1; j < atlar.length; j++) {
      var p = atlar[i], q = atlar[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), min = AT_R * 2.1;
      if (d < min && d > 0) { var o = (min - d) / 2; dx /= d; dy /= d; p.x -= dx * o; p.y -= dy * o; q.x += dx * o; q.y += dy * o; }
    }
    // Ulak
    if (ulak.tasiyan) {
      var t = ulak.tasiyan;
      ulak.x = t.x + Math.cos(t.yon + Math.PI / 2) * 14; ulak.y = t.y + Math.sin(t.yon + Math.PI / 2) * 14;
      var k = hedefKazan(t.t);
      if (Math.hypot(t.x - k.x, t.y - k.y) < KAZAN_R) {
        skor[t.t]++;
        duyur(bicim(O.t('gol'), { ad: takimAdi(t.t) }));
        dondur = 1.4;
        atKur();
        bilgi();
        return;
      }
    } else {
      var en = null, ed = AT_R + 14;
      atlar.forEach(function (a) { var dd = mesafe(a, ulak); if (dd < ed && a.bekle <= 0.3) { ed = dd; en = a; } });
      if (en) { ulak.tasiyan = en; duyur(bicim(O.t('aldi'), { ad: takimAdi(en.t) })); }
    }
    kalan -= dt;
    if (kalan <= 0) { kalan = 0; faz = 'bitti'; }
    mesajSure -= dt;
    bilgi();
  }

  /* ---------- Çizim ---------- */
  // Dar ekranda saha dikey çizilir: mavi kazan altta, hedef üstte
  var dikey = false;
  function boyutla() {
    var dpr = window.devicePixelRatio || 1, genis = tuval.parentElement.clientWidth, w, h, k;
    dikey = window.innerWidth < 700 && window.innerHeight > window.innerWidth;
    if (dikey) {
      w = Math.min(genis, Math.max(260, (window.innerHeight - 190) * BOY / EN)); h = w * EN / BOY; olcek = w / BOY;
    } else {
      w = Math.min(genis, 1000); h = w * BOY / EN; olcek = w / EN;
    }
    tuval.style.width = w + 'px'; tuval.style.height = h + 'px';
    tuval.width = w * dpr; tuval.height = h * dpr;
    k = dpr * olcek;
    if (dikey) ctx.setTransform(0, -k, k, 0, 0, EN * k);
    else ctx.setTransform(k, 0, 0, k, 0, 0);
    ciz();
  }

  var TAKIM = [['#1d4ed8', '#2563eb', '#3b82f6'], ['#b91c1c', '#dc2626', '#ef4444']];
  var AT_RENK = ['#7c4a21', '#3b2414', '#a8763e'];

  function atCiz(a) {
    ctx.save(); ctx.translate(a.x, a.y); ctx.rotate(a.yon);
    var b = Math.sin(a.adim * 6) * 2.5;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(3, 4, 26, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Bacaklar (koşu salınımı)
    ctx.strokeStyle = '#2b1a0e'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    [[14, 8, 1], [14, -8, -1], [-12, 8, -1], [-12, -8, 1]].forEach(function (l) {
      ctx.beginPath(); ctx.moveTo(l[0], l[1] * 0.8); ctx.lineTo(l[0] + b * l[2] * 1.8, l[1] * 1.35); ctx.stroke();
    });
    // Gövde, boyun, baş, kuyruk
    ctx.fillStyle = AT_RENK[a.renk % 3];
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(24, 0, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1c120a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-21, 0); ctx.quadraticCurveTo(-30, b, -34, b * 1.6); ctx.stroke();
    // Binici: takım renginde çapan, beyaz kalpak
    ctx.fillStyle = TAKIM[a.t][a.renk % 3];
    ctx.beginPath(); ctx.ellipse(-2, 0, 9, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8f5ee'; ctx.beginPath(); ctx.arc(-1, 0, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-1, 0, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (a.insan >= 0) {
      ctx.strokeStyle = a.insan === 0 ? 'rgba(253,224,71,.9)' : 'rgba(255,255,255,.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(a.x, a.y, 30, 0, Math.PI * 2); ctx.stroke();
    }
  }

  function ciz() {
    // Yaylak: otlu zemin
    var g = ctx.createLinearGradient(0, 0, 0, BOY);
    g.addColorStop(0, '#9cb35a'); g.addColorStop(1, '#7e9a45');
    ctx.fillStyle = g; ctx.fillRect(0, 0, EN, BOY);
    ctx.strokeStyle = 'rgba(60,80,20,.25)'; ctx.lineWidth = 1.2;
    for (var i = 0; i < 220; i++) {
      var x = (i * 137.5) % EN, y = (i * 71.3 * 1.7) % BOY;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 2, y - 6); ctx.moveTo(x + 3, y); ctx.lineTo(x + 6, y - 5); ctx.stroke();
    }
    // Saha sınırı ve orta çizgi
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.strokeRect(6, 6, EN - 12, BOY - 12);
    ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(EN / 2, 6); ctx.lineTo(EN / 2, BOY - 6); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(EN / 2, BOY / 2, 50, 0, Math.PI * 2); ctx.stroke();
    // Kazanlar: toprak tümsek ve halka
    [0, 1].forEach(function (t) {
      var x = t === 0 ? KAZAN_X : EN - KAZAN_X;
      var gg = ctx.createRadialGradient(x, BOY / 2, 8, x, BOY / 2, KAZAN_R + 8);
      gg.addColorStop(0, '#6b4a2a'); gg.addColorStop(0.75, '#8a6238'); gg.addColorStop(1, 'rgba(138,98,56,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, BOY / 2, KAZAN_R + 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = TAKIM[t][1]; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, BOY / 2, KAZAN_R, 0, Math.PI * 2); ctx.stroke();
    });
    // Ulak (yerdeyse)
    if (!ulak.tasiyan) ulakCiz(ulak.x, ulak.y);
    atlar.forEach(atCiz);
    if (ulak.tasiyan) ulakCiz(ulak.x, ulak.y);
    // Dokunmatik denetim
    if (dokunus && dokunus.dx != null) {
      ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(dokunus.bx, dokunus.by, 50, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.arc(dokunus.bx + dokunus.dx * 40, dokunus.by + dokunus.dy * 40, 20, 0, Math.PI * 2); ctx.fill();
    }
    if (faz !== 'oyun') {
      ctx.fillStyle = 'rgba(20,15,5,.35)'; ctx.fillRect(0, 0, EN, BOY);
    }
  }

  function ulakCiz(x, y) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(2, 3, 13, 7, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9a7b55'; ctx.beginPath(); ctx.ellipse(0, 0, 12, 7, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d6c4a2'; ctx.beginPath(); ctx.ellipse(-2, -1, 7, 3.5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4b3826'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(9, 3); ctx.lineTo(15, 8); ctx.moveTo(-9, -3); ctx.lineTo(-15, -6); ctx.stroke();
    ctx.restore();
  }

  function dongu(simdi) {
    var dt = Math.min(0.05, (simdi - sonZaman) / 1000 || 0);
    sonZaman = simdi;
    if (faz === 'oyun') {
      if (dondur > 0) { dondur -= dt; kalan = Math.max(0, kalan - dt); if (!kalan) faz = 'bitti'; bilgi(); } else guncelle(dt);
    }
    ciz();
    requestAnimationFrame(dongu);
  }

  function bilgi() {
    $('skor0').textContent = skor[0]; $('skor1').textContent = skor[1];
    $('ad0').textContent = takimAdi(0); $('ad1').textContent = takimAdi(1);
    var s = Math.ceil(kalan), dk = Math.floor(s / 60), sn = s % 60;
    $('saat').textContent = dk + ':' + (sn < 10 ? '0' : '') + sn;
    var t;
    if (faz === 'bitti') t = skor[0] === skor[1] ? bicim(O.t('berabere'), { a: skor[0], b: skor[1] }) : bicim(O.t('bitti'), { ad: takimAdi(skor[0] > skor[1] ? 0 : 1), a: Math.max(skor[0], skor[1]), b: Math.min(skor[0], skor[1]) });
    else if (faz === 'hazir') t = O.t('hazir');
    else if (faz === 'durdu') t = O.t('durdu');
    else t = mesajSure > 0 ? mesaj : '';
    if ($('durum').textContent !== t) $('durum').textContent = t;
    var bt = faz === 'oyun' ? O.t('duraklat') : O.t('basla');
    if ($('baslaBtn').textContent !== bt) $('baslaBtn').textContent = bt;
  }

  /* ---------- Giriş ---------- */
  var OYUN_TUS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyJ', 'Enter'];
  document.addEventListener('keydown', function (e) {
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.code === 'KeyP') { basla(); return; }
    if (OYUN_TUS.indexOf(e.code) < 0) return;
    if (e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) e.target.blur();
    if (faz === 'oyun') e.preventDefault();
    if (faz === 'hazir' && (e.code === 'Space' || e.code === 'Enter')) { e.preventDefault(); basla(); return; }
    tus[e.code] = true;
    if (e.code === 'Space' || e.code === 'KeyJ') kapIstek[0] = true;
    if (e.code === 'Enter') kapIstek[mod() === 'iki' ? 1 : 0] = true;
  });
  document.addEventListener('keyup', function (e) { tus[e.code] = false; });
  window.addEventListener('blur', function () { tus = {}; });

  function tuvalNokta(e) {
    var r = tuval.getBoundingClientRect(), u = (e.clientX - r.left) / olcek, v = (e.clientY - r.top) / olcek;
    return dikey ? { x: EN - v, y: u } : { x: u, y: v };
  }
  tuval.addEventListener('pointerdown', function (e) {
    if (faz !== 'oyun') { basla(); return; }
    var p = tuvalNokta(e), r = tuval.getBoundingClientRect();
    if (e.clientX - r.left > r.width * 0.6 && e.pointerType !== 'mouse') { kapIstek[0] = true; return; }
    dokunus = { id: e.pointerId, bx: p.x, by: p.y, dx: 0, dy: 0 };
    tuval.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  tuval.addEventListener('pointermove', function (e) {
    if (!dokunus || dokunus.id !== e.pointerId) return;
    var p = tuvalNokta(e), dx = p.x - dokunus.bx, dy = p.y - dokunus.by, u = Math.hypot(dx, dy);
    if (u < 6) { dokunus.dx = 0; dokunus.dy = 0; return; }
    var k = Math.min(1, u / 40);
    dokunus.dx = dx / u * k; dokunus.dy = dy / u * k;
  });
  function birak(e) { if (dokunus && dokunus.id === e.pointerId) dokunus = null; }
  tuval.addEventListener('pointerup', birak); tuval.addEventListener('pointercancel', birak);
  $('kapBtn').addEventListener('pointerdown', function (e) { e.preventDefault(); kapIstek[0] = true; });
  $('baslaBtn').addEventListener('click', basla);

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  function sureMetin() {
    var s = $('sure').options;
    for (var i = 0; i < s.length; i++) s[i].textContent = bicim(O.t('dk'), { n: s[i].value });
  }
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-kokboru-ayar') || '{}');
    ['mod', 'seviye', 'sure'].forEach(function (id) { if (ka[id]) $(id).value = ka[id]; });
  } catch (e) {}
  ['mod', 'seviye', 'sure'].forEach(function (id) {
    $(id).addEventListener('change', function () {
      var k = {}; ['mod', 'seviye', 'sure'].forEach(function (x) { k[x] = $(x).value; });
      try { localStorage.setItem('vmt-kokboru-ayar', JSON.stringify(k)); } catch (e) {}
      $('seviyeKutu').hidden = mod() === 'iki';
      this.blur();
      yeniOyun();
    });
  });
  $('yeni').addEventListener('click', function () { yeniOyun(); this.blur(); });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('resize', boyutla);
  document.addEventListener('visibilitychange', function () { if (document.hidden && faz === 'oyun') { faz = 'durdu'; bilgi(); } });
  O.dilDegisince(function () { kurallariCiz(); sureMetin(); bilgi(); });
  O.kur(METIN);
  $('seviyeKutu').hidden = mod() === 'iki';
  yeniOyun();
  boyutla();
  requestAnimationFrame(dongu);

  window.KokBoruOyun = { durum: function () { return { faz: faz, skor: skor, kalan: kalan, ulak: ulak.tasiyan ? ulak.tasiyan.t : -1 }; }, basla: basla, yeniOyun: yeniOyun, adimla: function (n) { for (var i = 0; i < n && faz === 'oyun'; i++) { if (dondur > 0) { dondur -= 1 / 60; kalan -= 1 / 60; } else guncelle(1 / 60); } } };
})();
