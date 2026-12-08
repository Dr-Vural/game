/* VuMaTech satranç motoru: alfa-beta (PVS), yer değiştirme tablosu, sessizlik araması,
   boş hamle budaması, geç hamle azaltma. Web Worker olarak çalışır. */
importScripts('kurallar.js?v=1');
var S = self.SatrancKural;

var DEGER = [0, 100, 320, 330, 500, 900, 0];
var DEGER_SON = [0, 120, 300, 320, 520, 940, 0];

// Kare tabloları beyaz bakışıyla (indeks 0 = a8). Siyah için ayna kullanılır.
var PST = {
  1: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  2: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  3: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  4: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  5: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  6: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
  7: [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50]
};
var PIYON_SON = [0, 0, 0, 0, 0, 0, 0, 0, 80, 80, 80, 80, 80, 80, 80, 80, 50, 50, 50, 50, 50, 50, 50, 50, 30, 30, 30, 30, 30, 30, 30, 30, 20, 20, 20, 20, 20, 20, 20, 20, 10, 10, 10, 10, 10, 10, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0];

function degerlendir(d) {
  var b = d.b, orta = 0, son = 0, faz = 0, filB = 0, filS = 0;
  var piyonSutunB = [0, 0, 0, 0, 0, 0, 0, 0], piyonSutunS = [0, 0, 0, 0, 0, 0, 0, 0];
  for (var sq = 0; sq < 64; sq++) {
    var x = b[sq];
    if (!x) continue;
    var a = x > 0 ? x : -x, k = x > 0 ? sq : (56 - (sq & 56)) + (sq & 7), isaret = x > 0 ? 1 : -1;
    var mo = DEGER[a], mson = DEGER_SON[a];
    if (a === 6) { mo += PST[6][k]; mson += PST[7][k]; }
    else if (a === 1) { mo += PST[1][k]; mson += PIYON_SON[k]; if (x > 0) piyonSutunB[sq & 7]++; else piyonSutunS[sq & 7]++; }
    else { mo += PST[a][k]; mson += PST[a][k]; }
    if (a === 2 || a === 3) faz += 1; else if (a === 4) faz += 2; else if (a === 5) faz += 4;
    if (a === 3) { if (x > 0) filB++; else filS++; }
    orta += isaret * mo; son += isaret * mson;
  }
  // Fil çifti, katmerli ve yalnız piyon
  if (filB >= 2) { orta += 30; son += 50; }
  if (filS >= 2) { orta -= 30; son -= 50; }
  for (var f = 0; f < 8; f++) {
    if (piyonSutunB[f] > 1) { orta -= 12 * (piyonSutunB[f] - 1); son -= 20 * (piyonSutunB[f] - 1); }
    if (piyonSutunS[f] > 1) { orta += 12 * (piyonSutunS[f] - 1); son += 20 * (piyonSutunS[f] - 1); }
    var komsuB = (f > 0 && piyonSutunB[f - 1]) || (f < 7 && piyonSutunB[f + 1]);
    var komsuS = (f > 0 && piyonSutunS[f - 1]) || (f < 7 && piyonSutunS[f + 1]);
    if (piyonSutunB[f] && !komsuB) { orta -= 10; son -= 15; }
    if (piyonSutunS[f] && !komsuS) { orta += 10; son += 15; }
  }
  if (faz > 24) faz = 24;
  var skor = (orta * faz + son * (24 - faz)) / 24;
  return (d.s > 0 ? skor : -skor) + 10; // sıra avantajı
}

/* ---------- Arama ---------- */

var TT_BOYUT = 1 << 20;
var ttH = new Uint32Array(TT_BOYUT), ttDer = new Int8Array(TT_BOYUT), ttSkor = new Int32Array(TT_BOYUT),
  ttBay = new Uint8Array(TT_BOYUT), ttHamle = new Int32Array(TT_BOYUT);
var MAT = 30000;
var katil = [], gecmisPuan, dugum, bitisZamani, durdur;

function ttAl(d) { var i = d.h & (TT_BOYUT - 1); return ttH[i] === d.h2 ? i : -1; }
function ttKoy(d, der, skor, bay, m) {
  var i = d.h & (TT_BOYUT - 1);
  if (ttH[i] === d.h2 && ttDer[i] > der && bay !== 1) return;
  ttH[i] = d.h2; ttDer[i] = der; ttSkor[i] = skor; ttBay[i] = bay; ttHamle[i] = m;
}

