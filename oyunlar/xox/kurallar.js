/* XOX kuralları: N×N tahtada sırayla X ve O konur; K tanesini düz çizgide dizen kazanır. */
(function (kok) {
  'use strict';
  var BOYUT = { 3: 3, 5: 4, 7: 5 };

  function yeni(n) { var t = []; for (var i = 0; i < n * n; i++) t.push(0); return { n: n, k: BOYUT[n] || 3, t: t, sira: 1, kazanan: 0, cizgi: null, bitti: false, son: -1 }; }

  // Kazanan çizgisi (hücre dizisi) ya da null
  function cizgiBul(d) {
    var n = d.n, k = d.k, t = d.t, yon = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      var v = t[r * n + c]; if (!v) continue;
      for (var y = 0; y < 4; y++) {
        var dr = yon[y][0], dc = yon[y][1], hucre = [r * n + c], rr = r, cc = c;
        for (var i = 1; i < k; i++) { rr += dr; cc += dc; if (rr < 0 || rr >= n || cc < 0 || cc >= n || t[rr * n + cc] !== v) break; hucre.push(rr * n + cc); }
        if (hucre.length === k) return hucre;
      }
    }
    return null;
  }

  function oyna(d, i) {
    if (d.bitti || d.t[i] !== 0) return false;
    d.t[i] = d.sira; d.son = i;
    var c = cizgiBul(d);
    if (c) { d.kazanan = d.sira; d.cizgi = c; d.bitti = true; }
    else if (d.t.indexOf(0) < 0) d.bitti = true;
    else d.sira = 3 - d.sira;
    return true;
  }

  function kopya(d) { return { n: d.n, k: d.k, t: d.t.slice(), sira: d.sira, kazanan: d.kazanan, cizgi: d.cizgi, bitti: d.bitti, son: d.son }; }

  var XoxKural = { yeni: yeni, oyna: oyna, cizgiBul: cizgiBul, kopya: kopya };
  kok.XoxKural = XoxKural;
  if (typeof module !== 'undefined' && module.exports) module.exports = XoxKural;
})(typeof self !== 'undefined' ? self : this);
