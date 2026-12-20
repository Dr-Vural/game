/* Batak bilgisayar oyuncuları: ihale, koz seçimi ve kart oynama */
(function (kok) {
  'use strict';
  var Kart = kok.Kart, K = kok.BatakKural;

  function renkler(el) { var r = [[], [], [], []]; el.forEach(function (k) { r[Kart.renk(k)].push(Kart.deger(k)); }); return r; }

  // Bir rengin koz olarak gücü
  function kozGucu(degerler) {
    var p = degerler.length * 1.2;
    degerler.forEach(function (d) { if (d >= 9) p += (d - 8) * 0.4; });
    return p;
  }
  function enIyiKoz(el) {
    var r = renkler(el), en = 0, enP = -1;
    for (var i = 0; i < 4; i++) { var p = kozGucu(r[i]); if (p > enP) { enP = p; en = i; } }
    return en;
  }

  // Elin alabileceği tahmini levye sayısı
  function tahmin(el) {
    var r = renkler(el), koz = enIyiKoz(el), t = 0;
    for (var i = 0; i < 4; i++) {
      var d = r[i], n = d.length, has = function (v) { return d.indexOf(v) >= 0; };
      if (has(Kart.A)) t += 1;
      if (has(Kart.K) && n >= 2) t += has(Kart.A) ? 0.9 : 0.6;
      if (has(Kart.Q) && n >= 3) t += 0.35;
      if (i === koz) { t += Math.max(0, n - 3) * 0.9; if (has(Kart.J) && n >= 4) t += 0.3; }
      else if (n <= 1 && r[koz].length >= 4) t += (2 - n) * 0.5;
    }
    return t;
  }

  function teklifSec(m, s, seviye) {
    var t = tahmin(m.eller[s]) + (seviye <= 1 ? (Math.random() * 2 - 1) : seviye === 2 ? (Math.random() - 0.5) * 0.6 : 0);
    var n = Math.floor(t);
    n = Math.min(13, n);
    if (n >= K.EN_AZ && n > m.enYuksek) return Math.min(13, Math.max(K.EN_AZ, m.enYuksek + 1, Math.min(n, Math.max(K.EN_AZ, m.enYuksek + 1) + (Math.random() < 0.3 ? 1 : 0))));
    return 0;
  }

  function kozSecimi(m, s) { return enIyiKoz(m.eller[s]); }

  // Rengin oyunda kalan en büyük kartı bende mi?
  function ustKart(m, k, el) {
    var r = Kart.renk(k);
    for (var d = 12; d > Kart.deger(k); d--) {
      var c = Kart.kod(r, d);
      if (m.oynanan.indexOf(c) < 0 && el.indexOf(c) < 0) return false;
    }
    return true;
  }

  function kartSec(m, s, seviye) {
    var yas = K.yasal(m, s), el = m.eller[s];
    if (yas.length === 1) return yas[0];
    if (seviye <= 1) return yas[Math.floor(Math.random() * yas.length)];
    var dusuk = function (a) { return a.slice().sort(function (x, y) { var kx = Kart.renk(x) === m.koz ? 20 : 0, ky = Kart.renk(y) === m.koz ? 20 : 0; return (Kart.deger(x) + kx) - (Kart.deger(y) + ky); })[0]; };
    if (!m.masa.length) {
      // Önden: elimde ustası olan kart varsa onu, alıcıysam kozları çek
      if (s === m.alici && m.kozAcik) {
        var kozlarim = yas.filter(function (k) { return Kart.renk(k) === m.koz; });
        var ustKoz = kozlarim.filter(function (k) { return ustKart(m, k, el); });
        if (ustKoz.length) return ustKoz[ustKoz.length - 1];
      }
      var ustler = yas.filter(function (k) { return Kart.renk(k) !== m.koz && ustKart(m, k, el); });
      if (ustler.length && seviye >= 2) return ustler[0];
      // En uzun koz dışı rengin küçüğü
      var r = renkler(yas), enR = -1, enN = 0;
      for (var i = 0; i < 4; i++) if (i !== m.koz && r[i].length > enN) { enN = r[i].length; enR = i; }
      if (enR >= 0) return dusuk(yas.filter(function (k) { return Kart.renk(k) === enR; }));
      return dusuk(yas);
    }
    // Takip: kazanabiliyorsam en ucuz kazanan kartı, yoksa en küçük kartı
    var kazananlar = yas.filter(function (k) { return K.kazanan(m.masa.concat([{ s: s, k: k }]), m.koz).s === s; });
    var sonuncu = m.masa.length === 3;
    if (kazananlar.length) {
      kazananlar.sort(function (a, b) { return (Kart.renk(a) === m.koz ? 20 : 0) + Kart.deger(a) - ((Kart.renk(b) === m.koz ? 20 : 0) + Kart.deger(b)); });
      if (sonuncu || seviye < 3) return kazananlar[0];
      // Zor: arkadan gelenler geçebilecekse ve kazanmak pahalıysa küçük kartı sakla
      var ucuz = kazananlar[0];
      if (!ustKart(m, ucuz, el) && Kart.renk(ucuz) !== m.koz && Kart.deger(ucuz) >= Kart.Q) {
        var kaybeden = yas.filter(function (k) { return kazananlar.indexOf(k) < 0; });
        if (kaybeden.length && s !== m.alici) return dusuk(kaybeden);
      }
      return ucuz;
    }
    return dusuk(yas);
  }

  kok.BatakZeka = { teklifSec: teklifSec, kozSecimi: kozSecimi, kartSec: kartSec, tahmin: tahmin };
})(typeof self !== 'undefined' ? self : this);
