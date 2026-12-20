/* Çevrim içi oyun: oda kodu, rakip bulma, yeniden bağlanma. Bütün oyunlar ortak kullanır. */
(function () {
  'use strict';

  var SUNUCU = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'http://127.0.0.1:8787'
    : 'https://game-online.vuraloglu.workers.dev';

  var METIN = {
    ky: {
      cvBaslik: 'Онлайн оюн', cvAd: 'Атыңыз', cvAvatar: 'Аватар тандаңыз', cvRakipBul: 'Каршылаш табуу', cvOdaKur: 'Бөлмө түзүү',
      cvKod: 'Бөлмө коду', cvKatil: 'Кошулуу', cvBekle: 'Каршылаш изделүүдө...', cvIptal: 'Токтотуу',
      cvDavet: 'Бул шилтемени досуңузга жөнөтүңүз:', cvKopyala: 'Көчүрүү', cvKopyalandi: 'Көчүрүлдү',
      cvRakipBekleniyor: 'Каршылаш күтүлүүдө...', cvBaglaniyor: 'Туташууда...', cvKoptu: 'Байланыш үзүлдү, кайра туташууда...',
      cvRakipKoptu: 'Каршылаштын байланышы үзүлдү.', cvTeslim: 'Багынуу', cvRovans: 'Реванш', cvRovansBekle: 'Каршылаштын жообу күтүлүүдө...',
      cvAyril: 'Бөлмөдөн чыгуу', cvTeslimOldu: '{ad} багынды.', cvSiraRakipte: '{ad} жүрөт...', cvHata: 'Бөлмө табылган жок же толгон.',
      cvBeraberlik: 'Тең чыгууну сунуштоо', cvBeraberlikKabul: 'Тең чыгууга макул болуу', cvBeraberlikGitti: 'Тең чыгуу сунушталды...', cvRakipTeklif: 'Каршылаш тең чыгууну сунуштап жатат.',
      cvBos: 'Атыңызды жазыңыз.',
      cvBerabere: 'Оюн бүттү: тең.', cvOyuncular: 'Оюнчулар: {n}/{t}', cvBotEkle: 'Бош орундарга компьютер оюнчу коюу', cvBotKoptu: '{ad} чыгып кетти: 20 секундда кайтпаса, анын ордуна компьютер ойнойт.'
    },
    ru: {
      cvBaslik: 'Онлайн-игра', cvAd: 'Ваше имя', cvAvatar: 'Выберите аватар', cvRakipBul: 'Найти соперника', cvOdaKur: 'Создать комнату',
      cvKod: 'Код комнаты', cvKatil: 'Войти', cvBekle: 'Ищем соперника...', cvIptal: 'Отмена',
      cvDavet: 'Отправьте эту ссылку другу:', cvKopyala: 'Копировать', cvKopyalandi: 'Скопировано',
      cvRakipBekleniyor: 'Ждём соперника...', cvBaglaniyor: 'Подключение...', cvKoptu: 'Связь прервалась, переподключаемся...',
      cvRakipKoptu: 'Соперник отключился.', cvTeslim: 'Сдаться', cvRovans: 'Реванш', cvRovansBekle: 'Ждём ответа соперника...',
      cvAyril: 'Выйти из комнаты', cvTeslimOldu: '{ad} сдался.', cvSiraRakipte: 'Ходит {ad}...', cvHata: 'Комната не найдена или заполнена.',
      cvBeraberlik: 'Предложить ничью', cvBeraberlikKabul: 'Принять ничью', cvBeraberlikGitti: 'Ничья предложена...', cvRakipTeklif: 'Соперник предлагает ничью.',
      cvBos: 'Введите имя.',
      cvBerabere: 'Игра окончена: ничья.', cvOyuncular: 'Игроки: {n}/{t}', cvBotEkle: 'Посадить компьютер на свободные места', cvBotKoptu: '{ad} отключился: если не вернётся за 20 секунд, за него сыграет компьютер.'
    },
    tr: {
      cvBaslik: 'Çevrim içi oyun', cvAd: 'Adın', cvAvatar: 'Avatarını seç', cvRakipBul: 'Rakip bul', cvOdaKur: 'Oda kur',
      cvKod: 'Oda kodu', cvKatil: 'Katıl', cvBekle: 'Rakip aranıyor...', cvIptal: 'Vazgeç',
      cvDavet: 'Bu bağlantıyı arkadaşına gönder:', cvKopyala: 'Kopyala', cvKopyalandi: 'Kopyalandı',
      cvRakipBekleniyor: 'Rakip bekleniyor...', cvBaglaniyor: 'Bağlanıyor...', cvKoptu: 'Bağlantı koptu, yeniden bağlanıyor...',
      cvRakipKoptu: 'Rakibin bağlantısı koptu.', cvTeslim: 'Teslim ol', cvRovans: 'Rövanş', cvRovansBekle: 'Rakibin yanıtı bekleniyor...',
      cvAyril: 'Odadan çık', cvTeslimOldu: '{ad} teslim oldu.', cvSiraRakipte: 'Sıra {ad} oyuncusunda...', cvHata: 'Oda bulunamadı ya da dolu.',
      cvBeraberlik: 'Beraberlik teklif et', cvBeraberlikKabul: 'Beraberliği kabul et', cvBeraberlikGitti: 'Beraberlik teklif edildi...', cvRakipTeklif: 'Rakip beraberlik teklif ediyor.',
      cvBos: 'Adını yaz.',
      cvBerabere: 'Oyun bitti: berabere.', cvOyuncular: 'Oyuncular: {n}/{t}', cvBotEkle: 'Boş yerlere bilgisayar oyuncu koy', cvBotKoptu: '{ad} ayrıldı: 20 saniyede dönmezse yerine bilgisayar oynar.'
    },
    en: {
      cvBaslik: 'Online game', cvAd: 'Your name', cvAvatar: 'Choose an avatar', cvRakipBul: 'Find an opponent', cvOdaKur: 'Create a room',
      cvKod: 'Room code', cvKatil: 'Join', cvBekle: 'Looking for an opponent...', cvIptal: 'Cancel',
      cvDavet: 'Send this link to a friend:', cvKopyala: 'Copy', cvKopyalandi: 'Copied',
      cvRakipBekleniyor: 'Waiting for an opponent...', cvBaglaniyor: 'Connecting...', cvKoptu: 'Connection lost, reconnecting...',
      cvRakipKoptu: 'Your opponent disconnected.', cvTeslim: 'Resign', cvRovans: 'Rematch', cvRovansBekle: 'Waiting for your opponent...',
      cvAyril: 'Leave room', cvTeslimOldu: '{ad} resigned.', cvSiraRakipte: '{ad} to move...', cvHata: 'Room not found or full.',
      cvBeraberlik: 'Offer a draw', cvBeraberlikKabul: 'Accept the draw', cvBeraberlikGitti: 'Draw offered...', cvRakipTeklif: 'Your opponent offers a draw.',
      cvBos: 'Enter your name.',
      cvBerabere: 'Game over: a draw.', cvOyuncular: 'Players: {n}/{t}', cvBotEkle: 'Fill empty seats with computer players', cvBotKoptu: '{ad} left: if they are not back within 20 seconds, the computer plays for them.'
    }
  };

  function kimlik() {
    try {
      var id = localStorage.getItem('vmt-oyuncu-id');
      if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
        var b = new Uint8Array(12); crypto.getRandomValues(b);
        id = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
        localStorage.setItem('vmt-oyuncu-id', id);
      }
      return id;
    } catch (e) { return 'g' + Math.random().toString(36).slice(2, 14); }
  }
  var AVATARLAR = ['🐺', '🦅', '🐎', '🐆', '🐫', '🦉', '🐻', '🦁', '🏔️', '🌙', '⭐', '🌻', '🍎', '🏹', '🪁', '🎯'];
  function kayitliAvatar() { try { var v = parseInt(localStorage.getItem('vmt-oyuncu-avatar'), 10); return v >= 0 && v < 16 ? v : 0; } catch (e) { return 0; } }
  function kayitliAd() { try { return localStorage.getItem('vmt-oyuncu-ad') || ''; } catch (e) { return ''; } }
  function adKaydet(ad) { try { localStorage.setItem('vmt-oyuncu-ad', ad); } catch (e) {} }

  var C = {
    oyun: null, O: null, ws: null, lobi: null, kod: null, son: null, aktif: false,
    denemeler: 0, mesajFn: null, panel: null, rovansIstendi: false,

    metinEkle: function (hedef) {
      for (var d in METIN) { hedef[d] = hedef[d] || {}; for (var k in METIN[d]) hedef[d][k] = METIN[d][k]; }
    },

    // ayar: { oyun, O, panel (eleman), mesaj: function(m) }
    kur: function (ayar) {
      this.oyun = ayar.oyun; this.O = ayar.O; this.ekParam = ayar.ekParam || function () { return ''; }; this.beraberlik = !!ayar.beraberlik; this.panel = ayar.panel; this.mesajFn = ayar.mesaj;
      var self = this;
      this.panel.addEventListener('click', function (e) {
        var b = e.target.closest('[data-cv]');
        if (!b) return;
        var is = b.getAttribute('data-cv');
        if (is === 'bul') self.rakipBul();
        else if (is === 'kur') self.odaKur();
        else if (is === 'katil') self.katil(self.panel.querySelector('#cvKod').value);
        else if (is === 'iptal' || is === 'ayril') self.ayril();
        else if (is === 'teslim') self.gonder({ tip: 'teslim' });
        else if (is === 'bot') self.gonder({ tip: 'botEkle' });
        else if (is === 'beraberlik') self.gonder({ tip: 'beraberlik' });
        else if (is === 'rovans') { self.rovansIstendi = true; self.gonder({ tip: 'rovans' }); self.ciz(); }
        else if (is === 'av') {
          try { localStorage.setItem('vmt-oyuncu-avatar', b.getAttribute('data-av')); } catch (er) {}
          var ad = self.panel.querySelector('#cvAd'); if (ad) adKaydet(ad.value.trim().slice(0, 24));
          self.ciz();
        }
        else if (is === 'kopyala') {
          var l = self.panel.querySelector('#cvLink');
          try { navigator.clipboard.writeText(l.value); b.textContent = self.O.t('cvKopyalandi'); } catch (er) { l.select(); }
        }
      });
      this.O.dilDegisince(function () { self.ciz(); });
    },

    beraberlikDugmesi: function (s) {
      if (!this.beraberlik) return '';
      var t = this.O.t.bind(this.O);
      if (s.teklif === s.koltuk) return '<span class="cv-kod-kucuk">' + t('cvBeraberlikGitti') + '</span>';
      return '<button class="oy-dugme' + (s.teklif === 1 - s.koltuk ? ' ana' : '') + '" data-cv="beraberlik">' +
        t(s.teklif === 1 - s.koltuk ? 'cvBeraberlikKabul' : 'cvBeraberlik') + '</button>';
    },

    davetKodu: function () {
      var k = new URLSearchParams(location.search).get('oda');
      return k && /^[A-Za-z0-9]{6}$/.test(k) ? k.toUpperCase() : null;
    },

    adAl: function () {
      var g = this.panel.querySelector('#cvAd');
      var ad = (g ? g.value : kayitliAd()).trim().slice(0, 24);
      if (!ad) { this.bilgi(this.O.t('cvBos')); if (g) g.focus(); return null; }
      adKaydet(ad);
      return ad;
    },

    bilgi: function (metin) { var b = this.panel.querySelector('.cv-bilgi'); if (b) b.textContent = metin || ''; },

    ciz: function () {
      var t = this.O.t.bind(this.O), h = '';
      var s = this.son;
      if (!this.aktif) {
        h = '<div class="cv-satir"><label><span>' + t('cvAd') + '</span><input id="cvAd" maxlength="24" value="' +
          kayitliAd().replace(/"/g, '') + '"></label></div>' +
          '<div class="cv-satir cv-avatarlar"><span>' + t('cvAvatar') + '</span>' + AVATARLAR.map(function (a, i) {
            return '<button type="button" class="cv-av' + (i === kayitliAvatar() ? ' secili' : '') + '" data-cv="av" data-av="' + i + '">' + a + '</button>';
          }).join('') + '</div>' +
          '<div class="cv-satir"><button class="oy-dugme ana" data-cv="bul">' + t('cvRakipBul') + '</button>' +
          '<button class="oy-dugme" data-cv="kur">' + t('cvOdaKur') + '</button></div>' +
          '<div class="cv-satir"><label><span>' + t('cvKod') + '</span><input id="cvKod" maxlength="6" placeholder="ABC123"></label>' +
          '<button class="oy-dugme" data-cv="katil">' + t('cvKatil') + '</button></div>';
      } else if (this.lobi) {
        h = '<div class="cv-satir"><span class="cv-donen"></span> ' + t('cvBekle') +
          ' <button class="oy-dugme" data-cv="iptal">' + t('cvIptal') + '</button></div>';
      } else {
        var n = s && s.oyuncular ? s.oyuncular.length : 2, self2 = this;
        var rakip = s && s.oyuncular ? s.oyuncular[1 - s.koltuk] : null;
        var eksik = !s || !s.oyuncular || s.oyuncular.some(function (o) { return !o; });
        if (eksik) {
          var link = location.origin + location.pathname + '?oda=' + this.kod;
          var dolu = s && s.oyuncular ? s.oyuncular.filter(Boolean) : [];
          h = '<div class="cv-satir"><span class="cv-donen"></span> ' + t(s ? 'cvRakipBekleniyor' : 'cvBaglaniyor') + '</div>' +
            (n > 2 && s ? '<div class="cv-satir"><span>' + t('cvOyuncular').replace('{n}', dolu.length).replace('{t}', n) + ': ' +
              dolu.map(function (o) { return self2.oyuncuAdi(o); }).join(', ') + '</span>' +
              '<button class="oy-dugme ana" data-cv="bot">' + t('cvBotEkle') + '</button></div>' : '') +
            '<div class="cv-satir cv-davet"><span>' + t('cvDavet') + '</span><input id="cvLink" readonly value="' + link + '">' +
            '<button class="oy-dugme" data-cv="kopyala">' + t('cvKopyala') + '</button></div>' +
            '<div class="cv-satir"><b class="cv-kod">' + this.kod + '</b><button class="oy-dugme" data-cv="ayril">' + t('cvAyril') + '</button></div>';
        } else if (n > 2) {
          var bitti4 = s.durum && s.durum.bitti;
          h = '<div class="cv-satir">' +
            (bitti4 ? (this.rovansIstendi ? '<span>' + t('cvRovansBekle') + '</span>' : '<button class="oy-dugme ana" data-cv="rovans">' + t('cvRovans') + '</button>') : '') +
            '<button class="oy-dugme" data-cv="ayril">' + t('cvAyril') + '</button>' +
            '<span class="cv-kod-kucuk">' + this.kod + '</span></div>';
          if (!bitti4) s.oyuncular.forEach(function (o, i) {
            if (i !== s.koltuk && !o.bagli) h += '<div class="cv-satir cv-uyari">' + t('cvBotKoptu').replace('{ad}', self2.oyuncuAdi(o)) + '</div>';
          });
        } else {
          var bitti = s.durum && s.durum.bitti;
          h = '<div class="cv-satir">' +
            (bitti
              ? (this.rovansIstendi ? '<span>' + t('cvRovansBekle') + '</span>' : '<button class="oy-dugme ana" data-cv="rovans">' + t('cvRovans') + '</button>')
              : '<button class="oy-dugme" data-cv="teslim">' + t('cvTeslim') + '</button>' + this.beraberlikDugmesi(s)) +
            '<button class="oy-dugme" data-cv="ayril">' + t('cvAyril') + '</button>' +
            '<span class="cv-kod-kucuk">' + this.kod + '</span></div>';
          if (!rakip.bagli && !bitti) h += '<div class="cv-satir cv-uyari">' + t('cvRakipKoptu') + '</div>';
          if (this.beraberlik && !bitti && s.teklif === 1 - s.koltuk) h += '<div class="cv-satir cv-uyari">' + t('cvRakipTeklif') + '</div>';
        }
      }
      this.panel.innerHTML = '<h3>' + t('cvBaslik') + '</h3>' + h + '<p class="cv-bilgi"></p>';
    },

    rakipBul: function () {
      var ad = this.adAl(); if (!ad) return;
      var self = this;
      this.aktif = true; this.ciz();
      var ws = new WebSocket(SUNUCU.replace(/^http/, 'ws') + '/eslestir/' + this.oyun + '?id=' + kimlik() + '&ad=' + encodeURIComponent(ad) + this.ekParam());
      this.lobi = ws;
      ws.onmessage = function (e) {
        var m = JSON.parse(e.data);
        if (m.tip === 'eslesti') { self.lobi = null; self.odayaGir(m.kod); }
      };
      ws.onclose = function () { if (self.lobi === ws) { self.lobi = null; self.aktif = false; self.ciz(); } };
      this.ciz();
    },

    odaKur: function () {
      var ad = this.adAl(); if (!ad) return;
      var self = this;
      fetch(SUNUCU + '/oda?oyun=' + this.oyun + this.ekParam(), { method: 'POST' })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j.kod) self.odayaGir(j.kod); })
        .catch(function () { self.bilgi(self.O.t('cvHata')); });
    },

    katil: function (kod) {
      kod = String(kod || '').trim().toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(kod)) { this.bilgi(this.O.t('cvHata')); return; }
      if (!this.adAl()) return;
      this.odayaGir(kod);
    },

    odayaGir: function (kod) {
      this.kod = kod; this.aktif = true; this.son = null; this.denemeler = 0; this.rovansIstendi = false;
      history.replaceState(null, '', location.pathname + '?oda=' + kod);
      if (window.Canli) window.Canli.mac(true);
      this.baglan();
      this.ciz();
    },

    baglan: function () {
      var self = this, ad = kayitliAd() || 'Oyuncu';
      var ws = new WebSocket(SUNUCU.replace(/^http/, 'ws') + '/oda/' + this.kod + '/ws?id=' + kimlik() + '&ad=' + encodeURIComponent(ad) + '&av=' + kayitliAvatar());
      this.ws = ws;
      ws.onopen = function () { self.denemeler = 0; };
      ws.onmessage = function (e) {
        var m = JSON.parse(e.data);
        if (m.tip === 'pong') return;
        if (m.yeniOyun) self.rovansIstendi = false;
        var once = self.son;
        self.son = m;
        self.mesajFn(m, once);
        self.ciz();
      };
      ws.onclose = function (e) {
        if (self.ws !== ws || !self.aktif) return;
        if (e.code === 1006 && !self.son && self.denemeler > 2) { self.aktif = false; self.ciz(); self.bilgi(self.O.t('cvHata')); return; }
        self.denemeler++;
        self.bilgi(self.O.t('cvKoptu'));
        setTimeout(function () { if (self.aktif && self.ws === ws) self.baglan(); }, Math.min(8000, 600 * self.denemeler));
      };
      clearInterval(this.nabiz);
      this.nabiz = setInterval(function () { if (ws.readyState === 1) ws.send('{"tip":"ping"}'); }, 25000);
    },

    gonder: function (m) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(m)); },

    ayril: function () {
      this.aktif = false;
      var w = this.ws, l = this.lobi;
      this.ws = null; this.lobi = null; this.son = null; this.kod = null;
      clearInterval(this.nabiz);
      try { if (w) w.close(); } catch (e) {}
      try { if (l) l.close(); } catch (e) {}
      history.replaceState(null, '', location.pathname);
      if (window.Canli) window.Canli.mac(false);
      this.mesajFn(null, null);
      this.ciz();
    },

    benimSiram: function () {
      var s = this.son;
      return !!(s && s.durum && !s.durum.bitti && s.durum.sira === s.koltuk && s.oyuncular.every(Boolean));
    },
    oyuncuAdi: function (o) { return o ? (o.bot ? '🤖' : AVATARLAR[o.av] || AVATARLAR[0]) + ' ' + o.ad : '...'; }
  };

  C.avatar = function (i) { return AVATARLAR[i] || AVATARLAR[0]; };
  window.Cevrimici = C;
})();
