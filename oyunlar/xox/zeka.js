/* XOX bilgisayar oyuncusu: küçük tahtada tam arama, büyükte sınırlı derinlikli arama */
(function (kok) {
  'use strict';
  var K = kok.XoxKural;

  // Pencere değerlendirmesi: her k uzunluklu çizgide yalnız bir oyuncunun taşları varsa puan
  function degerlendir(d, ben) {
    var n = d.n, k = d.k, t = d.t, p = 0, yon = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) for (var y = 0; y < 4; y++) {
      var er = r + yon[y][0] * (k - 1), ec = c + yon[y][1] * (k - 1);
      if (er < 0 || er >= n || ec < 0 || ec >= n) continue;
      var a = 0, b = 0;
      for (var i = 0; i < k; i++) { var v = t[(r + yon[y][0] * i) * n + c + yon[y][1] * i]; if (v === ben) a++; else if (v) b++; }
      if (a && !b) p += Math.pow(10, a); else if (b && !a) p -= Math.pow(10, b) * 1.2;
    }
    return p;
  }

  function adaylar(d) {
    var n = d.n, l = [];
    for (var i = 0; i < n * n; i++) if (!d.t[i]) {
      if (n <= 3) { l.push(i); continue; }
      var r = (i / n) | 0, c = i % n, yakin = false;
      for (var dr = -1; dr <= 1 && !yakin; dr++) for (var dc = -1; dc <= 1; dc++) {
        var rr = r + dr, cc = c + dc;
        if (rr >= 0 && rr < n && cc >= 0 && cc < n && d.t[rr * n + cc]) { yakin = true; break; }
      }
      if (yakin) l.push(i);
    }
    if (!l.length) l.push(((n / 2) | 0) * n + ((n / 2) | 0));
    return l;
  }

  function ara(d, derinlik, a, b, ben) {
    if (d.bitti) return d.kazanan === ben ? 100000 + derinlik : d.kazanan ? -100000 - derinlik : 0;
    if (derinlik === 0) return degerlendir(d, ben);
    var benim = d.sira === ben, l = adaylar(d);
    var en = benim ? -Infinity : Infinity;
    for (var i = 0; i < l.length; i++) {
      var c = K.kopya(d); K.oyna(c, l[i]);
      var v = ara(c, derinlik - 1, a, b, ben);
      if (benim) { if (v > en) en = v; if (en > a) a = en; } else { if (v < en) en = v; if (en < b) b = en; }
      if (b <= a) break;
    }
    return en;
  }

  function hamle(d, seviye) {
    var l = adaylar(d), ben = d.sira;
    if (seviye <= 1 && Math.random() < 0.6) return l[Math.floor(Math.random() * l.length)];
    var derin = d.n <= 3 ? 9 : seviye >= 3 ? 3 : 2;
    if (seviye === 2 && d.n <= 3) derin = 2;
    var en = -Infinity, enler = [];
    l.forEach(function (i) {
      var c = K.kopya(d); K.oyna(c, i);
      var v = ara(c, derin - 1, -Infinity, Infinity, ben);
      if (v > en) { en = v; enler = [i]; } else if (v === en) enler.push(i);
    });
    return enler[Math.floor(Math.random() * enler.length)];
  }

  kok.XoxZeka = { hamle: hamle };
})(typeof self !== 'undefined' ? self : this);