function sirala(d, l, ttM, ply) {
  var p = new Array(l.length), b = d.b;
  for (var i = 0; i < l.length; i++) {
    var m = l[i], t = (m >> 6) & 63, al = b[t];
    if (m === ttM) p[i] = 1e7;
    else if (al) p[i] = 1e6 + DEGER[al > 0 ? al : -al] * 10 - DEGER[b[m & 63] > 0 ? b[m & 63] : -b[m & 63]];
    else if ((m >> 12) & 7) p[i] = 9e5;
    else if (katil[ply] && (katil[ply][0] === m || katil[ply][1] === m)) p[i] = 8e5;
    else p[i] = gecmisPuan[m & 4095] || 0;
  }
  var idx = l.map(function (_, i) { return i; }).sort(function (a, c) { return p[c] - p[a]; });
  return idx.map(function (i) { return l[i]; });
}

function sessiz(d, alfa, beta, ply) {
  dugum++;
  if ((dugum & 2047) === 0 && Date.now() > bitisZamani) durdur = true;
  var duran = degerlendir(d);
  if (duran >= beta) return beta;
  if (duran > alfa) alfa = duran;
  var l = sirala(d, S.sozdeHamleler(d, [], true), 0, ply), s = d.s;
  for (var i = 0; i < l.length; i++) {
    var al = d.b[(l[i] >> 6) & 63];
    if (al && duran + DEGER[al > 0 ? al : -al] + 200 < alfa && !((l[i] >> 12) & 7)) continue; // delta budaması
    var g = S.yap(d, l[i]);
    if (S.saldiriAltinda(d.b, d.sah[s > 0 ? 0 : 1], -s)) { S.gerial(d, g); continue; }
    var v = -sessiz(d, -beta, -alfa, ply + 1);
    S.gerial(d, g);
    if (durdur) return 0;
    if (v >= beta) return beta;
    if (v > alfa) alfa = v;
  }
  return alfa;
}

function tekrarMi(d) {
  var g = d.gecmis;
  for (var i = g.length - 2; i >= 0 && i >= g.length - d.yarim; i -= 2) if (g[i] === d.h) return true;
  return false;
}

function arama(d, der, alfa, beta, ply, bosIzin) {
  if (ply > 0 && (tekrarMi(d) || d.yarim >= 100)) return 0;
  var s = d.s, sahta = S.saldiriAltinda(d.b, d.sah[s > 0 ? 0 : 1], -s);
  if (sahta) der++;
  if (der <= 0) return sessiz(d, alfa, beta, ply);
  dugum++;
  if ((dugum & 2047) === 0 && Date.now() > bitisZamani) durdur = true;
  if (durdur) return 0;

  var pv = beta - alfa > 1, ttM = 0, ti = ttAl(d);
  if (ti >= 0) {
    ttM = ttHamle[ti];
    if (!pv && ply > 0 && ttDer[ti] >= der) {
      var ts = ttSkor[ti], tb = ttBay[ti];
      if (tb === 1 || (tb === 2 && ts >= beta) || (tb === 3 && ts <= alfa)) return ts;
    }
  }

  // Boş hamle budaması
  if (bosIzin && !pv && !sahta && der >= 3 && agirTasVar(d, s) && degerlendir(d) >= beta) {
    var eskiEp = d.ep, eh = d.h, eh2 = d.h2;
    d.s = -s; d.ep = -1; d.h = (d.h ^ 0x9E3779B9) >>> 0; d.h2 = (d.h2 ^ 0x7F4A7C15) >>> 0; d.gecmis.push(0);
    var bv = -arama(d, der - 3, -beta, -beta + 1, ply + 1, false);
    d.gecmis.pop(); d.s = s; d.ep = eskiEp; d.h = eh; d.h2 = eh2;
    if (durdur) return 0;
    if (bv >= beta) return beta;
  }

  var l = sirala(d, S.sozdeHamleler(d, []), ttM, ply);
  var enIyi = -MAT - 1, enIyiM = 0, yasal = 0, eskiAlfa = alfa;
  for (var i = 0; i < l.length; i++) {
    var m = l[i], alma = d.b[(m >> 6) & 63] !== 0 || ((m >> 12) & 7);
    var g = S.yap(d, m);
    if (S.saldiriAltinda(d.b, d.sah[s > 0 ? 0 : 1], -s)) { S.gerial(d, g); continue; }
    yasal++;
    var v;
    if (yasal === 1) v = -arama(d, der - 1, -beta, -alfa, ply + 1, true);
    else {
      var azalt = (!alma && !sahta && der >= 3 && yasal > 3) ? (yasal > 8 ? 2 : 1) : 0;
      v = -arama(d, der - 1 - azalt, -alfa - 1, -alfa, ply + 1, true);
      if (v > alfa && (azalt || v < beta)) v = -arama(d, der - 1, -beta, -alfa, ply + 1, true);
    }
    S.gerial(d, g);
    if (durdur) return 0;
    if (v > enIyi) { enIyi = v; enIyiM = m; }
    if (v > alfa) alfa = v;
    if (alfa >= beta) {
      if (!alma) {
        katil[ply] = katil[ply] || [0, 0];
        if (katil[ply][0] !== m) { katil[ply][1] = katil[ply][0]; katil[ply][0] = m; }
        gecmisPuan[m & 4095] = (gecmisPuan[m & 4095] || 0) + der * der;
      }
      break;
    }
  }
  if (!yasal) return sahta ? -MAT + ply : 0;
  ttKoy(d, der, enIyi, enIyi >= beta ? 2 : (enIyi > eskiAlfa ? 1 : 3), enIyiM);
  return enIyi;
}

