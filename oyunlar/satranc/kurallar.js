/* Satranç kuralları: tahta, hamle üretimi, yap/geri al, mat/pat/beraberlik, SAN.
   Tarayıcıda, Web Worker'da ve sunucuda aynı dosya kullanılır. */
(function (kok) {
  'use strict';

  // Taşlar: 1 piyon, 2 at, 3 fil, 4 kale, 5 vezir, 6 şah; beyaz pozitif, siyah negatif.
  // Kare: r*8+f, r=0 sekizinci sıra (siyahın arka sırası), f=0 a sütunu.
  var P = 1, N = 2, B = 3, R = 4, Q = 5, K = 6;
  var AT_YON = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  var SAH_YON = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var FIL_YON = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  var KALE_YON = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  // Önceden hesaplanmış komşu tabloları (hız için)
  var AT_HEDEF = [], SAH_HEDEF = [], ISIN = []; // ISIN[sq][yon] = kare listesi
  var TUM_YON = FIL_YON.concat(KALE_YON); // 0-3 çapraz, 4-7 düz
  for (var sq = 0; sq < 64; sq++) {
    var r = sq >> 3, f = sq & 7, i, l;
    l = [];
    for (i = 0; i < 8; i++) { var rr = r + AT_YON[i][0], ff = f + AT_YON[i][1]; if (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) l.push(rr * 8 + ff); }
    AT_HEDEF.push(l);
    l = [];
    for (i = 0; i < 8; i++) { var r2 = r + SAH_YON[i][0], f2 = f + SAH_YON[i][1]; if (r2 >= 0 && r2 < 8 && f2 >= 0 && f2 < 8) l.push(r2 * 8 + f2); }
    SAH_HEDEF.push(l);
    var isinlar = [];
    for (i = 0; i < 8; i++) {
      var y = TUM_YON[i], s = [], r3 = r + y[0], f3 = f + y[1];
      while (r3 >= 0 && r3 < 8 && f3 >= 0 && f3 < 8) { s.push(r3 * 8 + f3); r3 += y[0]; f3 += y[1]; }
      isinlar.push(s);
    }
    ISIN.push(isinlar);
  }

  // Rok hakkı maskeleri: bu kareden çıkılırsa/girilirse silinecek haklar (1 K, 2 Q, 4 k, 8 q)
  var ROK_MASKE = new Array(64).fill(15);
  ROK_MASKE[60] = 15 & ~3; ROK_MASKE[63] = 15 & ~1; ROK_MASKE[56] = 15 & ~2;
  ROK_MASKE[4] = 15 & ~12; ROK_MASKE[7] = 15 & ~4; ROK_MASKE[0] = 15 & ~8;

  // Zobrist anahtarları (tekrar ve yer değiştirme tablosu için), sabit tohumla
  var tohum = 0x2545F491;
  function rnd() { tohum ^= tohum << 13; tohum ^= tohum >>> 17; tohum ^= tohum << 5; return tohum >>> 0; }
  var Z_TAS = [], Z_TAS2 = [];
  for (var t = 0; t < 13; t++) { Z_TAS.push([]); Z_TAS2.push([]); for (var q = 0; q < 64; q++) { Z_TAS[t].push(rnd()); Z_TAS2[t].push(rnd()); } }
  var Z_SIRA = rnd(), Z_SIRA2 = rnd();
  var Z_ROK = [], Z_ROK2 = [], Z_EP = [], Z_EP2 = [];
  for (var c = 0; c < 16; c++) { Z_ROK.push(rnd()); Z_ROK2.push(rnd()); }
  for (var e = 0; e < 8; e++) { Z_EP.push(rnd()); Z_EP2.push(rnd()); }

  function anahtarHesapla(d) {
    var h = 0, h2 = 0;
    for (var s = 0; s < 64; s++) if (d.b[s]) { h ^= Z_TAS[d.b[s] + 6][s]; h2 ^= Z_TAS2[d.b[s] + 6][s]; }
    if (d.s < 0) { h ^= Z_SIRA; h2 ^= Z_SIRA2; }
    h ^= Z_ROK[d.ro]; h2 ^= Z_ROK2[d.ro];
    if (d.ep >= 0) { h ^= Z_EP[d.ep & 7]; h2 ^= Z_EP2[d.ep & 7]; }
    d.h = h >>> 0; d.h2 = h2 >>> 0;
  }

  var BASLANGIC = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  var HARF = { p: P, n: N, b: B, r: R, q: Q, k: K };
  var TAS_HARF = ['', 'p', 'n', 'b', 'r', 'q', 'k'];

  function fenOku(fen) {
    var p = fen.trim().split(/\s+/), b = new Int8Array(64), sq = 0;
    for (var i = 0; i < p[0].length; i++) {
      var ch = p[0][i];
      if (ch === '/') continue;
      if (ch >= '1' && ch <= '8') { sq += +ch; continue; }
      var tip = HARF[ch.toLowerCase()];
      b[sq++] = ch === ch.toUpperCase() ? tip : -tip;
    }
    var ro = 0, rs = p[2] || '-';
    if (rs.indexOf('K') >= 0) ro |= 1; if (rs.indexOf('Q') >= 0) ro |= 2;
    if (rs.indexOf('k') >= 0) ro |= 4; if (rs.indexOf('q') >= 0) ro |= 8;
    var ep = -1;
    if (p[3] && p[3] !== '-') ep = (8 - +p[3][1]) * 8 + (p[3].charCodeAt(0) - 97);
    var d = { b: b, s: p[1] === 'b' ? -1 : 1, ro: ro, ep: ep, yarim: +(p[4] || 0), tam: +(p[5] || 1), gecmis: [] };
    d.sah = [b.indexOf(K), b.indexOf(-K)];
    anahtarHesapla(d);
    return d;
  }

  function kareAdi(sq) { return String.fromCharCode(97 + (sq & 7)) + (8 - (sq >> 3)); }
  function kareNo(ad) { return (8 - +ad[1]) * 8 + (ad.charCodeAt(0) - 97); }

  function fenYaz(d) {
    var s = '';
    for (var r = 0; r < 8; r++) {
      var bos = 0;
      for (var f = 0; f < 8; f++) {
        var x = d.b[r * 8 + f];
        if (!x) { bos++; continue; }
        if (bos) { s += bos; bos = 0; }
        var h = TAS_HARF[Math.abs(x)];
        s += x > 0 ? h.toUpperCase() : h;
      }
      if (bos) s += bos;
      if (r < 7) s += '/';
    }
    var ro = (d.ro & 1 ? 'K' : '') + (d.ro & 2 ? 'Q' : '') + (d.ro & 4 ? 'k' : '') + (d.ro & 8 ? 'q' : '');
    return s + ' ' + (d.s > 0 ? 'w' : 'b') + ' ' + (ro || '-') + ' ' + (d.ep >= 0 ? kareAdi(d.ep) : '-') + ' ' + d.yarim + ' ' + d.tam;
  }

  // Kare 'sq', 'renk' tarafından saldırı altında mı?
  function saldiriAltinda(b, sq, renk) {
    var i, l, x;
    // Piyon: beyaz piyon aşağıdan (r+1) saldırır
    var r = sq >> 3, f = sq & 7;
    if (renk > 0) {
      if (r < 7) { if (f > 0 && b[sq + 7] === P) return true; if (f < 7 && b[sq + 9] === P) return true; }
    } else {
      if (r > 0) { if (f > 0 && b[sq - 9] === -P) return true; if (f < 7 && b[sq - 7] === -P) return true; }
    }
    l = AT_HEDEF[sq]; for (i = 0; i < l.length; i++) if (b[l[i]] === renk * N) return true;
    l = SAH_HEDEF[sq]; for (i = 0; i < l.length; i++) if (b[l[i]] === renk * K) return true;
    var is = ISIN[sq];
    for (var y = 0; y < 8; y++) {
      var s = is[y], capraz = y < 4;
      for (i = 0; i < s.length; i++) {
        x = b[s[i]];
        if (!x) continue;
        if (x * renk > 0) {
          var a = x * renk;
          if (a === Q || (capraz ? a === B : a === R)) return true;
        }
        break;
      }
    }
    return false;
  }

  function sahta(d, renk) { return saldiriAltinda(d.b, d.sah[renk > 0 ? 0 : 1], -renk); }

  // Hamle: tamsayı. bit 0-5 nereden, 6-11 nereye, 12-14 terfi taşı, 15-17 bayrak (1 geçerken alma, 2 rok, 3 çift adım)
  function hamle(f, t, terfi, bayrak) { return f | (t << 6) | ((terfi || 0) << 12) | ((bayrak || 0) << 15); }
  function hNereden(m) { return m & 63; }
  function hNereye(m) { return (m >> 6) & 63; }
  function hTerfi(m) { return (m >> 12) & 7; }
  function hBayrak(m) { return (m >> 15) & 7; }

  // Sözde-yasal hamleler; sadeceAlma = true ise yalnız alma ve terfi
  function sozdeHamleler(d, liste, sadeceAlma) {
    var b = d.b, s = d.s, i, j, l, x, hedef;
    for (var sq = 0; sq < 64; sq++) {
      x = b[sq];
      if (!x || (x > 0) !== (s > 0)) continue;
      var a = x * s;
      if (a === P) {
        var ileri = sq - 8 * s, r = sq >> 3, f = sq & 7;
        var sonSira = s > 0 ? 1 : 6, basSira = s > 0 ? 6 : 1;
        if (!b[ileri]) {
          if (r === sonSira) { liste.push(hamle(sq, ileri, Q)); liste.push(hamle(sq, ileri, N)); liste.push(hamle(sq, ileri, R)); liste.push(hamle(sq, ileri, B)); }
          else if (!sadeceAlma) {
            liste.push(hamle(sq, ileri));
            if (r === basSira && !b[ileri - 8 * s]) liste.push(hamle(sq, ileri - 8 * s, 0, 3));
          }
        }
        for (j = -1; j <= 1; j += 2) {
          if (f + j < 0 || f + j > 7) continue;
          hedef = ileri + j;
          if (b[hedef] && (b[hedef] > 0) !== (s > 0)) {
            if (r === sonSira) { liste.push(hamle(sq, hedef, Q)); liste.push(hamle(sq, hedef, N)); liste.push(hamle(sq, hedef, R)); liste.push(hamle(sq, hedef, B)); }
            else liste.push(hamle(sq, hedef));
          } else if (hedef === d.ep) liste.push(hamle(sq, hedef, 0, 1));
        }
      } else if (a === N || a === K) {
        l = a === N ? AT_HEDEF[sq] : SAH_HEDEF[sq];
        for (i = 0; i < l.length; i++) {
          hedef = b[l[i]];
          if (!hedef) { if (!sadeceAlma) liste.push(hamle(sq, l[i])); }
          else if ((hedef > 0) !== (s > 0)) liste.push(hamle(sq, l[i]));
        }
        if (a === K && !sadeceAlma) {
          if (s > 0 && sq === 60) {
            if ((d.ro & 1) && !b[61] && !b[62] && b[63] === R && !saldiriAltinda(b, 60, -1) && !saldiriAltinda(b, 61, -1) && !saldiriAltinda(b, 62, -1)) liste.push(hamle(60, 62, 0, 2));
            if ((d.ro & 2) && !b[59] && !b[58] && !b[57] && b[56] === R && !saldiriAltinda(b, 60, -1) && !saldiriAltinda(b, 59, -1) && !saldiriAltinda(b, 58, -1)) liste.push(hamle(60, 58, 0, 2));
          } else if (s < 0 && sq === 4) {
            if ((d.ro & 4) && !b[5] && !b[6] && b[7] === -R && !saldiriAltinda(b, 4, 1) && !saldiriAltinda(b, 5, 1) && !saldiriAltinda(b, 6, 1)) liste.push(hamle(4, 6, 0, 2));
            if ((d.ro & 8) && !b[3] && !b[2] && !b[1] && b[0] === -R && !saldiriAltinda(b, 4, 1) && !saldiriAltinda(b, 3, 1) && !saldiriAltinda(b, 2, 1)) liste.push(hamle(4, 2, 0, 2));
          }
        }
      } else {
        var bas = a === B ? 0 : (a === R ? 4 : 0), son = a === B ? 4 : 8;
        var is = ISIN[sq];
        for (var y = bas; y < son; y++) {
          l = is[y];
          for (i = 0; i < l.length; i++) {
            hedef = b[l[i]];
            if (!hedef) { if (!sadeceAlma) liste.push(hamle(sq, l[i])); continue; }
            if ((hedef > 0) !== (s > 0)) liste.push(hamle(sq, l[i]));
            break;
          }
        }
      }
    }
    return liste;
  }

  // Hamleyi yap; geri alma bilgisi döndürür
  function yap(d, m) {
    var b = d.b, f = m & 63, t = (m >> 6) & 63, terfi = (m >> 12) & 7, bayrak = (m >> 15) & 7;
    var tas = b[f], alinan = b[t], s = d.s;
    var geri = { m: m, alinan: alinan, ro: d.ro, ep: d.ep, yarim: d.yarim, h: d.h, h2: d.h2 };
    var h = d.h, h2 = d.h2;
    h ^= Z_ROK[d.ro]; h2 ^= Z_ROK2[d.ro];
    if (d.ep >= 0) { h ^= Z_EP[d.ep & 7]; h2 ^= Z_EP2[d.ep & 7]; }

    h ^= Z_TAS[tas + 6][f]; h2 ^= Z_TAS2[tas + 6][f];
    if (alinan) { h ^= Z_TAS[alinan + 6][t]; h2 ^= Z_TAS2[alinan + 6][t]; }
    b[f] = 0;
    var yeni = terfi ? terfi * s : tas;
    b[t] = yeni;
    h ^= Z_TAS[yeni + 6][t]; h2 ^= Z_TAS2[yeni + 6][t];

    if (bayrak === 1) { // geçerken alma
      var ps = t + 8 * s;
      geri.epAlinan = b[ps];
      h ^= Z_TAS[b[ps] + 6][ps]; h2 ^= Z_TAS2[b[ps] + 6][ps];
      b[ps] = 0;
    } else if (bayrak === 2) { // rok
      var kf, kt;
      if (t === 62) { kf = 63; kt = 61; } else if (t === 58) { kf = 56; kt = 59; } else if (t === 6) { kf = 7; kt = 5; } else { kf = 0; kt = 3; }
      var kale = b[kf];
      b[kf] = 0; b[kt] = kale;
      h ^= Z_TAS[kale + 6][kf] ^ Z_TAS[kale + 6][kt]; h2 ^= Z_TAS2[kale + 6][kf] ^ Z_TAS2[kale + 6][kt];
    }
    if (tas * s === K) d.sah[s > 0 ? 0 : 1] = t;
    d.ro &= ROK_MASKE[f] & ROK_MASKE[t];
    d.ep = bayrak === 3 ? f - 8 * s : -1;
    d.yarim = (tas * s === P || alinan) ? 0 : d.yarim + 1;
    if (s < 0) d.tam++;
    d.s = -s;
    h ^= Z_SIRA; h2 ^= Z_SIRA2;
    h ^= Z_ROK[d.ro]; h2 ^= Z_ROK2[d.ro];
    if (d.ep >= 0) { h ^= Z_EP[d.ep & 7]; h2 ^= Z_EP2[d.ep & 7]; }
    d.gecmis.push(geri.h);
    d.h = h >>> 0; d.h2 = h2 >>> 0;
    return geri;
  }

  function gerial(d, g) {
    var b = d.b, m = g.m, f = m & 63, t = (m >> 6) & 63, terfi = (m >> 12) & 7, bayrak = (m >> 15) & 7;
    d.s = -d.s;
    var s = d.s;
    var tas = terfi ? P * s : b[t];
    b[f] = tas; b[t] = g.alinan;
    if (bayrak === 1) b[t + 8 * s] = g.epAlinan;
    else if (bayrak === 2) {
      var kf, kt;
      if (t === 62) { kf = 63; kt = 61; } else if (t === 58) { kf = 56; kt = 59; } else if (t === 6) { kf = 7; kt = 5; } else { kf = 0; kt = 3; }
      b[kf] = b[kt]; b[kt] = 0;
    }
    if (tas * s === K) d.sah[s > 0 ? 0 : 1] = f;
    if (s < 0) d.tam--;
    d.ro = g.ro; d.ep = g.ep; d.yarim = g.yarim; d.h = g.h; d.h2 = g.h2;
    d.gecmis.pop();
  }

  function yasalHamleler(d) {
    var l = sozdeHamleler(d, []), sonuc = [], s = d.s;
    for (var i = 0; i < l.length; i++) {
      var g = yap(d, l[i]);
      if (!saldiriAltinda(d.b, d.sah[s > 0 ? 0 : 1], -s)) sonuc.push(l[i]);
      gerial(d, g);
    }
    return sonuc;
  }

  function yetersizMalzeme(d) {
    var tas = [], fil = [];
    for (var sq = 0; sq < 64; sq++) {
      var a = Math.abs(d.b[sq]);
      if (!a || a === K) continue;
      if (a === P || a === R || a === Q) return false;
      tas.push(a);
      if (a === B) fil.push(((sq >> 3) + (sq & 7)) & 1);
    }
    if (tas.length <= 1) return true;
    if (tas.length === fil.length && fil.every(function (x) { return x === fil[0]; })) return true;
    return false;
  }

  function tekrarSayisi(d) {
    var n = 1, g = d.gecmis;
    for (var i = g.length - 2; i >= 0 && i >= g.length - d.yarim; i -= 2) if (g[i] === d.h) n++;
    return n;
  }

  // Oyun sonu: null ya da { tip: 'mat'|'pat'|'malzeme'|'50'|'tekrar', kazanan: 1/-1/0 }
  function sonuc(d) {
    var l = yasalHamleler(d);
    if (!l.length) return sahta(d, d.s) ? { tip: 'mat', kazanan: -d.s } : { tip: 'pat', kazanan: 0 };
    if (yetersizMalzeme(d)) return { tip: 'malzeme', kazanan: 0 };
    if (d.yarim >= 100) return { tip: '50', kazanan: 0 };
    if (tekrarSayisi(d) >= 3) return { tip: 'tekrar', kazanan: 0 };
    return null;
  }

  var SAN_HARF = ['', '', 'N', 'B', 'R', 'Q', 'K'];
  function san(d, m, yasal) {
    yasal = yasal || yasalHamleler(d);
    var f = hNereden(m), t = hNereye(m), a = Math.abs(d.b[f]), str;
    if (hBayrak(m) === 2) str = (t & 7) === 6 ? 'O-O' : 'O-O-O';
    else {
      var alma = d.b[t] !== 0 || hBayrak(m) === 1;
      if (a === P) {
        str = (alma ? kareAdi(f)[0] + 'x' : '') + kareAdi(t);
        if (hTerfi(m)) str += '=' + SAN_HARF[hTerfi(m)];
      } else {
        var ayni = yasal.filter(function (x) { return x !== m && hNereye(x) === t && Math.abs(d.b[hNereden(x)]) === a; });
        var ek = '';
        if (ayni.length) {
          var sutun = ayni.some(function (x) { return (hNereden(x) & 7) === (f & 7); });
          var sira = ayni.some(function (x) { return (hNereden(x) >> 3) === (f >> 3); });
          if (!sutun) ek = kareAdi(f)[0]; else if (!sira) ek = kareAdi(f)[1]; else ek = kareAdi(f);
        }
        str = SAN_HARF[a] + ek + (alma ? 'x' : '') + kareAdi(t);
      }
    }
    var g = yap(d, m);
    if (sahta(d, d.s)) str += yasalHamleler(d).length ? '+' : '#';
    gerial(d, g);
    return str;
  }

  // Dışarıdan gelen hamleyi (nereden, nereye, terfi) yasal hamleye çevir; yoksa 0
  function bul(d, f, t, terfi) {
    var l = yasalHamleler(d);
    for (var i = 0; i < l.length; i++) {
      var m = l[i];
      if (hNereden(m) === f && hNereye(m) === t && (hTerfi(m) === (terfi || 0) || (!terfi && hTerfi(m) === Q))) return m;
    }
    return 0;
  }

  function perft(d, derinlik) {
    if (!derinlik) return 1;
    var l = yasalHamleler(d), n = 0;
    if (derinlik === 1) return l.length;
    for (var i = 0; i < l.length; i++) { var g = yap(d, l[i]); n += perft(d, derinlik - 1); gerial(d, g); }
    return n;
  }

  kok.SatrancKural = {
    P: P, N: N, B: B, R: R, Q: Q, K: K, BASLANGIC: BASLANGIC,
    fenOku: fenOku, fenYaz: fenYaz, kareAdi: kareAdi, kareNo: kareNo,
    sozdeHamleler: sozdeHamleler, yasalHamleler: yasalHamleler, yap: yap, gerial: gerial,
    saldiriAltinda: saldiriAltinda, sahta: sahta, sonuc: sonuc, san: san, bul: bul, perft: perft,
    tekrarSayisi: tekrarSayisi, hamle: hamle, hNereden: hNereden, hNereye: hNereye, hTerfi: hTerfi, hBayrak: hBayrak
  };
})(typeof self !== 'undefined' ? self : globalThis);
