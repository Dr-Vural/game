/* Sudoku: bulmaca üretimi ve çözümü. Izgara 81 hücre, 0 boş. */
(function (kok) {
  'use strict';

  var SATIR = [], SUTUN = [], KUTU = [];
  for (var i = 0; i < 81; i++) {
    SATIR.push((i / 9) | 0); SUTUN.push(i % 9);
    KUTU.push(((i / 27) | 0) * 3 + (((i % 9) / 3) | 0));
  }
  // Her hücrenin 20 komşusu (aynı satır, sütun ya da kutu)
  var KOMSU = [];
  for (var h = 0; h < 81; h++) {
    var k = [];
    for (var j = 0; j < 81; j++) if (j !== h && (SATIR[j] === SATIR[h] || SUTUN[j] === SUTUN[h] || KUTU[j] === KUTU[h])) k.push(j);
    KOMSU.push(k);
  }

  function karistir(a, rnd) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function bitSay(x) { var n = 0; while (x) { x &= x - 1; n++; } return n; }

  // Bit maskeli geri izleme; sinir'e ulaşınca durur. Çözüm sayısını döndürür, ilk çözümü cozum'e yazar.
  function coz(g, sinir, rnd, cozum) {
    var a = g.slice(), sat = [0, 0, 0, 0, 0, 0, 0, 0, 0], sut = sat.slice(), kut = sat.slice();
    for (var i = 0; i < 81; i++) if (a[i]) {
      var b = 1 << a[i];
      if ((sat[SATIR[i]] | sut[SUTUN[i]] | kut[KUTU[i]]) & b) return 0;
      sat[SATIR[i]] |= b; sut[SUTUN[i]] |= b; kut[KUTU[i]] |= b;
    }
    var say = 0;
    function adim() {
      var en = -1, enAday = 0, enSay = 10;
      for (var i = 0; i < 81; i++) if (!a[i]) {
        var ad = ~(sat[SATIR[i]] | sut[SUTUN[i]] | kut[KUTU[i]]) & 0x3fe, n = bitSay(ad);
        if (n < enSay) { enSay = n; en = i; enAday = ad; if (n <= 1) break; }
      }
      if (en < 0) { say++; if (cozum && say === 1) for (var c = 0; c < 81; c++) cozum[c] = a[c]; return say >= sinir; }
      if (!enAday) return false;
      var rakamlar = [];
      for (var r = 1; r <= 9; r++) if (enAday & (1 << r)) rakamlar.push(r);
      if (rnd) karistir(rakamlar, rnd);
      for (var x = 0; x < rakamlar.length; x++) {
        var bb = 1 << rakamlar[x];
        a[en] = rakamlar[x]; sat[SATIR[en]] |= bb; sut[SUTUN[en]] |= bb; kut[KUTU[en]] |= bb;
        if (adim()) return true;
        sat[SATIR[en]] &= ~bb; sut[SUTUN[en]] &= ~bb; kut[KUTU[en]] &= ~bb;
      }
      a[en] = 0;
      return false;
    }
    adim();
    return say;
  }

  // Seviyeye göre hedef ipucu sayısı
  var HEDEF = { 1: 40, 2: 33, 3: 28, 4: 24 };

  function uret(seviye, rnd) {
    rnd = rnd || Math.random;
    var dolu = [];
    for (var i = 0; i < 81; i++) dolu.push(0);
    var cozum = dolu.slice();
    coz(dolu, 1, rnd, cozum);
    var g = cozum.slice(), hedef = HEDEF[seviye] || 33, kalan = 81;
    // Simetrik çiftler hâlinde silinir: bulmaca göze düzgün görünür
    var sira = [];
    for (var h = 0; h <= 40; h++) sira.push(h);
    karistir(sira, rnd);
    for (var s = 0; s < sira.length && kalan > hedef; s++) {
      var p = sira[s], q = 80 - p, eskiP = g[p], eskiQ = g[q];
      g[p] = 0; g[q] = 0;
      if (coz(g, 2, null, null) !== 1) { g[p] = eskiP; g[q] = eskiQ; }
      else kalan -= (p === q ? 1 : 2);
    }
    // Hedefe ulaşılmadıysa tek tek hücre silmeyi dene
    if (kalan > hedef) {
      var tek = [];
      for (var t = 0; t < 81; t++) if (g[t]) tek.push(t);
      karistir(tek, rnd);
      for (var u = 0; u < tek.length && kalan > hedef; u++) {
        var e = g[tek[u]];
        g[tek[u]] = 0;
        if (coz(g, 2, null, null) !== 1) g[tek[u]] = e; else kalan--;
      }
    }
    return { bulmaca: g, cozum: cozum };
  }

  function catismalar(g) {
    var c = {};
    for (var i = 0; i < 81; i++) if (g[i]) {
      var k = KOMSU[i];
      for (var j = 0; j < k.length; j++) if (g[k[j]] === g[i]) { c[i] = true; c[k[j]] = true; }
    }
    return c;
  }

  kok.SudokuKural = { uret: uret, coz: coz, catismalar: catismalar, KOMSU: KOMSU, SATIR: SATIR, SUTUN: SUTUN, KUTU: KUTU };
})(typeof self !== 'undefined' ? self : globalThis);
