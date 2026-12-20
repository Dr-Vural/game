/* İhaleli batak: üç bilgisayar oyuncuya karşı */
(function () {
  'use strict';

  var Kart = window.Kart, K = window.BatakKural, Z = window.BatakZeka, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Батак', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Батак', altBaslik: 'Тендер айт, козырды тандап, айткан сандагы колду ал. Үч компьютер оюнчуга каршы. Жарнамасыз жана акысыз.',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', yeniEl: 'Кийинки кол', el: 'Кол',
      sen: 'Сиз', rakipler: ['Айбек', 'Гүлнара', 'Нурлан'], pas: 'Пас', ihaleSor: 'Тендериңиз канча?', kozSor: 'Козырды тандаңыз',
      ihale: 'Тендер', koz: 'Козырь', aldi: 'Алганы',
      ihaleYap: 'Тендер айтыңыз же пас бериңиз.', ihaleDusunuyor: '{ad} ойлонуп жатат...', kozDusunuyor: '{ad} козырды тандап жатат...',
      zorunlu: 'Баары пас: {ad} 4 менен ойнойт.', aldiIhale: '{ad} {n} менен тендерди алды.',
      senin: 'Сиздин кезек: картаны басыңыз.', oynuyor: '{ad} ойноп жатат...', levyeAldi: '{ad} колду алды.',
      tuttu: '{ad} тендерди аткарды: +{p}.', batti: '{ad} тендерди аткара албады: {p}.', oyunBitti: 'Оюн бүттү! Жеңүүчү: {ad}.', sen_kazandin: 'Куттуктайбыз, сиз уттуңуз!',
      kural: [
        '52 карта, төрт оюнчу, ар кимге 13 карта. Ар бир оюнчу өзү үчүн ойнойт.',
        'Тендер: ар бир оюнчу бир жолу канча кол алаарын айтат (кеминде 5) же пас берет. Эң көп айткан козырды тандайт жана биринчи жүрөт. Баары пас берсе, таратуучу 4 менен ойнойт.',
        'Колдо келген түскө карта салуу милдеттүү, жана мүмкүн болсо, столдогу эң чоң картадан жогору салуу керек.',
        'Ал түс жок болсо, козырь салуу милдеттүү (столдо козырь болсо, андан жогору). Козырь да жок болсо, каалаган карта.',
        'Козырь бир жолу салынмайынча колду козырь менен баштоого болбойт (колунда башка түс жок болсо гана болот).',
        'Упай: ар бир алынган кол 1 упай. Тендерди алган оюнчу айткан санга жетпесе, тендер санынча упай жоготот. 10 колдон кийин эң көп упай топтогон утат.'
      ]
    },
    ru: {
      sayfaBasligi: 'Батак', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Батак', altBaslik: 'Объявите заказ, выберите козырь и возьмите заказанное число взяток. Против трёх компьютерных игроков. Без рекламы и бесплатно.',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', yeniOyun: 'Новая игра', kurallar: 'Правила', yeniEl: 'Следующая раздача', el: 'Раздача',
      sen: 'Вы', rakipler: ['Айбек', 'Гульнара', 'Нурлан'], pas: 'Пас', ihaleSor: 'Ваш заказ?', kozSor: 'Выберите козырь',
      ihale: 'Заказ', koz: 'Козырь', aldi: 'Взятки',
      ihaleYap: 'Сделайте заказ или скажите пас.', ihaleDusunuyor: '{ad} думает...', kozDusunuyor: '{ad} выбирает козырь...',
      zorunlu: 'Все спасовали: {ad} играет на 4.', aldiIhale: '{ad} выиграл(а) торги с заказом {n}.',
      senin: 'Ваш ход: нажмите на карту.', oynuyor: 'Ходит {ad}...', levyeAldi: '{ad} берёт взятку.',
      tuttu: '{ad} выполнил(а) заказ: +{p}.', batti: '{ad} не выполнил(а) заказ: {p}.', oyunBitti: 'Игра окончена! Победитель: {ad}.', sen_kazandin: 'Поздравляем, вы победили!',
      kural: [
        '52 карты, четыре игрока, каждому по 13 карт. Каждый играет сам за себя.',
        'Торги: каждый игрок один раз называет, сколько взяток возьмёт (не меньше 5), или говорит пас. Назвавший больше всех выбирает козырь и ходит первым. Если все спасовали, сдающий играет на 4.',
        'Нужно ходить в масть, и если можете, картой старше самой старшей карты этой масти на столе.',
        'Если масти нет, обязательно бить козырем (если на столе уже есть козырь, то старшим). Нет и козыря: любая карта.',
        'Пока козырь не сыгран, начинать взятку козырем нельзя (кроме случая, когда другой масти нет).',
        'Очки: каждая взятка 1 очко. Если заказавший не взял заказанное, он теряет столько очков, сколько заказал. После 10 раздач побеждает набравший больше всех.'
      ]
    },
    tr: {
      sayfaBasligi: 'Batak', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Batak', altBaslik: 'İhaleye gir, kozu seç, söylediğin kadar el al. Üç bilgisayar oyuncuya karşı ihaleli batak. Reklamsız ve ücretsiz.',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', yeniEl: 'Sonraki el', el: 'El',
      sen: 'Sen', rakipler: ['Aybek', 'Gülnara', 'Nurlan'], pas: 'Pas', ihaleSor: 'İhalen kaç?', kozSor: 'Kozu seç',
      ihale: 'İhale', koz: 'Koz', aldi: 'Aldığı',
      ihaleYap: 'İhale söyle ya da pas geç.', ihaleDusunuyor: '{ad} düşünüyor...', kozDusunuyor: '{ad} kozu seçiyor...',
      zorunlu: 'Herkes pas geçti: {ad} 4 ile oynuyor.', aldiIhale: 'İhaleyi {n} ile {ad} aldı.',
      senin: 'Sıra sende: bir karta dokun.', oynuyor: '{ad} oynuyor...', levyeAldi: 'Eli {ad} aldı.',
      tuttu: '{ad} ihaleyi tutturdu: +{p}.', batti: '{ad} battı: {p}.', oyunBitti: 'Oyun bitti! Kazanan: {ad}.', sen_kazandin: 'Tebrikler, kazandın!',
      kural: [
        '52 kart, dört oyuncu, herkese 13 kart. Herkes kendi adına oynar.',
        'İhale: her oyuncu bir kez kaç el alacağını söyler (en az 5) ya da pas geçer. En yüksek ihaleyi veren kozu seçer ve ilk kartı atar. Herkes pas geçerse dağıtan 4 ile oynar.',
        'Yerdeki rengi takip etmek zorunludur; elinde varsa masadaki en büyük karttan büyüğünü atmak (yükseltmek) zorunludur.',
        'O renk yoksa koz atmak zorunludur (masada koz varsa daha büyüğünü). Koz da yoksa istediğin kartı atarsın.',
        'Koz bir kez atılana kadar ele kozla başlanmaz (elinde başka renk yoksa başlanabilir).',
        'Puan: alınan her el 1 puan. İhaleyi alan söylediği kadar el alamazsa ihale kadar puan kaybeder (batar). 10 el sonunda en yüksek puan kazanır.'
      ]
    },
    en: {
      sayfaBasligi: 'Batak', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Batak', altBaslik: 'Bid, choose trumps and take as many tricks as you promised. Against three computer players. No ads, free.',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', yeniOyun: 'New game', kurallar: 'Rules', yeniEl: 'Next hand', el: 'Hand',
      sen: 'You', rakipler: ['Aybek', 'Gulnara', 'Nurlan'], pas: 'Pass', ihaleSor: 'Your bid?', kozSor: 'Choose trumps',
      ihale: 'Bid', koz: 'Trumps', aldi: 'Tricks',
      ihaleYap: 'Make a bid or pass.', ihaleDusunuyor: '{ad} is thinking...', kozDusunuyor: '{ad} is choosing trumps...',
      zorunlu: 'Everyone passed: {ad} plays for 4.', aldiIhale: '{ad} won the bidding with {n}.',
      senin: 'Your turn: tap a card.', oynuyor: '{ad} is playing...', levyeAldi: '{ad} takes the trick.',
      tuttu: '{ad} made the bid: +{p}.', batti: '{ad} went down: {p}.', oyunBitti: 'Game over! Winner: {ad}.', sen_kazandin: 'Well done, you won!',
      kural: [
        '52 cards, four players, 13 cards each. Everyone plays for themselves.',
        'Bidding: each player once says how many tricks they will take (at least 5) or passes. The highest bidder chooses trumps and leads. If everyone passes, the dealer plays for 4.',
        'You must follow suit and, if you can, play higher than the highest card of that suit on the table.',
        'If you cannot follow suit, you must trump (over-trump if a trump is already down). With no trumps either, play any card.',
        'Trumps cannot be led until a trump has been played (unless you hold nothing else).',
        'Scoring: each trick is 1 point. If the bidder falls short of the bid, they lose points equal to the bid. After 10 hands the highest score wins.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var m = null, toplam = [0, 0, 0, 0], dagitan = 3, elNo = 0, mesaj = '', bekle = null, oyunBitti = false, goster = null;

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function ad(s) { return s === 0 ? O.t('sen') : O.t('rakipler')[s - 1]; }
  function kozHtml(r) { return '<span class="kz r' + r + '">' + Kart.SEMBOL[r] + '</span>'; }

  function yeniOyun() { clearTimeout(bekle); toplam = [0, 0, 0, 0]; elNo = 0; oyunBitti = false; dagitan = Math.floor(Math.random() * 4); yeniEl(); }
  function yeniEl() {
    clearTimeout(bekle);
    elNo++; dagitan = (dagitan + 1) % 4;
    m = K.yeniEl(dagitan); mesaj = ''; goster = null;
    ilerle();
  }

  // Bilgisayar sırası ise bekleyip oynat
  function ilerle() {
    ciz();
    if (m.asama === 'ihale' && m.ihaleSira !== 0) {
      bekle = setTimeout(function () { var s = m.ihaleSira; K.teklif(m, s, Z.teklifSec(m, s, seviye())); ihaleSonu(); ilerle(); }, 700);
    } else if (m.asama === 'koz' && m.alici !== 0) {
      bekle = setTimeout(function () { K.kozSec(m, m.alici, Z.kozSecimi(m, m.alici)); mesaj = ''; ilerle(); }, 800);
    } else if (m.asama === 'oyun' && m.sira !== 0) {
      bekle = setTimeout(function () { oyna(m.sira, Z.kartSec(m, m.sira, seviye())); }, 650);
    }
  }

  function ihaleSonu() {
    if (m.asama !== 'koz') return;
    mesaj = m.zorunlu ? bicim(O.t('zorunlu'), { ad: ad(m.alici) }) : bicim(O.t('aldiIhale'), { ad: ad(m.alici), n: m.enYuksek });
  }

  function oyna(s, k) {
    if (!K.oyna(m, s, k)) return;
    if (m.masa.length === 0 && m.sonLevye) {
      // Levye tamamlandı: kısa süre göster
      goster = m.sonLevye; mesaj = bicim(O.t('levyeAldi'), { ad: ad(goster.kazanan) });
      ciz();
      bekle = setTimeout(function () { goster = null; mesaj = ''; if (m.bitti) elSonu(); else ilerle(); }, 1100);
      return;
    }
    ilerle();
  }

  function elSonu() {
    for (var s = 0; s < 4; s++) toplam[s] += m.puan[s];
    mesaj = bicim(O.t(m.tuttu ? 'tuttu' : 'batti'), { ad: ad(m.alici), p: m.puan[m.alici] });
    if (elNo >= K.EL_SAYISI) {
      oyunBitti = true;
      var en = 0; for (var i = 1; i < 4; i++) if (toplam[i] > toplam[en]) en = i;
      mesaj += ' ' + (en === 0 ? O.t('sen_kazandin') : bicim(O.t('oyunBitti'), { ad: ad(en) }));
    }
    ciz();
  }

  function ciz() {
    if (!m) return;
    var masa = goster ? goster.masa : m.masa;
    // Levye
    var l = '';
    masa.forEach(function (c) { l += '<span class="y' + c.s + (goster && goster.kazanan === c.s ? ' kazanan' : '') + '">' + Kart.html(c.k) + '</span>'; });
    $('levye').innerHTML = l;
    // Panel: ihale ya da koz seçimi
    var p = '';
    if (m.asama === 'ihale' && m.ihaleSira === 0) {
      p = '<p>' + O.t('ihaleSor') + '</p>';
      for (var n = Math.max(K.EN_AZ, m.enYuksek + 1); n <= 13; n++) p += '<button data-ihale="' + n + '">' + n + '</button>';
      p += '<button class="pas" data-ihale="0">' + O.t('pas') + '</button>';
    } else if (m.asama === 'koz' && m.alici === 0) {
      p = '<p>' + O.t('kozSor') + '</p>';
      [0, 1, 3, 2].forEach(function (r) { p += '<button class="koz r' + r + '" data-koz="' + r + '" aria-label="' + Kart.SEMBOL[r] + '">' + Kart.SEMBOL[r] + '</button>'; });
    } else if (m.koz >= 0 && !masa.length) {
      p = '<span class="bt-bilgi">' + O.t('koz') + ': ' + kozHtml(m.koz) + ' · ' + O.t('ihale') + ': ' + ad(m.alici) + ' ' + m.enYuksek + '</span>';
    }
    $('panel').innerHTML = p;
    // Oyuncular
    for (var s = 0; s < 4; s++) {
      $('ad' + s).textContent = (s ? '🤖 ' : '') + ad(s);
      var b = '';
      if (m.asama === 'ihale') { var t = m.teklifler[s]; b = t == null ? '' : (t ? O.t('ihale') + ' ' + t : O.t('pas')); }
      else b = (s === m.alici ? O.t('ihale') + ' ' + m.enYuksek + ' · ' : '') + O.t('aldi') + ' ' + m.aldi[s] + (s && m.koz >= 0 ? ' · 🂠 ' + m.eller[s].length : '');
      $('bilgi' + s).textContent = b;
      var aktif = (m.asama === 'ihale' && m.ihaleSira === s) || (m.asama === 'koz' && m.alici === s) || (m.asama === 'oyun' && !goster && m.sira === s);
      $('oy' + s).classList.toggle('aktif', aktif);
    }
    // Elim
    var benim = m.asama === 'oyun' && m.sira === 0 && !goster, yas = benim ? K.yasal(m, 0) : [];
    var e = '';
    m.eller[0].forEach(function (k) {
      var ok = yas.indexOf(k) >= 0;
      e += '<button class="kt-dugme' + (ok ? ' oynanir' : '') + (benim && !ok ? ' soluk' : '') + '" data-k="' + k + '"' + (ok ? '' : ' disabled') + '>' + Kart.html(k) + '</button>';
    });
    $('el').innerHTML = e;
    // Puanlar
    var pl = '', en = Math.max.apply(null, toplam);
    for (var i = 0; i < 4; i++) pl += '<li class="' + (toplam[i] === en && en !== 0 ? 'lider' : '') + '"><span>' + (i ? '🤖 ' : '') + ad(i) + '</span><b>' + toplam[i] + '</b></li>';
    $('puanListe').innerHTML = pl;
    $('elNo').textContent = elNo + ' / ' + K.EL_SAYISI;
    $('yeniElBtn').hidden = !(m.bitti && !goster) || oyunBitti;
    // Durum
    var d = mesaj;
    if (!m.bitti && !goster) {
      var ek = '';
      if (m.asama === 'ihale') ek = m.ihaleSira === 0 ? O.t('ihaleYap') : bicim(O.t('ihaleDusunuyor'), { ad: ad(m.ihaleSira) });
      else if (m.asama === 'koz') ek = m.alici === 0 ? O.t('kozSor') : bicim(O.t('kozDusunuyor'), { ad: ad(m.alici) });
      else ek = m.sira === 0 ? O.t('senin') : bicim(O.t('oynuyor'), { ad: ad(m.sira) });
      d = (mesaj ? mesaj + ' ' : '') + ek;
    }
    $('durum').textContent = d;
  }

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }

  $('el').addEventListener('click', function (e) {
    var b = e.target.closest('.kt-dugme');
    if (!b || b.disabled || !m || m.asama !== 'oyun' || m.sira !== 0 || goster) return;
    oyna(0, +b.getAttribute('data-k'));
  });
  $('panel').addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !m) return;
    if (b.hasAttribute('data-ihale') && m.asama === 'ihale' && m.ihaleSira === 0) { K.teklif(m, 0, +b.getAttribute('data-ihale')); ihaleSonu(); ilerle(); }
    else if (b.hasAttribute('data-koz') && m.asama === 'koz' && m.alici === 0) { K.kozSec(m, 0, +b.getAttribute('data-koz')); mesaj = ''; ilerle(); }
  });
  $('yeniElBtn').addEventListener('click', yeniEl);
  $('yeni').addEventListener('click', yeniOyun);
  try { var ka = JSON.parse(localStorage.getItem('vmt-batak-ayar') || '{}'); if (ka.seviye) $('seviye').value = ka.seviye; } catch (e) {}
  $('seviye').addEventListener('change', function () {
    try { localStorage.setItem('vmt-batak-ayar', JSON.stringify({ seviye: $('seviye').value })); } catch (e) {}
  });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); ciz(); });
  O.kur(METIN);
  yeniOyun();

  window.BatakOyun = { durum: function () { return m; }, oyna: function (k) { oyna(0, k); } };
})();
