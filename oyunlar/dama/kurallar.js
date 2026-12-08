/* Türk daması kuralları: tarayıcıda ve sunucuda aynı dosya kullanılır.
   Tahta 64 kare, r*8+c; r=0 üst sıra. 1/2 beyaz taş/dama, -1/-2 siyah taş/dama.
   Beyaz yukarı (r azalır), siyah aşağı ilerler. Hamle: { yol: [kare, kare, ...], al: [alınan kareler] }.
   d.sira sıradaki oyuncu (koltuk), d.beyaz beyaz taşlarla oynayan koltuk; beyaz başlar. */
(function (kok) {
  'use strict';

  var YON = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function baslangic() {
    var b = [];
    for (var i = 0; i < 64; i++) b.push(0);
    for (var c = 0; c < 8; c++) { b[8 + c] = -1; b[16 + c] = -1; b[40 + c] = 1; b[48 + c] = 1; }
    var d = { b: b, sira: 0, beyaz: 0, bitti: false, kazanan: -1, damaSay: 0, gecmis: [], hamleSay: 0 };
    d.gecmis.push(anahtar(d));
    return d;
  }

  function kopya(d) {
    return { b: d.b.slice(), sira: d.sira, beyaz: d.beyaz || 0, bitti: d.bitti, kazanan: d.kazanan, damaSay: d.damaSay, gecmis: d.gecmis.slice(), hamleSay: d.hamleSay, neden: d.neden };
  }

  function anahtar(d) { return d.sira + ':' + d.b.join(''); }
  function renk(d) { return d.sira === (d.beyaz || 0) ? 1 : -1; }
  function icinde(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

  // Taşın gidebileceği yönler (taş: ileri ve yanlar; dama: dört yön)
  function yonler(x) {
    if (Math.abs(x) === 2) return YON;
    return x > 0 ? [[-1, 0], [0, -1], [0, 1]] : [[1, 0], [0, -1], [0, 1]];
  }

  function almalar(b, kare, x, oncekiYon, yol, al, sonuc) {
    var r = kare >> 3, c = kare & 7, dama = Math.abs(x) === 2, bulundu = false;
    var yl = yonler(x);
    for (var i = 0; i < yl.length; i++) {
      var dr = yl[i][0], dc = yl[i][1];
      if (oncekiYon && dr === -oncekiYon[0] && dc === -oncekiYon[1]) continue; // dama geri dönemez
      if (!dama) {
        var r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (!icinde(r2, c2)) continue;
        var o = r1 * 8 + c1, h = r2 * 8 + c2;
        if (b[o] * x < 0 && b[h] === 0) {
          bulundu = true;
          var eski = b[o]; b[o] = 0; b[kare] = 0; b[h] = x;
          almalar(b, h, x, [dr, dc], yol.concat([h]), al.concat([o]), sonuc);
          b[h] = 0; b[kare] = x; b[o] = eski;
        }
      } else {
        var rr = r + dr, cc = c + dc;
        while (icinde(rr, cc) && b[rr * 8 + cc] === 0) { rr += dr; cc += dc; }
        if (!icinde(rr, cc) || b[rr * 8 + cc] * x > 0) continue;
        var dus = rr * 8 + cc;
        var ir = rr + dr, ic = cc + dc;
        while (icinde(ir, ic) && b[ir * 8 + ic] === 0) {
          bulundu = true;
          var hk = ir * 8 + ic, es = b[dus];
          b[dus] = 0; b[kare] = 0; b[hk] = x;
          almalar(b, hk, x, [dr, dc], yol.concat([hk]), al.concat([dus]), sonuc);
          b[hk] = 0; b[kare] = x; b[dus] = es;
          ir += dr; ic += dc;
        }
      }
    }
    if (!bulundu && al.length) sonuc.push({ yol: yol, al: al });
  }

  function hamleler(d) {
    var b = d.b.slice(), s = renk(d), al = [], i;
    for (i = 0; i < 64; i++) if (b[i] * s > 0) almalar(b, i, b[i], null, [i], [], al);
    if (al.length) {
      var en = 0;
      for (i = 0; i < al.length; i++) if (al[i].al.length > en) en = al[i].al.length;
      return al.filter(function (h) { return h.al.length === en; });
    }
    var l = [];
    for (i = 0; i < 64; i++) {
      var x = b[i];
      if (x * s <= 0) continue;
      var r = i >> 3, c = i & 7, yl = yonler(x);
      for (var j = 0; j < yl.length; j++) {
        var rr = r + yl[j][0], cc = c + yl[j][1];
        while (icinde(rr, cc) && b[rr * 8 + cc] === 0) {
          l.push({ yol: [i, rr * 8 + cc], al: [] });
          if (Math.abs(x) !== 2) break;
          rr += yl[j][0]; cc += yl[j][1];
        }
      }
    }
    return l;
  }

  function ayniYol(a, b) {
    if (!Array.isArray(b) || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  function bul(d, yol) {
    var l = hamleler(d);
    for (var i = 0; i < l.length; i++) if (ayniYol(l[i].yol, yol)) return l[i];
    return null;
  }

  // Hamleyi uygula. Terfi hamlenin sonunda olur.
  // 32 hamle kuralı yalnız almasız dama hamlelerini sayar; taş hamlesi ya da alma sayacı ve tekrar geçmişini sıfırlar.
  function uygula(d, h) {
    var b = d.b, f = h.yol[0], t = h.yol[h.yol.length - 1], x = b[f], tas = Math.abs(x) === 1;
    b[f] = 0;
    for (var i = 0; i < h.al.length; i++) b[h.al[i]] = 0;
    var r = t >> 3;
    if (x === 1 && r === 0) x = 2;
    if (x === -1 && r === 7) x = -2;
    b[t] = x;
    if (h.al.length || tas) { d.damaSay = 0; d.gecmis = []; }
    else d.damaSay++;
    d.sira = 1 - d.sira;
    d.hamleSay++;
    d.son = { yol: h.yol.slice(), al: h.al.slice() };
  }

  // Oyun sonunu denetle: hamlesi olmayan kaybeder; tekrar, 32 dama hamlesi ve bire bir beraberliktir
  function sonKontrol(d) {
    var ben = 0, o = 0, s = renk(d);
    for (var i = 0; i < 64; i++) { if (d.b[i] * s > 0) ben++; else if (d.b[i]) o++; }
    if (!ben || !hamleler(d).length) { d.bitti = true; d.kazanan = 1 - d.sira; d.neden = ben ? 'kapali' : 'bitti'; return; }
    if (ben === 1 && o === 1) { d.bitti = true; d.kazanan = -1; d.neden = 'birebir'; return; }
    if (d.damaSay >= 32) { d.bitti = true; d.kazanan = -1; d.neden = 'damaHamle'; return; }
    var k = anahtar(d), n = 0;
    for (var j = 0; j < d.gecmis.length; j++) if (d.gecmis[j] === k) n++;
    d.gecmis.push(k);
    if (n >= 2) { d.bitti = true; d.kazanan = -1; d.neden = 'tekrar'; }
  }

  function oyna(d, yol) {
    if (d.bitti) return false;
    var h = bul(d, yol);
    if (!h) return false;
    uygula(d, h);
    sonKontrol(d);
    return true;
  }

  kok.DamaKural = { renk: renk, baslangic: baslangic, kopya: kopya, hamleler: hamleler, bul: bul, oyna: oyna, uygula: uygula, sonKontrol: sonKontrol, anahtar: anahtar };
})(typeof self !== 'undefined' ? self : globalThis);
