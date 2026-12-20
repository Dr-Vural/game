/* Pis yedili kuralları: 2-4 oyuncu. Tarayıcıda ve sunucuda ortak kullanılabilir.
   Özel kartlar: 7 sıradakine 3 kart çektirir (7 ile geçirilebilir, birikir), 8 sıradakini atlatır, 10 yönü çevirir, vale (J) her zaman atılır ve rengi seçtirir. */
(function (kok) {
  'use strict';
  var Kart = kok.Kart || (typeof require !== 'undefined' ? require('../kart.js') : null);
  var EL = 7, CEZA7 = 3, HEDEF = 101;

  function ozel(k) { var d = Kart.deger(k); return d === 5 || d === 6 || d === 8 || d === Kart.J; }

  function yeniEl(n, baslayan, rnd) {
    var d = Kart.karistir(Kart.deste(), rnd);
    var m = { n: n, eller: [], deste: d, yigin: [], renk: -1, yon: 1, sira: baslayan, ceza: 0, cekti: false, bitti: false, kazanan: -1, son: null };
    for (var s = 0; s < n; s++) m.eller.push([]);
    for (var i = 0; i < EL; i++) for (var t = 0; t < n; t++) m.eller[t].push(d.pop());
    // Açılış kartı özel olmasın
    var acik = d.pop();
    while (ozel(acik)) { d.unshift(acik); acik = d.pop(); }
    m.yigin.push(acik); m.renk = Kart.renk(acik);
    for (var u = 0; u < n; u++) m.eller[u] = Kart.sirala(m.eller[u]);
    return m;
  }

  function ust(m) { return m.yigin[m.yigin.length - 1]; }
  function sonraki(m, s, adim) { return ((s + m.yon * (adim || 1)) % m.n + m.n) % m.n; }

  function oynanabilir(m, s) {
    var u = ust(m);
    return m.eller[s].filter(function (k) {
      if (m.ceza > 0) return Kart.deger(k) === 5;
      if (Kart.deger(k) === Kart.J) return true;
      return Kart.renk(k) === m.renk || Kart.deger(k) === Kart.deger(u);
    });
  }

  function desteYenile(m) {
    if (m.deste.length) return;
    var u = m.yigin.pop();
    m.deste = Kart.karistir(m.yigin);
    m.yigin = [u];
  }
  function kartCek(m, s, adet) {
    var alinan = [];
    for (var i = 0; i < adet; i++) { desteYenile(m); if (!m.deste.length) break; var k = m.deste.pop(); m.eller[s].push(k); alinan.push(k); }
    return alinan;
  }

  // Kart at. J için renk (0-3) gerekir.
  function oyna(m, s, kart, renk) {
    if (m.bitti || m.sira !== s || oynanabilir(m, s).indexOf(kart) < 0) return false;
    var d = Kart.deger(kart);
    if (d === Kart.J && !(renk >= 0 && renk <= 3)) return false;
    m.eller[s].splice(m.eller[s].indexOf(kart), 1);
    m.yigin.push(kart);
    m.renk = d === Kart.J ? renk : Kart.renk(kart);
    m.cekti = false;
    var olay = { tur: 'at', oyuncu: s, kart: kart, renk: m.renk };
    if (!m.eller[s].length) {
      // Son kart 7 ise sıradaki yine çeker
      if (d === 5) kartCek(m, sonraki(m, s), m.ceza + CEZA7);
      m.bitti = true; m.kazanan = s; m.ceza = 0;
      m.puan = m.eller.map(function (el) { return el.reduce(function (a, k) { return a + cezaPuani(k); }, 0); });
      m.son = olay; return olay;
    }
    var adim = 1;
    if (d === 5) m.ceza += CEZA7;
    else if (d === 6) { adim = 2; olay.atlayan = sonraki(m, s); }
    else if (d === 8) { m.yon = -m.yon; if (m.n === 2) adim = 2; }
    m.sira = sonraki(m, s, adim);
    m.son = olay;
    return olay;
  }

  // Kart çek: ceza varsa cezayı çeker ve sıra geçer; yoksa bir kart çeker (sonra oynayabilir ya da pas)
  function cek(m, s) {
    if (m.bitti || m.sira !== s) return false;
    if (m.ceza > 0) {
      var n = m.ceza; var al = kartCek(m, s, n); m.ceza = 0; m.cekti = false;
      m.sira = sonraki(m, s);
      m.son = { tur: 'ceza', oyuncu: s, adet: al.length };
      return m.son;
    }
    if (m.cekti) return false;
    var a = kartCek(m, s, 1); m.cekti = true;
    m.son = { tur: 'cek', oyuncu: s, kart: a[0] };
    if (!a.length) return pas(m, s);
    return m.son;
  }

  function pas(m, s) {
    if (m.bitti || m.sira !== s || (!m.cekti && m.deste.length + m.yigin.length > 1)) return false;
    m.cekti = false; m.sira = sonraki(m, s);
    m.son = { tur: 'pas', oyuncu: s };
    return m.son;
  }

  function cezaPuani(k) {
    var d = Kart.deger(k);
    if (d === Kart.J) return 25;
    if (d === Kart.A) return 11;
    if (d >= Kart.Q) return 10;
    return d + 2;
  }

  var PisKural = { EL: EL, CEZA7: CEZA7, HEDEF: HEDEF, yeniEl: yeniEl, ust: ust, oynanabilir: oynanabilir, oyna: oyna, cek: cek, pas: pas, sonraki: sonraki, cezaPuani: cezaPuani };
  kok.PisKural = PisKural;
  if (typeof module !== 'undefined' && module.exports) module.exports = PisKural;
})(typeof self !== 'undefined' ? self : this);
