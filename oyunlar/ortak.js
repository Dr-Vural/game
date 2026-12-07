/* Kendi oyunlarımız için ortak: dil ve tema (ana siteyle aynı tercihleri kullanır) */
(function () {
  var DILLER = ['ky', 'ru', 'tr', 'en'];

  function dilAl() {
    try {
      var d = localStorage.getItem('vmt-lang');
      if (DILLER.indexOf(d) >= 0) return d;
    } catch (e) {}
    return 'ky';
  }

  var Ortak = {
    dil: dilAl(),
    metinler: {},
    dinleyiciler: [],

    t: function (anahtar) {
      var m = this.metinler[this.dil] || {};
      if (m[anahtar] != null) return m[anahtar];
      return (this.metinler.en || {})[anahtar] || anahtar;
    },

    uygula: function () {
      document.documentElement.lang = this.dil;
      var els = document.querySelectorAll('[data-t]');
      for (var i = 0; i < els.length; i++) {
        els[i].textContent = this.t(els[i].getAttribute('data-t'));
      }
      var baslik = this.t('sayfaBasligi');
      if (baslik !== 'sayfaBasligi') document.title = baslik + ' | VuMaTech Game';
      for (var j = 0; j < this.dinleyiciler.length; j++) this.dinleyiciler[j]();
    },

    dilDegisince: function (fn) { this.dinleyiciler.push(fn); },

    kur: function (metinler) {
      var self = this;
      this.metinler = metinler;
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