function agirTasVar(d, s) {
  for (var sq = 0; sq < 64; sq++) { var x = d.b[sq] * s; if (x > 1 && x < 6) return true; }
  return false;
}

function dusun(d, sureMs, enFazlaDer, cesit) {
  bitisZamani = Date.now() + sureMs; durdur = false; dugum = 0; katil = []; gecmisPuan = {};
  var yasal = S.yasalHamleler(d);
  if (yasal.length === 1) return { hamle: yasal[0], skor: 0, derinlik: 0 };
  var enIyi = yasal[0], skor = 0, derinlik = 0;
  for (var der = 1; der <= enFazlaDer; der++) {
    var alfa = -MAT - 1, beta = MAT + 1, m = 0, l = sirala(d, yasal, enIyi, 0), aday = [];
    for (var i = 0; i < l.length; i++) {
      var g = S.yap(d, l[i]);
      var v = i === 0 ? -arama(d, der - 1, -beta, -alfa, 1, true) : -arama(d, der - 1, -alfa - 1, -alfa, 1, true);
      if (i > 0 && v > alfa && !durdur) v = -arama(d, der - 1, -beta, -alfa, 1, true);
      S.gerial(d, g);
      if (durdur) break;
      aday.push({ m: l[i], v: v });
      if (v > alfa) { alfa = v; m = l[i]; }
    }
    if (durdur && der > 1) break;
    if (m) {
      enIyi = m; skor = alfa; derinlik = der;
      // Açılışta çeşitlilik: en iyiye yakın hamlelerden rastgele seç
      if (cesit && aday.length) {
        var yakin = aday.filter(function (a) { return a.v >= alfa - cesit; });
        if (yakin.length > 1) enIyi = yakin[Math.floor(Math.random() * yakin.length)].m;
      }
    }
    if (Math.abs(skor) > MAT - 100) break;
    if (Date.now() > bitisZamani - sureMs * 0.45 && der >= 2) break; // bir sonraki derinliğe yetmez
  }
  return { hamle: enIyi, skor: skor, derinlik: derinlik, dugum: dugum };
}

self.onmessage = function (e) {
  var v = e.data, d = S.fenOku(v.fen || S.BASLANGIC);
  for (var i = 0; i < (v.hamleler || []).length; i++) S.yap(d, v.hamleler[i]);
  var hamleSay = (v.hamleler || []).length;
  var cesit = hamleSay < 8 ? (v.cesit || 0) : 0;
  var r = dusun(d, v.sure || 1000, v.derinlik || 64, cesit);
  // Kolay seviyede bilinçli hata
  if (v.hata && Math.random() < v.hata) {
    var l = S.yasalHamleler(d);
    r.hamle = l[Math.floor(Math.random() * l.length)];
  }
  self.postMessage({ no: v.no, hamle: r.hamle, skor: r.skor, derinlik: r.derinlik, dugum: r.dugum });
};
