/* Pişti bilgisayar oyuncusu */
(function (kok) {
  'use strict';
  var Kart = kok.Kart, K = kok.PistiKural;

  // Kartın değeri (yere bırakmak ne kadar kötü)
  function deger(k) {
    if (Kart.deger(k) === Kart.J) return 6;
    if (k === K.KARO10) return 4;
    if (k === K.SINEK2) return 3;
    if (Kart.deger(k) === Kart.A) return 2;
    return 0;
  }
  function yigindeger(yer) { return yer.reduce(function (a, k) { return a + deger(k) + 1; }, 0); }

  // gorulen: oyunda açılmış kartların değer sayıları (13 elemanlı)
  function sec(m, s, seviye, gorulen) {
    var el = m.eller[s], u = K.ust(m);
    if (seviye <= 1) {
      var es = el.filter(function (k) { return u != null && Kart.deger(k) === Kart.deger(u); });
      if (es.length && Math.random() < 0.6) return es[0];
      return el[Math.floor(Math.random() * el.length)];
    }
    // 1) Aynı değerle al (pişti fırsatı en önde)
    if (u != null) {
      var esit = el.filter(function (k) { return Kart.deger(k) === Kart.deger(u) && Kart.deger(k) !== Kart.J; });
      if (esit.length) return esit[0];
      if (Kart.deger(u) === Kart.J) { var vj = el.filter(function (k) { return Kart.deger(k) === Kart.J; }); if (vj.length) return vj[0]; }
      // 2) Vale ile değerli yığını al
      var vale = el.filter(function (k) { return Kart.deger(k) === Kart.J; });
      var esik = seviye >= 3 ? (m.deste.length < 8 ? 2 : 5) : 4;
      if (vale.length && (yigindeger(m.yer) >= esik || m.yer.length >= 5)) return vale[0];
    }
    // 3) Bırakılacak en zararsız kart
    var aday = el.filter(function (k) { return Kart.deger(k) !== Kart.J; });
    if (!aday.length) aday = el.slice();
    var enIyi = null, enPuan = Infinity;
    aday.forEach(function (k) {
      var p = deger(k) * 3 + Math.random() * 0.5;
      if (seviye >= 3 && gorulen) {
        // Rakibin elinde olma olasılığı az olan değeri bırak (çok görülmüşse güvenli)
        var kalan = 4 - gorulen[Kart.deger(k)] - el.filter(function (x) { return Kart.deger(x) === Kart.deger(k); }).length;
        p += kalan * (m.yer.length === 0 ? 2.5 : 1.2);
      } else if (m.yer.length === 0) p += 1;
      if (p < enPuan) { enPuan = p; enIyi = k; }
    });
    return enIyi;
  }

  kok.PistiZeka = { sec: sec };
})(typeof self !== 'undefined' ? self : this);
