/* Ordo fiziği: üstten görünüş, diskler, sürtünme ve esnek çarpışma.
   Birimler tahta koordinatı (ordonun yarıçapı R = 1). */
(function (kok) {
  'use strict';

  var R = 1, ASIK_R = 0.068, SAKA_R = 0.09, SURTUNME = 1.15, ESNEK = 0.86, DT = 1 / 240;

  function kur(say) {
    // Aşıklar ortada yatay bir sıra: ortadaki hân aşığı
    var asiklar = [], ara = ASIK_R * 2.35, bas = -(say - 1) / 2 * ara;
    for (var i = 0; i < say; i++) asiklar.push({ x: bas + i * ara, y: 0, vx: 0, vy: 0, r: ASIK_R, m: 1, han: i === (say - 1) / 2, dis: false, a: Math.random() * 6.28 });
    return asiklar;
  }

  // Tüm diskler durana kadar ya da adim sınırına kadar ilerletir; olay listesini döndürür
  function adimla(diskler, n) {
    var olay = 0;
    for (var s = 0; s < n; s++) {
      var hareket = false;
      for (var i = 0; i < diskler.length; i++) {
        var d = diskler[i];
        if (d.dis && d.uzak) continue;
        var h = Math.hypot(d.vx, d.vy);
        if (h > 0) {
          var yeni = Math.max(0, h - SURTUNME * DT);
          d.vx *= yeni / h; d.vy *= yeni / h;
          d.x += d.vx * DT; d.y += d.vy * DT;
          // Halkadan çok uzaklaşan disk durdurulur (görüş alanında kalır)
          if (d.x * d.x + d.y * d.y > 1.6) { d.vx = d.vy = 0; yeni = 0; }
          if (yeni > 0) hareket = true;
          d.a += h * DT * 9;
        }
      }
      for (var a = 0; a < diskler.length; a++) for (var b = a + 1; b < diskler.length; b++) {
        var p = diskler[a], q = diskler[b];
        var dx = q.x - p.x, dy = q.y - p.y, dd = Math.hypot(dx, dy), min = p.r + q.r;
        if (dd >= min || dd === 0) continue;
        var nx = dx / dd, ny = dy / dd;
        // Örtüşmeyi kütleye göre ayır
        var ort = (min - dd), tm = p.m + q.m;
        p.x -= nx * ort * q.m / tm; p.y -= ny * ort * q.m / tm;
        q.x += nx * ort * p.m / tm; q.y += ny * ort * p.m / tm;
        var rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rv > 0) continue;
        var j = -(1 + ESNEK) * rv / (1 / p.m + 1 / q.m);
        p.vx -= j * nx / p.m; p.vy -= j * ny / p.m;
        q.vx += j * nx / q.m; q.vy += j * ny / q.m;
        olay++;
      }
      if (!hareket) return { durdu: true, olay: olay };
    }
    return { durdu: false, olay: olay };
  }

  function disarida(d) { return Math.hypot(d.x, d.y) > R + d.r * 0.2; }

  function kopya(diskler) { return diskler.map(function (d) { var c = {}; for (var k in d) c[k] = d[k]; return c; }); }

  // Bir atışı sonuna kadar dener: dışarı çıkan aşıkları ve sakanın durduğu yeri verir
  function dene(asiklar, saka, vx, vy) {
    var a = kopya(asiklar.filter(function (x) { return !x.dis; })), s = { x: saka.x, y: saka.y, vx: vx, vy: vy, r: SAKA_R, m: 2.2, saka: true, a: 0 };
    var hepsi = a.concat([s]);
    adimla(hepsi, 240 * 12);
    var cikan = a.filter(disarida);
    return { cikan: cikan, sakaIcerde: !disarida(s), puan: cikan.reduce(function (t, x) { return t + (x.han ? 3 : 1); }, 0) };
  }

  kok.OrdoFizik = { R: R, ASIK_R: ASIK_R, SAKA_R: SAKA_R, kur: kur, adimla: adimla, disarida: disarida, dene: dene, kopya: kopya };
})(typeof self !== 'undefined' ? self : globalThis);
