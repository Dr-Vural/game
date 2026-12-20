/* Kendi oyunlarımız için ortak: dil ve tema (ana siteyle aynı tercihleri kullanır) */
(function () {
  var DILLER = ['ky', 'kk', 'uz', 'az', 'tk', 'tr', 'ru', 'en'];
  // Eksik çeviride bakılacak sıra: Kazakça önce Rusçaya, Oğuz ve Özbek dilleri Türkçeye düşer
  var YEDEK = { kk: ['ru'], uz: ['tr'], az: ['tr'], tk: ['tr'] };
  // Sitenin adı her dilde
  var SITE_ADI = {
    ky: 'Түрк дүйнөсүнүн салттуу оюндары',
    kk: 'Түркі әлемінің дәстүрлі ойындары',
    uz: 'Turkiy dunyoning anʼanaviy oʻyinlari',
    az: 'Türk dünyasının ənənəvi oyunları',
    tk: 'Türki dünýäniň däp bolan oýunlary',
    tr: 'Geleneksel Türk Dünyası Oyunları',
    ru: 'Традиционные игры тюркского мира',
    en: 'Traditional Games of the Turkic World'
  };

  function dilAl() {
    try {
      var d = localStorage.getItem('vmt-lang');
      if (DILLER.indexOf(d) >= 0) return d;
    } catch (e) {}
    return 'ky';
  }

  var Ortak = {
    dil: dilAl(),
    siteAdi: function () { return SITE_ADI[this.dil] || SITE_ADI.ky; },
    metinler: {},
    dinleyiciler: [],

    t: function (anahtar) {
      var sira = [this.dil].concat(YEDEK[this.dil] || [], ['en']);
      for (var i = 0; i < sira.length; i++) {
        var m = this.metinler[sira[i]];
        if (m && m[anahtar] != null) return m[anahtar];
      }
      return anahtar;
    },

    uygula: function () {
      document.documentElement.lang = this.dil;
      var els = document.querySelectorAll('[data-t]');
      for (var i = 0; i < els.length; i++) {
        els[i].textContent = this.t(els[i].getAttribute('data-t'));
      }
      var ad = SITE_ADI[this.dil] || SITE_ADI.ky;
      var adlar = document.querySelectorAll('[data-site-adi]');
      for (var a = 0; a < adlar.length; a++) adlar[a].textContent = ad;
      var baslik = this.t('sayfaBasligi');
      document.title = baslik !== 'sayfaBasligi' ? baslik + ' | ' + ad : ad + ' | VuMaTech';
      for (var j = 0; j < this.dinleyiciler.length; j++) this.dinleyiciler[j]();
    },

    dilDegisince: function (fn) { this.dinleyiciler.push(fn); },

    kur: function (metinler) {
      var self = this;
      this.metinler = metinler;
      // Ayrı dosyalardaki ek dil çevirileri (window.EkMetin) birleştirilir
      var ek = window.EkMetin || [];
      for (var e = 0; e < ek.length; e++) for (var d in ek[e]) {
        metinler[d] = metinler[d] || {};
        for (var k in ek[e][d]) metinler[d][k] = ek[e][d][k];
      }
      var sec = document.getElementById('dil');
      if (sec) {
        sec.value = this.dil;
        sec.addEventListener('change', function () {
          self.dil = sec.value;
          try { localStorage.setItem('vmt-lang', self.dil); } catch (e) {}
          self.uygula();
        });
      }
      var tema = document.getElementById('tema');
      if (tema) {
        tema.addEventListener('click', function () {
          var simdiki = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', simdiki);
          try { localStorage.setItem('vmt-tema', simdiki); } catch (e) {}
        });
      }
      this.uygula();
    }
  };

  /* Şu an sitede kaç kişi var: her sayfa sunucuya bir bağlantı açar, sayı başlıkta görünür */
  var Canli = (function () {
    var SUNUCU = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
      ? 'ws://127.0.0.1:8787' : 'wss://game-online.vuraloglu.workers.dev';
    var METIN = {
      ky: ['онлайн', 'бул оюнда', 'ойноп жатат', 'Азыр сайтта отурган адамдар'],
      kk: ['онлайн', 'осы ойында', 'ойнап жатыр', 'Қазір сайттағы адамдар'],
      uz: ['onlayn', 'shu oʻyinda', 'oʻynamoqda', 'Hozir saytdagi odamlar'],
      az: ['onlayn', 'bu oyunda', 'oynayır', 'Hazırda saytda olanlar'],
      tk: ['onlaýn', 'bu oýunda', 'oýnaýar', 'Häzir saýtdaky adamlar'],
      tr: ['çevrim içi', 'bu oyunda', 'oynuyor', 'Şu an sitede olan kişiler'],
      ru: ['онлайн', 'в этой игре', 'играют', 'Сейчас на сайте'],
      en: ['online', 'in this game', 'playing', 'People on the site right now']
    };
    var yol = location.pathname.match(/^\/oyunlar\/([a-z0-9-]+)\//);
    var sayfa = yol ? yol[1] : (location.pathname === '/' || location.pathname === '/index.html' ? 'ana' : 'diger');
    var ws = null, son = null, mac = false, deneme = 0, gizliZaman = null, nabiz = null;

    function kimlik() {
      try {
        var id = localStorage.getItem('vmt-oyuncu-id');
        if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
          var b = new Uint8Array(12); crypto.getRandomValues(b);
          id = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
          localStorage.setItem('vmt-oyuncu-id', id);
        }
        return id;
      } catch (e) { return null; }
    }

    function m(i) { return (METIN[Ortak.dil] || METIN.en)[i]; }

    function ciz() {
      if (!son) return;
      var ust = document.querySelector('.oy-ust-sag');
      if (ust) {
        var r = document.getElementById('canliSayi');
        if (!r) {
          r = document.createElement('span');
          r.id = 'canliSayi'; r.className = 'canli-sayi';
          r.setAttribute('aria-live', 'polite');
          ust.insertBefore(r, ust.firstChild);
        }
        var burada = son.oyunlar && son.oyunlar[sayfa] ? son.oyunlar[sayfa].kisi : 0;
        r.textContent = '';
        var b = document.createElement('b'); b.textContent = son.toplam; r.appendChild(b);
        var et = document.createElement('span'); et.className = 'canli-et'; et.textContent = ' ' + m(0); r.appendChild(et);
        if (yol && burada > 0) {
          var ek = document.createElement('span'); ek.className = 'canli-ek';
          ek.textContent = ' · ' + burada + ' ' + m(1); r.appendChild(ek);
        }
        r.title = m(3) + ': ' + son.toplam;
      }
      // Ana sayfada oyun kartlarına "şu an oynayan" rozeti
      var kartlar = document.querySelectorAll('a.oyun-kart[href^="/oyunlar/"]');
      for (var i = 0; i < kartlar.length; i++) {
        var k = kartlar[i].getAttribute('href').split('/')[2];
        var n = son.oyunlar && son.oyunlar[k] ? son.oyunlar[k].kisi : 0;
        var rz = kartlar[i].querySelector('.oyun-canli');
        if (n > 0) {
          if (!rz) { rz = document.createElement('span'); rz.className = 'oyun-canli'; kartlar[i].appendChild(rz); }
          rz.textContent = n + ' ' + m(2);
        } else if (rz) rz.parentNode.removeChild(rz);
      }
    }

    function baglan() {
      var id = kimlik();
      if (!id || !window.WebSocket || ws) return;
      var s = new WebSocket(SUNUCU + '/canli/ws?id=' + id + '&s=' + sayfa);
      ws = s;
      s.onopen = function () { deneme = 0; if (mac) s.send('mac:1'); };
      s.onmessage = function (e) {
        if (e.data === 'pong') return;
        try { var v = JSON.parse(e.data); if (v.tip === 'sayi') { son = v; ciz(); } } catch (er) {}
      };
      s.onclose = function () {
        if (ws !== s) return;
        ws = null;
        if (document.hidden) return;
        deneme++;
        setTimeout(baglan, Math.min(60000, 2000 * deneme * deneme));
      };
      clearInterval(nabiz);
      nabiz = setInterval(function () { if (s.readyState === 1) s.send('ping'); }, 50000);
    }

    function kapat() { var s = ws; ws = null; clearInterval(nabiz); try { if (s) s.close(1000); } catch (e) {} }

    // Arka planda uzun süre kalan sekme sayılmaz
    document.addEventListener('visibilitychange', function () {
      clearTimeout(gizliZaman);
      if (document.hidden) gizliZaman = setTimeout(kapat, 5 * 60000);
      else baglan();
    });

    return {
      baslat: function () { baglan(); Ortak.dilDegisince(ciz); },
      mac: function (v) { mac = !!v; if (ws && ws.readyState === 1) ws.send(mac ? 'mac:1' : 'mac:0'); }
    };
  })();

  window.Ortak = Ortak;
  window.Canli = Canli;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', Canli.baslat);
  else Canli.baslat();
})();
