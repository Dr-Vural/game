/* Pişti: bilgisayara karşı iki kişilik */
(function () {
  'use strict';

  var Kart = window.Kart, K = window.PistiKural, Z = window.PistiZeka, O = window.Ortak;

  var METIN = {
    ky: {
      sayfaBasligi: 'Пишти', anaSayfa: 'Башкы бет', klasikler: 'Дүйнөлүк классикалар',
      baslik: 'Пишти', altBaslik: 'Столдогу картаны ошол эле карта же валет менен ал. Жалгыз картаны алсаң, пишти! Компьютерге каршы. Жарнамасыз жана акысыз.',
      seviye: 'Деңгээл', kolay: 'Жеңил', orta: 'Орто', zor: 'Оор', yeniOyun: 'Жаңы оюн', kurallar: 'Эрежелер', yeniEl: 'Кийинки кол',
      sen: 'Сиз', rakip: 'Айбек', aldi: 'Алганы', pisti: 'Пишти', deste: 'Колода', yer: 'Столдо', toplam: 'Жалпы',
      senin: 'Сиздин кезек: картаны басып ташта.', oynuyor: '{ad} ойлонуп жатат...', aldiMsg: '{ad} {n} картаны алды.', pistiMsg: '{ad}: ПИШТИ! +{p}',
      elBitti: 'Кол бүттү.', oyunBitti: '{ad} {h} упайга жетип, утту!', sen_kazandin: 'Куттуктайбыз, сиз уттуңуз!',
      sAs: 'Тузлар', sVale: 'Валеттер', sSinek2: 'Чырым 2', sKaro10: 'Момун 10', sCogunluk: 'Көп карта', sPisti: 'Пишти', sKart: 'Карта саны',
      kural: [
        '52 карта. Столго 4 карта коюлат (үстүндөгүсү ачык), ар бир оюнчуга 4 карта берилет. Колдор бүткөндө колодо бүткүчө дагы 4төн берилет.',
        'Кезектеги оюнчу бир карта таштайт. Анын мааниси столдун үстүндөгү карта менен бирдей болсо, столдогу бардык карталарды алат.',
        'Валет (J) ар дайым столдогу бардык карталарды алат.',
        'Столдо жалгыз карта турганда аны ошол эле маанидеги карта менен алсаң: пишти, 10 упай. Валетти валет менен алсаң: 20 упай.',
        'Упайлар: ар бир туз жана валет 1, чырым 2 (♣2) 2, момун 10 (♦10) 3, көбүрөөк карта алган 3 упай. Кол аягында столдо калган карталар акыркы алганга кетет.',
        '101 упайга биринчи жеткен утат.'
      ]
    },
    ru: {
      sayfaBasligi: 'Пишти', anaSayfa: 'Главная', klasikler: 'Мировая классика',
      baslik: 'Пишти', altBaslik: 'Забирайте карты со стола картой того же достоинства или валетом. Взяли единственную карту: пишти! Против компьютера. Без рекламы и бесплатно.',
      seviye: 'Уровень', kolay: 'Лёгкий', orta: 'Средний', zor: 'Сложный', yeniOyun: 'Новая игра', kurallar: 'Правила', yeniEl: 'Следующая раздача',
      sen: 'Вы', rakip: 'Айбек', aldi: 'Взято', pisti: 'Пишти', deste: 'Колода', yer: 'На столе', toplam: 'Итого',
      senin: 'Ваш ход: нажмите на карту.', oynuyor: '{ad} думает...', aldiMsg: '{ad} забирает {n} карт.', pistiMsg: '{ad}: ПИШТИ! +{p}',
      elBitti: 'Раздача окончена.', oyunBitti: '{ad} набирает {h} очков и побеждает!', sen_kazandin: 'Поздравляем, вы победили!',
      sAs: 'Тузы', sVale: 'Валеты', sSinek2: 'Двойка ♣', sKaro10: 'Десятка ♦', sCogunluk: 'Больше карт', sPisti: 'Пишти', sKart: 'Карт',
      kural: [
        '52 карты. На стол кладут 4 карты (верхняя открыта), каждому игроку раздают по 4. Когда руки пусты, снова раздают по 4, пока не кончится колода.',
        'Игрок по очереди кладёт одну карту. Если она того же достоинства, что верхняя карта стола, игрок забирает все карты со стола.',
        'Валет (J) всегда забирает все карты со стола.',
        'Если на столе одна карта и вы берёте её картой того же достоинства: пишти, 10 очков. Валет на валета: 20 очков.',
        'Очки: каждый туз и валет 1, двойка ♣ 2, десятка ♦ 3, взявший больше карт 3. В конце раздачи карты со стола получает последний бравший.',
        'Побеждает первый, кто наберёт 101 очко.'
      ]
    },
    tr: {
      sayfaBasligi: 'Pişti', anaSayfa: 'Ana sayfa', klasikler: 'Dünya klasikleri',
      baslik: 'Pişti', altBaslik: 'Yerdeki kartı aynı kartla ya da valeyle al. Tek kartı alırsan pişti! Bilgisayara karşı. Reklamsız ve ücretsiz.',
      seviye: 'Seviye', kolay: 'Kolay', orta: 'Orta', zor: 'Zor', yeniOyun: 'Yeni oyun', kurallar: 'Kurallar', yeniEl: 'Sonraki el',
      sen: 'Sen', rakip: 'Aybek', aldi: 'Aldığı', pisti: 'Pişti', deste: 'Deste', yer: 'Yerde', toplam: 'Toplam',
      senin: 'Sıra sende: atmak için bir karta dokun.', oynuyor: '{ad} düşünüyor...', aldiMsg: '{ad} {n} kart aldı.', pistiMsg: '{ad}: PİŞTİ! +{p}',
      elBitti: 'El bitti.', oyunBitti: '{ad} {h} puana ulaşıp kazandı!', sen_kazandin: 'Tebrikler, kazandın!',
      sAs: 'Aslar', sVale: 'Valeler', sSinek2: 'Sinek ikili', sKaro10: 'Karo onlu', sCogunluk: 'Kart çoğunluğu', sPisti: 'Pişti', sKart: 'Kart',
      kural: [
        '52 kartla oynanır. Yere 4 kart konur (üstteki açık), her oyuncuya 4 kart verilir. Eller bitince deste bitene kadar yine 4\'er kart dağıtılır.',
        'Sırası gelen bir kart atar. Kart yerdeki en üst kartla aynı değerdeyse yerdeki bütün kartları alır.',
        'Vale (J) her zaman yerdeki bütün kartları alır.',
        'Yerde tek kart varken onu aynı değerde kartla alırsan pişti olur: 10 puan. Valeye vale ile pişti: 20 puan.',
        'Puanlar: her as ve vale 1, sinek ikili 2, karo onlu 3, kart çoğunluğu 3 puan. El sonunda yerde kalan kartlar son alana gider.',
        '101 puana ilk ulaşan kazanır.'
      ]
    },
    en: {
      sayfaBasligi: 'Pishti', anaSayfa: 'Home', klasikler: 'World classics',
      baslik: 'Pishti', altBaslik: 'Capture the table with a matching card or a jack. Take a single card and it is a pishti! Against the computer. No ads, free.',
      seviye: 'Level', kolay: 'Easy', orta: 'Medium', zor: 'Hard', yeniOyun: 'New game', kurallar: 'Rules', yeniEl: 'Next hand',
      sen: 'You', rakip: 'Aybek', aldi: 'Taken', pisti: 'Pishti', deste: 'Deck', yer: 'Table', toplam: 'Total',
      senin: 'Your turn: tap a card to play it.', oynuyor: '{ad} is thinking...', aldiMsg: '{ad} takes {n} cards.', pistiMsg: '{ad}: PISHTI! +{p}',
      elBitti: 'Hand over.', oyunBitti: '{ad} reaches {h} points and wins!', sen_kazandin: 'Well done, you won!',
      sAs: 'Aces', sVale: 'Jacks', sSinek2: 'Two of clubs', sKaro10: 'Ten of diamonds', sCogunluk: 'Most cards', sPisti: 'Pishti', sKart: 'Cards',
      kural: [
        'Played with 52 cards. Four cards go on the table (the top one face up) and each player gets four. When hands are empty, four more each are dealt until the deck runs out.',
        'On your turn, play one card. If it has the same rank as the top card on the table, you take the whole pile.',
        'A jack (J) always takes the whole pile.',
        'If the table holds a single card and you take it with the same rank, that is a pishti: 10 points. Jack on a jack: 20 points.',
        'Points: each ace and jack 1, two of clubs 2, ten of diamonds 3, most cards 3. At the end of a hand, cards left on the table go to the last player who took.',
        'First to 101 points wins.'
      ]
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var m = null, toplam = [0, 0], baslayan = 0, mesaj = '', gorulen, bekle = null, oyunBitti = false, yeniKart = null;

  function bicim(s, v) { return s.replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ''; }); }
  function seviye() { return parseInt($('seviye').value, 10) || 2; }
  function ad(s) { return s === 0 ? O.t('sen') : O.t('rakip'); }

  function yeniOyun() { toplam = [0, 0]; oyunBitti = false; baslayan = Math.random() < 0.5 ? 0 : 1; yeniEl(); }
  function yeniEl() {
    clearTimeout(bekle);
    m = K.yeniEl(baslayan); baslayan = 1 - baslayan;
    gorulen = new Array(13).fill(0); gorulen[Kart.deger(m.yer[3])]++;
    mesaj = ''; yeniKart = null; $('ozet').hidden = true;
    ciz(); sira();
  }

  function sira() {
    if (m.bitti) { elSonu(); return; }
    if (m.sira === 1) bekle = setTimeout(function () { oyna(1, Z.sec(m, 1, seviye(), gorulen)); }, 750);
    ciz();
  }

  function oyna(s, kart) {
    var olay = K.oyna(m, s, kart);
    if (!olay) return;
    gorulen[Kart.deger(kart)]++;
    yeniKart = kart;
    mesaj = olay.pisti ? bicim(O.t('pistiMsg'), { ad: ad(s), p: olay.pisti }) : olay.aldi ? bicim(O.t('aldiMsg'), { ad: ad(s), n: olay.sayi }) : '';
    if (olay.aldi) { ciz(true, olay); bekle = setTimeout(function () { yeniKart = null; sira(); }, 650); }
    else sira();
  }

  function elSonu() {
    toplam[0] += m.puan[0].toplam; toplam[1] += m.puan[1].toplam;
    var satir = [['sAs', 'as'], ['sVale', 'vale'], ['sSinek2', 'sinek2'], ['sKaro10', 'karo10'], ['sCogunluk', 'cogunluk'], ['sPisti', 'pisti']];
    var h = '<table><tr><th>' + O.t('elBitti') + '</th><th>' + ad(0) + '</th><th>' + ad(1) + '</th></tr>';
    h += '<tr><td>' + O.t('sKart') + '</td><td>' + m.puan[0].kart + '</td><td>' + m.puan[1].kart + '</td></tr>';
    satir.forEach(function (r) { h += '<tr><td>' + O.t(r[0]) + '</td><td>' + m.puan[0][r[1]] + '</td><td>' + m.puan[1][r[1]] + '</td></tr>'; });
    h += '<tr><td>' + O.t('toplam') + '</td><td>' + m.puan[0].toplam + '</td><td>' + m.puan[1].toplam + '</td></tr></table>';
    $('ozet').innerHTML = h; $('ozet').hidden = false;
    var lider = toplam[0] >= toplam[1] ? 0 : 1;
    if (toplam[lider] >= K.HEDEF && toplam[0] !== toplam[1]) {
      oyunBitti = true;
      mesaj = lider === 0 ? O.t('sen_kazandin') : bicim(O.t('oyunBitti'), { ad: ad(1), h: K.HEDEF });
    } else mesaj = O.t('elBitti');
    ciz();
  }

  function ciz(alindi, olay) {
    if (!m) return;
    // Rakip
    $('ad1').textContent = '🤖 ' + ad(1);
    var sh = ''; for (var i = 0; i < m.eller[1].length; i++) sh += Kart.html(null); $('sirt1').innerHTML = sh;
    // Yer
    var yer = alindi ? (olay ? [olay.kart] : []) : m.yer;
    var bas = Math.max(0, yer.length - 4), y = '';
    for (var j = bas; j < yer.length; j++) {
      var kapali = !alindi && j < m.kapali;
      var aci = (j - bas - 1.5) * 9 + ((yer[j] * 7) % 7 - 3);
      y += '<span style="transform:rotate(' + aci + 'deg) translateX(' + (j - bas - 1.5) * 6 + 'px)">' + Kart.html(kapali ? null : yer[j], yer[j] === yeniKart && j === yer.length - 1 ? ' yeni' : '') + '</span>';
    }
    if (!alindi && yer.length > 1) y += '<span class="ps-say">' + yer.length + '</span>';
    if (alindi && olay && olay.pisti) y += '<span class="ps-patla">' + O.t('pisti').toLocaleUpperCase(O.dil) + '!</span>';
    $('yer').innerHTML = y;
    $('deste').innerHTML = m.deste.length ? Kart.html(null) + '<span class="ps-say">' + m.deste.length + '</span>' : '';
    // Benim elim
    var benim = !m.bitti && m.sira === 0 && !alindi;
    var eh = '';
    m.eller[0].forEach(function (k) {
      eh += '<button class="kt-dugme' + (benim ? ' oynanir' : '') + '" data-k="' + k + '"' + (benim ? '' : ' disabled') + '>' + Kart.html(k) + '</button>';
    });
    $('el').innerHTML = eh;
    $('ad0').textContent = ad(0);
    for (var s = 0; s < 2; s++) {
      $('aldi' + s).textContent = m.aldi[s].length;
      $('pisti' + s).textContent = m.pisti[s].length;
      $('oy' + s).classList.toggle('aktif', !m.bitti && m.sira === s);
    }
    $('yeniElBtn').hidden = !m.bitti || oyunBitti;
    // Toplam puan
    var p = '';
    for (var t = 0; t < 2; t++) p += '<li class="' + (toplam[t] > toplam[1 - t] ? 'lider' : '') + '"><span>' + (t ? '🤖 ' : '') + ad(t) + '</span><b>' + toplam[t] + ' / ' + K.HEDEF + '</b></li>';
    $('puanListe').innerHTML = p;
    var d = mesaj;
    if (!m.bitti && !alindi) d = (mesaj ? mesaj + ' ' : '') + (m.sira === 0 ? O.t('senin') : bicim(O.t('oynuyor'), { ad: ad(1) }));
    $('durum').textContent = d;
  }

  function kurallariCiz() {
    $('kuralMetni').innerHTML = '<ul>' + O.t('kural').map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ul>';
  }

  $('el').addEventListener('click', function (e) {
    var b = e.target.closest('.kt-dugme');
    if (!b || b.disabled || !m || m.bitti || m.sira !== 0) return;
    oyna(0, +b.getAttribute('data-k'));
  });
  $('yeniElBtn').addEventListener('click', yeniEl);
  $('yeni').addEventListener('click', yeniOyun);
  try { var ka = JSON.parse(localStorage.getItem('vmt-pisti-ayar') || '{}'); if (ka.seviye) $('seviye').value = ka.seviye; } catch (e) {}
  $('seviye').addEventListener('change', function () {
    try { localStorage.setItem('vmt-pisti-ayar', JSON.stringify({ seviye: $('seviye').value })); } catch (e) {}
  });
  $('kurallarBtn').addEventListener('click', function () {
    var k = $('kurallar'); k.hidden = !k.hidden;
    if (!k.hidden) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  O.dilDegisince(function () { kurallariCiz(); if (m && m.bitti) elSonuYenidenCiz(); else ciz(); });
  function elSonuYenidenCiz() { var t0 = toplam.slice(); toplam[0] -= m.puan[0].toplam; toplam[1] -= m.puan[1].toplam; elSonu(); toplam = t0; }
  O.kur(METIN);
  yeniOyun();

  window.PistiOyun = { durum: function () { return m; }, oyna: function (k) { oyna(0, k); } };
})();
