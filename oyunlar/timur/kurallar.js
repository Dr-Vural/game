/* Timur satrancı (sadeleştirilmiş çağdaş kurallar). Tahta 10 satır × 11 sütun, kare = r*11+c, r=0 üst (siyahın arka sırası).
   Taşlar: pozitif beyaz, negatif siyah. 1 piyon, 2 fil (2 çapraz sıçrar), 3 deve (1-3 sıçrar), 4 debbabe (2 düz sıçrar),
   5 at, 6 kale, 7 talia (en az 2 kare çapraz kayar), 8 zürafa, 9 ferz (1 çapraz), 10 vezir (1 düz), 11 şah.
   Hamle: { f, t, terfi }. Beyaz başlar (d.sira 1 beyaz, -1 siyah). */
(function (kok) {
  'use strict';

  var S = 10, E = 11, A = S * E;
  var SIRA2 = [6, 5, 7, 8, 9, 11, 10, 8, 7, 5, 6];
  var SIRA1 = [2, 0, 3, 0, 4, 0, 4, 0, 3, 0, 2];

  function baslangic() {
    var b = [];
    for (var i = 0; i < A; i++) b.push(0);
    for (var c = 0; c < E; c++) {
      b[0 * E + c] = -SIRA1[c]; b[1 * E + c] = -SIRA2[c]; b[2 * E + c] = -1;
      b[9 * E + c] = SIRA1[c]; b[8 * E + c] = SIRA2[c]; b[7 * E + c] = 1;
    }
    for (var j = 0; j < A; j++) if (b[j] === 0) b[j] = 0; // -0 temizliği
    return { b: b, sira: 1, bitti: false, kazanan: 0, neden: '', sessiz: 0, son: null, gecmis: [] };
  }

  function kopya(d) { return { b: d.b.slice(), sira: d.sira, bitti: d.bitti, kazanan: d.kazanan, neden: d.neden, sessiz: d.sessiz, son: d.son, gecmis: d.gecmis.slice() }; }

  function icerde(r, c) { return r >= 0 && r < S && c >= 0 && c < E; }

  var SIC = {
    2: [[2, 2], [2, -2], [-2, 2], [-2, -2]],
    3: [[1, 3], [3, 1], [-1, 3], [-3, 1], [1, -3], [3, -1], [-1, -3], [-3, -1]],
    4: [[0, 2], [0, -2], [2, 0], [-2, 0]],
    5: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]],
    9: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
    10: [[0, 1], [0, -1], [1, 0], [-1, 0]],
    11: [[1, 1], [1, -1], [-1, 1], [-1, -1], [0, 1], [0, -1], [1, 0], [-1, 0]]
  };

  // Sözde hamleler (şahın tehdit altında kalıp kalmadığına bakmadan)
  function sozde(b, renk, yalnizAlma) {
    var l = [];
    for (var k = 0; k < A; k++) {
      var x = b[k];
      if (!x || (x > 0) !== (renk > 0)) continue;
      var tur = x > 0 ? x : -x, r = (k / E) | 0, c = k % E, i, h, nr, nc, t;
      function ekle(nr2, nc2) {
        var t2 = nr2 * E + nc2, y = b[t2];
        if (y && (y > 0) === (renk > 0)) return false;
        if (!yalnizAlma || y) l.push({ f: k, t: t2 });
        return !y;
      }
      if (tur === 1) {
        var ileri = renk > 0 ? -1 : 1;
        nr = r + ileri;
        if (icerde(nr, c) && !b[nr * E + c] && !yalnizAlma) l.push({ f: k, t: nr * E + c });
        for (i = -1; i <= 1; i += 2) {
          nc = c + i;
          if (icerde(nr, nc)) { t = b[nr * E + nc]; if (t && (t > 0) !== (renk > 0)) l.push({ f: k, t: nr * E + nc }); }
        }
      } else if (SIC[tur]) {
        for (i = 0; i < SIC[tur].length; i++) { h = SIC[tur][i]; nr = r + h[0]; nc = c + h[1]; if (icerde(nr, nc)) ekle(nr, nc); }
      } else if (tur === 6) {
        var D = [[0, 1], [0, -1], [1, 0], [-1, 0]];
        for (i = 0; i < 4; i++) { nr = r; nc = c; while (true) { nr += D[i][0]; nc += D[i][1]; if (!icerde(nr, nc) || !ekle(nr, nc)) break; } }
      } else if (tur === 7) {
        var C = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (i = 0; i < 4; i++) {
          nr = r + C[i][0]; nc = c + C[i][1];
          if (!icerde(nr, nc) || b[nr * E + nc]) continue; // ilk kare boş olmalı, oraya durulamaz
          while (true) { nr += C[i][0]; nc += C[i][1]; if (!icerde(nr, nc) || !ekle(nr, nc)) break; }
        }
      } else if (tur === 8) {
        // Zürafa: bir çapraz adım, sonra aynı yönde en az 3 kare düz
        var Z = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (i = 0; i < 4; i++) {
          var dr = Z[i][0], dc = Z[i][1], ar = r + dr, ac = c + dc;
          if (!icerde(ar, ac) || b[ar * E + ac]) continue;
          var yonler = [[dr, 0], [0, dc]];
          for (var y2 = 0; y2 < 2; y2++) {
            var yr = ar, yc = ac, adim = 0;
            while (true) {
              yr += yonler[y2][0]; yc += yonler[y2][1]; adim++;
              if (!icerde(yr, yc)) break;
              var hedef = b[yr * E + yc];
              if (adim >= 3) { if (!ekle(yr, yc)) break; }
              else if (hedef) break;
            }
          }
        }
      }
    }
    return l;
  }

  function sahYeri(b, renk) { for (var k = 0; k < A; k++) if (b[k] === 11 * renk) return k; return -1; }

  function tehdit(b, kare, saldiran) {
    var l = sozde(b, saldiran, true);
    for (var i = 0; i < l.length; i++) if (l[i].t === kare) return true;
    return false;
  }

  function uygula(b, h) {
    var x = b[h.f], r = (h.t / E) | 0;
    b[h.t] = x; b[h.f] = 0;
    if (x === 1 && r === 0) b[h.t] = 9;      // piyon ferze yükselir
    if (x === -1 && r === S - 1) b[h.t] = -9;
  }

  function hamleler(d, yalnizAlma) {
    var l = sozde(d.b, d.sira, yalnizAlma), sonuc = [];
    for (var i = 0; i < l.length; i++) {
      var b = d.b.slice();
      uygula(b, l[i]);
      if (!tehdit(b, sahYeri(b, d.sira), -d.sira)) sonuc.push(l[i]);
    }
    return sonuc;
  }

  function yalniz(b, renk) {
    for (var k = 0; k < A; k++) { var x = b[k] * renk; if (x > 0 && x !== 11) return false; }
    return true;
  }

  function sahta(d) { return tehdit(d.b, sahYeri(d.b, d.sira), -d.sira); }

  function oyna(d, h) {
    var alinan = d.b[h.t];
    d.gecmis.push(d.b.join(','));
    uygula(d.b, h);
    d.son = { f: h.f, t: h.t };
    d.sessiz = alinan || Math.abs(d.b[h.t]) === 1 ? 0 : d.sessiz + 1;
    d.sira = -d.sira;
    if (yalniz(d.b, d.sira) && !yalniz(d.b, -d.sira)) {
      // Şahı yalnız bırakılan taraf kaybeder (eski satranç kuralı)
      d.bitti = true; d.kazanan = -d.sira; d.neden = 'yalniz';
    } else if (!hamleler(d).length) {
      // Mat da pat da hamle yapamayanın yenilgisidir (eski satranç geleneği)
      d.bitti = true; d.kazanan = -d.sira; d.neden = sahta(d) ? 'mat' : 'pat';
    } else if (d.sessiz >= 100) { d.bitti = true; d.kazanan = 0; d.neden = 'sessiz'; }
    else {
      var a = d.b.join(','), n = 0;
      for (var i = 0; i < d.gecmis.length; i++) if (d.gecmis[i] === a) n++;
      if (n >= 2) { d.bitti = true; d.kazanan = 0; d.neden = 'tekrar'; }
    }
    return alinan;
  }

  kok.TimurKural = { S: S, E: E, A: A, baslangic: baslangic, kopya: kopya, hamleler: hamleler, sahta: sahta, oyna: oyna, uygula: uygula, sozde: sozde, tehdit: tehdit, sahYeri: sahYeri, yalniz: yalniz };
})(typeof self !== 'undefined' ? self : globalThis);
