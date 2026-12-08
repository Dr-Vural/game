/* Satranç: arayüz, bilgisayar rakip (motor.js), iki kişi ve çevrim içi oyun */
(function () {
  'use strict';

  var S = window.SatrancKural, O = window.Ortak, cv = window.Cevrimici;

  var METIN = {
    ky: {
      sayfaBasligi: 'Шахмат', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Шахмат', altBaslik: 'Компьютерге каршы, бир түзмөктө эки киши же онлайн чыныгы адам менен. Жарнамасыз жана акысыз.',
      mod: 'Оюн түрү', modAi: 'Компьютерге каршы', modIki: 'Эки киши (бир түзмөктө)', modCevrimici: 'Онлайн (чыныгы адам менен)',
      seviye: 'Деңгээл', s1: '1 · Жаңы баштаган', s2: '2 · Жеңил', s3: '3 · Орто', s4: '4 · Оор', s5: '5 · Чебер',
      renk: 'Түсүңүз', renkBeyaz: 'Ак', renkSiyah: 'Кара', renkRastgele: 'Кокустан',
      tempo: 'Убакыт (мүн + сек)', tempoYok: 'Убакытсыз',
      yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', geriAl: '↶ Артка', ipucu: '💡 Кеңеш', cevir: '⇅ Буруу',
      pgn: 'PGN көчүрүү', pgnTamam: 'PGN көчүрүлдү', hamleYok: 'Азырынча жүрүш жок.',
      sen: 'Сиз', bilgisayar: 'Компьютер', beyaz: 'Ак', siyah: 'Кара',
      siraSende: 'Сиздин кезегиңиз.', siraBeyaz: 'Ак жүрөт.', siraSiyah: 'Кара жүрөт.', dusunuyor: 'Компьютер ойлонуп жатат...',
      sahCekildi: 'Шах! ', matKazandi: 'Шах жана мат! {ad} жеңди.', pat: 'Пат: тең чыкты.',
      malzeme: 'Тең чыкты: мат кылууга фигура жетишсиз.', elli: 'Тең чыкты: 50 жүрүш эрежеси.', tekrar: 'Тең чыкты: позиция үч жолу кайталанды.',
      sureKazandi: 'Убакыт бүттү. {ad} жеңди.', sureBerabere: 'Убакыт бүттү, бирок каршылашта мат кылууга фигура жок: тең.',
      anlasma: 'Макулдашуу менен тең чыкты.', eskiKonum: 'Мурунку позицияны карап жатасыз.',
      kural: [
        'Ак биринчи жүрөт, андан кийин оюнчулар кезек менен жүрүшөт. Максат: каршылаштын падышасына мат коюу, башкача айтканда ага кол салып, качууга жол калтырбоо.',
        'Падыша ар тарапка бир чарчы жүрөт. Ферзь түз жана кыйгач каалагандай алыс, ладья түз, пил кыйгач жүрөт. Ат «Г» тамгасы сыяктуу секирет жана фигуралардын үстүнөн өтө алат.',
        'Пешка алдыга бир чарчы жүрөт, биринчи жүрүшүндө эки чарчы жүрө алат, кыйгач алдыга алат. Акыркы катарга жеткен пешка ферзь, ладья, пил же атка айланат.',
        'Рокировка: падыша менен ладья мурда жүрбөсө, ортосу бош болсо жана падыша шах астында болбосо, падыша ладьяга карай эки чарчы жылып, ладья анын жанына өтөт.',
        'Өтмө алуу: каршылаштын пешкасы эки чарчы жүрүп сиздин пешкаңыздын жанына келсе, дароо кийинки жүрүштө аны бир чарчы өткөндөй алсаңыз болот.',
        'Тең чыгуу: пат (жүрүш жок, шах да жок), позициянын үч жолу кайталанышы, 50 жүрүш эрежеси, мат кылууга фигура жетишсиздиги же макулдашуу.'
      ]
    },
    ru: {
      sayfaBasligi: 'Шахматы', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Шахматы', altBaslik: 'Против компьютера, вдвоём на одном устройстве или онлайн с живым соперником. Без рекламы и бесплатно.',
      mod: 'Режим', modAi: 'Против компьютера', modIki: 'Два игрока (на одном устройстве)', modCevrimici: 'Онлайн (с живым соперником)',
      seviye: 'Уровень', s1: '1 · Новичок', s2: '2 · Лёгкий', s3: '3 · Средний', s4: '4 · Сложный', s5: '5 · Мастер',
      renk: 'Ваш цвет', renkBeyaz: 'Белые', renkSiyah: 'Чёрные', renkRastgele: 'Случайно',
      tempo: 'Контроль (мин + сек)', tempoYok: 'Без часов',
      yeniOyun: 'Новая игра', kurallar: 'Правила', geriAl: '↶ Отменить', ipucu: '💡 Подсказка', cevir: '⇅ Перевернуть',
      pgn: 'Копировать PGN', pgnTamam: 'PGN скопирован', hamleYok: 'Ходов пока нет.',
      sen: 'Вы', bilgisayar: 'Компьютер', beyaz: 'Белые', siyah: 'Чёрные',
      siraSende: 'Ваш ход.', siraBeyaz: 'Ход белых.', siraSiyah: 'Ход чёрных.', dusunuyor: 'Компьютер думает...',
      sahCekildi: 'Шах! ', matKazandi: 'Мат! Победа: {ad}.', pat: 'Пат: ничья.',
      malzeme: 'Ничья: недостаточно материала для мата.', elli: 'Ничья: правило 50 ходов.', tekrar: 'Ничья: троекратное повторение позиции.',
      sureKazandi: 'Время вышло. Победа: {ad}.', sureBerabere: 'Время вышло, но у соперника нет материала для мата: ничья.',
      anlasma: 'Ничья по соглашению.', eskiKonum: 'Вы смотрите прежнюю позицию.',
      kural: [
        'Белые ходят первыми, затем игроки ходят по очереди. Цель: поставить мат королю соперника, то есть атаковать его так, чтобы ему некуда было уйти.',
        'Король ходит на одно поле в любую сторону. Ферзь ходит по прямым и диагоналям на любое расстояние, ладья по прямым, слон по диагоналям. Конь ходит буквой «Г» и может перепрыгивать фигуры.',
        'Пешка ходит вперёд на одно поле, с начальной позиции может пойти на два, а бьёт по диагонали вперёд. Дойдя до последней горизонтали, пешка превращается в ферзя, ладью, слона или коня.',
        'Рокировка: если король и ладья ещё не ходили, между ними пусто и король не под шахом, король сдвигается на два поля к ладье, а ладья встаёт рядом с ним.',
        'Взятие на проходе: если пешка соперника сходила на два поля и встала рядом с вашей пешкой, сразу следующим ходом её можно взять так, будто она прошла одно поле.',
        'Ничья: пат (ходов нет, но и шаха нет), троекратное повторение позиции, правило 50 ходов, недостаточный материал или соглашение.'
      ]
    },
    tr: {
      sayfaBasligi: 'Satranç', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Satranç', altBaslik: 'Bilgisayara karşı, aynı cihazda iki kişi ya da çevrim içi gerçek bir rakiple. Reklamsız ve ücretsiz.',
      mod: 'Oyun türü', modAi: 'Bilgisayara karşı', modIki: 'İki kişi (aynı cihazda)', modCevrimici: 'Çevrim içi (gerçek rakip)',
      seviye: 'Seviye', s1: '1 · Acemi', s2: '2 · Kolay', s3: '3 · Orta', s4: '4 · Zor', s5: '5 · Usta',
      renk: 'Rengin', renkBeyaz: 'Beyaz', renkSiyah: 'Siyah', renkRastgele: 'Rastgele',
      tempo: 'Süre (dk + sn)', tempoYok: 'Süresiz',
      yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', geriAl: '↶ Geri al', ipucu: '💡 İpucu', cevir: '⇅ Çevir',
      pgn: 'PGN kopyala', pgnTamam: 'PGN kopyalandı', hamleYok: 'Henüz hamle yok.',
      sen: 'Sen', bilgisayar: 'Bilgisayar', beyaz: 'Beyaz', siyah: 'Siyah',
      siraSende: 'Sıra sende.', siraBeyaz: 'Sıra beyazda.', siraSiyah: 'Sıra siyahta.', dusunuyor: 'Bilgisayar düşünüyor...',
      sahCekildi: 'Şah! ', matKazandi: 'Şah mat! {ad} kazandı.', pat: 'Pat: berabere.',
      malzeme: 'Berabere: mat için yeterli taş yok.', elli: 'Berabere: 50 hamle kuralı.', tekrar: 'Berabere: konum üç kez tekrarlandı.',
      sureKazandi: 'Süre doldu. {ad} kazandı.', sureBerabere: 'Süre doldu ama rakipte mat için yeterli taş yok: berabere.',
      anlasma: 'Anlaşmayla berabere.', eskiKonum: 'Önceki bir konuma bakıyorsun.',
      kural: [
        'Önce beyaz oynar, sonra oyuncular sırayla hamle yapar. Amaç rakibin şahını mat etmektir: şaha saldırıp kaçacak yer bırakmamak.',
        'Şah her yöne bir kare gider. Vezir düz ve çapraz istediği kadar, kale düz, fil çapraz gider. At «L» biçiminde sıçrar ve taşların üzerinden atlayabilir.',
        'Piyon bir kare ileri gider, ilk hamlesinde iki kare gidebilir, çapraz ileri alır. Son sıraya ulaşan piyon vezir, kale, fil ya da ata dönüşür.',
        'Rok: şah ile kale hiç oynamamışsa, aralarındaki kareler boşsa ve şah tehdit altında değilse, şah kaleye doğru iki kare kayar, kale de onun yanına geçer.',
        'Geçerken alma: rakip piyon iki kare ilerleyip senin piyonunun yanına gelirse, hemen bir sonraki hamlende onu tek kare ilerlemiş gibi alabilirsin.',
        'Beraberlik: pat (hamle yok, şah da yok), konumun üç kez tekrarı, 50 hamle kuralı, mat için yetersiz taş ya da anlaşma.'
      ]
    },
    en: {
      sayfaBasligi: 'Chess', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Chess', altBaslik: 'Against the computer, two players on one device, or online against a real opponent. No ads, free to play.',
      mod: 'Mode', modAi: 'Against the computer', modIki: 'Two players (same device)', modCevrimici: 'Online (real opponent)',
      seviye: 'Level', s1: '1 · Beginner', s2: '2 · Easy', s3: '3 · Medium', s4: '4 · Hard', s5: '5 · Master',
      renk: 'Your colour', renkBeyaz: 'White', renkSiyah: 'Black', renkRastgele: 'Random',
      tempo: 'Time (min + sec)', tempoYok: 'No clock',
      yeniOyun: 'New game', kurallar: 'Rules', geriAl: '↶ Undo', ipucu: '💡 Hint', cevir: '⇅ Flip',
      pgn: 'Copy PGN', pgnTamam: 'PGN copied', hamleYok: 'No moves yet.',
      sen: 'You', bilgisayar: 'Computer', beyaz: 'White', siyah: 'Black',
      siraSende: 'Your move.', siraBeyaz: 'White to move.', siraSiyah: 'Black to move.', dusunuyor: 'The computer is thinking...',
      sahCekildi: 'Check! ', matKazandi: 'Checkmate! {ad} wins.', pat: 'Stalemate: draw.',
      malzeme: 'Draw: not enough material to mate.', elli: 'Draw: 50-move rule.', tekrar: 'Draw: threefold repetition.',
      sureKazandi: 'Time is up. {ad} wins.', sureBerabere: 'Time is up, but the opponent cannot mate: draw.',
      anlasma: 'Draw by agreement.', eskiKonum: 'You are looking at an earlier position.',
      kural: [
        'White moves first, then the players take turns. The goal is to checkmate the opposing king: attack it so that it has no escape.',
        'The king moves one square in any direction. The queen moves any distance along ranks, files and diagonals, the rook along ranks and files, the bishop along diagonals. The knight jumps in an L shape and may leap over pieces.',
        'A pawn moves one square forward, two from its starting square, and captures diagonally forward. A pawn reaching the last rank becomes a queen, rook, bishop or knight.',
        'Castling: if the king and rook have not moved, the squares between them are empty and the king is not in check, the king slides two squares towards the rook and the rook jumps beside it.',
        'En passant: if an enemy pawn advances two squares and lands beside your pawn, on the very next move you may capture it as if it had moved one square.',
        'Draws: stalemate (no legal move and no check), threefold repetition, the 50-move rule, insufficient material, or agreement.'
      ]
    }
  };

  /* ---------- Taş çizimleri (özgün, sade geometrik) ---------- */
  var TABAN = '<path d="M27 79h46q4 0 4 4v6H23v-6q0-4 4-4z"/>';
  var SEKIL = {
    1: '<circle cx="50" cy="30" r="11"/><path d="M41 44h18l-3 6q8 12 8 29H36q0-17 8-29z"/>' + TABAN,
    2: '<path d="M36 79c-1-14 6-22 12-28-7 2-14 6-19 2-4-3-2-8 3-13 5-5 9-9 11-17l3-6 5 7c16 1 26 15 24 55z"/><circle cx="46" cy="33" r="2.6" class="d"/>' + TABAN,
    3: '<circle cx="50" cy="16" r="5"/><path d="M50 22c13 9 16 24 8 35H42c-8-11-5-26 8-35z"/><path d="M53 31l-7 11" class="c"/><path d="M42 57h16l4 22H38z"/>' + TABAN,
    4: '<path d="M30 42V20h8v8h8v-8h8v8h8v-8h8v22z"/><path d="M35 42h30l3 37H32z"/>' + TABAN,
    5: '<path d="M27 33l9 27h28l9-27-12 14-5-21-6 20-6-20-5 21z"/><circle cx="27" cy="31" r="4"/><circle cx="44" cy="24" r="4"/><circle cx="56" cy="24" r="4"/><circle cx="73" cy="31" r="4"/><path d="M36 60h28l3 19H33z"/>' + TABAN,
    6: '<path d="M47 8h6v7h7v6h-7v9h-6v-9h-7v-6h7z"/><path d="M30 42c0-11 13-13 20-5 7-8 20-6 20 5 0 9-6 14-8 21H38c-2-7-8-12-8-21z"/><path d="M38 63h24l4 16H34z"/>' + TABAN
  };
  function tasSvg(x) {
    var a = x > 0 ? x : -x, beyaz = x > 0;
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><g class="' + (beyaz ? 'bt' : 'st') + '" fill="' + (beyaz ? '#fbf7ef' : '#2a221c') +
      '" stroke="' + (beyaz ? '#2a1f16' : '#0c0907') + '" stroke-width="3" stroke-linejoin="round">' +
      SEKIL[a].replace(/class="d"/g, 'fill="' + (beyaz ? '#2a1f16' : '#e9dcc6') + '" stroke="none"')
        .replace(/class="c"/g, 'fill="none" stroke="' + (beyaz ? '#2a1f16' : '#e9dcc6') + '" stroke-linecap="round"') +
      '</g></svg>';
  }

  /* ---------- Durum ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var KAYIT = 'vmt-satranc';
  var SEVIYE = {
    1: { sure: 150, derinlik: 1, hata: 0.35, cesit: 80 },
    2: { sure: 300, derinlik: 2, hata: 0.12, cesit: 50 },
    3: { sure: 700, derinlik: 4, hata: 0, cesit: 25 },
    4: { sure: 1600, derinlik: 64, hata: 0, cesit: 12 },
    5: { sure: 4000, derinlik: 64, hata: 0, cesit: 6 }
  };

  var d = S.fenOku(S.BASLANGIC);   // canlı konum
  var hamleler = [], sanlar = [];
  var bakis = 0;                   // gösterilen yarım hamle sayısı
  var insanRenk = 1;               // bilgisayara karşı oyunda kullanıcının rengi
  var cevrik = false;              // kullanıcı tahtayı çevirdi mi
  var secili = -1, ipucuHamle = 0, sonuc = null;
  var oyunNo = 0, motor = null, motorNo = 0, dusunuyor = false;
  var saat = null;                 // { kalan: [beyaz, siyah] ms, ek, son, oyuncuBasi }
  var gonderildi = false, sunucuFark = 0;
  var surukle = null;

  function mod() { return $('mod').value; }
  function cevrimici() { return mod() === 'cevrimici'; }
  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }

  function benimRenkCv() {
    var s = cv.son;
    if (!s || !s.durum) return 1;
    return s.durum.beyaz === s.koltuk ? 1 : -1;
  }
  function altRenk() {
    var r = mod() === 'ai' ? insanRenk : (cevrimici() ? benimRenkCv() : 1);
    return cevrik ? -r : r;
  }
  function koltukRenk(renk) { var s = cv.son; return renk === 1 ? s.durum.beyaz : 1 - s.durum.beyaz; }
  function oyuncuAdi(renk) {
    if (cevrimici()) {
      var s = cv.son;
      if (s && s.durum && s.oyuncular) { var o = s.oyuncular[koltukRenk(renk)]; if (o) return cv.avatar(o.av) + ' ' + o.ad; }
      return renk === benimRenkCv() ? O.t('sen') : '...';
    }
    if (mod() === 'ai') return renk === insanRenk ? O.t('sen') : '🤖 ' + O.t('bilgisayar');
    return renk === 1 ? O.t('beyaz') : O.t('siyah');
  }

  function konum(n) {
    var k = S.fenOku(S.BASLANGIC);
    for (var i = 0; i < n; i++) S.yap(k, hamleler[i]);
    return k;
  }

  function oynayabilirMi() {
    if (sonuc || bakis !== hamleler.length || dusunuyor) return false;
    if (mod() === 'ai') return d.s === insanRenk;
    if (cevrimici()) return !gonderildi && cv.benimSiram();
    return true;
  }

  /* ---------- Çizim ---------- */
  function kareNo(vr, vf) { return altRenk() === 1 ? vr * 8 + vf : (7 - vr) * 8 + (7 - vf); }

  function ciz(animasyon) {
    var k = bakis === hamleler.length ? d : konum(bakis);
    var yasal = oynayabilirMi() ? S.yasalHamleler(d) : [];
    var hedefler = {};
    if (secili >= 0) yasal.forEach(function (m) { if (S.hNereden(m) === secili) hedefler[S.hNereye(m)] = 1; });
    var son = bakis > 0 ? hamleler[bakis - 1] : 0;
    var sahKare = S.sahta(k, k.s) ? k.sah[k.s > 0 ? 0 : 1] : -1;
    var h = '';
    for (var vr = 0; vr < 8; vr++) {
      for (var vf = 0; vf < 8; vf++) {
        var sq = kareNo(vr, vf), x = k.b[sq];
        var sinif = 'st-kare ' + (((sq >> 3) + (sq & 7)) % 2 ? 'k' : 'a');
        if (son && (S.hNereden(son) === sq || S.hNereye(son) === sq)) sinif += ' son';
        if (sq === secili) sinif += ' secili';
        if (ipucuHamle && (S.hNereden(ipucuHamle) === sq || S.hNereye(ipucuHamle) === sq)) sinif += ' ipucu';
        if (sq === sahKare) sinif += ' sah';
        if (hedefler[sq]) sinif += ' hedef' + (x ? ' dolu' : '');
        h += '<div class="' + sinif + '" data-sq="' + sq + '">';
        if (vf === 0) h += '<span class="st-koord sira">' + (8 - (sq >> 3)) + '</span>';
        if (vr === 7) h += '<span class="st-koord sutun">' + String.fromCharCode(97 + (sq & 7)) + '</span>';
        if (x) {
          var oyn = yasal.length && (x > 0 ? 1 : -1) === d.s;
          h += '<div class="st-tas' + (oyn ? ' oynanir' : '') + '">' + tasSvg(x) + '</div>';
        }
        h += '</div>';
      }
    }
    $('tahta').innerHTML = h;
    if (animasyon && son) kaydir(son);
    oyunculariCiz(k);
    hamleListesi();
    $('durum').textContent = durumMetni();
    araclar();
  }

  function kaydir(m) {
    var f = S.hNereden(m), t = S.hNereye(m);
    var hedef = $('tahta').querySelector('[data-sq="' + t + '"] .st-tas');
    var kaynak = $('tahta').querySelector('[data-sq="' + f + '"]');
    var varis = $('tahta').querySelector('[data-sq="' + t + '"]');
    if (!hedef || !kaynak || !varis) return;
    var a = kaynak.getBoundingClientRect(), b = varis.getBoundingClientRect();
    hedef.style.transition = 'none';
    hedef.style.transform = 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px)';
    hedef.style.zIndex = 5;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hedef.style.transition = 'transform .18s ease-out';
        hedef.style.transform = '';
      });
    });
  }

  var TAS_DEGER = [0, 1, 3, 3, 5, 9, 0];
  function oyunculariCiz(k) {
    // Alınan taşlar: başlangıç sayısından eksik olanlar
    var say = {};
    for (var i = 0; i < 64; i++) if (k.b[i]) say[k.b[i]] = (say[k.b[i]] || 0) + 1;
    var bas = { 1: 8, 2: 2, 3: 2, 4: 2, 5: 1 };
    var malz = 0;
    function alinan(renk) { // renk'in aldığı (karşı rengin eksik) taşlar
      var h = '';
      for (var a = 5; a >= 1; a--) {
        var eksik = Math.max(0, bas[a] - (say[-renk * a] || 0));
        for (var j = 0; j < eksik; j++) h += tasSvg(-renk * a);
      }
      return h;
    }
    for (var a = 1; a <= 5; a++) malz += TAS_DEGER[a] * ((say[a] || 0) - (say[-a] || 0));
    var alt = altRenk(), ust = -alt;
    $('adAlt').textContent = oyuncuAdi(alt); $('adUst').textContent = oyuncuAdi(ust);
    $('alinanAlt').innerHTML = alinan(alt) + (malz * alt > 0 ? '<em>+' + Math.abs(malz) + '</em>' : '');
    $('alinanUst').innerHTML = alinan(ust) + (malz * ust > 0 ? '<em>+' + Math.abs(malz) + '</em>' : '');
    var aktif = sonuc ? 0 : d.s;
    $('siraAlt').className = 'tk-sira' + (aktif === alt ? ' aktif' : '');
    $('siraUst').className = 'tk-sira' + (aktif === ust ? ' aktif' : '');
    saatCiz();
  }

  function hamleListesi() {
    var kutu = $('hamleler');
    if (!sanlar.length) { kutu.innerHTML = '<div class="bos">' + O.t('hamleYok') + '</div>'; return; }
    var h = '<table>';
    for (var i = 0; i < sanlar.length; i += 2) {
      h += '<tr><td class="no">' + (i / 2 + 1) + '.</td>' +
        '<td class="h' + (bakis === i + 1 ? ' su-an' : '') + '" data-n="' + (i + 1) + '">' + sanlar[i] + '</td>' +
        '<td class="h' + (bakis === i + 2 ? ' su-an' : '') + '" data-n="' + (i + 2) + '">' + (sanlar[i + 1] || '') + '</td></tr>';
    }
    kutu.innerHTML = h + '</table>';
    var su = kutu.querySelector('.su-an');
    if (su && bakis === hamleler.length) kutu.scrollTop = kutu.scrollHeight;
    else if (su) su.scrollIntoView({ block: 'nearest' });
  }

  function araclar() {
    var ai = mod() === 'ai';
    $('geriAl').style.display = cevrimici() ? 'none' : '';
    $('geriAl').disabled = !hamleler.length || (ai && hamleler.length < 1);
    $('ipucu').style.display = cevrimici() ? 'none' : '';
    $('ipucu').disabled = !oynayabilirMi();
  }

  function sonucMetni(r) {
    if (!r) return '';
    var kazananAd = r.kazanan ? oyuncuAdi(r.kazanan) : '';
    if (r.tip === 'mat') return bicim(O.t('matKazandi'), { ad: kazananAd });
    if (r.tip === 'pat') return O.t('pat');
    if (r.tip === 'malzeme') return O.t('malzeme');
    if (r.tip === '50') return O.t('elli');
    if (r.tip === 'tekrar') return O.t('tekrar');
    if (r.tip === 'sure') return r.kazanan ? bicim(O.t('sureKazandi'), { ad: kazananAd }) : O.t('sureBerabere');
    if (r.tip === 'teslim') return bicim(O.t('cvTeslimOldu'), { ad: oyuncuAdi(-r.kazanan) });
    if (r.tip === 'anlasma') return O.t('anlasma');
    return '';
  }

  function durumMetni() {
    if (sonuc) return sonucMetni(sonuc);
    if (bakis !== hamleler.length) return O.t('eskiKonum');
    var sah = S.sahta(d, d.s) ? O.t('sahCekildi') : '';
    if (cevrimici()) {
      var s = cv.son;
      if (!s || !s.durum) return '';
      return sah + (d.s === benimRenkCv() ? O.t('siraSende') : bicim(O.t('cvSiraRakipte'), { ad: oyuncuAdi(d.s) }));
    }
    if (mod() === 'ai') return sah + (d.s === insanRenk ? O.t('siraSende') : O.t('dusunuyor'));
    return sah + (d.s === 1 ? O.t('siraBeyaz') : O.t('siraSiyah'));
  }

  /* ---------- Saat ---------- */
  function tempoOku(v) {
    var p = String(v || '0').split('+');
    var dk = parseInt(p[0], 10) || 0;
    return dk ? { sure: dk * 60000, ek: (parseInt(p[1], 10) || 0) * 1000 } : null;
  }
  function kalanSure(renk) {
    if (!saat) return null;
    var i = renk === 1 ? 0 : 1, k = saat.kalan[i];
    if (!sonuc && d.s === renk && saat.son && hamleler.length >= 2) k -= (Date.now() + sunucuFark) - saat.son;
    return Math.max(0, k);
  }
  function sureYaz(ms) {
    var sn = Math.ceil(ms / 1000);
    if (ms < 10000) { var o = Math.max(0, ms) / 1000; return o.toFixed(1); }
    var dk = Math.floor(sn / 60); sn = sn % 60;
    return dk + ':' + (sn < 10 ? '0' : '') + sn;
  }
  function saatCiz() {
    var alt = altRenk();
    [['saatAlt', alt], ['saatUst', -alt]].forEach(function (p) {
      var el = $(p[0]);
      if (!saat) { el.hidden = true; return; }
      el.hidden = false;
      var k = kalanSure(p[1]);
      el.textContent = sureYaz(k);
      el.className = 'st-saat' + (!sonuc && d.s === p[1] && hamleler.length >= 2 ? ' aktif' : '') + (k < 20000 ? ' az' : '');
    });
    // Yerel oyunda süre bitti mi?
    if (saat && !sonuc && !cevrimici() && hamleler.length >= 2 && kalanSure(d.s) <= 0) {
      saat.kalan[d.s === 1 ? 0 : 1] = 0;
      sonuc = { tip: 'sure', kazanan: matYeterli(-d.s) ? -d.s : 0 };
      kaydet(); ciz();
    }
  }
  setInterval(function () { if (saat && !sonuc) saatCiz(); }, 100);

  function matYeterli(renk) {
    var t = [];
    for (var i = 0; i < 64; i++) { var x = d.b[i] * renk; if (x > 0 && x !== 6) t.push(x); }
    if (!t.length) return false;
    if (t.length === 1 && (t[0] === 2 || t[0] === 3)) return false;
    return true;
  }

  /* ---------- Hamle ---------- */
  function hamleUygula(m, animasyon) {
    var san = S.san(d, m);
    if (saat && !cevrimici()) {
      var simdi = Date.now(), i = d.s === 1 ? 0 : 1;
      if (hamleler.length >= 2) { saat.kalan[i] -= simdi - saat.son; saat.kalan[i] += saat.ek; }
      saat.son = simdi;
    }
    S.yap(d, m);
    hamleler.push(m); sanlar.push(san);
    bakis = hamleler.length;
    secili = -1; ipucuHamle = 0;
    if (!cevrimici()) sonuc = S.sonuc(d);
    kaydet();
    ciz(animasyon !== false);
    if (!cevrimici()) siraKontrol();
  }

  function dene(f, t) {
    var adaylar = S.yasalHamleler(d).filter(function (m) { return S.hNereden(m) === f && S.hNereye(m) === t; });
    if (!adaylar.length) return false;
    if (adaylar.length > 1) { terfiSor(adaylar); return true; }
    oyna(adaylar[0]);
    return true;
  }

  function oyna(m) {
    if (cevrimici()) {
      var s = cv.son;
      gonderildi = true;
      cv.gonder({ tip: 'hamle', i: m, hamleNo: s.hamleNo });
      hamleUygula(m);       // sunucu onaylayınca aynı konum gelir; reddederse yeniden kurulur
      return;
    }
    hamleUygula(m);
  }

  function terfiSor(adaylar) {
    var kutu = $('terfi'), renk = d.s, h = '<div class="st-terfi-kutu">';
    [5, 4, 3, 2].forEach(function (a) {
      var m = adaylar.filter(function (x) { return S.hTerfi(x) === a; })[0];
      if (m) h += '<button type="button" data-m="' + m + '">' + tasSvg(renk * a) + '</button>';
    });
    kutu.innerHTML = h + '</div>';
    kutu.hidden = false;
  }
  $('terfi').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    $('terfi').hidden = true;
    if (b) oyna(parseInt(b.getAttribute('data-m'), 10));
    else { secili = -1; ciz(); }
  });

  /* ---------- Bilgisayar ---------- */
  function motorAl() {
    if (!motor) {
      motor = new Worker('motor.js?v=1');
      motor.onmessage = function (e) {
        var r = e.data;
        if (r.no === 'ipucu') {
          if (ipucuBekle && ipucuBekle.oyun === oyunNo && ipucuBekle.uzunluk === hamleler.length && oynayabilirMi()) { ipucuHamle = r.hamle; ciz(); }
          ipucuBekle = null;
          return;
        }
        if (r.no !== motorNo) return;
        dusunuyor = false;
        if (mod() !== 'ai' || sonuc || d.s === insanRenk || !r.hamle) { ciz(); return; }
        hamleUygula(r.hamle);
      };
    }
    return motor;
  }

  function siraKontrol() {
    if (mod() !== 'ai' || sonuc || d.s === insanRenk) return;
    var sv = SEVIYE[$('seviye').value] || SEVIYE[3];
    dusunuyor = true; motorNo++;
    var no = motorNo, bas = Date.now();
    ciz(false);
    setTimeout(function () {
      if (no !== motorNo) return;
      motorAl().postMessage({ no: no, fen: S.BASLANGIC, hamleler: hamleler.slice(), sure: sv.sure, derinlik: sv.derinlik, cesit: sv.cesit, hata: sv.hata });
    }, Math.max(0, 250 - (Date.now() - bas)));
  }

  /* ---------- Etkileşim: tıkla ya da sürükle ---------- */
  function kareBul(x, y) {
    var el = document.elementFromPoint(x, y);
    el = el && el.closest ? el.closest('.st-kare') : null;
    return el && $('tahta').contains(el) ? parseInt(el.getAttribute('data-sq'), 10) : -1;
  }
  function benimTasim(sq) { var x = d.b[sq]; return x && (x > 0 ? 1 : -1) === d.s; }

  $('tahta').addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || !oynayabilirMi()) return;
    var sq = kareBul(e.clientX, e.clientY);
    if (sq < 0) return;
    if (secili >= 0 && sq !== secili && !benimTasim(sq)) {
      var oldu = dene(secili, sq);
      if (!oldu) { secili = -1; ciz(); }
      return;
    }
    if (!benimTasim(sq)) { if (secili >= 0) { secili = -1; ciz(); } return; }
    var yeniSecim = secili !== sq;
    secili = sq; ipucuHamle = 0;
    ciz();
    var tasEl = $('tahta').querySelector('[data-sq="' + sq + '"] .st-tas');
    if (!tasEl) return;
    var r = tasEl.getBoundingClientRect();
    surukle = { sq: sq, x: e.clientX, y: e.clientY, w: r.width, el: null, tas: tasEl, ustunde: -1, yeniSecim: yeniSecim };
    e.preventDefault();
  });

  window.addEventListener('pointermove', function (e) {
    if (!surukle) return;
    if (!surukle.el) {
      if (Math.abs(e.clientX - surukle.x) + Math.abs(e.clientY - surukle.y) < 5) return;
      var el = document.createElement('div');
      el.className = 'st-surukle';
      el.style.width = el.style.height = surukle.w + 'px';
      el.innerHTML = tasSvg(d.b[surukle.sq]);
      document.body.appendChild(el);
      surukle.el = el;
      surukle.tas.classList.add('gizli');
    }
    surukle.el.style.left = (e.clientX - surukle.w / 2) + 'px';
    surukle.el.style.top = (e.clientY - surukle.w / 2) + 'px';
    var sq = kareBul(e.clientX, e.clientY);
    if (sq !== surukle.ustunde) {
      var eski = $('tahta').querySelector('.ustunde'); if (eski) eski.classList.remove('ustunde');
      var yeni = sq >= 0 ? $('tahta').querySelector('[data-sq="' + sq + '"]') : null;
      if (yeni && yeni.classList.contains('hedef')) yeni.classList.add('ustunde');
      surukle.ustunde = sq;
    }
  });

  window.addEventListener('pointerup', function (e) {
    if (!surukle) return;
    var s = surukle; surukle = null;
    if (s.el) {
      s.el.remove();
      var sq = kareBul(e.clientX, e.clientY);
      if (sq >= 0 && sq !== s.sq && dene(s.sq, sq)) return;
      ciz();
    } else if (!s.yeniSecim) {
      // Seçili taşa ikinci kez tıklandı: seçimi kaldır
      secili = -1; ciz();
    }
  });
  window.addEventListener('pointercancel', function () { if (surukle) { if (surukle.el) surukle.el.remove(); surukle = null; ciz(); } });

  $('hamleler').addEventListener('click', function (e) {
    var td = e.target.closest('td.h');
    if (!td || !td.getAttribute('data-n')) return;
    var n = parseInt(td.getAttribute('data-n'), 10);
    if (n > hamleler.length) return;
    bakis = n; secili = -1; ciz();
  });
  document.querySelector('.st-gezinti').addEventListener('click', function (e) {
    var b = e.target.closest('[data-git]');
    if (!b) return;
    var g = b.getAttribute('data-git');
    if (g === 'bas') bakis = 0;
    else if (g === 'geri') bakis = Math.max(0, bakis - 1);
    else if (g === 'ileri') bakis = Math.min(hamleler.length, bakis + 1);
    else bakis = hamleler.length;
    secili = -1; ciz(g === 'ileri');
  });
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') { bakis = Math.max(0, bakis - 1); ciz(); }
    else if (e.key === 'ArrowRight') { bakis = Math.min(hamleler.length, bakis + 1); ciz(true); }
  });

  $('geriAl').addEventListener('click', function () {
    if (!hamleler.length || cevrimici()) return;
    motorNo++; dusunuyor = false;
    var n = hamleler.length - 1;
    if (mod() === 'ai') {
      // Kullanıcının son hamlesinin öncesine dön
      while (n > 0 && (n % 2 === 0 ? 1 : -1) !== insanRenk) n--;
      if ((n % 2 === 0 ? 1 : -1) !== insanRenk) n = hamleler.length; // geri alınacak hamle yok
    }
    yenidenKur(hamleler.slice(0, n));
    sonuc = S.sonuc(d);
    kaydet(); ciz();
    siraKontrol();
  });

  var ipucuBekle = null;
  $('ipucu').addEventListener('click', function () {
    if (!oynayabilirMi()) return;
    ipucuBekle = { oyun: oyunNo, uzunluk: hamleler.length };
    motorAl().postMessage({ no: 'ipucu', fen: S.BASLANGIC, hamleler: hamleler.slice(), sure: 900, derinlik: 64, cesit: 0, hata: 0 });
  });

  $('cevir').addEventListener('click', function () { cevrik = !cevrik; ciz(); });

  $('pgn').addEventListener('click', function () {
    var tarih = new Date(), t = tarih.getFullYear() + '.' + ('0' + (tarih.getMonth() + 1)).slice(-2) + '.' + ('0' + tarih.getDate()).slice(-2);
    var sonucStr = '*';
    if (sonuc) sonucStr = sonuc.kazanan === 1 ? '1-0' : (sonuc.kazanan === -1 ? '0-1' : '1/2-1/2');
    var g = '[Event "VuMaTech Game"]\n[Site "https://game.vumatech.net/oyunlar/satranc/"]\n[Date "' + t + '"]\n' +
      '[White "' + oyuncuAdi(1).replace(/"/g, '') + '"]\n[Black "' + oyuncuAdi(-1).replace(/"/g, '') + '"]\n[Result "' + sonucStr + '"]\n\n';
    var govde = '';
    for (var i = 0; i < sanlar.length; i++) govde += (i % 2 === 0 ? (i / 2 + 1) + '. ' : '') + sanlar[i] + ' ';
    g += govde + sonucStr + '\n';
    var b = $('pgn');
    try { navigator.clipboard.writeText(g).then(function () { b.textContent = O.t('pgnTamam'); setTimeout(function () { b.textContent = O.t('pgn'); }, 1800); }); } catch (e) {}
  });

  /* ---------- Oyun yönetimi ---------- */
  function yenidenKur(liste) {
    d = S.fenOku(S.BASLANGIC); hamleler = []; sanlar = [];
    for (var i = 0; i < liste.length; i++) {
      var m = liste[i];
      if (S.yasalHamleler(d).indexOf(m) < 0) break;
      sanlar.push(S.san(d, m)); S.yap(d, m); hamleler.push(m);
    }
    bakis = hamleler.length; secili = -1; ipucuHamle = 0;
  }

  function kaydet() {
    if (cevrimici()) return;
    try {
      localStorage.setItem(KAYIT, JSON.stringify({ mod: mod(), hamleler: hamleler, insanRenk: insanRenk, seviye: $('seviye').value, sonuc: sonuc && sonuc.tip === 'sure' ? sonuc : null, tempo: $('tempo').value, saat: saat }));
    } catch (e) {}
  }

  function ayarGorunum() {
    var m = mod();
    $('seviyeKutu').style.display = m === 'ai' ? '' : 'none';
    $('renkKutu').style.display = m === 'ai' ? '' : 'none';
    $('tempoKutu').style.display = m === 'ai' ? 'none' : '';
    $('cevrimici').hidden = m !== 'cevrimici';
    $('yeni').style.display = m === 'cevrimici' ? 'none' : '';
  }

  function yeniOyun() {
    oyunNo++; motorNo++; dusunuyor = false; gonderildi = false;
    $('terfi').hidden = true;
    yenidenKur([]);
    sonuc = null; cevrik = false;
    ayarGorunum();
    if (mod() === 'ai') {
      var r = parseInt($('renk').value, 10);
      insanRenk = r === 0 ? (Math.random() < 0.5 ? 1 : -1) : r;
    }
    var tp = tempoOku($('tempo').value);
    saat = (mod() === 'iki' && tp) ? { kalan: [tp.sure, tp.sure], ek: tp.ek, son: 0 } : null;
    sunucuFark = 0;
    if (cevrimici() && !cv.aktif) cv.ciz();
    if (!cevrimici() && cv.aktif) cv.ayril();
    kaydet();
    ciz();
    siraKontrol();
  }

  /* ---------- Çevrim içi ---------- */
  function cvMesaj(m) {
    gonderildi = false;
    if (!m) { if (cevrimici()) { yenidenKur([]); sonuc = null; saat = null; ciz(); } return; }
    if (typeof m.simdi === 'number') sunucuFark = m.simdi - Date.now();
    if (m.tempo !== undefined) $('tempo').value = m.tempo ? (m.tempo.sure / 60000) + '+' + (m.tempo.ek / 1000) : '0';
    if (!m.durum) { ciz(); return; }
    var sd = m.durum, liste = sd.hamleler || [];
    var ayni = liste.length === hamleler.length && liste.every(function (x, i) { return x === hamleler[i]; });
    var birFazla = liste.length === hamleler.length + 1 && hamleler.every(function (x, i) { return x === liste[i]; });
    if (m.yeniOyun) { cevrik = false; }
    if (birFazla) {
      hamleUygula(liste[liste.length - 1]);
    } else if (!ayni) {
      yenidenKur(liste);
    }
    var tp = sd.saat ? true : false;
    saat = tp ? { kalan: sd.saat.slice(), ek: 0, son: sd.sonZaman } : null;
    // Sunucu saatleri koltuk sırasıyla tutar; yerelde [beyaz, siyah]
    if (saat && sd.beyaz === 1) saat.kalan = [sd.saat[1], sd.saat[0]];
    sonuc = null;
    if (m.sonuc) {
      var r = m.sonuc, kazananRenk = r.kazanan === -1 || r.kazanan == null ? 0 : (r.kazanan === sd.beyaz ? 1 : -1);
      if (r.neden === 'oyun') sonuc = sd.son || S.sonuc(d) || { tip: 'pat', kazanan: 0 };
      else sonuc = { tip: r.neden, kazanan: kazananRenk };
    }
    ciz(birFazla);
  }

  function kurallariCiz() {
    var k = O.t('kural'), h = '';
    for (var i = 0; i < k.length; i++) h += '<p>' + k[i] + '</p>';
    $('kuralMetni').innerHTML = h;
  }

  $('yeni').addEventListener('click', yeniOyun);
  $('mod').addEventListener('change', yeniOyun);
  $('renk').addEventListener('change', yeniOyun);
  $('tempo').addEventListener('change', function () { if (mod() === 'iki') yeniOyun(); });
  $('seviye').addEventListener('change', kaydet);
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  cv.metinEkle(METIN);
  cv.kur({
    oyun: 'satranc', O: O, panel: $('cevrimici'), mesaj: cvMesaj, beraberlik: true,
    ekParam: function () { return '&tempo=' + encodeURIComponent($('tempo').value); }
  });
  O.dilDegisince(function () { kurallariCiz(); ciz(); });
  O.kur(METIN);

  var davet = cv.davetKodu();
  if (davet) {
    $('mod').value = 'cevrimici';
    yeniOyun();
    var adKutusu = document.getElementById('cvAd');
    if (adKutusu && adKutusu.value) cv.katil(davet);
    else { var kk = document.getElementById('cvKod'); if (kk) kk.value = davet; }
  } else {
    // Yarım kalan oyunu sürdür
    var k = null;
    try { k = JSON.parse(localStorage.getItem(KAYIT) || 'null'); } catch (e) {}
    if (k && (k.mod === 'ai' || k.mod === 'iki') && Array.isArray(k.hamleler)) {
      $('mod').value = k.mod;
      if (k.seviye) $('seviye').value = k.seviye;
      if (k.tempo) $('tempo').value = k.tempo;
      insanRenk = k.insanRenk === -1 ? -1 : 1;
      $('renk').value = String(insanRenk);
      ayarGorunum();
      yenidenKur(k.hamleler);
      saat = k.saat && k.mod === 'iki' ? k.saat : null;
      if (saat) saat.son = Date.now();
      sonuc = k.sonuc || S.sonuc(d);
      ciz();
      siraKontrol();
    } else yeniOyun();
  }
})();
