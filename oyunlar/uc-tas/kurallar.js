/* Üç Taş kuralları: tarayıcıda ve sunucuda aynı dosya kullanılır.
   3x3 tahta, 9 nokta (n = satır * 3 + sütun). Çizgiler: üç satır, üç sütun ve iki köşegen.
   b[i] = -1 boş, 0/1 taşın sahibi olan koltuk. d.beyaz beyaz taşlı koltuk, beyaz başlar.
   Hamle: { f: kaynak (-1 = elden yerleştirme), t: hedef }. */
(function (kok) {
  'use strict';

  var DIZILER = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var KOMSU = [];
  for (var i = 0; i < 9; i++) KOMSU.push([]);
  DIZILER.forEach(function (d) {
    KOMSU[d[0]].push(d[1]); KOMSU[d[1]].push(d[0]); KOMSU[d[1]].push(d[2]); KOMSU[d[2]].push(d[1]);
  });
  var TAS = 3, ORTA = 4, SESSIZ_SINIR = 50;

  function baslangic() {
    return { b: [-1, -1, -1, -1, -1, -1, -1, -1, -1], el: [TAS, TAS], sira: 0, beyaz: 0, bitti: false, kazanan: -1,
      sessiz: 0, gecmis: [], hamleSay: 0 };
  }

  function kopya(d) {
    return { b: d.b.slice(), el: d.el.slice(), sira: d.sira, beyaz: d.beyaz || 0, bitti: d.bitti, kazanan: d.kazanan,
      sessiz: d.sessiz, gecmis: d.gecmis.slice(), hamleSay: d.hamleSay, neden: d.neden, son: d.son, dizi: d.dizi };
  }

  function sayi(b, p) { var n = 0; for (var i = 0; i < 9; i++) if (b[i] === p) n++; return n; }

  // p'nin tamamladığı dizi (yoksa null)
  function dizi(b, p) {
    for (var k = 0; k < DIZILER.length; k++) {
      var d = DIZILER[k];
      if (b[d[0]] === p && b[d[1]] === p && b[d[2]] === p) return d;
    }
    return null;
  }

  function hamleler(d) {
    var p = d.sira, b = d.b, l = [], i, j;
    if (d.el[p] > 0) {
      // Oyunun ilk taşı ortaya konamaz
      for (i = 0; i < 9; i++) if (b[i] === -1 && !(d.hamleSay === 0 && i === ORTA)) l.push({ f: -1, t: i });
    } else {
      for (i = 0; i < 9; i++) {
        if (b[i] !== p) continue;
        for (j = 0; j < KOMSU[i].length; j++) if (b[KOMSU[i][j]] === -1) l.push({ f: i, t: KOMSU[i][j] });
      }
    }
    return l;
  }

  function bul(d, h) {
    if (!h || typeof h !== 'object') return null;
    var l = hamleler(d);
    for (var i = 0; i < l.length; i++) if (l[i].f === h.f && l[i].t === h.t) return l[i];
    return null;
  }

  function anahtar(d) { return d.sira + ':' + d.b.map(function (x) { return x + 1; }).join(''); }

  function uygula(d, h) {
    var p = d.sira;
    if (h.f >= 0) { d.b[h.f] = -1; d.sessiz++; } else d.el[p]--;
    d.b[h.t] = p;
    d.sira = 1 - p;
    d.hamleSay++;
    d.son = { f: h.f, t: h.t };
  }

  // Üç taşını bir çizgiye dizen kazanır; hamlesi kalmayan kaybeder; 50 kaydırma ve üç kez tekrar beraberliktir
  function sonKontrol(d) {
    var p = d.sira, o = 1 - p, dz = dizi(d.b, o);
    if (dz) { d.bitti = true; d.kazanan = o; d.neden = 'dizi'; d.dizi = dz; return; }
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

  kok.UcKural = {
    DIZILER: DIZILER, KOMSU: KOMSU, TAS: TAS, ORTA: ORTA, SESSIZ_SINIR: SESSIZ_SINIR,
    baslangic: baslangic, kopya: kopya, sayi: sayi, dizi: dizi,
    hamleler: hamleler, bul: bul, uygula: uygula, sonKontrol: sonKontrol, oyna: oyna, anahtar: anahtar
  };
})(typeof self !== 'undefined' ? self : globalThis);
