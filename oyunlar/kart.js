/* İskambil oyunları için ortak: deste, karıştırma, kart çizimi.
   Kart kodu 0-51: renk = kod / 13 (0 maça, 1 kupa, 2 karo, 3 sinek), değer = kod % 13 (0 = 2 ... 8 = 10, 9 = J, 10 = Q, 11 = K, 12 = A). */
(function (kok) {
  'use strict';
  var SEMBOL = ['♠', '♥', '♦', '♣'];
  var DEGER = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

  var Kart = {
    MACA: 0, KUPA: 1, KARO: 2, SINEK: 3,
    J: 9, Q: 10, K: 11, A: 12,
    SEMBOL: SEMBOL, DEGER: DEGER,
    renk: function (k) { return (k / 13) | 0; },
    deger: function (k) { return k % 13; },
    kod: function (renk, deger) { return renk * 13 + deger; },
    deste: function () { var d = []; for (var i = 0; i < 52; i++) d.push(i); return d; },
    karistir: function (d, rnd) {
      rnd = rnd || Math.random;
      for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = d[i]; d[i] = d[j]; d[j] = t; }
      return d;
    },
    // Eli renge, sonra değere göre sırala (koz ya da tercih edilen renk başta olabilir)
    sirala: function (el, oncelik) {
      var sira = oncelik || [0, 1, 3, 2];
      return el.slice().sort(function (a, b) {
        var ra = sira.indexOf(Kart.renk(a)), rb = sira.indexOf(Kart.renk(b));
        return ra !== rb ? ra - rb : Kart.deger(a) - Kart.deger(b);
      });
    },
    ad: function (k) { return DEGER[Kart.deger(k)] + SEMBOL[Kart.renk(k)]; },
    // HTML: ön yüz ya da sırt
    html: function (k, ek, attr) {
      if (k == null) return '<span class="kt kt-sirt' + (ek || '') + '"' + (attr || '') + '></span>';
      var r = Kart.renk(k), d = DEGER[Kart.deger(k)], s = SEMBOL[r];
      return '<span class="kt kt-r' + r + (ek || '') + '"' + (attr || '') + ' aria-label="' + d + s + '">' +
        '<b class="kt-ust">' + d + '<i>' + s + '</i></b><em>' + s + '</em><b class="kt-alt">' + d + '<i>' + s + '</i></b></span>';
    }
  };

  kok.Kart = Kart;
  if (typeof module !== 'undefined' && module.exports) module.exports = Kart;
})(typeof self !== 'undefined' ? self : this);
