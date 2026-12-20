// game.vumatech.net/yonetim: anlık ziyaretçi ve oyuncu sayıları (Türkçe, yalnız yönetici görür)
export const YONETIM_SAYFASI = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Yönetim | VuMaTech GAME</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<style>
  :root { --zemin: #f6f3ee; --kart: #fff; --yazi: #1f2328; --soluk: #6b7280; --cizgi: #e5e0d8; --ana: #7a3e12; --yesil: #16a34a; --mavi: #2563eb; }
  @media (prefers-color-scheme: dark) { :root { --zemin: #16140f; --kart: #211e18; --yazi: #ece7de; --soluk: #a8a091; --cizgi: #3a342a; --ana: #e09a5b; } }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif; background: var(--zemin); color: var(--yazi); }
  header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 20px; background: var(--kart); border-bottom: 1px solid var(--cizgi); }
  header h1 { margin: 0; font-size: 18px; }
  header a { color: var(--soluk); font-size: 14px; text-decoration: none; }
  main { max-width: 1000px; margin: 0 auto; padding: 20px 16px 40px; }
  .ozet { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin-bottom: 18px; }
  .kutu { background: var(--kart); border: 1px solid var(--cizgi); border-radius: 12px; padding: 14px 16px; }
  .kutu small { display: block; color: var(--soluk); font-size: 13px; margin-bottom: 4px; }
  .kutu b { font-size: 30px; font-variant-numeric: tabular-nums; }
  .canli b::before { content: ""; display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--yesil); margin-right: 8px; vertical-align: middle; animation: nabiz 2s infinite; }
  @keyframes nabiz { 50% { opacity: .35; } }
  h2 { font-size: 15px; margin: 22px 0 8px; }
  table { width: 100%; border-collapse: collapse; background: var(--kart); border: 1px solid var(--cizgi); border-radius: 12px; overflow: hidden; font-variant-numeric: tabular-nums; }
  th, td { padding: 9px 12px; text-align: left; border-bottom: 1px solid var(--cizgi); font-size: 14px; }
  th { color: var(--soluk); font-weight: 600; font-size: 13px; }
  td.s, th.s { text-align: right; }
  tr:last-child td { border-bottom: 0; }
  .bos { color: var(--soluk); font-style: italic; }
  .grafik { background: var(--kart); border: 1px solid var(--cizgi); border-radius: 12px; padding: 14px; }
  .grafik svg { width: 100%; height: 190px; display: block; }
  .acik { display: flex; gap: 16px; font-size: 13px; color: var(--soluk); margin-top: 6px; }
  .acik i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 5px; vertical-align: -1px; }
  .not { color: var(--soluk); font-size: 13px; margin-top: 18px; }
  .not a { color: var(--ana); }
  #saat { color: var(--soluk); font-size: 13px; }
</style>
</head>
<body>
<header>
  <h1>VuMaTech GAME · Yönetim</h1>
  <span id="saat">Yükleniyor...</span>
  <a href="/">Siteye dön</a>
</header>
<main>
  <section class="ozet">
    <div class="kutu canli"><small>Şu an sitede</small><b id="toplam">0</b></div>
    <div class="kutu"><small>Çevrim içi maçta</small><b id="mac">0</b></div>
    <div class="kutu"><small>Bugün tekil ziyaretçi</small><b id="tekil">0</b></div>
    <div class="kutu"><small>Bugün en çok aynı anda</small><b id="zirve">0</b></div>
  </section>

  <h2>Şu an hangi sayfada</h2>
  <table><thead><tr><th>Sayfa</th><th class="s">Kişi</th><th class="s">Çevrim içi maçta</th></tr></thead><tbody id="anlik"></tbody></table>

  <h2>Son 30 gün</h2>
  <div class="grafik"><svg id="cizim" viewBox="0 0 600 190" preserveAspectRatio="none"></svg>
    <div class="acik"><span><i style="background:var(--mavi)"></i>Tekil ziyaretçi</span><span><i style="background:var(--ana)"></i>En çok aynı anda</span></div>
  </div>

  <h2>Bugün oyun oyun</h2>
  <table><thead><tr><th>Sayfa</th><th class="s">Tekil ziyaretçi</th><th class="s">En çok aynı anda</th></tr></thead><tbody id="bugun"></tbody></table>

  <p class="not">Sayılar her 10 saniyede yenilenir. Aynı kişinin birden çok sekmesi bir kişi sayılır. Sayfa okunma ve kaynak istatistikleri için <a href="https://sayac.vumatech.net/yonetim" target="_blank" rel="noopener">VuMa Sayaç</a>.</p>
