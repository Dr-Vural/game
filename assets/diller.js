/* Ana sayfa: Kazakça, Özbekçe, Azerbaycanca ve Türkmence metinler */
(function () {
  'use strict';

  var WA = '<a href="https://wa.me/996999101444" target="_blank" rel="noopener">WhatsApp +996 999 101 444</a>';
  var POSTA = '<a href="mailto:contact@vumatech.net">contact@vumatech.net</a>';

  (window.EkMetin = window.EkMetin || []).push({
    kk: {
      
      etiket: 'Жарнамасыз · Тегін · Тіркеусіз', baslik: 'Түркі әлемінің дәстүрлі ойындары',
      altBaslik: 'Ата-бабаларымыздың ақыл мен шеберлік ойындары, бүгінгі браузерде. Бірде-бір жарнама жоқ.',
      kokenKg: 'Қырғызстан', kokenTr: 'Түркия', oyna: 'Ойнау ▶', yakinda: 'Жақында',
      kerpicAd: 'Кірпіш', kerpicAciklama: 'Құлаған кірпіштерді орналастырып, қатарларды толтыр. Деңгей өскен сайын жылдамдайды.',
      kokenUz: 'Өзбекстан', timurAd: 'Әмір Темір шахматы', timurAciklama: 'Кең тақтадағы көне шахмат: түйе, керік және басқа тастар.', bestasAd: 'Бес тас', bestasAciklama: 'Тасты жоғары лақтырып, жердегілерін тез жина.', okeyAd: 'Окей', okeyAciklama: 'Төрт адамдық тақташалы ойын: қатарлар мен топтар құра. Онлайн да.', reversiAd: 'Реверси', reversiAciklama: 'Қарсыластың тастарын қоршап, өз түсіңе айналдыр.', goAd: 'Го', goAciklama: 'Тақтада аумақ қорша, қарсыластың тастарын ал.', sudokuAd: 'Судоку', sudokuAciklama: 'Әр жолға, бағанға және шаршыға 1-ден 9-ға дейінгі сандар.', batakAd: 'Батак', batakAciklama: 'Тапсырыс айт, козырь таңда, айтқан қолдарды ал. Компьютерге қарсы немесе онлайн.', pistiAd: 'Пишти', pistiAciklama: 'Үстелдегі картаны дәл сондай картамен немесе валетпен ал. Жалғыз картаны алсаң, пишти!', pisAd: 'Пис йедили', pisAciklama: 'Түсі немесе мәні сәйкес картаны таста. Жеті карта алдырады, валет түс таңдатады.', xoxAd: 'XOX', xoxAciklama: '3×3, 5×5 немесе 7×7 тақтада белгілеріңді тіз: компьютерге қарсы, екеу немесе онлайн.',
      bolumTurk: 'Түркі әлемі', bolumKlasik: 'Әлем классикасы', kokenDunya: 'Бүкіл әлем', cevrimiciEtiket: 'онлайн',
      satrancAd: 'Шахмат', satrancAciklama: 'Бес деңгейлі компьютерге қарсы, екі адам немесе онлайн, уақытпен.',
      tavlaAd: 'Нарды', tavlaAciklama: 'Сүйек лақтырып, тастарды үйге жинаңыз. Компьютерге қарсы, екі адам немесе онлайн.',
      damaAd: 'Түрік дойбысы', damaAciklama: 'Тастар тік жүреді, алу міндетті. Компьютерге қарсы, екі адам немесе онлайн.',
      toguzAd: 'Тоғызқұмалақ', toguzAciklama: 'Қырғыз бен қазақтың дәстүрлі ақыл ойыны. Компьютерге қарсы, екі адам немесе онлайн.',
      mangalaAd: 'Мангала', mangalaAciklama: 'Анадолының дәстүрлі тас ойыны.',
      dokuzAd: 'Тоғыз тас', dokuzAciklama: 'Үш тасты қатарға тізіп, қарсыластың тасын ал. Компьютерге қарсы, екі адам немесе онлайн.',
      ucAd: 'Үш тас', ucAciklama: 'Үш тасты бір сызыққа бірінші тізген жеңеді. Компьютерге қарсы, екі адам немесе онлайн.',
      ordoAd: 'Ордо', ordoAciklama: 'Сақамен шеңбердегі асықтарды атып шығару.',
      kokboruAd: 'Көкпар', kokboruAciklama: 'Ат үстінде серкені қазанға жеткіз.',
      altHakkinda: 'Түркі әлемінің дәстүрлі ойындары, жарнамасыз.', bilgi: 'Ақпарат',
      hakkimizda: 'Біз туралы', gizlilik: 'Құпиялылық', sartlar: 'Пайдалану шарттары',
      takip: 'Бізге жазылыңыз', takipMetni: 'Жаңа ойындарды өткізіп алмау үшін бізге жазылыңыз.',
      iletisim: 'Байланыс', anaSayfaLink: 'Басты бет', eposta: 'contact@vumatech.net',
      about: '<h1>Біз туралы</h1><p>«Түркі әлемінің дәстүрлі ойындары» сайты түркі халықтарының дәстүрлі ойындарын бүгінгі браузерге әкеледі. Барлық ойындарды VuMaTech өзі әзірлейді: жарнама жоқ, тіркеу жоқ, ақы жоқ.</p><p>Әр ойынды компьютерге қарсы немесе бір құрылғыда екі адам ойнауға болады, көбін онлайн да ойнауға болады. Сайт қырғыз, қазақ, өзбек, әзербайжан, түрікмен, түрік, орыс және ағылшын тілдерінде жұмыс істейді.</p><p>Байланыс: ' + WA + ', ' + POSTA + '</p>',
      privacy: '<h1>Құпиялылық</h1><p>Сайтта жарнама да, жарнамалық cookie файлдары да жоқ. Тіліңіз, тақырыбыңыз және ойын баптауларыңыз тек браузеріңізде сақталады.</p><p>Қанша адам кіретінін білу үшін өзіміздің қарапайым есептегішіміз қолданылады; атыңыз бен электрондық поштаңыз жиналмайды.</p><p>Сұрақтар үшін: ' + WA + ', ' + POSTA + '</p>',
      terms: '<h1>Пайдалану шарттары</h1><p>Ойындар тегін және жеке пайдалануға арналған. Ойындардың коды мен дизайны VuMaTech-ке тиесілі; дәстүрлі ойындардың ережелері халықтың ортақ мұрасы.</p><p>Сайт «бар күйінде» ұсынылады; біз оны үнемі жұмыс күйінде ұстауға тырысамыз.</p>'
    },
    uz: {
      
      etiket: 'Reklamasiz · Bepul · Roʻyxatdan oʻtmasdan', baslik: 'Turkiy dunyoning anʼanaviy oʻyinlari',
      altBaslik: 'Ota-bobolarimizning aql va mahorat oʻyinlari, bugungi brauzerda. Birorta ham reklama yoʻq.',
      kokenKg: 'Qirgʻiziston', kokenTr: 'Turkiya', oyna: 'Oʻynash ▶', yakinda: 'Tez kunda',
      kerpicAd: 'Gʻisht', kerpicAciklama: 'Tushayotgan gʻishtlarni joylab, qatorlarni toʻldir. Daraja oshgani sari tezlashadi.',
      kokenUz: 'Oʻzbekiston', timurAd: 'Temur shaxmati', timurAciklama: 'Keng taxtadagi qadimiy shaxmat: tuya, jirafa va boshqa donalar.', bestasAd: 'Besh tosh', bestasAciklama: 'Toshni yuqoriga otib, yerdagilarini tez ter.', okeyAd: 'Okey', okeyAciklama: 'Toʻrt kishilik toshchali oʻyin: qatorlar va guruhlar tuz. Onlayn ham.', reversiAd: 'Reversi', reversiAciklama: 'Raqib toshlarini oʻrab, oʻz rangingga aylantir.', goAd: 'Go', goAciklama: 'Taxtada hududni oʻrab ol, raqib toshlarini ol.', sudokuAd: 'Sudoku', sudokuAciklama: 'Har qator, ustun va kvadratga 1 dan 9 gacha raqamlar.', batakAd: 'Batak', batakAciklama: 'Buyurtma ayting, kozir tanlang, aytgan qoʻllaringizni oling. Kompyuterga qarshi yoki onlayn.', pistiAd: 'Pishti', pistiAciklama: 'Stoldagi kartani xuddi shunday karta yoki valet bilan oling. Yolgʻiz kartani olsangiz, pishti!', pisAd: 'Pis yedili', pisAciklama: 'Rangi yoki qiymati mos kartani tashlang. Yettilik karta oldiradi, valet rang tanlatadi.', xoxAd: 'XOX', xoxAciklama: '3×3, 5×5 yoki 7×7 taxtada belgilaringizni tering: kompyuterga qarshi, ikki kishi yoki onlayn.',
      bolumTurk: 'Turkiy dunyo', bolumKlasik: 'Jahon klassikasi', kokenDunya: 'Butun dunyo', cevrimiciEtiket: 'onlayn',
      satrancAd: 'Shaxmat', satrancAciklama: 'Besh darajali kompyuterga qarshi, ikki kishi yoki onlayn, vaqt bilan.',
      tavlaAd: 'Nard', tavlaAciklama: 'Soqqa tashlang, toshlarni uyga yigʻing. Kompyuterga qarshi, ikki kishi yoki onlayn.',
      damaAd: 'Turk shashkasi', damaAciklama: 'Toshlar toʻgʻri yuradi, olish majburiy. Kompyuterga qarshi, ikki kishi yoki onlayn.',
      toguzAd: 'Toguz korgool', toguzAciklama: 'Qirgʻiz va qozoqlarning anʼanaviy aql oʻyini. Kompyuterga qarshi, ikki kishi yoki onlayn.',
      mangalaAd: 'Mangala', mangalaAciklama: 'Anadoluning anʼanaviy tosh oʻyini.',
      dokuzAd: 'Toʻqqiz tosh', dokuzAciklama: 'Uchta toshni qatorga ter, raqib toshini ol. Kompyuterga qarshi, ikki kishi yoki onlayn.',
      ucAd: 'Uch tosh', ucAciklama: 'Uchta toshni bir chiziqqa birinchi tergan yutadi. Kompyuterga qarshi, ikki kishi yoki onlayn.',
      ordoAd: 'Ordo', ordoAciklama: 'Saqa bilan doiradagi oshiqlarni urib chiqaring.',
      kokboruAd: 'Koʻpkari', kokboruAciklama: 'Ot ustida uloqni qozonga yetkazing.',
      altHakkinda: 'Turkiy dunyoning anʼanaviy oʻyinlari, reklamasiz.', bilgi: 'Maʼlumot',
      hakkimizda: 'Biz haqimizda', gizlilik: 'Maxfiylik', sartlar: 'Foydalanish shartlari',
      takip: 'Bizni kuzatib boring', takipMetni: 'Yangi oʻyinlarni oʻtkazib yubormaslik uchun bizni kuzatib boring.',
      iletisim: 'Aloqa', anaSayfaLink: 'Bosh sahifa', eposta: 'contact@vumatech.net',
      about: '<h1>Biz haqimizda</h1><p>«Turkiy dunyoning anʼanaviy oʻyinlari» sayti turkiy xalqlarning anʼanaviy oʻyinlarini bugungi brauzerga olib keladi. Barcha oʻyinlarni VuMaTech oʻzi ishlab chiqadi: reklama yoʻq, roʻyxatdan oʻtish yoʻq, toʻlov yoʻq.</p><p>Har bir oʻyinni kompyuterga qarshi yoki bitta qurilmada ikki kishi oʻynash mumkin, koʻpchiligini onlayn ham oʻynasa boʻladi. Sayt qirgʻiz, qozoq, oʻzbek, ozarbayjon, turkman, turk, rus va ingliz tillarida ishlaydi.</p><p>Aloqa: ' + WA + ', ' + POSTA + '</p>',
      privacy: '<h1>Maxfiylik</h1><p>Saytda reklama ham, reklama cookie fayllari ham yoʻq. Tilingiz, mavzuingiz va oʻyin sozlamalaringiz faqat brauzeringizda saqlanadi.</p><p>Necha kishi kirishini bilish uchun oʻzimizning oddiy hisoblagichimizdan foydalanamiz; ismingiz yoki elektron pochtangiz yigʻilmaydi.</p><p>Savollar uchun: ' + WA + ', ' + POSTA + '</p>',
      terms: '<h1>Foydalanish shartlari</h1><p>Oʻyinlar bepul va shaxsiy foydalanish uchun. Oʻyinlarning kodi va dizayni VuMaTech ga tegishli; anʼanaviy oʻyinlarning qoidalari xalqning umumiy merosi.</p><p>Sayt «boricha» taqdim etiladi; biz uni doim ishlaydigan holatda saqlashga harakat qilamiz.</p>'
    },
    az: {
      
      etiket: 'Reklamsız · Pulsuz · Qeydiyyatsız', baslik: 'Türk dünyasının ənənəvi oyunları',
      altBaslik: 'Əcdadlarımızın ağıl və bacarıq oyunları, bugünkü brauzerdə. Bir dənə də reklam yoxdur.',
      kokenKg: 'Qırğızıstan', kokenTr: 'Türkiyə', oyna: 'Oyna ▶', yakinda: 'Tezliklə',
      kerpicAd: 'Kərpic', kerpicAciklama: 'Düşən kərpicləri yerləşdir, sıraları doldur. Səviyyə artdıqca sürətlənir.',
      kokenUz: 'Özbəkistan', timurAd: 'Teymur şahmatı', timurAciklama: 'Geniş taxtada qədim şahmat: dəvə, zürafə və başqa fiqurlar.', bestasAd: 'Beş daş', bestasAciklama: 'Daşı yuxarı at, yerdəkiləri tez yığ.', okeyAd: 'Okey', okeyAciklama: 'Dörd nəfərlik daşlı oyun: sıralar və qruplar düz. Onlayn da.', reversiAd: 'Reversi', reversiAciklama: 'Rəqibin daşlarını mühasirəyə al, öz rənginə çevir.', goAd: 'Qo', goAciklama: 'Taxtada ərazini mühasirəyə al, rəqibin daşlarını götür.', sudokuAd: 'Sudoku', sudokuAciklama: 'Hər sıra, sütun və kvadrata 1-dən 9-a qədər rəqəmlər.', batakAd: 'Batak', batakAciklama: 'Təklif ver, kozırı seç, dediyin qədər əl götür. Kompüterə qarşı və ya onlayn.', pistiAd: 'Pişti', pistiAciklama: 'Yerdəki kartı eyni kartla və ya valetlə götür. Tək kartı götürsən, pişti!', pisAd: 'Pis yeddili', pisAciklama: 'Rəngi və ya rəqəmi uyğun kartı at. Yeddili kart çəkdirir, valet rəng seçdirir.', xoxAd: 'XOX', xoxAciklama: '3×3, 5×5 və ya 7×7 taxtada işarələrini düz: kompüterə qarşı, iki nəfər və ya onlayn.',
      bolumTurk: 'Türk dünyası', bolumKlasik: 'Dünya klassikləri', kokenDunya: 'Bütün dünya', cevrimiciEtiket: 'onlayn',
      satrancAd: 'Şahmat', satrancAciklama: 'Beş səviyyəli kompüterə qarşı, iki nəfər və ya onlayn, vaxtla.',
      tavlaAd: 'Nərd', tavlaAciklama: 'Zəri at, daşlarını evə yığ. Kompüterə qarşı, iki nəfər və ya onlayn.',
      damaAd: 'Türk daması', damaAciklama: 'Daşlar düz gedir, vurmaq məcburidir. Kompüterə qarşı, iki nəfər və ya onlayn.',
      toguzAd: 'Toğuz qorqool', toguzAciklama: 'Qırğız və qazaxların ənənəvi ağıl oyunu. Kompüterə qarşı, iki nəfər və ya onlayn.',
      mangalaAd: 'Manqala', mangalaAciklama: 'Anadolunun ənənəvi daş oyunu.',
      dokuzAd: 'Doqquz daş', dokuzAciklama: 'Üç daşı sıraya düz, rəqibin daşını götür. Kompüterə qarşı, iki nəfər və ya onlayn.',
      ucAd: 'Üç daş', ucAciklama: 'Üç daşı bir xəttə ilk düzən qalib gəlir. Kompüterə qarşı, iki nəfər və ya onlayn.',
      ordoAd: 'Ordo', ordoAciklama: 'Saqqa ilə dairədəki aşıqları vurub çıxar.',
      kokboruAd: 'Kök börü', kokboruAciklama: 'At belində keçini qazana çatdır.',
      altHakkinda: 'Türk dünyasının ənənəvi oyunları, reklamsız.', bilgi: 'Məlumat',
      hakkimizda: 'Haqqımızda', gizlilik: 'Məxfilik', sartlar: 'İstifadə şərtləri',
      takip: 'Bizi izləyin', takipMetni: 'Yeni oyunları qaçırmamaq üçün bizi izləyin.',
      iletisim: 'Əlaqə', anaSayfaLink: 'Ana səhifə', eposta: 'contact@vumatech.net',
      about: '<h1>Haqqımızda</h1><p>«Türk dünyasının ənənəvi oyunları» saytı türk xalqlarının ənənəvi oyunlarını bugünkü brauzerə gətirir. Bütün oyunları VuMaTech özü hazırlayır: reklam yoxdur, qeydiyyat yoxdur, ödəniş yoxdur.</p><p>Hər oyunu kompüterə qarşı və ya eyni cihazda iki nəfər oynamaq olar, çoxunu onlayn da oynamaq mümkündür. Sayt qırğız, qazax, özbək, Azərbaycan, türkmən, türk, rus və ingilis dillərində işləyir.</p><p>Əlaqə: ' + WA + ', ' + POSTA + '</p>',
      privacy: '<h1>Məxfilik</h1><p>Saytda reklam və reklam kukiləri yoxdur. Diliniz, mövzunuz və oyun ayarlarınız yalnız brauzerinizdə saxlanılır.</p><p>Neçə nəfərin daxil olduğunu bilmək üçün öz sadə sayğacımızdan istifadə edirik; adınız və ya e-poçt ünvanınız toplanmır.</p><p>Suallar üçün: ' + WA + ', ' + POSTA + '</p>',
      terms: '<h1>İstifadə şərtləri</h1><p>Oyunlar pulsuzdur və şəxsi istifadə üçündür. Oyunların kodu və dizaynı VuMaTech-ə məxsusdur; ənənəvi oyunların qaydaları xalqın ortaq irsidir.</p><p>Sayt «olduğu kimi» təqdim olunur; onu həmişə işlək saxlamağa çalışırıq.</p>'
    },
    tk: {
      
      etiket: 'Mahabatsyz · Mugt · Hasaba durmazdan', baslik: 'Türki dünýäniň däp bolan oýunlary',
      altBaslik: 'Ata-babalarymyzyň akyl we ussatlyk oýunlary, häzirki brauzerde. Ýekeje-de mahabat ýok.',
      kokenKg: 'Gyrgyzystan', kokenTr: 'Türkiýe', oyna: 'Oýna ▶', yakinda: 'Ýakyn wagtda',
      kerpicAd: 'Kerpiç', kerpicAciklama: 'Gaçýan kerpiçleri ýerleşdir, hatarlary doldur. Dereje ýokarlandygyça çaltlanýar.',
      kokenUz: 'Özbegistan', timurAd: 'Teýmur küşti', timurAciklama: 'Giň tagtadaky gadymy küşt: düýe, žiraf we beýleki daşlar.', bestasAd: 'Bäş daş', bestasAciklama: 'Daşy ýokary zyňyp, ýerdäkileri çalt ýygna.', okeyAd: 'Okeý', okeyAciklama: 'Dört adamlyk daşly oýun: hatarlar we toparlar düz. Onlaýn hem.', reversiAd: 'Rewersi', reversiAciklama: 'Garşydaşyň daşlaryny gabap, öz reňkiňe öwür.', goAd: 'Go', goAciklama: 'Tagtada meýdany gabap al, garşydaşyň daşlaryny al.', sudokuAd: 'Sudoku', sudokuAciklama: 'Her setire, sütüne we inedördüle 1-den 9-a çenli sanlar.', batakAd: 'Batak', batakAciklama: 'Teklip aýt, kozyr saýla, aýdan elleriňi al. Kompýutere garşy ýa-da onlaýn.', pistiAd: 'Pişti', pistiAciklama: 'Ýerdäki kartany şol kart ýa-da walet bilen al. Ýeke kartany alsaň, pişti!', pisAd: 'Pis ýedili', pisAciklama: 'Reňki ýa-da sany gabat gelýän kartany taşla. Ýedilik karta aldyrýar, walet reňk saýladýar.', xoxAd: 'XOX', xoxAciklama: '3×3, 5×5 ýa-da 7×7 tagtada belgileriňi düz: kompýutere garşy, iki adam ýa-da onlaýn.',
      bolumTurk: 'Türki dünýä', bolumKlasik: 'Dünýä klassikasy', kokenDunya: 'Bütin dünýä', cevrimiciEtiket: 'onlaýn',
      satrancAd: 'Küşt', satrancAciklama: 'Bäş derejeli kompýutere garşy, iki adam ýa-da onlaýn, wagt bilen.',
      tavlaAd: 'Nard', tavlaAciklama: 'Süňki oklaň, daşlaryňyzy öýe ýygnaň. Kompýutere garşy, iki adam ýa-da onlaýn.',
      damaAd: 'Türk damasy', damaAciklama: 'Daşlar göni ýöreýär, almak hökmany. Kompýutere garşy, iki adam ýa-da onlaýn.',
      toguzAd: 'Togyz korgool', toguzAciklama: 'Gyrgyzlaryň we gazaklaryň däp bolan akyl oýny. Kompýutere garşy, iki adam ýa-da onlaýn.',
      mangalaAd: 'Mangala', mangalaAciklama: 'Anatoliýanyň däp bolan daş oýny.',
      dokuzAd: 'Dokuz daş', dokuzAciklama: 'Üç daşy hatara düz, garşydaşyň daşyny al. Kompýutere garşy, iki adam ýa-da onlaýn.',
      ucAd: 'Üç daş', ucAciklama: 'Üç daşy bir çyzyga ilki düzen ýeňýär. Kompýutere garşy, iki adam ýa-da onlaýn.',
      ordoAd: 'Ordo', ordoAciklama: 'Saka bilen tegelekdäki aşyklary urup çykaryň.',
      kokboruAd: 'Kökbörü', kokboruAciklama: 'At üstünde owlagy gazana ýetiriň.',
      altHakkinda: 'Türki dünýäniň däp bolan oýunlary, mahabatsyz.', bilgi: 'Maglumat',
      hakkimizda: 'Biz barada', gizlilik: 'Gizlinlik', sartlar: 'Ulanyş şertleri',
      takip: 'Bizi yzarlaň', takipMetni: 'Täze oýunlary sypdyrmazlyk üçin bizi yzarlaň.',
      iletisim: 'Habarlaşmak', anaSayfaLink: 'Baş sahypa', eposta: 'contact@vumatech.net',
      about: '<h1>Biz barada</h1><p>«Türki dünýäniň däp bolan oýunlary» saýty türki halklaryň däp bolan oýunlaryny häzirki brauzere getirýär. Ähli oýunlary VuMaTech özi işläp düzýär: mahabat ýok, hasaba durmak ýok, töleg ýok.</p><p>Her oýny kompýutere garşy ýa-da bir enjamda iki adam oýnap bolýar, köpüsini onlaýn hem oýnap bolýar. Saýt gyrgyz, gazak, özbek, azerbaýjan, türkmen, türk, rus we iňlis dillerinde işleýär.</p><p>Habarlaşmak: ' + WA + ', ' + POSTA + '</p>',
      privacy: '<h1>Gizlinlik</h1><p>Saýtda mahabat hem, mahabat cookie faýllary hem ýok. Diliňiz, temaňyz we oýun sazlamalaryňyz diňe brauzeriňizde saklanýar.</p><p>Näçe adamyň girýändigini bilmek üçin öz ýönekeý hasaplaýjymyzy ulanýarys; adyňyz ýa-da e-poçtaňyz ýygnalmaýar.</p><p>Soraglar üçin: ' + WA + ', ' + POSTA + '</p>',
      terms: '<h1>Ulanyş şertleri</h1><p>Oýunlar mugt we şahsy ulanmak üçin. Oýunlaryň kody we dizaýny VuMaTech-e degişli; däp bolan oýunlaryň düzgünleri halkyň umumy mirasy.</p><p>Saýt «bar bolşy ýaly» hödürlenýär; ony hemişe işleýän ýagdaýda saklamaga çalyşýarys.</p>'
    }
  });
})();
