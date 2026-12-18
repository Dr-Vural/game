/* Okey bilgisayar oyuncuları: hangi taşı çekeceğine ve atacağına karar verir */
(function (kok) {
  'use strict';
  var K = kok.OkeyKural;

  // Yakınlık puanı: pere girmeye aday taş çiftleri
  function yakinlik(el, okey) {
    var p = 0, e = el.map(function (k) { return K.etkin(k, okey); });
    for (var a = 0; a < e.length; a++) {
      if (e[a] < 0) { p += 6; continue; }
      for (var b = a + 1; b < e.length; b++) {
        if (e[b] < 0) continue;
        var ra = (e[a] / 13) | 0, rb = (e[b] / 13) | 0, na = e[a] % 13, nb = e[b] % 13;
        if (e[a] === e[b]) p += 1.2;
        else if (ra === rb) { var f = Math.abs(na - nb); if (f === 1 || f === 12) p += 2; else if (f === 2 || f === 11) p += 1; }
        else if (na === nb) p += 2;
      }
    }
    return p;
  }

  function cift(el, okey) {
    var say = {}, c = 0;
    el.forEach(function (k) { var e = K.etkin(k, okey); if (e >= 0) { say[e] = (say[e] || 0) + 1; if (say[e] === 2) c++; } });
    return c;
  }

  function puan(el, okey) {
    return K.enCokPer(el, okey) * 10 + yakinlik(el, okey) + Math.max(0, cift(el, okey) - 3) * 6;
  }

  // 15 taşlık elden atılacak taş: bitiren varsa onu, yoksa en iyi kalanı bırakan
  function atilacak(el, okey, seviye, tehlike) {
    var en = -1, enP = -Infinity, denendi = {};
    for (var i = 0; i < el.length; i++) {
      var k = el[i];
      if (denendi[k]) continue; denendi[k] = 1;
      var kalan = el.slice(0, i).concat(el.slice(i + 1));
      var bit = K.bitmis(kalan, okey);
      if (bit) return { i: i, bitti: bit };
      if (k === okey) continue; // okey atılmaz
      var p = seviye === 1 ? yakinlik(kalan, okey) + Math.random() * 4 : puan(kalan, okey);
      if (seviye >= 3 && tehlike && tehlike(k)) p -= 4;
      if (p > enP) { enP = p; en = i; }
    }
    if (en < 0) en = 0;
    return { i: en, bitti: '' };
  }

  // Soldakinin attığı taş alınmalı mı?
  function alsinMi(el, tas, okey, seviye) {
    if (tas == null) return false;
    var yeni = el.concat([tas]);
    var a = atilacak(yeni, okey, 2);
    if (a.bitti) return true;
    if (tas === okey) return true;
    if (seviye === 1) return yakinlik(yeni, okey) - yakinlik(el, okey) >= 4 && Math.random() < 0.6;
    var simdi = K.enCokPer(el, okey), sonra = K.enCokPer(yeni.slice(0, a.i).concat(yeni.slice(a.i + 1)), okey);
    return sonra > simdi;
  }

  kok.OkeyZeka = { atilacak: atilacak, alsinMi: alsinMi, puan: puan };
})(typeof self !== 'undefined' ? self : globalThis);