</main>
<script>
(function () {
  var ADLAR = {
    ana: 'Ana sayfa', 'toguz-korgool': 'Тогуз коргоол', mangala: 'Mangala', 'dokuz-tas': 'Dokuz Taş', 'uc-tas': 'Üç Taş',
    ordo: 'Ordo', 'kok-boru': 'Kök Börü', timur: 'Timur satrancı', 'bes-tas': 'Beş Taş', satranc: 'Satranç', tavla: 'Tavla',
    dama: 'Türk daması', kerpic: 'Kerpiç', okey: 'Okey', batak: 'Batak', pisti: 'Pişti', 'pis-yedili': 'Pis Yedili', xox: 'XOX',
    reversi: 'Reversi', go: 'Go', sudoku: 'Sudoku'
  };
  function ad(k) { return ADLAR[k] || k; }
  function hucre(metin, sinif) { var td = document.createElement('td'); td.textContent = metin; if (sinif) td.className = sinif; return td; }
  function tabloYaz(govde, satirlar, bosMetin) {
    govde.textContent = '';
    if (!satirlar.length) { var tr = document.createElement('tr'), td = hucre(bosMetin, 'bos'); td.colSpan = 3; tr.appendChild(td); govde.appendChild(tr); return; }
    satirlar.forEach(function (s) { var tr = document.createElement('tr'); s.forEach(function (h, i) { tr.appendChild(hucre(h, i ? 's' : '')); }); govde.appendChild(tr); });
  }
  function grafik(gunler) {
    var svg = document.getElementById('cizim'), G = 600, Y = 190, alt = 22;
    var veri = gunler.slice().reverse(), en = 1;
    veri.forEach(function (g) { en = Math.max(en, g.tekil, g.zirve); });
    var w = G / Math.max(veri.length, 1), h = '';
    veri.forEach(function (g, i) {
      var x = i * w, ht = (Y - alt - 8) * g.tekil / en, hz = (Y - alt - 8) * g.zirve / en, bw = Math.max(2, w * 0.36);
      h += '<rect x="' + (x + w * 0.12) + '" y="' + (Y - alt - ht) + '" width="' + bw + '" height="' + ht + '" fill="#2563eb" rx="2"><title>' + g.gun + ': ' + g.tekil + ' tekil</title></rect>';
      h += '<rect x="' + (x + w * 0.52) + '" y="' + (Y - alt - hz) + '" width="' + bw + '" height="' + hz + '" fill="#b4672a" rx="2"><title>' + g.gun + ': en çok ' + g.zirve + ' aynı anda</title></rect>';
      if (veri.length <= 10 || i % Math.ceil(veri.length / 8) === 0) h += '<text x="' + (x + w / 2) + '" y="' + (Y - 6) + '" font-size="11" text-anchor="middle" fill="currentColor" opacity=".6">' + g.gun.slice(8, 10) + '.' + g.gun.slice(5, 7) + '</text>';
    });
    h += '<text x="4" y="12" font-size="11" fill="currentColor" opacity=".6">' + en + '</text>';
    svg.innerHTML = h;
  }
  function yenile() {
    fetch('/yonetim/veri', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (v) {
      document.getElementById('toplam').textContent = v.toplam;
      document.getElementById('mac').textContent = v.mac;
      var b = (v.gunler[0] && v.gunler[0].gun === new Date().toISOString().slice(0, 10)) ? v.gunler[0] : { tekil: 0, zirve: 0 };
      document.getElementById('tekil').textContent = b.tekil;
      document.getElementById('zirve').textContent = b.zirve;
      var anlik = Object.keys(v.oyunlar).map(function (k) { return [k, v.oyunlar[k]]; })
        .sort(function (a, c) { return c[1].kisi - a[1].kisi; })
        .map(function (x) { return [ad(x[0]), x[1].kisi, x[1].mac]; });
      tabloYaz(document.getElementById('anlik'), anlik, 'Şu an sitede kimse yok.');
      tabloYaz(document.getElementById('bugun'), v.bugunSayfalar.map(function (s) { return [ad(s.sayfa), s.tekil, s.zirve]; }), 'Bugün henüz ziyaret yok.');
      grafik(v.gunler);
      document.getElementById('saat').textContent = 'Son güncelleme ' + new Date(v.simdi).toLocaleTimeString('tr-TR');
    }).catch(function () { document.getElementById('saat').textContent = 'Veri alınamadı, yeniden denenecek.'; });
  }
  yenile();
  setInterval(yenile, 10000);
})();
</script>
</body>
</html>
`;
