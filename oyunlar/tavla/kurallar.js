/* Tavla kuralları: tarayıcıda ve sunucuda aynı dosya kullanılır.
   Her oyuncu tahtayı kendi bakışıyla tutar: k[p][i], p oyuncusunun kendi i. hanesindeki pul sayısı.
   i = 0..23; 0 eve en yakın hane (pul 0'dan çıkar), 23 en uzak. Rakibin i hanesi bizim 23-i hanemizdir.
   Kırık pul: bar[p]; toplanan pul: cik[p]. Adım: { f, z }, f = 24 kırıktan giriş demektir. */
(function (kok) {
  'use strict';

  var BAR = 24, PUL = 15;

  function zarAt() {
    var c = kok.crypto || (typeof crypto !== 'undefined' ? crypto : null);
    if (c && c.getRandomValues) {
      var b = new Uint8Array(1);
      do { c.getRandomValues(b); } while (b[0] >= 252);
      return (b[0] % 6) + 1;
    }
    return 1 + Math.floor(Math.random() * 6);
  }

  function bosTahta() { var a = []; for (var i = 0; i < 24; i++) a.push(0); return a; }

  function baslangic() {
    var d = { k: [bosTahta(), bosTahta()], bar: [0, 0], cik: [0, 0], sira: 0, zar: [], bitti: false, tur: 0 };
    for (var p = 0; p < 2; p++) { d.k[p][23] = 2; d.k[p][12] = 5; d.k[p][7] = 3; d.k[p][5] = 5; }
    // Açılış: herkes bir zar atar, büyük atan iki zarla başlar
    var a, b;
    do { a = zarAt(); b = zarAt(); } while (a === b);
    d.sira = a > b ? 0 : 1;
    d.zar = [a, b];
    d.acilis = [a, b];
    return d;
  }

  function kopya(d) {
    return { k: [d.k[0].slice(), d.k[1].slice()], bar: d.bar.slice(), cik: d.cik.slice(), sira: d.sira, zar: d.zar.slice(), bitti: d.bitti, tur: d.tur };
  }

  function zarlar(zar) { return zar[0] === zar[1] ? [zar[0], zar[0], zar[0], zar[0]] : [zar[0], zar[1]]; }

  // Tek adım yasal mı? (oyuncu p, kaynak f, zar z)
  function adimYasal(d, p, f, z) {
    var k = d.k[p], o = d.k[1 - p];
    if (d.bar[p] > 0) { if (f !== BAR) return false; }
    else if (f === BAR || f < 0 || f > 23 || k[f] <= 0) return false;
    var t = (f === BAR ? 24 : f) - z;
    if (t >= 0) return o[23 - t] < 2;
    // Pul toplama: bütün pullar evde olmalı
    if (d.bar[p] > 0) return false;
    for (var i = 6; i < 24; i++) if (k[i]) return false;
    if (t === -1) return true;
    for (var j = f + 1; j < 6; j++) if (k[j]) return false;
    return true;
  }

  // Adımı uygula; geri almak için kayıt döner
  function adimYap(d, p, f, z) {
    var k = d.k[p], o = d.k[1 - p], t = (f === BAR ? 24 : f) - z, vurdu = false;
    if (f === BAR) d.bar[p]--; else k[f]--;
    if (t >= 0) {
      if (o[23 - t] === 1) { o[23 - t] = 0; d.bar[1 - p]++; vurdu = true; }
      k[t]++;
    } else d.cik[p]++;
    return { p: p, f: f, z: z, t: t, vurdu: vurdu };
  }

  function adimGeri(d, g) {
    var k = d.k[g.p], o = d.k[1 - g.p];
    if (g.t >= 0) { k[g.t]--; if (g.vurdu) { o[23 - g.t] = 1; d.bar[1 - g.p]--; } }
    else d.cik[g.p]--;
    if (g.f === BAR) d.bar[g.p]++; else k[g.f]++;
  }

  function tekAdimlar(d, p, kalan) {
    var l = [], gorulen = {};
    for (var a = 0; a < kalan.length; a++) {
      var z = kalan[a];
      if (gorulen[z]) continue;
      gorulen[z] = 1;
      if (d.bar[p] > 0) { if (adimYasal(d, p, BAR, z)) l.push({ f: BAR, z: z }); continue; }
      for (var f = 0; f < 24; f++) if (d.k[p][f] && adimYasal(d, p, f, z)) l.push({ f: f, z: z });
    }
    return l;
  }

  function cikar(kalan, z) { var c = kalan.slice(); c.splice(c.indexOf(z), 1); return c; }

  // Kalan zarlarla en çok kaç adım oynanabilir
  function enCok(d, p, kalan) {
    if (!kalan.length) return 0;
    var l = tekAdimlar(d, p, kalan), en = 0;
    for (var i = 0; i < l.length; i++) {
      var g = adimYap(d, p, l[i].f, l[i].z);
      var v = 1 + enCok(d, p, cikar(kalan, l[i].z));
      adimGeri(d, g);
      if (v > en) en = v;
      if (en === kalan.length) break;
    }
    return en;
  }

  // Tur ortasında şu an oynanabilecek adımlar (en çok zar kuralı ve büyük zar kuralı dahil)
  // yapilan: bu turda yapılmış adım sayısı, toplam: turun başındaki en çok adım
  function secenekler(d, p, kalan, yapilan, toplam, tamZar) {
    var gerek = toplam - yapilan;
    if (gerek <= 0) return [];
    var l = tekAdimlar(d, p, kalan), sonuc = [];
    for (var i = 0; i < l.length; i++) {
      var g = adimYap(d, p, l[i].f, l[i].z);
      var v = 1 + enCok(d, p, cikar(kalan, l[i].z));
      adimGeri(d, g);
      if (v === gerek) sonuc.push(l[i]);
    }
    // Yalnız bir zar oynanabiliyorsa ve iki farklı zar varsa büyüğü oynanmalı
    if (toplam === 1 && tamZar && tamZar[0] !== tamZar[1] && yapilan === 0) {
      var buyuk = Math.max(tamZar[0], tamZar[1]);
      var b = sonuc.filter(function (s) { return s.z === buyuk; });
      if (b.length) sonuc = b;
    }
    return sonuc;
  }

  function turBasi(d) {
    var kalan = zarlar(d.zar);
    return { kalan: kalan, toplam: enCok(d, d.sira, kalan) };
  }

  // Bütün turu doğrula: adimlar = [{f, z}, ...]
  function turYasal(d, adimlar) {
    if (d.bitti || !Array.isArray(adimlar) || adimlar.length > 4) return false;
    var c = kopya(d), p = c.sira, bas = turBasi(c), kalan = bas.kalan;
    if (adimlar.length !== bas.toplam) return false;
    for (var i = 0; i < adimlar.length; i++) {
      var a = adimlar[i];
      if (!a || !Number.isInteger(a.f) || !Number.isInteger(a.z)) return false;
      var s = secenekler(c, p, kalan, i, bas.toplam, c.zar);
      if (!s.some(function (x) { return x.f === a.f && x.z === a.z; })) return false;
      adimYap(c, p, a.f, a.z);
      kalan = cikar(kalan, a.z);
    }
    return true;
  }

  // Turu uygula, sırayı geçir ve yeni zar at. Hiç oynayamayan oyuncunun turu kendiliğinden geçer.
  function turOyna(d, adimlar, zarFn) {
    var p = d.sira;
    for (var i = 0; i < adimlar.length; i++) adimYap(d, p, adimlar[i].f, adimlar[i].z);
    d.sonTur = { p: p, zar: d.zar.slice(), adimlar: adimlar.slice() };
    d.paslar = [];
    d.acilis = null;
    if (d.cik[p] === PUL) { d.bitti = true; d.kazanan = p; d.puan = d.cik[1 - p] === 0 ? 2 : 1; d.zar = []; return; }
    d.tur++;
    zarFn = zarFn || zarAt;
    for (var dongu = 0; dongu < 20; dongu++) {
      d.sira = 1 - d.sira;
      d.zar = [zarFn(), zarFn()];
      if (turBasi(d).toplam > 0) return;
      d.paslar.push({ p: d.sira, zar: d.zar.slice() });
    }
  }

  function pip(d, p) {
    var t = d.bar[p] * 25;
    for (var i = 0; i < 24; i++) t += d.k[p][i] * (i + 1);
    return t;
  }

  var T = {
    BAR: BAR, PUL: PUL, zarAt: zarAt, baslangic: baslangic, kopya: kopya, zarlar: zarlar,
    adimYasal: adimYasal, adimYap: adimYap, adimGeri: adimGeri, tekAdimlar: tekAdimlar,
    enCok: enCok, secenekler: secenekler, turBasi: turBasi, turYasal: turYasal, turOyna: turOyna, pip: pip, cikar: cikar
  };
  kok.TavlaKural = T;
})(typeof self !== 'undefined' ? self : globalThis);
