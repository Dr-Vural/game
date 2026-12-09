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

  window.Ortak = Ortak;
})();
