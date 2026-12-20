/* Pis yedili: bir ile üç bilgisayar oyuncuya karşı */
(function () {
  'use strict';

  var Kart = window.Kart, K = window.PisKural, Z = window.PisZeka, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Пис йедили', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Пис йедили', altBaslik: 'Түсү же мааниси дал келген картаны ташта, колуңду биринчи бошот. Жетиден сак бол! Жарнамасыз жана акысыз.',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', yeniEl: 'Кийинки кол', rakipSayisi: 'Атаандаштар',
      sen: 'Сиз', rakipler: ['Айбек', 'Гүлнара', 'Нурлан'], deste: 'Колода', yigin: 'Столдо', pas: 'Пас', ceza: 'Айып',
      renkSec: 'Түстү тандаңыз', senin: 'Сиздин кезек: дал келген картаны таштаңыз же колододон алыңыз.', cektin: 'Тартып алдыңыз: таштаңыз же пас бериңиз.',
      cezaSen: 'Жети келди: 7 таштаңыз же {n} карта алыңыз.', oynuyor: '{ad} ойноп жатат...', cezaAldi: '{ad} {n} карта алды.', atladi: '{ad} кезегин өткөрдү.',
      kazandi: '{ad} колун бошотту!', sen_kazandin: 'Сиз колуңузду бошоттуңуз!', oyunBitti: 'Оюн бүттү! Эң аз айып: {ad}.', kart: 'карта', cezaPuan: 'Айып упай',
      kural: [
        '52 карта, 2-4 оюнчу, ар кимге 7 карта. Столго бир карта ачылат.',
        'Кезегиңде столдогу картанын түсүнө же маанисине дал келген картаны ташта. Ташта албасаң, колододон бир карта ал; ал дал келсе таштай аласың, болбосо пас.',
        '7: кийинки оюнчу 3 карта алат. Ал да 7 таштаса, айып топтолуп андан кийинкиге өтөт.',
        '8: кийинки оюнчу кезегин өткөрөт. 10: жүрүш багыты өзгөрөт.',
        'Валет (J) каалаган учурда ташталат жана жаңы түстү сен тандайсың.',
        'Колун биринчи бошоткон утат. Калгандар колундагы карталар үчүн айып упай алат: валет 25, туз 11, падыша жана ханыша 10, калгандары өз мааниси. Бирөө 101 айыпка жеткенде эң аз айыпка ээ болгон утат.'
      ]
    },
    ru: {
      sayfaBasligi: 'Пис йедили', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Пис йедили', altBaslik: 'Кладите карту той же масти или достоинства и избавьтесь от карт первым. Берегитесь семёрки! Без рекламы и бесплатно.',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', yeniOyun: 'Новая игра', kurallar: 'Правила', yeniEl: 'Следующая раздача', rakipSayisi: 'Соперники',
      sen: 'Вы', rakipler: ['Айбек', 'Гульнара', 'Нурлан'], deste: 'Колода', yigin: 'На столе', pas: 'Пас', ceza: 'Штраф',
      renkSec: 'Выберите масть', senin: 'Ваш ход: положите подходящую карту или возьмите из колоды.', cektin: 'Вы взяли карту: сыграйте или скажите пас.',
      cezaSen: 'Пришла семёрка: положите 7 или возьмите {n} карт.', oynuyor: 'Ходит {ad}...', cezaAldi: '{ad} берёт {n} карт.', atladi: '{ad} пропускает ход.',
      kazandi: '{ad} избавился(-ась) от всех карт!', sen_kazandin: 'Вы избавились от всех карт!', oyunBitti: 'Игра окончена! Меньше всех штрафа: {ad}.', kart: 'карт', cezaPuan: 'Штрафные очки',
      kural: [
        '52 карты, 2-4 игрока, каждому по 7 карт. На стол открывают одну карту.',
        'В свой ход положите карту той же масти или того же достоинства, что верхняя карта стола. Нечем ходить: возьмите карту из колоды; если она подходит, можно её сыграть, иначе пас.',
        '7: следующий игрок берёт 3 карты. Если он тоже кладёт 7, штраф копится и переходит дальше.',
        '8: следующий игрок пропускает ход. 10: направление игры меняется.',
        'Валет (J) можно положить всегда, и вы выбираете новую масть.',
        'Побеждает тот, кто первым избавится от карт. Остальные получают штраф за карты в руке: валет 25, туз 11, король и дама 10, остальные по достоинству. Когда кто-то набирает 101 штрафное очко, побеждает игрок с наименьшим штрафом.'
      ]
    },
    tr: {
      sayfaBasligi: 'Pis Yedili', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Pis Yedili', altBaslik: 'Rengi ya da sayısı tutan kartı at, elini ilk sen bitir. Yediliye dikkat! Bilgisayara karşı, reklamsız ve ücretsiz.',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', yeniEl: 'Sonraki el', rakipSayisi: 'Rakip sayısı',
      sen: 'Sen', rakipler: ['Aybek', 'Gülnara', 'Nurlan'], deste: 'Deste', yigin: 'Yerde', pas: 'Pas', ceza: 'Ceza',
      renkSec: 'Rengi seç', senin: 'Sıra sende: uyan bir kart at ya da desteden çek.', cektin: 'Kart çektin: atabilirsen at, yoksa pas geç.',
      cezaSen: 'Yedili geldi: 7 at ya da {n} kart çek.', oynuyor: '{ad} oynuyor...', cezaAldi: '{ad} {n} kart çekti.', atladi: '{ad} sırasını kaçırdı.',
      kazandi: '{ad} elini bitirdi!', sen_kazandin: 'Elini bitirdin!', oyunBitti: 'Oyun bitti! En az ceza: {ad}.', kart: 'kart', cezaPuan: 'Ceza puanı',
      kural: [
        '52 kart, 2-4 oyuncu, herkese 7 kart. Yere bir kart açılır.',
        'Sırası gelen, yerdeki kartla aynı renkte ya da aynı sayıda bir kart atar. Atamazsa desteden bir kart çeker; çektiği uyarsa atabilir, uymazsa pas geçer.',
        '7: sıradaki oyuncu 3 kart çeker. O da 7 atarsa ceza birikir ve bir sonrakine geçer.',
        '8: sıradaki oyuncunun sırası atlanır. 10: oyunun yönü değişir.',
        'Vale (J) her zaman atılabilir; yeni rengi atan seçer.',
        'Elini ilk bitiren kazanır. Diğerleri elinde kalan kartlar için ceza puanı alır: vale 25, as 11, papaz ve kız 10, diğerleri kendi sayısı. Biri 101 cezaya ulaşınca en az cezası olan kazanır.'
      ]
    },
    en: {
      sayfaBasligi: 'Pis Yedili (Dirty Seven)', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Pis Yedili', altBaslik: 'Play a card matching the suit or rank and be the first to empty your hand. Watch out for the sevens! No ads, free.',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', yeniOyun: 'New game', kurallar: 'Rules', yeniEl: 'Next hand', rakipSayisi: 'Opponents',
      sen: 'You', rakipler: ['Aybek', 'Gulnara', 'Nurlan'], deste: 'Deck', yigin: 'Table', pas: 'Pass', ceza: 'Penalty',
      renkSec: 'Choose a suit', senin: 'Your turn: play a matching card or draw from the deck.', cektin: 'You drew a card: play it if you can, or pass.',
      cezaSen: 'A seven! Play a 7 or draw {n} cards.', oynuyor: '{ad} is playing...', cezaAldi: '{ad} draws {n} cards.', atladi: '{ad} misses a turn.',
      kazandi: '{ad} emptied their hand!', sen_kazandin: 'You emptied your hand!', oyunBitti: 'Game over! Lowest penalty: {ad}.', kart: 'cards', cezaPuan: 'Penalty points',
      kural: [
        '52 cards, 2-4 players, 7 cards each. One card is turned up on the table.',
        'On your turn, play a card of the same suit or the same rank as the top card. If you cannot, draw one card; play it if it fits, otherwise pass.',
        '7: the next player draws 3 cards. If they play a 7 too, the penalty adds up and passes on.',
        '8: the next player misses a turn. 10: the direction of play reverses.',
        'A jack (J) can always be played, and you choose the new suit.',
        'The first to empty their hand wins the round. Others score penalty points for cards left: jack 25, ace 11, king and queen 10, others their number. When someone reaches 101, the lowest total wins.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var m = null, n = 4, toplam = [], baslayan = 0, mesaj = '', bekle = null, oyunBitti = false, renkBekleyen = null, yeniAtilan = null;
  // Koltuk yerleşimi: oyuncu sayısına göre (1 sol, 2 üst, 3 sağ)
  var KOLTUK = { 2: [null, 2], 3: [null, 1, 3], 4: [null, 1, 2, 3] };

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function ad(s) { return s === 0 ? O.t('sen') : O.t('rakipler')[s - 1]; }

  function yeniOyun() {
    clearTimeout(bekle);
    n = (parseInt($('rakipSay').value, 10) || 3) + 1;
    toplam = []; for (var i = 0; i < n; i++) toplam.push(0);
    oyunBitti = false; baslayan = Math.floor(Math.random() * n);
    var h = ''; for (var k = 1; k <= 3; k++) $('k' + k).innerHTML = '';
    for (var s = 1; s < n; s++) $('k' + KOLTUK[n][s]).innerHTML = '<span class="kt-oyuncu" id="oy' + s + '"><span id="ad' + s + '"></span><small id="bilgi' + s + '"></small></span><div class="kt-sirtlar" id="sirt' + s + '"></div>';
    yeniEl();
  }
  function yeniEl() {
    clearTimeout(bekle);
    m = K.yeniEl(n, baslayan); baslayan = (baslayan + 1) % n;
    mesaj = ''; renkBekleyen = null; yeniAtilan = null;
    ilerle();
  }

  function olayMesaji(o) {
    if (!o) return '';
    if (o.tur === 'ceza') return bicim(O.t('cezaAldi'), { ad: ad(o.oyuncu), n: o.adet });
    if (o.tur === 'at' && o.atlayan != null) return bicim(O.t('atladi'), { ad: ad(o.atlayan) });
    return '';
  }

  function ilerle() {
    ciz();
    if (m.bitti) { elSonu(); return; }
    if (m.sira === 0) return;
    bekle = setTimeout(function () {
      var s = m.sira, sec = Z.sec(m, s, seviye());
      if (sec) { K.oyna(m, s, sec.kart, sec.renk); yeniAtilan = sec.kart; mesaj = olayMesaji(m.son); ilerle(); return; }
      var r = K.cek(m, s);
      if (r && r.tur === 'cek') {
        var s2 = Z.sec(m, s, seviye());
        if (s2) { K.oyna(m, s, s2.kart, s2.renk); yeniAtilan = s2.kart; mesaj = olayMesaji(m.son); }
        else { K.pas(m, s); mesaj = ''; }
      } else mesaj = olayMesaji(r);
      ilerle();
    }, 800);
  }

  function benOyna(kart, renk) {
    if (!K.oyna(m, 0, kart, renk)) return;
    yeniAtilan = kart; renkBekleyen = null; mesaj = olayMesaji(m.son);
    ilerle();
  }

  function elSonu() {
    for (var s = 0; s < n; s++) toplam[s] += m.puan[s];
    mesaj = m.kazanan === 0 ? O.t('sen_kazandin') : bicim(O.t('kazandi'), { ad: ad(m.kazanan) });
    if (Math.max.apply(null, toplam) >= K.HEDEF) {
      oyunBitti = true;
      var en = 0; for (var i = 1; i < n; i++) if (toplam[i] < toplam[en]) en = i;
      mesaj += ' ' + bicim(O.t('oyunBitti'), { ad: ad(en) });
    }
    ciz();
  }

  function ciz() {
    if (!m) return;
    var benim = !m.bitti && m.sira === 0 && !renkBekleyen;
    var yas = benim ? K.oynanabilir(m, 0) : [];
    // Rakipler
    for (var s = 1; s < n; s++) {
      $('ad' + s).textContent = '🤖 ' + ad(s);
      $('bilgi' + s).textContent = m.eller[s].length + ' ' + O.t('kart');
      var sh = ''; for (var i = 0; i < Math.min(m.eller[s].length, 12); i++) sh += Kart.html(null); $('sirt' + s).innerHTML = sh;
      $('oy' + s).classList.toggle('aktif', !m.bitti && m.sira === s);
    }
    $('ad0').textContent = ad(0); $('bilgi0').textContent = m.eller[0].length + ' ' + O.t('kart');
    $('oy0').classList.toggle('aktif', !m.bitti && m.sira === 0);
    // Orta
    $('deste').innerHTML = (m.deste.length ? Kart.html(null) : '<span class="kt" style="opacity:.25"></span>') + '<span class="py-say">' + m.deste.length + '</span>';
    var cekebilir = benim && (m.ceza > 0 || !m.cekti);
    $('deste').disabled = !cekebilir;
    $('deste').classList.toggle('alinir', cekebilir && !yas.length);
    var u = K.ust(m);
    $('yigin').innerHTML = Kart.html(u, u === yeniAtilan ? ' yeni' : '');
    $('renk').className = 'py-renk r' + m.renk; $('renk').textContent = Kart.SEMBOL[m.renk];
    $('yon').textContent = m.yon === 1 ? '↻' : '↺';
    $('ceza').hidden = !m.ceza; $('ceza').textContent = O.t('ceza') + ' +' + m.ceza;
    // Renk seçimi
    var p = '';
    if (renkBekleyen != null) {
      p = '<p>' + O.t('renkSec') + '</p>';
      [0, 1, 3, 2].forEach(function (r) { p += '<button class="r' + r + '" data-renk="' + r + '">' + Kart.SEMBOL[r] + '</button>'; });
    }
    $('panel').innerHTML = p;
    // Elim
    var e = '';
    m.eller[0].forEach(function (k) {
      var ok = yas.indexOf(k) >= 0;
      e += '<button class="kt-dugme' + (ok ? ' oynanir' : '') + (benim && !ok ? ' soluk' : '') + (k === renkBekleyen ? ' secili' : '') + '" data-k="' + k + '"' + (ok ? '' : ' disabled') + '>' + Kart.html(k) + '</button>';
    });
    $('el').innerHTML = e;
    $('pasBtn').hidden = !(benim && m.cekti && m.ceza === 0);
    $('yeniElBtn').hidden = !m.bitti || oyunBitti;
    // Puan
    var pl = '<li><small>' + O.t('cezaPuan') + '</small></li>';
    for (var t = 0; t < n; t++) pl += '<li><span>' + (t ? '🤖 ' : '') + ad(t) + '</span><b>' + toplam[t] + '</b></li>';
    $('puanListe').innerHTML = pl;
    // Durum
    var d = mesaj;
    if (!m.bitti) {
      var ek = m.sira !== 0 ? bicim(O.t('oynuyor'), { ad: ad(m.sira) }) : renkBekleyen != null ? O.t('renkSec') : m.ceza ? bicim(O.t('cezaSen'), { n: m.ceza }) : m.cekti ? O.t('cektin') : O.t('senin');
      d = (mesaj ? mesaj + ' ' : '') + ek;
    }
    $('durum').textContent = d;
  }

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }

  $('el').addEventListener('click', function (e) {
    var b = e.target.closest('.kt-dugme');
    if (!b || b.disabled || !m || m.bitti || m.sira !== 0) return;
    var k = +b.getAttribute('data-k');
    mesaj = '';
    if (Kart.deger(k) === Kart.J) { renkBekleyen = k; ciz(); return; }
    benOyna(k);
  });
  $('panel').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-renk]');
    if (b && renkBekleyen != null) benOyna(renkBekleyen, +b.getAttribute('data-renk'));
  });
  $('deste').addEventListener('click', function () {
    if (!m || m.bitti || m.sira !== 0 || renkBekleyen != null) return;
    var r = K.cek(m, 0);
    if (!r) return;
    mesaj = r.tur === 'ceza' ? bicim(O.t('cezaAldi'), { ad: ad(0), n: r.adet }) : '';
    ilerle();
  });
  $('pasBtn').addEventListener('click', function () { if (m && K.pas(m, 0)) { mesaj = ''; ilerle(); } });
  $('yeniElBtn').addEventListener('click', yeniEl);
  $('yeni').addEventListener('click', yeniOyun);
  try {
    var ka = JSON.parse(localStorage.getItem('vmt-pis-ayar') || '{}');
    if (ka.seviye) $('seviye').value = ka.seviye;
    if (ka.rakip) $('rakipSay').value = ka.rakip;
  } catch (e) {}
  function ayarKaydet() { try { localStorage.setItem('vmt-pis-ayar', JSON.stringify({ seviye: $('seviye').value, rakip: $('rakipSay').value })); } catch (e) {} }
  $('seviye').addEventListener('change', ayarKaydet);
  $('rakipSay').addEventListener('change', function () { ayarKaydet(); yeniOyun(); });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); ciz(); });
  O.kur(METIN);
  yeniOyun();

  window.PisOyun = { durum: function () { return m; } };
})();
