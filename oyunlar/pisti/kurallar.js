/* Pişti kuralları: iki oyuncu, 52 kart. Tarayıcıda ve sunucuda ortak kullanılabilir. */
(function (kok) {
  'use strict';
  var Kart = kok.Kart || (typeof require !== 'undefined' ? require('../kart.js') : null);
  var SINEK2 = Kart.kod(Kart.SINEK, 0), KARO10 = Kart.kod(Kart.KARO, 8);
  var HEDEF = 101;

  function dagit(m) {
    for (var i = 0; i < 4; i++) for (var s = 0; s < 2; s++) m.eller[s].push(m.deste.pop());
  }

  // Yeni el: ortaya 4 kart (üstteki açık), her oyuncuya 4 kart
  function yeniEl(baslayan, rnd) {
    var d = Kart.karistir(Kart.deste(), rnd);
    var m = { deste: d, yer: [], eller: [[], []], aldi: [[], []], pisti: [[], []], sira: baslayan, sonAlan: -1, bitti: false, son: null, kapali: 3 };
    for (var i = 0; i < 4; i++) m.yer.push(d.pop());
    // Açık kart vale olmasın: desteden biriyle değiştirilir
    while (Kart.deger(m.yer[3]) === Kart.J) { var k = m.yer.pop(); d.unshift(k); m.yer.push(d.pop()); }
    dagit(m);
    return m;
  }

  function ust(m) { return m.yer.length ? m.yer[m.yer.length - 1] : null; }

  // Bu kart yerdekileri alır mı?
  function alirMi(m, kart) {
    var u = ust(m);
    if (u == null) return false;
    return Kart.deger(kart) === Kart.deger(u) || Kart.deger(kart) === Kart.J;
  }

  function oyna(m, s, kart) {
    if (m.bitti || m.sira !== s) return false;
    var i = m.eller[s].indexOf(kart);
    if (i < 0) return false;
    m.eller[s].splice(i, 1);
    var u = ust(m), olay = { oyuncu: s, kart: kart, aldi: false, pisti: 0 };
    if (alirMi(m, kart)) {
      if (m.yer.length === 1 && Kart.deger(kart) === Kart.deger(u)) {
        olay.pisti = Kart.deger(kart) === Kart.J ? 20 : 10;
        m.pisti[s].push(olay.pisti);
      }
      m.yer.push(kart);
      m.aldi[s] = m.aldi[s].concat(m.yer);
      olay.aldi = true; olay.sayi = m.yer.length;
      m.yer = []; m.kapali = 0; m.sonAlan = s;
    } else {
      m.yer.push(kart);
    }
    m.son = olay;
    m.sira = 1 - s;
    if (!m.eller[0].length && !m.eller[1].length) {
      if (m.deste.length) dagit(m);
      else bitir(m);
    }
    return olay;
  }

  function bitir(m) {
    if (m.yer.length && m.sonAlan >= 0) { m.aldi[m.sonAlan] = m.aldi[m.sonAlan].concat(m.yer); m.yer = []; }
    m.bitti = true;
    m.puan = [puanla(m, 0), puanla(m, 1)];
  }

  // Elin puan dökümü
  function puanla(m, s) {
    var p = { as: 0, vale: 0, sinek2: 0, karo10: 0, cogunluk: 0, pisti: 0, kart: m.aldi[s].length };
    m.aldi[s].forEach(function (k) {
      if (Kart.deger(k) === Kart.A) p.as++;
      if (Kart.deger(k) === Kart.J) p.vale++;
      if (k === SINEK2) p.sinek2 = 2;
      if (k === KARO10) p.karo10 = 3;
    });
    if (m.aldi[s].length > m.aldi[1 - s].length) p.cogunluk = 3;
    p.pisti = m.pisti[s].reduce(function (a, b) { return a + b; }, 0);
    p.toplam = p.as + p.vale + p.sinek2 + p.karo10 + p.cogunluk + p.pisti;
    return p;
  }

  var PistiKural = { HEDEF: HEDEF, SINEK2: SINEK2, KARO10: KARO10, yeniEl: yeniEl, oyna: oyna, ust: ust, alirMi: alirMi, puanla: puanla };
  kok.PistiKural = PistiKural;
  if (typeof module !== 'undefined' && module.exports) module.exports = PistiKural;
})(typeof self !== 'undefined' ? self : this);
