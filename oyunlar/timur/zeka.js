/* Timur satrancı bilgisayar rakibi: alfa-beta, alma araması ve basit konum değerlendirmesi */
(function (kok) {
  'use strict';
  var T = kok.TimurKural, E = T.E, S = T.S, A = T.A;

  var DEGER = [0, 100, 160, 280, 180, 300, 520, 330, 620, 170, 170, 0];

  function degerlendir(b, renk) {
    var p = 0;
    for (var k = 0; k < A; k++) {
      var x = b[k];
      if (!x) continue;
      var tur = x > 0 ? x : -x, s = x > 0 ? 1 : -1, r = (k / E) | 0, c = k % E;
      var v = DEGER[tur];
      // Merkeze yakınlık ve piyon ilerleyişi
      var merkez = 5 - Math.abs(c - 5) + 4.5 - Math.abs(r - 4.5);
      if (tur !== 11) v += merkez * (tur === 1 ? 1 : 2);
      if (tur === 1) v += (s > 0 ? (7 - r) : (r - 2)) * 6;
      if (tur === 11) v += (s > 0 ? (r >= 8 ? 15 : 0) : (r <= 1 ? 15 : 0));
      p += s * v;
    }
    return p * renk;
  }

  function sirala(b, l) {
    l.forEach(function (h) { var y = b[h.t]; h.p = y ? DEGER[Math.abs(y)] * 10 - DEGER[Math.abs(b[h.f])] : 0; });
    l.sort(function (a, c) { return c.p - a.p; });
    return l;
  }

  var dugum = 0, sinir = 0;

  function sakin(d, alfa, beta, derin) {
    if (T.yalniz(d.b, d.sira) && !T.yalniz(d.b, -d.sira)) return -90000;
    var dur = degerlendir(d.b, d.sira);
    if (dur >= beta || derin > 4) return dur;
    if (dur > alfa) alfa = dur;
    var l = sirala(d.b, T.hamleler(d, true));
    for (var i = 0; i < l.length; i++) {
      var c = { b: d.b.slice(), sira: -d.sira };
      T.uygula(c.b, l[i]);
      var v = -sakin(c, -beta, -alfa, derin + 1);
      if (v >= beta) return v;
      if (v > alfa) alfa = v;
    }
    return alfa;
  }

  function ara(d, derinlik, alfa, beta) {
    dugum++;
    // Kendi şahı yalnız kalan taraf kaybetmiştir
    if (T.yalniz(d.b, d.sira) && !T.yalniz(d.b, -d.sira)) return -90000 - derinlik;
    if (derinlik === 0) return sakin(d, alfa, beta, 0);
    var l = T.hamleler(d);
    if (!l.length) return -100000 - derinlik; // mat ya da pat: hamle yapamayan kaybeder
    sirala(d.b, l);
    for (var i = 0; i < l.length; i++) {
      var c = { b: d.b.slice(), sira: -d.sira };
      T.uygula(c.b, l[i]);
      var v = -ara(c, derinlik - 1, -beta, -alfa);
      if (v >= beta) return v;
      if (v > alfa) alfa = v;
      if (dugum > sinir) break;
    }
    return alfa;
  }

  function sec(d, seviye) {
    var l = T.hamleler(d);
    if (!l.length) return null;
    var derinlik = { 1: 1, 2: 2, 3: 3 }[seviye] || 2;
    sinir = { 1: 4000, 2: 60000, 3: 400000 }[seviye] || 60000;
    dugum = 0;
    sirala(d.b, l);
    var en = l[0], enV = -Infinity, gurultu = seviye === 1 ? 60 : 8;
    for (var i = 0; i < l.length; i++) {
      var c = { b: d.b.slice(), sira: -d.sira };
      T.uygula(c.b, l[i]);
      // Pencere gürültü payı kadar geniş tutulur; dar pencere yalnız sınır değeri döndürür
      var v = -ara(c, derinlik - 1, -Infinity, -(enV - gurultu)) + Math.random() * gurultu;
      // Tekrara giden hamle beraberliğe yaklaştırır: öndeyken kaçın, gerideyken iste
      if (d.gecmis && d.gecmis.indexOf(c.b.join(',')) >= 0) v = -1;
      if (v > enV) { enV = v; en = l[i]; }
    }
    return en;
  }

  kok.TimurZeka = { sec: sec, degerlendir: degerlendir };
})(typeof self !== 'undefined' ? self : globalThis);
