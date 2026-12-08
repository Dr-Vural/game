/* Dokuz Taş kuralları: tarayıcıda ve sunucuda aynı dosya kullanılır.
   24 nokta, üç iç içe kare. b[i] = -1 boş, 0/1 taşın sahibi olan koltuk. d.beyaz beyaz taşlı koltuk, beyaz başlar.
   Hamle: { f: kaynak (-1 = elden yerleştirme), t: hedef, al: alınan rakip taş (-1 = yok) }. */
(function (kok) {
  'use strict';

  // Noktaların 7x7 ızgaradaki yerleri [satır, sütun]
  var YER = [[0, 0], [0, 3], [0, 6], [1, 1], [1, 3], [1, 5], [2, 2], [2, 3], [2, 4],
    [3, 0], [3, 1], [3, 2], [3, 4], [3, 5], [3, 6], [4, 2], [4, 3], [4, 4],
    [5, 1], [5, 3], [5, 5], [6, 0], [6, 3], [6, 6]];
  var DIZILER = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20], [21, 22, 23],
    [0, 9, 21], [3, 10, 18], [6, 11, 15], [1, 4, 7], [16, 19, 22], [8, 12, 17], [5, 13, 20], [2, 14, 23]];
  var KOMSU = [], NOKTA_DIZI = [];
  for (var i = 0; i < 24; i++) { KOMSU.push([]); NOKTA_DIZI.push([]); }
  DIZILER.forEach(function (d, n) {
    for (var j = 0; j < 3; j++) NOKTA_DIZI[d[j]].push(n);
    KOMSU[d[0]].push(d[1]); KOMSU[d[1]].push(d[0]); KOMSU[d[1]].push(d[2]); KOMSU[d[2]].push(d[1]);
  });
  var TAS = 9, SESSIZ_SINIR = 50;

  function baslangic() {
    var b = [];
    for (var i = 0; i < 24; i++) b.push(-1);
    return { b: b, el: [TAS, TAS], sira: 0, beyaz: 0, bitti: false, kazanan: -1, sessiz: 0, gecmis: [], hamleSay: 0 };
  }

  function kopya(d) {
    return { b: d.b.slice(), el: d.el.slice(), sira: d.sira, beyaz: d.beyaz || 0, bitti: d.bitti, kazanan: d.kazanan,
      sessiz: d.sessiz, gecmis: d.gecmis.slice(), hamleSay: d.hamleSay, neden: d.neden };
  }

  function sayi(b, p) { var n = 0; for (var i = 0; i < 24; i++) if (b[i] === p) n++; return n; }

  // t noktası p için dizi tamamlıyor mu (b üzerinde)
  function diziVar(b, t, p) {
    var l = NOKTA_DIZI[t];
    for (var k = 0; k < l.length; k++) {
      var d = DIZILER[l[k]];
      if (b[d[0]] === p && b[d[1]] === p && b[d[2]] === p) return true;
    }
    return false;
  }

  // Alınabilecek rakip taşlar: dizide olmayanlar; hepsi dizideyse hepsi
  function alinabilir(b, o) {
    var serbest = [], hepsi = [];
    for (var i = 0; i < 24; i++) if (b[i] === o) { hepsi.push(i); if (!diziVar(b, i, o)) serbest.push(i); }
    return serbest.length ? serbest : hepsi;
  }

  function ucabilir(d, p) { return d.el[p] === 0 && sayi(d.b, p) === 3; }

  function hamleler(d) {
    var p = d.sira, o = 1 - p, b = d.b.slice(), temel = [], l = [], i, j;
    if (d.el[p] > 0) {
      for (i = 0; i < 24; i++) if (b[i] === -1) temel.push([-1, i]);
    } else {
      var uc = ucabilir(d, p);
      for (i = 0; i < 24; i++) {
        if (b[i] !== p) continue;
        if (uc) { for (j = 0; j < 24; j++) if (b[j] === -1) temel.push([i, j]); }
        else for (j = 0; j < KOMSU[i].length; j++) if (b[KOMSU[i][j]] === -1) temel.push([i, KOMSU[i][j]]);
      }
    }
    for (i = 0; i < temel.length; i++) {
      var f = temel[i][0], t = temel[i][1];
      if (f >= 0) b[f] = -1;
      b[t] = p;
      if (diziVar(b, t, p)) {
        var al = alinabilir(b, o);
        if (!al.length) l.push({ f: f, t: t, al: -1 });
        for (j = 0; j < al.length; j++) l.push({ f: f, t: t, al: al[j] });
      } else l.push({ f: f, t: t, al: -1 });
      b[t] = -1;
      if (f >= 0) b[f] = p;
    }
    return l;
  }

  function bul(d, h) {
    if (!h || typeof h !== 'object') return null;
    var l = hamleler(d);
    for (var i = 0; i < l.length; i++) if (l[i].f === h.f && l[i].t === h.t && l[i].al === h.al) return l[i];
    return null;
  }

  function anahtar(d) { return d.sira + ':' + d.b.map(function (x) { return x + 1; }).join(''); }

  function uygula(d, h) {
    var p = d.sira;
    if (h.f >= 0) d.b[h.f] = -1; else d.el[p]--;
    d.b[h.t] = p;
    if (h.al >= 0) d.b[h.al] = -1;
    // Sessiz hamle sayacı ve tekrar geçmişi yalnız oynatma döneminde tutulur
    if (h.al >= 0 || h.f < 0) { d.sessiz = 0; d.gecmis = []; } else d.sessiz++;
    d.sira = 1 - p;
    d.hamleSay++;
    d.son = { f: h.f, t: h.t, al: h.al };
  }

  // Taşı üçün altına inen ya da oynayamayan kaybeder; 50 sessiz hamle ve üç kez tekrar beraberliktir
  function sonKontrol(d) {
    var p = d.sira, o = 1 - p;
    if (sayi(d.b, p) + d.el[p] < 3) { d.bitti = true; d.kazanan = o; d.neden = 'az'; return; }
    if (!hamleler(d).length) { d.bitti = true; d.kazanan = o; d.neden = 'kapali'; return; }
    if (d.el[0] || d.el[1]) return;
    if (d.sessiz >= SESSIZ_SINIR) { d.bitti = true; d.kazanan = -1; d.neden = 'sessiz'; return; }
    var k = anahtar(d), n = 0;
    for (var j = 0; j < d.gecmis.length; j++) if (d.gecmis[j] === k) n++;
    d.gecmis.push(k);
    if (n >= 2) { d.bitti = true; d.kazanan = -1; d.neden = 'tekrar'; }
  }

  function oyna(d, h) {
    if (d.bitti) return false;
    var m = bul(d, h);
    if (!m) return false;
    uygula(d, m);
    sonKontrol(d);
    return true;
  }

  kok.DokuzKural = {
    YER: YER, DIZILER: DIZILER, KOMSU: KOMSU, TAS: TAS, SESSIZ_SINIR: SESSIZ_SINIR,
    baslangic: baslangic, kopya: kopya, sayi: sayi, diziVar: diziVar, alinabilir: alinabilir, ucabilir: ucabilir,
    hamleler: hamleler, bul: bul, uygula: uygula, sonKontrol: sonKontrol, oyna: oyna, anahtar: anahtar
  };
})(typeof self !== 'undefined' ? self : globalThis);
