/* Pis yedili bilgisayar oyuncuları */
(function (kok) {
  'use strict';
  var Kart = kok.Kart, K = kok.PisKural;

  function enCokRenk(el) {
    var say = [0, 0, 0, 0];
    el.forEach(function (k) { if (Kart.deger(k) !== Kart.J) say[Kart.renk(k)] += 1 + (Kart.deger(k) >= Kart.Q ? 0.3 : 0); });
    var en = 0; for (var i = 1; i < 4; i++) if (say[i] > say[en]) en = i;
    return en;
  }

  // Karar: { kart, renk } ya da null (çek / pas)
  function sec(m, s, seviye) {
    var yas = K.oynanabilir(m, s);
    if (!yas.length) return null;
    if (seviye <= 1) { var r = yas[Math.floor(Math.random() * yas.length)]; return { kart: r, renk: Math.floor(Math.random() * 4) }; }
    var el = m.eller[s], sonr = K.sonraki(m, s), sonrAz = m.eller[sonr].length <= 2;
    var vale = yas.filter(function (k) { return Kart.deger(k) === Kart.J; });
    var normal = yas.filter(function (k) { return Kart.deger(k) !== Kart.J; });
    var renk = enCokRenk(el.filter(function (k) { return vale.indexOf(k) < 0 || k !== vale[0]; }));
    if (!normal.length) return { kart: vale[0], renk: renk };
    var say = [0, 0, 0, 0]; el.forEach(function (k) { say[Kart.renk(k)]++; });
    var enIyi = null, enP = -Infinity;
    normal.forEach(function (k) {
      var d = Kart.deger(k), p = say[Kart.renk(k)] * 2 + K.cezaPuani(k) * 0.15;
      if (d === 5) p += sonrAz ? 8 : (seviye >= 3 ? -1 : 1);
      if (d === 6) p += sonrAz ? 6 : 0.5;
      if (d === 8 && seviye >= 3) p += m.eller[K.sonraki(m, s, -1)].length > m.eller[sonr].length ? 2 : -1;
      // Elde tek kalan rengi bitirmek yerine uzun renkte kalmak
      if (seviye >= 3 && Kart.renk(k) !== m.renk && say[Kart.renk(k)] >= 3) p += 2;
      if (p > enP) { enP = p; enIyi = k; }
    });
    // Zor: vale son çare; elde 2 kart kaldıysa valeyi bitirişe sakla
    return { kart: enIyi, renk: renk };
  }

  kok.PisZeka = { sec: sec, enCokRenk: enCokRenk };
})(typeof self !== 'undefined' ? self : this);
