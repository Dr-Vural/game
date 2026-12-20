/* Okey kuralları. Taş kodu: renk*13 + (sayı-1), 0-51; sahte okey 52.
   Renkler: 0 kırmızı, 1 sarı, 2 mavi, 3 siyah. Her taştan iki tane, toplam 106 taş. */
(function (kok) {
  'use strict';

  var SAHTE = 52;

  function karistir(a, rnd) {
    rnd = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function okeyOf(gosterge) { var r = (gosterge / 13) | 0, n = gosterge % 13; return r * 13 + (n + 1) % 13; }

  // Yeni el: baslayan 15, diğerleri 14 taş alır
  function yeniEl(baslayan, rnd) {
    var t = [];
    for (var k = 0; k < 2; k++) { for (var i = 0; i < 52; i++) t.push(i); t.push(SAHTE); }
    karistir(t, rnd);
    var gi = 0; while (t[gi] === SAHTE) gi++;
    var gosterge = t.splice(gi, 1)[0];
    var eller = [[], [], [], []];
    for (var s = 0; s < 4; s++) { var n = s === baslayan ? 15 : 14; eller[s] = t.splice(0, n); }
    return { eller: eller, deste: t, gosterge: gosterge, okey: okeyOf(gosterge), atilan: [[], [], [], []], sira: baslayan, cekti: true, bitti: false, kazanan: -1, puan: 0, tur: '' };
  }

  // Taşı per hesabı için çevir: -1 joker (okey), sahte okey okeyin yerine geçer
  function etkin(kod, okey) { return kod === okey ? -1 : kod === SAHTE ? okey : kod; }

  function sayac(el, okey) {
    var c = []; for (var i = 0; i < 52; i++) c.push(0);
    var j = 0;
    for (var k = 0; k < el.length; k++) { var e = etkin(el[k], okey); if (e < 0) j++; else c[e]++; }
    return { c: c, j: j };
  }

  /* Kaplama araması: en çok kaç taş pere girer. tam=true ise bütün taşların pere girmesi aranır.
     Her adımda en küçük kodlu taş ele alınır: ya bir pere girer ya da (tam değilse) dışarıda kalır. */
  function kapla(c, j, tam) {
    var en = 0, i0 = 0;
    function ilk() { for (var i = 0; i < 52; i++) if (c[i]) return i; return -1; }
    function rek(j, sayi) {
      var i = ilk();
      if (i < 0) { var top = sayi + (sayi > 0 ? j : 0); if (top > en) en = top; return tam; }
      var r = (i / 13) | 0, n = i % 13 + 1, o, k;
      c[i]--;
      // Grup: aynı sayı, farklı renkler (küçük renkler zaten bitti)
      var ortak = [];
      for (o = r + 1; o < 4; o++) if (c[o * 13 + n - 1]) ortak.push(o * 13 + n - 1);
      for (var m = 0; m < (1 << ortak.length); m++) {
        var sec = [];
        for (k = 0; k < ortak.length; k++) if (m & (1 << k)) sec.push(ortak[k]);
        var gercek = 1 + sec.length;
        for (var jk = Math.max(0, 3 - gercek); jk <= Math.min(j, 4 - gercek); jk++) {
          sec.forEach(function (x) { c[x]--; });
          var ok = rek(j - jk, sayi + gercek + jk);
          sec.forEach(function (x) { c[x]++; });
          if (ok) { c[i]++; return true; }
        }
      }
      // Seri: aynı renk, n en küçük gerçek taş. Önüne joker konabilir.
      for (var once = 0; once <= j && n - once >= 1; once++) {
        if (seri(i, r, n, j - once, once + 1, n + 1, [], sayi)) { c[i]++; return true; }
      }
      // 1 taşı 13'ten sonra (12-13-1) kullanılabilir
      if (n === 1) {
        if (seriGeri(r, j, 1, 13, [], sayi)) { c[i]++; return true; }
      }
      // Dışarıda bırak
      if (!tam && rek(j, sayi)) { c[i]++; return true; }
      c[i]++;
      return false;
    }
    // İleri doğru seri uzatma
    function seri(i, r, n, j, uzun, p, kullan, sayi) {
      if (p > 14) return false;
      var kod = p === 14 ? r * 13 : r * 13 + p - 1, sonuc = false;
      if (c[kod] && !(p === 14 && false)) {
        c[kod]--; kullan.push(kod);
        if (uzun + 1 >= 3 && rek(j, sayi + uzun + 1)) sonuc = true;
        else if (seri(i, r, n, j, uzun + 1, p + 1, kullan, sayi)) sonuc = true;
        kullan.pop(); c[kod]++;
        if (sonuc) return true;
      }
      if (j > 0) {
        if (uzun + 1 >= 3 && rek(j - 1, sayi + uzun + 1)) return true;
        if (seri(i, r, n, j - 1, uzun + 1, p + 1, kullan, sayi)) return true;
      }
      return false;
    }
    // 1'i 14 olarak kullanan seri: 13, 12, ... geriye
    function seriGeri(r, j, uzun, p, kullan, sayi) {
      if (p < 2) return false;
      var kod = r * 13 + p - 1;
      if (c[kod]) {
        c[kod]--;
        var ok = (uzun + 1 >= 3 && rek(j, sayi + uzun + 1)) || seriGeri(r, j, uzun + 1, p - 1, kullan, sayi);
        c[kod]++;
        if (ok) return true;
      }
      if (j > 0) {
        if ((uzun + 1 >= 3 && rek(j - 1, sayi + uzun + 1)) || seriGeri(r, j - 1, uzun + 1, p - 1, kullan, sayi)) return true;
      }
      return false;
    }
    var ok = rek(j, 0);
    return tam ? ok : en;
  }

  function ciftMi(el, okey) {
    if (el.length !== 14) return false;
    var s = sayac(el, okey), tek = 0;
    for (var i = 0; i < 52; i++) tek += s.c[i] % 2;
    return tek <= s.j;
  }

  // 14 taşlık el bitmiş mi: 'seri', 'cift' ya da ''
  function bitmis(el, okey) {
    if (el.length !== 14) return '';
    var s = sayac(el, okey);
    if (kapla(s.c, s.j, true)) return 'seri';
    if (ciftMi(el, okey)) return 'cift';
    return '';
  }

  function enCokPer(el, okey) { var s = sayac(el, okey); return kapla(s.c, s.j, false); }

  kok.OkeyKural = { SAHTE: SAHTE, yeniEl: yeniEl, okeyOf: okeyOf, etkin: etkin, bitmis: bitmis, enCokPer: enCokPer, karistir: karistir };
})(typeof self !== 'undefined' ? self : globalThis);
