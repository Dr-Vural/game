/* İhaleli batak kuralları: dört oyuncu, herkes kendi adına. Tarayıcıda ve sunucuda ortak kullanılabilir. */
(function (kok) {
  'use strict';
  var Kart = kok.Kart || (typeof require !== 'undefined' ? require('../kart.js') : null);
  var EN_AZ = 5, EL_SAYISI = 10;

  // Yeni el: dağıtan (dagitan) son konuşur; ihaleye onun solundaki başlar
  function yeniEl(dagitan, rnd) {
    var d = Kart.karistir(Kart.deste(), rnd);
    var m = { eller: [[], [], [], []], dagitan: dagitan, asama: 'ihale', ihaleSira: (dagitan + 1) % 4, konusan: 0,
      teklifler: [null, null, null, null], enYuksek: 0, alici: -1, koz: -1, kozAcik: false,
      masa: [], sira: -1, aldi: [0, 0, 0, 0], sonLevye: null, bitti: false, oynanan: [] };
    for (var i = 0; i < 52; i++) m.eller[i % 4].push(d[i]);
    for (var s = 0; s < 4; s++) m.eller[s] = Kart.sirala(m.eller[s]);
    return m;
  }

  // İhale: sayı (EN_AZ..13, en yüksekten büyük) ya da 0 = pas
  function teklif(m, s, n) {
    if (m.asama !== 'ihale' || m.ihaleSira !== s) return false;
    if (n && (n < EN_AZ || n > 13 || n <= m.enYuksek)) return false;
    m.teklifler[s] = n || 0;
    if (n) { m.enYuksek = n; m.alici = s; }
    m.konusan++;
    if (m.konusan >= 4) {
      if (m.alici < 0) { m.alici = m.dagitan; m.enYuksek = 4; m.teklifler[m.dagitan] = 4; m.zorunlu = true; }
      m.asama = 'koz';
      m.ihaleSira = -1;
    } else m.ihaleSira = (s + 1) % 4;
    return true;
  }

  function kozSec(m, s, renk) {
    if (m.asama !== 'koz' || m.alici !== s || renk < 0 || renk > 3) return false;
    m.koz = renk; m.asama = 'oyun'; m.sira = s;
    m.eller.forEach(function (el, i) { m.eller[i] = Kart.sirala(el, [renk].concat([0, 1, 3, 2].filter(function (r) { return r !== renk; }))); });
    return true;
  }

  // Bu levyede kazanan kart (masa: [{s, k}])
  function kazanan(masa, koz) {
    var ilk = Kart.renk(masa[0].k), en = masa[0];
    for (var i = 1; i < masa.length; i++) {
      var c = masa[i], rc = Kart.renk(c.k), re = Kart.renk(en.k);
      if (rc === re && Kart.deger(c.k) > Kart.deger(en.k)) en = c;
      else if (rc === koz && re !== koz) en = c;
    }
    return en;
  }

  // Oynanabilir kartlar: renge uymak, yükseltmek, renk yoksa koz çakmak ve kozu yükseltmek zorunlu
  function yasal(m, s) {
    var el = m.eller[s];
    if (!m.masa.length) {
      if (!m.kozAcik) { var kozsuz = el.filter(function (k) { return Kart.renk(k) !== m.koz; }); if (kozsuz.length) return kozsuz; }
      return el.slice();
    }
    var ilk = Kart.renk(m.masa[0].k), en = kazanan(m.masa, m.koz);
    var ayni = el.filter(function (k) { return Kart.renk(k) === ilk; });
    if (ayni.length) {
      if (Kart.renk(en.k) !== ilk) return ayni; // koz çakılmış, yükseltmek anlamsız
      var ust = ayni.filter(function (k) { return Kart.deger(k) > Kart.deger(en.k); });
      return ust.length ? ust : ayni;
    }
    var kozlar = el.filter(function (k) { return Kart.renk(k) === m.koz; });
    if (kozlar.length) {
      if (Kart.renk(en.k) === m.koz) { var ustK = kozlar.filter(function (k) { return Kart.deger(k) > Kart.deger(en.k); }); if (ustK.length) return ustK; }
      return kozlar;
    }
    return el.slice();
  }

  function oyna(m, s, kart) {
    if (m.asama !== 'oyun' || m.sira !== s) return false;
    if (yasal(m, s).indexOf(kart) < 0) return false;
    m.eller[s].splice(m.eller[s].indexOf(kart), 1);
    if (Kart.renk(kart) === m.koz) m.kozAcik = true;
    m.masa.push({ s: s, k: kart });
    m.oynanan.push(kart);
    if (m.masa.length === 4) {
      var w = kazanan(m.masa, m.koz).s;
      m.aldi[w]++;
      m.sonLevye = { masa: m.masa, kazanan: w };
      m.masa = [];
      m.sira = w;
      if (!m.eller[0].length) bitir(m);
    } else m.sira = (s + 1) % 4;
    return true;
  }

  // Puan: alıcı ihaleyi tutturursa aldığı kadar, tutturamazsa ihale kadar eksi; diğerleri aldığı kadar
  function bitir(m) {
    m.bitti = true; m.asama = 'bitti';
    m.puan = m.aldi.map(function (a, s) {
      if (s !== m.alici) return a;
      return a >= m.enYuksek ? a : -m.enYuksek;
    });
    m.tuttu = m.aldi[m.alici] >= m.enYuksek;
  }

  var BatakKural = { EN_AZ: EN_AZ, EL_SAYISI: EL_SAYISI, yeniEl: yeniEl, teklif: teklif, kozSec: kozSec, yasal: yasal, oyna: oyna, kazanan: kazanan };
  kok.BatakKural = BatakKural;
  if (typeof module !== 'undefined' && module.exports) module.exports = BatakKural;
})(typeof self !== 'undefined' ? self : this);
