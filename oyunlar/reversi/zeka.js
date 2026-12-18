/* Reversi bilgisayar rakibi: alfa-beta, köşe ve hareketlilik değerlendirmesi */
(function (kok) {
  'use strict';
  var R = kok.ReversiKural;

  var AGIRLIK = [
    120, -20, 20, 5, 5, 20, -20, 120,
    -20, -40, -5, -5, -5, -5, -40, -20,
    20, -5, 15, 3, 3, 15, -5, 20,
    5, -5, 3, 3, 3, 3, -5, 5,
    5, -5, 3, 3, 3, 3, -5, 5,
    20, -5, 15, 3, 3, 15, -5, 20,
    -20, -40, -5, -5, -5, -5, -40, -20,
    120, -20, 20, 5, 5, 20, -20, 120
  ];
  var KOSE = [[0, 1, 8, 9], [7, 6, 15, 14], [56, 57, 48, 49], [63, 62, 55, 54]];

  function bosSay(b) { var n = 0; for (var i = 0; i < 64; i++) if (!b[i]) n++; return n; }

  function degerlendir(d, renk) {
    var b = d.b;
    if (d.bitti) {
      var s = R.say(d), fark = renk === 1 ? s.siyah - s.beyaz : s.beyaz - s.siyah;
      return fark > 0 ? 100000 + fark : fark < 0 ? -100000 + fark : 0;
    }
    var p = 0;
    // Köşe alındıysa yanındaki karelerin cezası kalkar
    var w = AGIRLIK.slice();
    for (var k = 0; k < 4; k++) if (b[KOSE[k][0]]) { w[KOSE[k][1]] = 10; w[KOSE[k][2]] = 10; w[KOSE[k][3]] = 5; }
    for (var i = 0; i < 64; i++) if (b[i]) p += b[i] === renk ? w[i] : -w[i];
    var benim = R.hamleler(d, renk).length, onun = R.hamleler(d, -renk).length;
    p += 8 * (benim - onun);
    if (bosSay(b) < 14) { var t = R.say(d); p += 4 * (renk === 1 ? t.siyah - t.beyaz : t.beyaz - t.siyah); }
    return p;
  }

  function ara(d, derinlik, alfa, beta, renk) {
    if (d.bitti || derinlik === 0) return degerlendir(d, renk);
    var l = R.hamleler(d);
    // Hamle sırası: ağırlığı yüksek kareler önce
    l.sort(function (a, b) { return AGIRLIK[b] - AGIRLIK[a]; });
    var enIyi = -Infinity;
    for (var i = 0; i < l.length; i++) {
      var c = R.kopya(d);
      R.oyna(c, l[i]);
      var v = c.sira === d.sira ? ara(c, derinlik - 1, alfa, beta, renk) : -ara(c, derinlik - 1, -beta, -alfa, -renk);
      if (v > enIyi) enIyi = v;
      if (v > alfa) alfa = v;
      if (alfa >= beta) break;
    }
    return enIyi;
  }

  // Not: ara() negamax; pas durumunda aynı taraf oynadığı için işaret değişmez
  function sec(d, seviye) {
    var l = R.hamleler(d);
    if (!l.length) return -1;
    if (seviye === 1) {
      // Kolay: çoğunlukla açgözlü, ara sıra rastgele
      if (Math.random() < 0.35) return l[Math.floor(Math.random() * l.length)];
      l.sort(function (a, b) { return R.cevrilenler(d.b, b, d.sira).length - R.cevrilenler(d.b, a, d.sira).length; });
      return l[0];
    }
    var derinlik = seviye === 2 ? 3 : 6, bos = bosSay(d.b);
    if (seviye === 3 && bos <= 12) derinlik = bos;
    var enIyi = l[0], enDeger = -Infinity, renk = d.sira;
    l.sort(function (a, b) { return AGIRLIK[b] - AGIRLIK[a]; });
    var gurultu = seviye === 2 ? 6 : 1;
    for (var i = 0; i < l.length; i++) {
      var c = R.kopya(d);
      R.oyna(c, l[i]);
      var v = c.sira === renk ? ara(c, derinlik - 1, -Infinity, Infinity, renk) : -ara(c, derinlik - 1, -Infinity, -(enDeger - gurultu), -renk);
      v += Math.random() * gurultu;
      if (v > enDeger) { enDeger = v; enIyi = l[i]; }
    }
    return enIyi;
  }

  kok.ReversiZeka = { sec: sec, degerlendir: degerlendir };
})(typeof self !== 'undefined' ? self : globalThis);
