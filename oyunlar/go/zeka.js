/* Go bilgisayar rakibi: hızlı tahta, rastgele oyun sonu (Monte Carlo) ve UCB seçimi.
   Ayrıca oyun sonunda ölü taş tahmini için sahiplik hesabı yapar. */
(function (kok) {
  'use strict';

  function Tahta(N) {
    var W = N + 2, A = W * W;
    this.N = N; this.W = W; this.A = A;
    this.renk = new Int8Array(A); this.bas = new Int32Array(A); this.sonraki = new Int32Array(A);
    this.ozg = new Int32Array(A); this.boy = new Int32Array(A);
    this.ko = 0; this.yon = [1, -1, W, -W]; this.capraz = [W + 1, W - 1, -W + 1, -W - 1];
    for (var i = 0; i < A; i++) {
      var r = (i / W) | 0, c = i % W;
      this.renk[i] = (r === 0 || c === 0 || r === W - 1 || c === W - 1) ? 3 : 0;
    }
  }
  Tahta.prototype.kopyala = function (t) {
    this.renk.set(t.renk); this.bas.set(t.bas); this.sonraki.set(t.sonraki); this.ozg.set(t.ozg); this.boy.set(t.boy); this.ko = t.ko;
  };
  Tahta.prototype.dis = function (p) { var W = this.W; return (((p / this.N) | 0) + 1) * W + (p % this.N) + 1; };
  Tahta.prototype.ic = function (q) { var W = this.W; return (((q / W) | 0) - 1) * this.N + (q % W) - 1; };

  Tahta.prototype.yasal = function (p, c) {
    if (this.renk[p] !== 0 || p === this.ko) return false;
    var y = this.yon, i, q;
    for (i = 0; i < 4; i++) if (this.renk[p + y[i]] === 0) return true;
    for (i = 0; i < 4; i++) {
      q = p + y[i];
      var rq = this.renk[q];
      if (rq === 3) continue;
      var h = this.bas[q], n = 0;
      for (var j = 0; j < 4; j++) { var s = p + y[j]; if (this.renk[s] === rq && this.bas[s] === h) n++; }
      var kalan = this.ozg[h] - n;
      if (rq === c && kalan > 0) return true;
      if (rq !== c && kalan === 0) return true;
    }
    return false;
  };

  Tahta.prototype.goz = function (p, c) {
    var y = this.yon, kenar = 0, i;
    for (i = 0; i < 4; i++) { var r = this.renk[p + y[i]]; if (r === 3) kenar = 1; else if (r !== c) return false; }
    var kotu = 0, x = this.capraz;
    for (i = 0; i < 4; i++) { var rr = this.renk[p + x[i]]; if (rr === 3 - c) kotu++; }
    return kenar ? kotu === 0 : kotu < 2;
  };

  Tahta.prototype.birlestir = function (a, b) {
    if (a === b) return a;
    if (this.boy[a] < this.boy[b]) { var t = a; a = b; b = t; }
    var s = b;
    do { this.bas[s] = a; s = this.sonraki[s]; } while (s !== b);
    var na = this.sonraki[a]; this.sonraki[a] = this.sonraki[b]; this.sonraki[b] = na;
    this.ozg[a] += this.ozg[b]; this.boy[a] += this.boy[b];
    return a;
  };

  Tahta.prototype.kaldir = function (h) {
    var s = h, n = 0, y = this.yon;
    do {
      this.renk[s] = 0; n++;
      for (var i = 0; i < 4; i++) { var q = s + y[i]; if (this.renk[q] === 1 || this.renk[q] === 2) this.ozg[this.bas[q]]++; }
      s = this.sonraki[s];
    } while (s !== h);
    return n;
  };

  // Yasallık önceden denetlenmiş olmalı. Alınan taş sayısını döndürür.
  Tahta.prototype.oyna = function (p, c) {
    var y = this.yon, i, q;
    this.renk[p] = c; this.bas[p] = p; this.sonraki[p] = p; this.ozg[p] = 0; this.boy[p] = 1;
    for (i = 0; i < 4; i++) { q = p + y[i]; var r = this.renk[q]; if (r === 0) this.ozg[p]++; else if (r !== 3) this.ozg[this.bas[q]]--; }
    var h = p;
    for (i = 0; i < 4; i++) { q = p + y[i]; if (this.renk[q] === c) h = this.birlestir(this.bas[q], h); }
    var alinan = 0, tekYer = 0;
    for (i = 0; i < 4; i++) {
      q = p + y[i];
      if (this.renk[q] === 3 - c && this.ozg[this.bas[q]] === 0) {
        var n = this.kaldir(this.bas[q]); alinan += n; if (n === 1) tekYer = q;
      }
    }
    h = this.bas[p];
    this.ko = (alinan === 1 && this.boy[h] === 1 && this.ozg[h] === 1) ? tekYer : 0;
    return alinan;
  };

  Tahta.prototype.yukle = function (d) {
    for (var p = 0; p < d.N * d.N; p++) if (d.b[p]) {
      var q = this.dis(p);
      if (this.renk[q] === 0) this.oyna(q, d.b[p]);
    }
    this.ko = 0;
  };

  // Rastgele oyun sonu; siyahın net puanını döndürür (komi düşülmüş)
  Tahta.prototype.sonaKadar = function (c, komi, sahiplik) {
    var A = this.A, bos = [], p, pas = 0, sinir = this.N * this.N * 3;
    for (p = 0; p < A; p++) if (this.renk[p] === 0) bos.push(p);
    var tazelendi = false;
    while (pas < 2 && sinir-- > 0) {
      var oynandi = false, n = bos.length;
      while (n > 0) {
        var i = (Math.random() * n) | 0;
        p = bos[i];
        if (this.renk[p] === 0 && this.yasal(p, c) && !this.goz(p, c)) {
          this.oyna(p, c); oynandi = true;
          bos[i] = bos[bos.length - 1]; bos.pop();
          break;
        }
        // Denenen yer listenin sonuna alınır
        n--; var t = bos[i]; bos[i] = bos[n]; bos[n] = t;
      }
      if (oynandi) {
        pas = 0; tazelendi = false;
        // Alınan taşların yerleri yeniden boşalmış olabilir; ara sıra listeyi tazele
        if (bos.length < 8 || Math.random() < 0.05) { bos = []; for (p = 0; p < A; p++) if (this.renk[p] === 0) bos.push(p); }
      } else if (!tazelendi) {
        // Pas geçmeden önce liste tazelenip aynı oyuncu yeniden dener
        tazelendi = true; bos = []; for (p = 0; p < A; p++) if (this.renk[p] === 0) bos.push(p);
        continue;
      } else { pas++; tazelendi = false; }
      c = 3 - c;
    }
    return this.puan(komi, sahiplik);
  };

  Tahta.prototype.puan = function (komi, sahiplik) {
    var s = 0, y = this.yon;
    for (var p = 0; p < this.A; p++) {
      var r = this.renk[p], o = 0;
      if (r === 1) o = 1; else if (r === 2) o = -1;
      else if (r === 0) {
        var gor = 0;
        for (var i = 0; i < 4; i++) { var rr = this.renk[p + y[i]]; if (rr === 1) gor |= 1; else if (rr === 2) gor |= 2; }
        o = gor === 1 ? 1 : gor === 2 ? -1 : 0;
      } else continue;
      s += o;
      if (sahiplik) sahiplik[p] += o;
    }
    return s - komi;
  };

  function anaTahta(d) {
    var t = new Tahta(d.N);
    t.yukle(d);
    return t;
  }

  // Düşünme: parça parça çalışır, bitince geri çağırır. seviye 1-3
  function dusun(d, seviye, bitti) {
    var G = kok.GoKural, N = d.N, kok0 = anaTahta(d), c = d.sira, komi = d.komi;
    var butce = { 1: 1500, 2: 8000, 3: 30000 }[seviye] || 8000;
    if (N >= 13) butce = Math.round(butce * 0.45);
    if (N >= 19) butce = Math.round(butce * 0.4);
    var kollar = [];
    for (var p = 0; p < N * N; p++) {
      var q = kok0.dis(p);
      if (kok0.renk[q] === 0 && !kok0.goz(q, c) && G.yasal(d, p)) kollar.push({ p: p, q: q, n: 0, w: 0 });
    }
    // Pas yalnız oyun ilerlemişse ya da rakip pas geçtiyse düşünülür
    if (d.pas > 0 || d.hamleSay > N * N * 0.6 || !kollar.length) kollar.push({ p: -1, q: -1, n: 0, w: 0 });
    if (kollar.length === 1) { setTimeout(function () { bitti(kollar[0].p); }, 0); return; }
    var t = new Tahta(N), toplam = 0, isaret = c === 1 ? 1 : -1;
    function parca() {
      var son = Math.min(butce, toplam + 600);
      for (; toplam < son; toplam++) {
        var en = null, enU = -1, ln = Math.log(toplam + 1);
        for (var i = 0; i < kollar.length; i++) {
          var k = kollar[i];
          var u = k.n ? k.w / k.n + Math.sqrt(1.4 * ln / k.n) : 10 + Math.random();
          if (u > enU) { enU = u; en = k; }
        }
        t.kopyala(kok0);
        var s;
        if (en.p === -1 && d.pas > 0) s = t.puan(komi, null); // iki pas: oyun burada biter
        else {
          if (en.p >= 0) t.oyna(en.q, c);
          s = t.sonaKadar(3 - c, komi, null);
        }
        en.n++; if (s * isaret > 0) en.w++;
      }
      if (toplam < butce) { setTimeout(parca, 0); return; }
      var secim = kollar[0];
      for (var j = 1; j < kollar.length; j++) if (kollar[j].n > secim.n) secim = kollar[j];
      // Umutsuz durumda da pas seçilir (oyun gereksiz uzamaz)
      var oran = secim.n ? secim.w / secim.n : 0;
      bitti(oran < 0.03 && d.hamleSay > N * N * 0.5 ? -1 : secim.p, oran);
    }
    setTimeout(parca, 0);
  }

  // Oyun sonu: her kesişimin sahiplik tahmini (-1 beyaz ... 1 siyah) ve ölü taşlar
  function oluTahmin(d, tekrar) {
    var N = d.N, t0 = anaTahta(d), t = new Tahta(N), sah = new Float64Array(t0.A), olu = {};
    tekrar = tekrar || 400;
    for (var i = 0; i < tekrar; i++) { t.kopyala(t0); t.sonaKadar(d.sira, d.komi, sah); }
    for (var p = 0; p < N * N; p++) {
      var o = sah[t0.dis(p)] / tekrar;
      if ((d.b[p] === 1 && o < -0.3) || (d.b[p] === 2 && o > 0.3)) olu[p] = 1;
    }
    return olu;
  }

  kok.GoZeka = { Tahta: Tahta, dusun: dusun, oluTahmin: oluTahmin };
})(typeof self !== 'undefined' ? self : globalThis);
