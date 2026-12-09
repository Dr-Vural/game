/* Kerpiç kuralları: düşen tuğla bulmacası. Tarayıcıda ve testte aynı dosya kullanılır.
   Tahta 10 sütun, 22 satır (üstteki 2 satır görünmez). g[y][x] = 0 boş, 1-7 tuğla rengi. */
(function (kok) {
  'use strict';

  var EN = 10, BOY = 22, GIZLI = 2;
  // Yedi biçim; her biri kare matris olarak verilir, renk numarası biçim numarasıdır
  var BICIM = [
    null,
    [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    [[2, 2], [2, 2]],
    [[0, 3, 0], [3, 3, 3], [0, 0, 0]],
    [[0, 4, 4], [4, 4, 0], [0, 0, 0]],
    [[5, 5, 0], [0, 5, 5], [0, 0, 0]],
    [[6, 0, 0], [6, 6, 6], [0, 0, 0]],
    [[0, 0, 7], [7, 7, 7], [0, 0, 0]]
  ];
  var SATIR_PUAN = [0, 100, 300, 500, 800];

  function bosTahta() {
    var g = [];
    for (var y = 0; y < BOY; y++) { var r = []; for (var x = 0; x < EN; x++) r.push(0); g.push(r); }
    return g;
  }

  function kopyaM(m) { return m.map(function (r) { return r.slice(); }); }

  // Saat yönünde (yon 1) ya da tersine (yon -1) döndürür
  function cevir(m, yon) {
    var n = m.length, s = [];
    for (var y = 0; y < n; y++) {
      s.push([]);
      for (var x = 0; x < n; x++) s[y].push(yon > 0 ? m[n - 1 - x][y] : m[x][n - 1 - y]);
    }
    return s;
  }

  function carpar(g, m, px, py) {
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m.length; x++) {
      if (!m[y][x]) continue;
      var gx = px + x, gy = py + y;
      if (gx < 0 || gx >= EN || gy >= BOY) return true;
      if (gy >= 0 && g[gy][gx]) return true;
    }
    return false;
  }

  // Yedili torba: her yedi tuğlada her biçim bir kez gelir
  function torbaDoldur(d) {
    var t = [1, 2, 3, 4, 5, 6, 7];
    for (var i = t.length - 1; i > 0; i--) { var j = Math.floor(d.rnd() * (i + 1)); var k = t[i]; t[i] = t[j]; t[j] = k; }
    d.siradaki = d.siradaki.concat(t);
  }

  function parcaVer(d) {
    if (d.siradaki.length < 8) torbaDoldur(d);
    var t = d.siradaki.shift(), m = kopyaM(BICIM[t]);
    d.parca = { t: t, m: m, x: Math.floor((EN - m.length) / 2), y: t === 1 ? 0 : 1 };
    if (carpar(d.g, d.parca.m, d.parca.x, d.parca.y)) { d.bitti = true; }
  }

  function baslangic(seviye, rnd) {
    var d = { g: bosTahta(), siradaki: [], parca: null, puan: 0, satir: 0, seviye: seviye || 1, ilkSeviye: seviye || 1, bitti: false, rnd: rnd || Math.random, sonSilinen: 0, zincir: -1 };
    parcaVer(d);
    return d;
  }

  function kay(d, dx) {
    var p = d.parca;
    if (d.bitti || carpar(d.g, p.m, p.x + dx, p.y)) return false;
    p.x += dx; return true;
  }

  // Duvara ya da tuğlaya değince yana ve yukarı kaydırarak döndürmeyi dener
  var ITMELER = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1], [-1, -1], [1, -1]];
  function dondur(d, yon) {
    if (d.bitti) return false;
    var p = d.parca;
    if (p.t === 2) return true;
    var m = cevir(p.m, yon);
    for (var i = 0; i < ITMELER.length; i++) {
      var x = p.x + ITMELER[i][0], y = p.y + ITMELER[i][1];
      if (!carpar(d.g, m, x, y)) { p.m = m; p.x = x; p.y = y; return true; }
    }
    return false;
  }

  function inebilir(d) { var p = d.parca; return !d.bitti && !carpar(d.g, p.m, p.x, p.y + 1); }

  function in1(d) {
    if (!inebilir(d)) return false;
    d.parca.y++; return true;
  }

  function golgeY(d) {
    var p = d.parca, y = p.y;
    while (!carpar(d.g, p.m, p.x, y + 1)) y++;
    return y;
  }

  // Parçayı yerleştirir, dolan satırları siler, puanı yazar, yenisini getirir
  function kilitle(d) {
    var p = d.parca, ustte = true;
    for (var y = 0; y < p.m.length; y++) for (var x = 0; x < p.m.length; x++) {
      if (!p.m[y][x]) continue;
      var gy = p.y + y;
      if (gy >= 0) d.g[gy][p.x + x] = p.t;
      if (gy >= GIZLI) ustte = false;
    }
    var silinen = [];
    for (var r = BOY - 1; r >= 0; r--) if (d.g[r].every(function (c) { return c > 0; })) silinen.push(r);
    if (silinen.length) {
      d.g = d.g.filter(function (_, i) { return silinen.indexOf(i) < 0; });
      while (d.g.length < BOY) { var bos = []; for (var k = 0; k < EN; k++) bos.push(0); d.g.unshift(bos); }
      d.zincir++;
      d.puan += SATIR_PUAN[silinen.length] * d.seviye + (d.zincir > 0 ? 50 * d.zincir * d.seviye : 0);
      d.satir += silinen.length;
      var yeniSev = d.ilkSeviye + Math.floor(d.satir / 10);
      if (yeniSev > d.seviye) d.seviye = yeniSev;
    } else d.zincir = -1;
    d.sonSilinen = silinen.length;
    d.silinenSatirlar = silinen;
    if (ustte) { d.bitti = true; return silinen.length; }
    parcaVer(d);
    return silinen.length;
  }

  function sertDus(d) {
    if (d.bitti) return 0;
    var y = golgeY(d), n = y - d.parca.y;
    d.parca.y = y; d.puan += 2 * n;
    return kilitle(d);
  }

  // Seviyeye göre bir satır inme süresi (ms)
  function hiz(seviye) { return Math.max(50, Math.round(800 * Math.pow(0.84, seviye - 1))); }

  kok.KerpicKural = {
    EN: EN, BOY: BOY, GIZLI: GIZLI, BICIM: BICIM, SATIR_PUAN: SATIR_PUAN,
    baslangic: baslangic, kay: kay, dondur: dondur, in1: in1, inebilir: inebilir, golgeY: golgeY,
    kilitle: kilitle, sertDus: sertDus, hiz: hiz, carpar: carpar, cevir: cevir
  };
})(typeof self !== 'undefined' ? self : globalThis);
