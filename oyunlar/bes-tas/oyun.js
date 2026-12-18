/* Beş Taş: taşı havaya at, yerdekileri topla, düşen taşı yakala */
(function () {
  'use strict';

  var O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Беш таш', anaSayfa: 'Башкы бет', klasikler: 'Түрк дүйнөсүнүн оюндары',
      baslik: 'Беш таш', altBaslik: 'Ташты өйдө ыргытып, жердегилерди тез чогулт да, түшкөн ташты кармап ал. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modTek: 'Жалгыз',
      seviye: 'Ылдамдык', yavas: 'Жай', normal: 'Орточо', hizli: 'Тез',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', at: 'Ыргыт ↑', tut: 'Карма ✋',
      sen: 'Сиз', bilgisayar: 'Компьютер', oyuncu1: '1-оюнчу', oyuncu2: '2-оюнчу',
      tur: '{n}-айлампа', adim: 'Бир ыргытууда {n} таш', puan: 'Упай', rekor: 'Рекорд', can: 'Жан',
      hazir: '{ad}: «Ыргыт» баскычын басыңыз (же боштук).', havada: 'Таш абада! {n} ташты чогулт.', yakala: 'Азыр карма!',
      dustu: 'Таш жерге түштү.', eksik: 'Таштар толук чогулган жок.', fazla: 'Ашык таш алууга болбойт.',
      sirada: 'Кезек: {ad}.', kazandi: '{ad} бардык айлампаларды бүтүрүп жеңди!', tekBitti: 'Оюн бүттү. Упайыңыз: {p}.', yeniRekor: 'Жаңы рекорд!',
      kural: [
        'Оюнда беш таш бар. Бир ташты колго алып, калган төртөөнү жерге чачасыз.',
        'Колдогу ташты өйдө ыргытыңыз. Ал абада турганда жердеги таштардан керектүү санды басып чогултуңуз, анан түшүп келе жаткан ташты кармаңыз.',
        '1-айлампада ар бир ыргытууда бирден, 2-айлампада экиден, 3-айлампада адегенде үч, анан бир, 4-айлампада төртөөнү тең бир ыргытууда чогултасыз.',
        'Таш жерге түшсө же таштар толук чогулбаса, кезек атаандашка өтөт, ал эми сиз ошол айлампаны кайра баштайсыз.',
        'Бардык айлампаларды биринчи бүтүргөн оюнчу жеңет. «Жалгыз» режиминде үч жаныңыз бар, айлампалар кайталанып, ылдамдык өсөт.',
        'Клавиатура: боштук ыргытат жана кармайт.'
      ]
    },
    ru: {
      sayfaBasligi: 'Пять камешков', anaSayfa: 'Главная', klasikler: 'Игры тюркского мира',
      baslik: 'Пять камешков', altBaslik: 'Подбросьте камешек, быстро соберите лежащие и поймайте падающий. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modTek: 'Один',
      seviye: 'Скорость', yavas: 'Медленно', normal: 'Обычно', hizli: 'Быстро',
      yeniOyun: 'Новая игра', kurallar: 'Правила', at: 'Бросить ↑', tut: 'Поймать ✋',
      sen: 'Вы', bilgisayar: 'Компьютер', oyuncu1: 'Игрок 1', oyuncu2: 'Игрок 2',
      tur: 'Раунд {n}', adim: 'По {n} за бросок', puan: 'Очки', rekor: 'Рекорд', can: 'Жизни',
      hazir: '{ad}: нажмите «Бросить» (или пробел).', havada: 'Камешек в воздухе! Соберите {n}.', yakala: 'Ловите!',
      dustu: 'Камешек упал.', eksik: 'Собраны не все камешки.', fazla: 'Лишний камешек брать нельзя.',
      sirada: 'Ход: {ad}.', kazandi: '{ad} прошли все раунды и победили!', tekBitti: 'Игра окончена. Ваши очки: {p}.', yeniRekor: 'Новый рекорд!',
      kural: [
        'В игре пять камешков. Один вы держите в руке, четыре рассыпаете на землю.',
        'Подбросьте камешек из руки. Пока он в воздухе, нажмите на нужное число лежащих камешков, а затем поймайте падающий.',
        'В 1-м раунде собираете по одному за бросок, во 2-м по два, в 3-м сначала три, потом один, в 4-м все четыре за один бросок.',
        'Если камешек упал или собраны не все, ход переходит к сопернику, а вы потом начинаете этот раунд заново.',
        'Побеждает тот, кто первым пройдёт все раунды. В режиме «Один» у вас три жизни, раунды повторяются, а скорость растёт.',
        'Клавиатура: пробел бросает и ловит.'
      ]
    },
    tr: {
      sayfaBasligi: 'Beş Taş', anaSayfa: 'Ana sayfa', klasikler: 'Türk dünyası oyunları',
      baslik: 'Beş Taş', altBaslik: 'Taşı havaya at, yerdekileri çabucak topla, düşen taşı yakala. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modTek: 'Tek kişi',
      seviye: 'Hız', yavas: 'Yavaş', normal: 'Normal', hizli: 'Hızlı',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', at: 'At ↑', tut: 'Yakala ✋',
      sen: 'Sen', bilgisayar: 'Bilgisayar', oyuncu1: '1. oyuncu', oyuncu2: '2. oyuncu',
      tur: '{n}. el', adim: 'Her atışta {n} taş', puan: 'Puan', rekor: 'Rekor', can: 'Can',
      hazir: '{ad}: «At» düğmesine bas (ya da boşluk).', havada: 'Taş havada! {n} taş topla.', yakala: 'Şimdi yakala!',
      dustu: 'Taş yere düştü.', eksik: 'Taşların hepsi toplanmadı.', fazla: 'Fazla taş alınmaz.',
      sirada: 'Sıra: {ad}.', kazandi: '{ad} bütün elleri bitirip kazandı!', tekBitti: 'Oyun bitti. Puanın: {p}.', yeniRekor: 'Yeni rekor!',
      kural: [
        'Oyunda beş taş vardır. Birini eline alır, kalan dördünü yere saçarsın.',
        'Elindeki taşı havaya at. Taş havadayken yerdeki taşlardan gerekeni dokunarak topla, sonra düşen taşı yakala.',
        '1. elde her atışta birer, 2. elde ikişer, 3. elde önce üç sonra bir, 4. elde dördünü birden toplarsın.',
        'Taş yere düşerse ya da taşlar eksik toplanırsa sıra rakibe geçer; sen o eli baştan oynarsın.',
        'Bütün elleri ilk bitiren kazanır. «Tek kişi» kipinde üç canın vardır, eller tekrarlanır ve hız artar.',
        'Klavye: boşluk tuşu atar ve yakalar.'
      ]
    },
    en: {
      sayfaBasligi: 'Five Stones', anaSayfa: 'Home', klasikler: 'Games of the Turkic world',
      baslik: 'Five Stones', altBaslik: 'Toss a stone up, quickly gather the ones on the ground and catch the falling one. No ads, free.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modTek: 'Solo',
      seviye: 'Speed', yavas: 'Slow', normal: 'Normal', hizli: 'Fast',
      yeniOyun: 'New game', kurallar: 'Rules', at: 'Toss ↑', tut: 'Catch ✋',
      sen: 'You', bilgisayar: 'Computer', oyuncu1: 'Player 1', oyuncu2: 'Player 2',
      tur: 'Round {n}', adim: '{n} per toss', puan: 'Score', rekor: 'Best', can: 'Lives',
      hazir: '{ad}: press Toss (or space).', havada: 'Stone in the air! Gather {n}.', yakala: 'Catch it now!',
      dustu: 'The stone fell.', eksik: 'Not all stones were gathered.', fazla: 'You cannot take an extra stone.',
      sirada: 'Turn: {ad}.', kazandi: '{ad} finished every round and wins!', tekBitti: 'Game over. Your score: {p}.', yeniRekor: 'New best score!',
      kural: [
        'The game uses five stones. You hold one and scatter the other four on the ground.',
        'Toss the stone in your hand. While it is in the air, tap the right number of stones on the ground, then catch the falling one.',
        'In round 1 you gather one per toss, in round 2 two, in round 3 first three then one, and in round 4 all four in one toss.',
        'If the stone falls or you gather too few, the turn passes to your opponent and you replay that round later.',
        'The first player to finish every round wins. In Solo mode you have three lives, the rounds repeat and the speed rises.',
        'Keyboard: space tosses and catches.'
      ]
    }
  };

  var ELLER = [[1, 1, 1, 1], [2, 2], [3, 1], [4]];
  var TAS_RENK = ['#d6c3a5', '#b98d64', '#9fa8a3', '#c9a27e', '#8f7a68'];

  var $ = function (id) { return document.getElementById(id); };
  var tuval = $('tuval'), ctx = tuval.getContext('2d');
  var W = 600, H = 420;
  var oyuncular = [], sira = 0, yerdekiler = [], elde = [], ucan = null, faz = 'hazir', mesaj = '', oyunNo = 0;
  var tek = { puan: 0, can: 3, tur: 0 };

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function mod() { return $('mod').value; }
  function hiz() { return { 1: 1.3, 2: 1, 3: 0.78 }[$('seviye').value] || 1; }
  function aktif() { return oyuncular[sira]; }
  function insanMi() { return !(mod() === 'ai' && sira === 1); }

  function yeniOyun() {
    oyunNo++;
    if (mod() === 'tek') oyuncular = [{ ad: O.t('sen'), el: 0, adim: 0 }];
    else if (mod() === 'ai') oyuncular = [{ ad: O.t('sen'), el: 0, adim: 0 }, { ad: '🤖 ' + O.t('bilgisayar'), el: 0, adim: 0, ai: true }];
    else oyuncular = [{ ad: O.t('oyuncu1'), el: 0, adim: 0 }, { ad: O.t('oyuncu2'), el: 0, adim: 0 }];
    sira = 0; tek = { puan: 0, can: 3, tur: 0 };
    sac(); faz = 'hazir'; mesaj = '';
    bilgi(); siraBasla();
  }

  // Dört taş yere saçılır; taşlar birbirine çok yakın düşmez
  function sac() {
    yerdekiler = []; elde = [];
    var pay = 50;
    for (var i = 0; i < 4; i++) {
      var x, y, dene = 0;
      do {
        x = pay + Math.random() * (W - pay - 150); y = 70 + Math.random() * (H - 170);
        dene++;
      } while (dene < 60 && yerdekiler.some(function (t) { return Math.hypot(t.x - x, t.y - y) < 62; }));
      yerdekiler.push({ x: x, y: y, r: 17 + Math.random() * 4, a: Math.random() * Math.PI, renk: TAS_RENK[i + 1] });
    }
  }

  function gereken() { var o = aktif(); return ELLER[o.el][o.adim]; }

  function siraBasla() {
    faz = 'hazir';
    bilgi();
    if (!insanMi()) setTimeout(aiAt, 900);
  }

  function at() {
    if (faz !== 'hazir') return;
    var sure = 1500 * hiz() * (mod() === 'tek' ? Math.max(0.55, 1 - tek.tur * 0.07) : 1);
    if (gereken() >= 3) sure *= 1.15;
    ucan = { bas: performance.now(), sure: sure };
    elde = []; faz = 'havada'; mesaj = '';
    bilgi();
  }

  function yukseklik(t) { var u = Math.min(1, (t - ucan.bas) / ucan.sure); return 4 * u * (1 - u); }
  function inisteMi(t) { var u = (t - ucan.bas) / ucan.sure; return u > 0.5 && yukseklik(t) < 0.62; }

  function topla(i) {
    if (faz !== 'havada') return;
    if (elde.length >= gereken()) { mesaj = O.t('fazla'); return; }
    var t = yerdekiler.splice(i, 1)[0];
    elde.push(t);
    bilgi();
  }

  function yakala() {
    if (faz !== 'havada') return;
    var simdi = performance.now();
    if (!inisteMi(simdi)) return; // erken dokunuş sayılmaz
    if (elde.length < gereken()) { basarisiz(O.t('eksik')); return; }
    basarili();
  }

  function basarili() {
    var o = aktif();
    faz = 'tutuldu'; ucan = null;
    if (mod() === 'tek') tek.puan += 10 * gereken() * (tek.tur + 1);
    o.adim++;
    if (o.adim >= ELLER[o.el].length) {
      o.el++; o.adim = 0;
      if (o.el >= ELLER.length) {
        if (mod() === 'tek') { tek.tur++; o.el = 0; tek.puan += 50; }
        else { faz = 'bitti'; mesaj = bicim(O.t('kazandi'), { ad: o.ad }); bilgi(); return; }
      }
      sac();
    }
    setTimeout(function () { siraBasla(); }, 350);
    bilgi();
  }

  function basarisiz(neden) {
    var o = aktif(), no = oyunNo;
    faz = 'dustu'; ucan = null; mesaj = neden;
    // El baştan oynanır: toplanan taşlar yere geri saçılır
    o.adim = 0; sac();
    if (mod() === 'tek') {
      tek.can--;
      if (tek.can <= 0) {
        faz = 'bitti';
        var r = rekor(), m = bicim(O.t('tekBitti'), { p: tek.puan });
        if (tek.puan > r) { try { localStorage.setItem('vmt-bestas-rekor', String(tek.puan)); } catch (e) {} if (r) m += ' ' + O.t('yeniRekor'); }
        mesaj = neden + ' ' + m; bilgi(); return;
      }
    } else sira = (sira + 1) % oyuncular.length;
    bilgi();
    setTimeout(function () { if (no === oyunNo) siraBasla(); }, 1300);
  }

  function rekor() { try { return parseInt(localStorage.getItem('vmt-bestas-rekor'), 10) || 0; } catch (e) { return 0; } }

  /* ---------- Bilgisayar ---------- */
  function aiAt() {
    if (faz !== 'hazir' || insanMi()) return;
    var no = oyunNo, basari = { 1: 0.72, 2: 0.82, 3: 0.9 }[$('seviye').value] || 0.82;
    at();
    var n = gereken(), basarir = Math.random() < basari * (n >= 3 ? 0.9 : 1);
    var dokunus = basarir ? n : Math.floor(Math.random() * n);
    var adimSure = ucan.sure * 0.42 / Math.max(1, n);
    for (var i = 0; i < dokunus; i++) (function (k) {
      setTimeout(function () { if (no === oyunNo && faz === 'havada' && yerdekiler.length) topla(Math.floor(Math.random() * yerdekiler.length)); }, ucan.sure * 0.12 + adimSure * k);
    })(i);
    if (basarir || Math.random() < 0.5) setTimeout(function () { if (no === oyunNo && faz === 'havada') yakala(); }, ucan.sure * 0.86);
  }

  /* ---------- Döngü ve çizim ---------- */
  function boyutla() {
    var dpr = window.devicePixelRatio || 1, genis = Math.min(tuval.parentElement.clientWidth, 720);
    W = genis; H = Math.round(genis * (genis < 520 ? 0.95 : 0.68));
    tuval.style.width = W + 'px'; tuval.style.height = H + 'px';
    tuval.width = W * dpr; tuval.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function tasCiz(x, y, r, a, renk, isik) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(3, 5, r * 1.05, r * 0.8, 0, 0, Math.PI * 2); ctx.fill();
    var g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r * 1.1);
    g.addColorStop(0, '#fff8ee'); g.addColorStop(0.35, renk); g.addColorStop(1, '#3d3128');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * 0.82, 0, 0, Math.PI * 2); ctx.fill();
    if (isik) { ctx.strokeStyle = isik; ctx.lineWidth = 3; ctx.stroke(); }
    ctx.restore();
  }

  function ciz(simdi) {
    // Keçe zemin, kenarda kilim deseni
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#7a2e1d'); g.addColorStop(1, '#5c1f13');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(232,194,122,.55)';
    for (var x = 8; x < W; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 6); ctx.lineTo(x + 8, 14); ctx.lineTo(x, 22); ctx.lineTo(x - 8, 14); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, H - 6); ctx.lineTo(x + 8, H - 14); ctx.lineTo(x, H - 22); ctx.lineTo(x - 8, H - 14); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(232,194,122,.35)'; ctx.lineWidth = 2; ctx.strokeRect(14, 28, W - 28, H - 56);

    var havada = faz === 'havada' && ucan;
    for (var i = 0; i < yerdekiler.length; i++) {
      var t = yerdekiler[i];
      tasCiz(t.x, t.y, t.r, t.a, t.renk, havada && insanMi() && elde.length < gereken() ? 'rgba(253,224,71,.7)' : null);
    }
    // El: alt ortada, toplanan taşlar avuçta
    var ex = W - 100, ey = H - 52;
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(ex, ey + 10, 70, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e0b48c'; ctx.beginPath(); ctx.ellipse(ex, ey, 64, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c9966b'; ctx.beginPath(); ctx.ellipse(ex, ey + 4, 50, 16, 0, 0, Math.PI * 2); ctx.fill();
    for (var e = 0; e < elde.length; e++) tasCiz(ex - 40 + e * 16, ey - 2, 10, 0.3 * e, elde[e].renk);
    // Atılan taş
    var anaX = ex + 28, anaY = ey - 18;
    if (havada) {
      var h = yukseklik(simdi), y = anaY - h * (H - 120), golge = 1 - h * 0.6;
      ctx.fillStyle = 'rgba(0,0,0,' + (0.25 * golge) + ')'; ctx.beginPath(); ctx.ellipse(anaX, anaY + 18, 16 * golge, 6 * golge, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.setLineDash([4, 8]); ctx.beginPath(); ctx.moveTo(anaX, anaY); ctx.lineTo(anaX, 60); ctx.stroke(); ctx.setLineDash([]);
      var yak = inisteMi(simdi);
      tasCiz(anaX, y, 16 + h * 6, simdi / 200, TAS_RENK[0], yak ? '#22c55e' : null);
      // Kalan süre çubuğu
      var u = Math.min(1, (simdi - ucan.bas) / ucan.sure);
      ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(20, 34, W - 40, 6);
      ctx.fillStyle = yak ? '#22c55e' : '#fbbf24'; ctx.fillRect(20, 34, (W - 40) * (1 - u), 6);
      if (u >= 1) basarisiz(O.t('dustu'));
    } else if (faz === 'hazir' || faz === 'tutuldu') {
      tasCiz(anaX, anaY, 16, 0, TAS_RENK[0]);
    }
  }

  function dongu(simdi) {
    ciz(simdi);
    if (faz === 'havada') durumYaz();
    requestAnimationFrame(dongu);
  }

  function durumYaz() {
    var t;
    if (faz === 'bitti' || faz === 'dustu') t = mesaj + (faz === 'dustu' && mod() !== 'tek' ? ' ' + bicim(O.t('sirada'), { ad: aktif().ad }) : '');
    else if (faz === 'havada') t = inisteMi(performance.now()) && elde.length >= gereken() ? O.t('yakala') : bicim(O.t('havada'), { n: gereken() - elde.length });
    else t = (mesaj ? mesaj + ' ' : '') + bicim(O.t('hazir'), { ad: aktif().ad });
    if ($('durum').textContent !== t) $('durum').textContent = t;
    $('atBtn').disabled = !(faz === 'hazir' && insanMi());
    $('tutBtn').disabled = !(faz === 'havada' && insanMi());
  }

  function bilgi() {
    var html = '';
    for (var i = 0; i < oyuncular.length; i++) {
      var o = oyuncular[i];
      html += '<div class="bt-oyuncu' + (i === sira && faz !== 'bitti' ? ' aktif' : '') + '"><span class="tk-sira' + (i === sira && faz !== 'bitti' ? ' aktif' : '') + '"></span><b>' + o.ad + '</b>' +
        '<span class="bt-ilerleme">' + ELLER.map(function (el, k) { return '<i class="' + (k < o.el ? 'tamam' : k === o.el ? 'simdi' : '') + '">' + (k + 1) + '</i>'; }).join('') + '</span></div>';
    }
    if (mod() === 'tek') html += '<div class="bt-oyuncu"><span>' + O.t('puan') + ': <b>' + tek.puan + '</b></span><span>' + O.t('can') + ': <b>' + '❤'.repeat(Math.max(0, tek.can)) + '</b></span><span>' + O.t('rekor') + ': <b>' + rekor() + '</b></span></div>';
    $('oyuncular').innerHTML = html;
    var o2 = aktif();
    $('elBilgi').textContent = o2 && o2.el < ELLER.length ? bicim(O.t('tur'), { n: o2.el + 1 }) + ' · ' + bicim(O.t('adim'), { n: gereken() }) : '';
    durumYaz();
  }

  /* ---------- Giriş ---------- */
  function noktaAl(e) { var r = tuval.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  tuval.addEventListener('pointerdown', function (e) {
    if (!insanMi()) return;
    e.preventDefault();
    var p = noktaAl(e);
    if (faz === 'hazir') { at(); return; }
    if (faz !== 'havada') return;
    var en = -1, enD = 40;
    for (var i = 0; i < yerdekiler.length; i++) { var dd = Math.hypot(yerdekiler[i].x - p[0], yerdekiler[i].y - p[1]); if (dd < enD) { enD = dd; en = i; } }
    if (en >= 0 && elde.length < gereken()) { topla(en); return; }
    yakala();
  });
  document.addEventListener('keydown', function (e) {
    if (e.code !== 'Space' || /INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName) && e.target.id !== 'atBtn' && e.target.id !== 'tutBtn') return;
    if (!insanMi()) return;
    e.preventDefault();
    if (faz === 'hazir') at(); else if (faz === 'havada') {
      // Boşluk: önce eksik taşları sırayla topla, sonra yakala
      if (elde.length < gereken() && yerdekiler.length) topla(0); else yakala();
    }
  });
  $('atBtn').addEventListener('click', function () { if (insanMi()) at(); });
  $('tutBtn').addEventListener('click', function () { if (insanMi()) yakala(); });

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-bestas-ayar') || '{}');
    if (ka.mod) $('mod').value = ka.mod; if (ka.seviye) $('seviye').value = ka.seviye;
  } catch (e) {}
  ['mod', 'seviye'].forEach(function (id) {
    $(id).addEventListener('change', function () {
      try { localStorage.setItem('vmt-bestas-ayar', JSON.stringify({ mod: $('mod').value, seviye: $('seviye').value })); } catch (e) {}
      yeniOyun();
    });
  });
  $('yeni').addEventListener('click', yeniOyun);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('resize', function () { var eskiW = W, eskiH = H; boyutla(); olcekle(eskiW, eskiH); });
  function olcekle(ew, eh) { yerdekiler.forEach(function (t) { t.x *= W / ew; t.y *= H / eh; }); }

  O.dilDegisince(function () {
    kurallariCiz();
    if (oyuncular.length) {
      oyuncular[0].ad = mod() === 'iki' ? O.t('oyuncu1') : O.t('sen');
      if (oyuncular[1]) oyuncular[1].ad = mod() === 'iki' ? O.t('oyuncu2') : '🤖 ' + O.t('bilgisayar');
      bilgi();
    }
  });
  O.kur(METIN);
  boyutla();
  yeniOyun();
  requestAnimationFrame(dongu);

  window.BesTasOyun = { durum: function () { return { faz: faz, sira: sira, oyuncular: oyuncular, elde: elde.length, yer: yerdekiler.length, tek: tek }; }, at: at, topla: topla, yakala: yakala, yeniOyun: yeniOyun };
})();
