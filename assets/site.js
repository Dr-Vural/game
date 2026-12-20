/* game.vumatech.net ana sayfa: metinler ve bilgi sayfaları */
(function () {
  'use strict';

  var WA = '<a href="https://wa.me/996999101444" target="_blank" rel="noopener">WhatsApp +996 999 101 444</a>';
  function posta(adres) { return '<a href="mailto:' + adres + '">' + adres + '</a>'; }

  var METIN = {
    ky: {
      
      etiket: 'Жарнамасыз · Акысыз · Каттоосуз', baslik: 'Түрк дүйнөсүнүн салттуу оюндары',
      altBaslik: 'Ата-бабаларыбыздын акыл жана чеберчилик оюндары, азыркы браузерде. Бир да жарнама жок.',
      kokenKg: 'Кыргызстан', kokenTr: 'Түркия', oyna: 'Ойноо ▶', yakinda: 'Жакында',
      kerpicAd: 'Керпич', kerpicAciklama: 'Түшкөн кыштарды жайгаштырып, катарларды толтур. Деңгээл өскөн сайын ылдамдайт.',
      kokenUz: 'Өзбекстан', timurAd: 'Темур шахматы', timurAciklama: 'Кеңири тактадагы байыркы шахмат: төө, жираф жана башка таштар.', bestasAd: 'Беш таш', bestasAciklama: 'Ташты өйдө ыргытып, жердегилерди тез чогулт.', okeyAd: 'Окей', okeyAciklama: 'Төрт кишилик плиткалуу оюн: катарларды жана топторду түз. Онлайн да.', reversiAd: 'Реверси', reversiAciklama: 'Атаандаштын таштарын курчап, өз түсүңө айландыр.', goAd: 'Го', goAciklama: 'Тактада аймак курча, атаандаштын таштарын ал.', sudokuAd: 'Судоку', sudokuAciklama: 'Ар бир катарга, тилкеге жана чарчыга 1ден 9га чейинки сандар.', batakAd: 'Батак', batakAciklama: 'Тендер айт, козырды танда, айткан колдорду ал. Компьютерге каршы же онлайн.', pistiAd: 'Пишти', pistiAciklama: 'Столдогу картаны ошол эле карта же валет менен ал. Жалгыз картаны алсаң, пишти!', pisAd: 'Пис йедили', pisAciklama: 'Түсү же мааниси дал келген картаны ташта. Жети карта алдырат, валет түс тандатат.', xoxAd: 'XOX', xoxAciklama: 'Белгилериңди бир сызыкка биринчи тиз: 3×3, 5×5 же 7×7 такта, компьютерге каршы, эки киши же онлайн.',
      bolumTurk: 'Түрк дүйнөсү', bolumKlasik: 'Дүйнөлүк классикалар', kokenDunya: 'Бүткүл дүйнө', cevrimiciEtiket: 'онлайн', satrancAd: 'Шахмат', satrancAciklama: 'Беш деңгээлдеги компьютерге каршы, эки киши же онлайн, убакыт менен.', tavlaAd: 'Нарды', tavlaAciklama: 'Сөөк ыргытып, таштарды үйгө чогултуу. Компьютерге каршы, эки киши же онлайн.', damaAd: 'Түрк дойбусу', damaAciklama: 'Таштар түз жүрөт, алуу милдеттүү. Компьютерге каршы, эки киши же онлайн.',
      toguzAd: 'Тогуз коргоол', toguzAciklama: 'Кыргыз элинин салттуу акыл оюну. Компьютерге каршы же эки киши.',
      mangalaAd: 'Мангала', mangalaAciklama: 'Анадолунун салттуу таш оюну.',
      dokuzAd: 'Тогуз таш', dokuzAciklama: 'Үч ташты катарга тизип, атаандаштын ташын ал. Компьютерге каршы, эки киши же онлайн.',
      ucAd: 'Үч таш', ucAciklama: 'Үч ташты бир сызыкка биринчи тизген жеңет. Компьютерге каршы, эки киши же онлайн.',
      ordoAd: 'Ордо', ordoAciklama: 'Сака менен тегеректеги ашыктарды атып чыгаруу.',
      kokboruAd: 'Көк бөрү', kokboruAciklama: 'Ат үстүндө улакты казанга жеткир.',
      altHakkinda: 'Түрк дүйнөсүнүн салттуу оюндары, жарнамасыз.', bilgi: 'Маалымат',
      hakkimizda: 'Биз жөнүндө', gizlilik: 'Купуялуулук', sartlar: 'Шарттар',
      takip: 'Бизге жазылыңыз', takipMetni: 'Жаңы оюндарды өткөрүп жибербөө үчүн бизге жазылыңыз.',
      iletisim: 'Байланыш', anaSayfaLink: 'Башкы бет', eposta: 'contact@vumatech.net',
      about: '<h1>Биз жөнүндө</h1><p>«Түрк дүйнөсүнүн салттуу оюндары» сайты түрк элдеринин салттуу оюндарын азыркы браузерге алып келет. Бардык оюндарды VuMaTech өзү иштеп чыгат: жарнама жок, каттоо жок, акы жок.</p><p>Ар бир оюнду компьютерге каршы же бир түзмөктө эки киши ойносо болот, көбүн онлайн да ойносо болот. Сайт кыргыз, казак, өзбек, азербайжан, түркмөн, түрк, орус жана англис тилдеринде иштейт.</p><p>Байланыш: ' + WA + ', ' + posta('contact@vumatech.net') + '</p>',
      privacy: '<h1>Купуялуулук</h1><p>Сайтта жарнама жана жарнамалык кукилер жок. Тилиңиз, темаңыз жана оюн жөндөөлөрүңүз браузериңизде гана сакталат.</p><p>Канча адам кирерин билүү үчүн өзүбүздүн жөнөкөй эсептегичибиз колдонулат; атыңыз же электрондук почтаңыз чогултулбайт.</p><p>Суроолор үчүн: ' + WA + ', ' + posta('contact@vumatech.net') + '</p>',
      terms: '<h1>Шарттар</h1><p>Оюндар акысыз жана жеке колдонуу үчүн. Оюндардын коду жана дизайны VuMaTech\'ке таандык. Салттуу оюндардын эрежелери элдин мурасы.</p><p>Сайт «бар болгону боюнча» берилет; биз аны ар дайым иштетүүгө аракет кылабыз.</p>'
    },
    ru: {
      
      etiket: 'Без рекламы · Бесплатно · Без регистрации', baslik: 'Традиционные игры тюркского мира',
      altBaslik: 'Логические игры и игры на ловкость наших предков, в современном браузере. Ни одной рекламы.',
      kokenKg: 'Кыргызстан', kokenTr: 'Турция', oyna: 'Играть ▶', yakinda: 'Скоро',
      kerpicAd: 'Кирпич', kerpicAciklama: 'Укладывайте падающие кирпичи и заполняйте ряды. С каждым уровнем быстрее.',
      kokenUz: 'Узбекистан', timurAd: 'Шахматы Тамерлана', timurAciklama: 'Старинные шахматы на большой доске: верблюд, жираф и другие фигуры.', bestasAd: 'Пять камней', bestasAciklama: 'Подбрось камень и успей собрать остальные.', okeyAd: 'Окей', okeyAciklama: 'Игра на четверых с фишками: собирайте ряды и группы. Можно онлайн.', reversiAd: 'Реверси', reversiAciklama: 'Окружайте фишки соперника и переворачивайте их в свой цвет.', goAd: 'Го', goAciklama: 'Окружайте территорию и захватывайте камни соперника.', sudokuAd: 'Судоку', sudokuAciklama: 'Цифры от 1 до 9 в каждой строке, столбце и квадрате.', batakAd: 'Батак', batakAciklama: 'Делайте заказ, выбирайте козырь и берите заказанные взятки. Против компьютера или онлайн.', pistiAd: 'Пишти', pistiAciklama: 'Забирайте карты со стола такой же картой или валетом. Взяли единственную карту: пишти!', pisAd: 'Пис йедили', pisAciklama: 'Кладите карту той же масти или достоинства. Семёрка заставляет брать карты, валет меняет масть.', xoxAd: 'XOX', xoxAciklama: 'Крестики-нолики на доске 3×3, 5×5 или 7×7: против компьютера, вдвоём или онлайн.',
      bolumTurk: 'Тюркский мир', bolumKlasik: 'Мировая классика', kokenDunya: 'Весь мир', cevrimiciEtiket: 'онлайн', satrancAd: 'Шахматы', satrancAciklama: 'Против компьютера (пять уровней), вдвоём или онлайн, с часами.', tavlaAd: 'Нарды', tavlaAciklama: 'Бросайте кости и выведите шашки домой. Против компьютера, вдвоём или онлайн.', damaAd: 'Турецкие шашки', damaAciklama: 'Шашки ходят по прямой, взятие обязательно. Против компьютера, вдвоём или онлайн.',
      toguzAd: 'Тогуз коргоол', toguzAciklama: 'Традиционная кыргызская логическая игра. Против компьютера или вдвоём.',
      mangalaAd: 'Мангала', mangalaAciklama: 'Традиционная анатолийская игра с камнями.',
      dokuzAd: 'Девять камней', dokuzAciklama: 'Выстройте три камня в ряд и снимите камень соперника. Против компьютера, вдвоём или онлайн.',
      ucAd: 'Три камня', ucAciklama: 'Первым выстройте три камня на одной линии. Против компьютера, вдвоём или онлайн.',
      ordoAd: 'Ордо', ordoAciklama: 'Выбейте ашыки из круга битой-сакой.',
      kokboruAd: 'Кок бору', kokboruAciklama: 'Доставьте улак в казан верхом на коне.',
      altHakkinda: 'Традиционные игры тюркского мира, без рекламы.', bilgi: 'Информация',
      hakkimizda: 'О нас', gizlilik: 'Конфиденциальность', sartlar: 'Условия',
      takip: 'Подписывайтесь на нас', takipMetni: 'Подпишитесь, чтобы не пропустить новые игры.',
      iletisim: 'Контакты', anaSayfaLink: 'Главная', eposta: 'contact@vumatech.net',
      about: '<h1>О нас</h1><p>Сайт «Традиционные игры тюркского мира» переносит традиционные игры тюркских народов в современный браузер. Все игры разработаны самой VuMaTech: без рекламы, без регистрации, бесплатно.</p><p>В каждую игру можно играть против компьютера или вдвоём на одном устройстве, в большинство и онлайн. Сайт работает на кыргызском, казахском, узбекском, азербайджанском, туркменском, турецком, русском и английском.</p><p>Контакты: ' + WA + ', ' + posta('contact@vumatech.net') + '</p>',
      privacy: '<h1>Конфиденциальность</h1><p>На сайте нет рекламы и рекламных cookie. Язык, тема и настройки игр хранятся только в вашем браузере.</p><p>Для подсчёта посещений используется наш собственный простой счётчик; имя и e-mail не собираются.</p><p>Вопросы: ' + WA + ', ' + posta('contact@vumatech.net') + '</p>',
      terms: '<h1>Условия</h1><p>Игры бесплатны и предназначены для личного использования. Код и дизайн игр принадлежат VuMaTech; правила традиционных игр являются народным наследием.</p><p>Сайт предоставляется «как есть»; мы стараемся, чтобы он всегда работал.</p>'
    },
    tr: {
      
      etiket: 'Reklamsız · Ücretsiz · Kayıt yok', baslik: 'Geleneksel Türk Dünyası Oyunları',
      altBaslik: 'Atalarımızın akıl ve beceri oyunları, bugünün tarayıcısında. Tek bir reklam yok.',
      kokenKg: 'Kırgızistan', kokenTr: 'Türkiye', oyna: 'Oyna ▶', yakinda: 'Yakında',
      kerpicAd: 'Kerpiç', kerpicAciklama: 'Düşen tuğlaları yerleştir, sıraları doldur. Seviye yükseldikçe hızlanır.',
      kokenUz: 'Özbekistan', timurAd: 'Timur satrancı', timurAciklama: 'Geniş tahtada eski satranç: deve, zürafa ve başka taşlar.', bestasAd: 'Beş taş', bestasAciklama: 'Taşı havaya at, yerdekileri çabucak topla.', okeyAd: 'Okey', okeyAciklama: 'Dört kişilik taşlı oyun: seri ve per diz. Çevrim içi de.', reversiAd: 'Reversi', reversiAciklama: 'Rakibin taşlarını kuşat, kendi rengine çevir.', goAd: 'Go', goAciklama: 'Tahtada alan kuşat, rakibin taşlarını al.', sudokuAd: 'Sudoku', sudokuAciklama: 'Her satır, sütun ve kareye 1’den 9’a kadar rakamlar.', batakAd: 'Batak', batakAciklama: 'İhaleye gir, kozu seç, söylediğin kadar el al. Bilgisayara karşı ya da çevrim içi.', pistiAd: 'Pişti', pistiAciklama: 'Yerdeki kartı aynı kartla ya da valeyle al. Tek kartı alırsan pişti!', pisAd: 'Pis Yedili', pisAciklama: 'Rengi ya da sayısı tutan kartı at. Yedili kart çektirir, vale renk seçtirir.', xoxAd: 'XOX', xoxAciklama: '3×3, 5×5 ya da 7×7 tahtada işaretlerini diz: bilgisayara karşı, iki kişi ya da çevrim içi.',
      bolumTurk: 'Türk dünyası', bolumKlasik: 'Dünya klasikleri', kokenDunya: 'Bütün dünya', cevrimiciEtiket: 'çevrim içi', satrancAd: 'Satranç', satrancAciklama: 'Beş seviyeli bilgisayara karşı, iki kişi ya da çevrim içi, süreli.', tavlaAd: 'Tavla', tavlaAciklama: 'Zarı at, pullarını eve topla. Bilgisayara karşı, iki kişi ya da çevrim içi.', damaAd: 'Türk daması', damaAciklama: 'Taşlar düz gider, almak zorunlu. Bilgisayara karşı, iki kişi ya da çevrim içi.',
      toguzAd: 'Toguz Korgool', toguzAciklama: 'Kırgızların geleneksel akıl oyunu. Bilgisayara karşı ya da iki kişi.',
      mangalaAd: 'Mangala', mangalaAciklama: 'Anadolu\'nun geleneksel taş oyunu.',
      dokuzAd: 'Dokuz Taş', dokuzAciklama: 'Üç taşı sıraya diz, rakibin taşını al. Bilgisayara karşı, iki kişi ya da çevrim içi.',
      ucAd: 'Üç Taş', ucAciklama: 'Üç taşını bir çizgiye ilk dizen kazanır. Bilgisayara karşı, iki kişi ya da çevrim içi.',
      ordoAd: 'Ordo', ordoAciklama: 'Sakayla daireden aşıkları vurup çıkar.',
      kokboruAd: 'Kök Börü', kokboruAciklama: 'At sırtında oğlağı kazana ulaştır.',
      altHakkinda: 'Türk dünyasının geleneksel oyunları, reklamsız.', bilgi: 'Bilgi',
      hakkimizda: 'Hakkımızda', gizlilik: 'Gizlilik', sartlar: 'Kullanım şartları',
      takip: 'Bizi takip edin', takipMetni: 'Yeni oyunları kaçırmamak için bizi takip edin.',
      iletisim: 'İletişim', anaSayfaLink: 'Ana sayfa', eposta: 'iletisim@vumatech.net',
      about: '<h1>Hakkımızda</h1><p>«Geleneksel Türk Dünyası Oyunları» sitesi Türk halklarının geleneksel oyunlarını bugünün tarayıcısına taşır. Bütün oyunları VuMaTech kendisi geliştirir: reklam yok, kayıt yok, ücret yok.</p><p>Her oyun bilgisayara karşı ya da aynı cihazda iki kişi oynanabilir, çoğu çevrim içi de oynanır. Site Kırgızca, Kazakça, Özbekçe, Azerbaycanca, Türkmence, Türkçe, Rusça ve İngilizce çalışır.</p><p>İletişim: ' + WA + ', ' + posta('iletisim@vumatech.net') + '</p>',
      privacy: '<h1>Gizlilik</h1><p>Sitede reklam ve reklam çerezi yoktur. Dil, tema ve oyun ayarlarınız yalnızca tarayıcınızda saklanır.</p><p>Ziyaret sayısını öğrenmek için kendi basit sayacımız kullanılır; adınız ya da e-posta adresiniz toplanmaz.</p><p>Sorularınız için: ' + WA + ', ' + posta('iletisim@vumatech.net') + '</p>',
      terms: '<h1>Kullanım şartları</h1><p>Oyunlar ücretsizdir ve kişisel kullanım içindir. Oyunların kodu ve tasarımı VuMaTech\'e aittir; geleneksel oyunların kuralları halkın ortak mirasıdır.</p><p>Site "olduğu gibi" sunulur; her zaman çalışır durumda tutmaya özen gösteririz.</p>'
    },
    en: {
      
      etiket: 'No ads · Free · No sign-up', baslik: 'Traditional Games of the Turkic World',
      altBaslik: 'Strategy and skill games of our ancestors, in today\'s browser. Not a single ad.',
      kokenKg: 'Kyrgyzstan', kokenTr: 'Türkiye', oyna: 'Play ▶', yakinda: 'Coming soon',
      kerpicAd: 'Kerpich', kerpicAciklama: 'Stack the falling bricks and fill the rows. It speeds up with every level.',
      kokenUz: 'Uzbekistan', timurAd: 'Tamerlane chess', timurAciklama: 'Old chess on a wider board, with camels, giraffes and more.', bestasAd: 'Five stones', bestasAciklama: 'Toss a stone up and grab the others in time.', okeyAd: 'Okey', okeyAciklama: 'A four-player tile game: build runs and sets. Online too.', reversiAd: 'Reversi', reversiAciklama: 'Outflank your opponent’s discs and flip them to your colour.', goAd: 'Go', goAciklama: 'Surround territory and capture your opponent’s stones.', sudokuAd: 'Sudoku', sudokuAciklama: 'Digits 1 to 9 in every row, column and box.', batakAd: 'Batak', batakAciklama: 'Bid, pick trumps and take the tricks you promised. Against the computer or online.', pistiAd: 'Pishti', pistiAciklama: 'Capture the table with a matching card or a jack. Take a single card: pishti!', pisAd: 'Pis Yedili', pisAciklama: 'Match the suit or rank. Sevens make the next player draw, jacks change the suit.', xoxAd: 'XOX', xoxAciklama: 'Tic-tac-toe on a 3×3, 5×5 or 7×7 board: against the computer, with a friend or online.',
      bolumTurk: 'The Turkic world', bolumKlasik: 'World classics', kokenDunya: 'Worldwide', cevrimiciEtiket: 'online', satrancAd: 'Chess', satrancAciklama: 'Against the computer (five levels), two players or online, with a clock.', tavlaAd: 'Backgammon', tavlaAciklama: 'Roll the dice and bring your checkers home. Against the computer, two players or online.', damaAd: 'Turkish draughts', damaAciklama: 'Pieces move straight and capturing is compulsory. Against the computer, two players or online.',
      toguzAd: 'Toguz Korgool', toguzAciklama: 'The traditional Kyrgyz strategy game. Play the computer or a friend.',
      mangalaAd: 'Mangala', mangalaAciklama: 'The traditional Anatolian stone game.',
      dokuzAd: 'Nine Stones', dokuzAciklama: 'Line up three stones and take one of your opponent’s. Against the computer, two players or online.',
      ucAd: 'Three Stones', ucAciklama: 'Be the first to line up three stones. Against the computer, two players or online.',
      ordoAd: 'Ordo', ordoAciklama: 'Knock the knucklebones out of the circle with your saka.',
      kokboruAd: 'Kok Boru', kokboruAciklama: 'Carry the goat to the goal on horseback.',
      altHakkinda: 'Traditional games of the Turkic world, without ads.', bilgi: 'Info',
      hakkimizda: 'About', gizlilik: 'Privacy', sartlar: 'Terms',
      takip: 'Follow us', takipMetni: 'Follow us so you don\'t miss new games.',
      iletisim: 'Contact', anaSayfaLink: 'Home', eposta: 'contact@vumatech.net',
      about: '<h1>About</h1><p>The site “Traditional Games of the Turkic World” brings the traditional games of the Turkic peoples to today\'s browser. Every game is made by VuMaTech itself: no ads, no sign-up, no fees.</p><p>Each game can be played against the computer or by two people on one device, and most can be played online. The site works in Kyrgyz, Kazakh, Uzbek, Azerbaijani, Turkmen, Turkish, Russian and English.</p><p>Contact: ' + WA + ', ' + posta('contact@vumatech.net') + '</p>',
      privacy: '<h1>Privacy</h1><p>The site has no ads and no advertising cookies. Your language, theme and game settings are stored only in your browser.</p><p>We use our own simple counter to see how many people visit; we do not collect your name or email address.</p><p>Questions: ' + WA + ', ' + posta('contact@vumatech.net') + '</p>',
      terms: '<h1>Terms</h1><p>The games are free for personal use. The code and design of the games belong to VuMaTech; the rules of traditional games are a shared heritage.</p><p>The site is provided "as is"; we do our best to keep it running.</p>'
    }
  };

  var O = window.Ortak;
  var SAYFALAR = ['about', 'privacy', 'terms'];

  function aktifSayfa() {
    var p = new URLSearchParams(location.search).get('page');
    return SAYFALAR.indexOf(p) >= 0 ? p : '';
  }

  function goster() {
    var p = aktifSayfa();
    document.getElementById('anaSayfa').hidden = !!p;
    document.getElementById('bilgiSayfa').hidden = !p;
    if (p) document.getElementById('bilgiIcerik').innerHTML = O.t(p);
    var m = document.querySelector('.site-mail');
    if (m) { m.textContent = O.t('eposta'); m.href = 'mailto:' + O.t('eposta'); }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-sayfa]');
    if (!a || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    history.pushState(null, '', '/?page=' + a.getAttribute('data-sayfa'));
    goster();
    window.scrollTo(0, 0);
  });
  window.addEventListener('popstate', goster);

  O.dilDegisince(goster);
  O.kur(METIN);
})();
