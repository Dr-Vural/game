/* Go kuralları (Çin usulü alan sayımı, konumsal süper-ko). Tahta N*N, 0 boş, 1 siyah, 2 beyaz.
   Hamle: kesişim no (r*N+c) ya da -1 (pas). Tarayıcıda ve sunucuda aynı dosya kullanılabilir. */
(function (kok) {
  'use strict';

  function komsular(N, p) {
    var r = (p / N) | 0, c = p % N, k = [];
    if (r > 0) k.push(p - N);
    if (r < N - 1) k.push(p + N);
    if (c > 0) k.push(p - 1);
    if (c < N - 1) k.push(p + 1);
    return k;
  }

  // p'deki taşın grubu ve özgürlükleri
  function grup(b, N, p) {
    var renk = b[p], g = [p], gor = {}, ozg = {}, oz = 0;
    gor[p] = 1;
    for (var i = 0; i < g.length; i++) {
      var k = komsular(N, g[i]);
      for (var j = 0; j < k.length; j++) {
        var q = k[j];
        if (b[q] === renk && !gor[q]) { gor[q] = 1; g.push(q); }
        else if (!b[q] && !ozg[q]) { ozg[q] = 1; oz++; }
      }
    }
    return { taslar: g, ozgurluk: oz };
  }

  function anahtar(b) { return b.join(''); }

  function baslangic(N, komi) {
    var b = [];
    for (var i = 0; i < N * N; i++) b.push(0);
    return { N: N, b: b, sira: 1, komi: komi == null ? 7.5 : komi, esir: [0, 0, 0], pas: 0, bitti: false, son: -2, hamleSay: 0, gorulen: [anahtar(b)], neden: '' };
  }

  function kopya(d) {
    return { N: d.N, b: d.b.slice(), sira: d.sira, komi: d.komi, esir: d.esir.slice(), pas: d.pas, bitti: d.bitti, son: d.son, hamleSay: d.hamleSay, gorulen: d.gorulen.slice(), neden: d.neden, teslim: d.teslim };
  }

  // Hamleyi dener; geçersizse null, geçerliyse yeni tahta ve alınan taşlar
  function dene(d, p) {
    if (p < 0 || p >= d.N * d.N || d.b[p]) return null;
    var b = d.b.slice(), N = d.N, renk = d.sira, rakip = 3 - renk, alinan = [];
    b[p] = renk;
    var k = komsular(N, p);
    for (var i = 0; i < k.length; i++) {
      if (b[k[i]] === rakip) {
        var g = grup(b, N, k[i]);
        if (!g.ozgurluk) for (var j = 0; j < g.taslar.length; j++) { b[g.taslar[j]] = 0; alinan.push(g.taslar[j]); }
      }
    }
    if (!grup(b, N, p).ozgurluk) return null; // intihar yasak
    if (d.gorulen.indexOf(anahtar(b)) >= 0) return null; // ko
    return { b: b, alinan: alinan };
  }

  function yasal(d, p) { return p === -1 || !!dene(d, p); }

  function oyna(d, p) {
    if (d.bitti) return null;
    if (p === -1) {
      d.pas++; d.son = -1; d.sira = 3 - d.sira; d.hamleSay++;
      if (d.pas >= 2) { d.bitti = true; d.neden = 'pas'; }
      return [];
    }
    var s = dene(d, p);
    if (!s) return null;
    d.b = s.b; d.esir[d.sira] += s.alinan.length; d.pas = 0; d.son = p; d.sira = 3 - d.sira; d.hamleSay++;
    d.gorulen.push(anahtar(d.b));
    return s.alinan;
  }

  // Alan sayımı; olu: ölü sayılan taşların kümesi { p: 1 }
  function say(d, olu) {
    olu = olu || {};
    var N = d.N, b = d.b.slice(), i;
    for (i = 0; i < b.length; i++) if (olu[i]) b[i] = 0;
    var sahip = [], puan = [0, 0, 0], gor = {};
    for (i = 0; i < b.length; i++) sahip.push(b[i]);
    for (i = 0; i < b.length; i++) {
      if (b[i]) { puan[b[i]]++; continue; }
      if (gor[i]) continue;
      // Boş bölgeyi bul, hangi renklere değdiğine bak
      var bolge = [i], deg = 0;
      gor[i] = 1;
      for (var j = 0; j < bolge.length; j++) {
        var k = komsular(N, bolge[j]);
        for (var m = 0; m < k.length; m++) {
          var q = k[m];
          if (!b[q] && !gor[q]) { gor[q] = 1; bolge.push(q); }
          else if (b[q]) deg |= b[q];
        }
      }
      if (deg === 1 || deg === 2) for (var n = 0; n < bolge.length; n++) { puan[deg]++; sahip[bolge[n]] = deg; }
    }
    return { siyah: puan[1], beyaz: puan[2] + d.komi, sahip: sahip };
  }

  kok.GoKural = { baslangic: baslangic, kopya: kopya, komsular: komsular, grup: grup, dene: dene, yasal: yasal, oyna: oyna, say: say };
})(typeof self !== 'undefined' ? self : globalThis);
