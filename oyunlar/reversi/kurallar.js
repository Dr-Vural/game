/* Reversi kuralları: tarayıcıda ve sunucuda aynı dosya kullanılabilir.
   Tahta 64 kare (r*8+c). 1 siyah (ilk oynar), -1 beyaz, 0 boş. d.sira: 1 ya da -1. Hamle: kare no, pas: -1. */
(function (kok) {
  'use strict';

  var YON = [-9, -8, -7, -1, 1, 7, 8, 9];

  function baslangic() {
    var b = [];
    for (var i = 0; i < 64; i++) b.push(0);
    b[27] = -1; b[36] = -1; b[28] = 1; b[35] = 1;
    return { b: b, sira: 1, bitti: false, pas: 0, son: -1 };
  }

  function kopya(d) { return { b: d.b.slice(), sira: d.sira, bitti: d.bitti, pas: d.pas, son: d.son }; }

  // Bir yöndeki adım tahtadan taşıyor mu
  function gecerliAdim(k, y) {
    var c = k & 7;
    if ((y === -9 || y === -1 || y === 7) && c === 0) return false;
    if ((y === -7 || y === 1 || y === 9) && c === 7) return false;
    var n = k + y;
    return n >= 0 && n < 64;
  }

  function cevrilenler(b, k, renk) {
    if (b[k]) return [];
    var sonuc = [];
    for (var i = 0; i < 8; i++) {
      var y = YON[i], p = k, ara = [];
      while (gecerliAdim(p, y)) {
        p += y;
        if (b[p] === -renk) ara.push(p);
        else { if (b[p] === renk && ara.length) sonuc = sonuc.concat(ara); break; }
      }
    }
    return sonuc;
  }

  function hamleler(d, renk) {
    renk = renk || d.sira;
    var l = [];
    for (var k = 0; k < 64; k++) if (!d.b[k] && cevrilenler(d.b, k, renk).length) l.push(k);
    return l;
  }

  function say(d) {
    var s = 0, b = 0;
    for (var i = 0; i < 64; i++) { if (d.b[i] === 1) s++; else if (d.b[i] === -1) b++; }
    return { siyah: s, beyaz: b };
  }

  // Hamleyi uygular; çevrilen taşları döndürür. Sıradaki oyuncu hamle yapamıyorsa sıra geri döner (pas).
  function oyna(d, k) {
    var cev = cevrilenler(d.b, k, d.sira);
    if (!cev.length) return null;
    d.b[k] = d.sira;
    for (var i = 0; i < cev.length; i++) d.b[cev[i]] = d.sira;
    d.son = k;
    d.sira = -d.sira; d.pas = 0;
    if (!hamleler(d).length) {
      d.sira = -d.sira; d.pas = 1;
      if (!hamleler(d).length) d.bitti = true;
    }
    return cev;
  }

  kok.ReversiKural = { baslangic: baslangic, kopya: kopya, cevrilenler: cevrilenler, hamleler: hamleler, oyna: oyna, say: say };
})(typeof self !== 'undefined' ? self : globalThis);
