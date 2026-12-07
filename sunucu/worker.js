// game.vumatech.net çevrim içi sunucusu: oda (maç) ve eşleştirme
// Cloudflare Worker + Durable Objects. Hamleler sunucuda kurala göre doğrulanır.

import { DurableObject } from 'cloudflare:workers';

const IZINLI_KOKENLER = ['https://game.vumatech.net', 'https://game-5d5.pages.dev', 'http://localhost:8765'];
const OYUNLAR = ['toguz', 'mangala'];

/* ---------------- Oyun kuralları (istemcideki kurallarla birebir) ---------------- */

const TOGUZ = {
  baslangic() {
    return { c: Array(18).fill(9), k: [0, 0], tuz: [-1, -1], sira: 0, bitti: false };
  },
  yasal(d, i) {
    return !d.bitti && Number.isInteger(i) && i >= d.sira * 9 && i < d.sira * 9 + 9 && d.c[i] > 0;
  },
  oyna(d, i) {
    const p = d.sira, r = 1 - p;
    const birak = (pos) => {
      if (d.tuz[0] === pos) d.k[0]++;
      else if (d.tuz[1] === pos) d.k[1]++;
      else d.c[pos]++;
    };
    let n = d.c[i], pos;
    d.c[i] = 0;
    if (n === 1) { pos = (i + 1) % 18; birak(pos); }
    else { pos = i; for (let s = 0; s < n; s++) { if (s > 0) pos = (pos + 1) % 18; birak(pos); } }
    if ((pos < 9 ? 0 : 1) === r && d.tuz[0] !== pos && d.tuz[1] !== pos) {
      const adet = d.c[pos];
      if (adet % 2 === 0) { d.k[p] += adet; d.c[pos] = 0; }
      else if (adet === 3 && d.tuz[p] === -1) {
        const yerel = pos % 9, rt = d.tuz[r] === -1 ? -1 : d.tuz[r] % 9;
        if (yerel !== 8 && yerel !== rt) { d.tuz[p] = pos; d.k[p] += 3; d.c[pos] = 0; }
      }
    }
    d.sira = r;
    if (d.k[0] >= 82 || d.k[1] >= 82 || (d.k[0] === 81 && d.k[1] === 81)) { d.bitti = true; return; }
    let var_ = false;
    for (let j = d.sira * 9; j < d.sira * 9 + 9; j++) if (d.c[j] > 0) var_ = true;
    if (!var_) {
      const o = 1 - d.sira;
      for (let j = o * 9; j < o * 9 + 9; j++) { d.k[o] += d.c[j]; d.c[j] = 0; }
      d.bitti = true;
    }
  },
  kazanan(d) { return d.k[0] === d.k[1] ? -1 : (d.k[0] > d.k[1] ? 0 : 1); }
};

const MANGALA = {
  baslangic() {
    const c = [];
    for (let i = 0; i < 14; i++) c.push(i === 6 || i === 13 ? 0 : 4);
    return { c, sira: 0, bitti: false };
  },
  yasal(d, i) {
    const bas = d.sira === 0 ? 0 : 7;
    return !d.bitti && Number.isInteger(i) && i >= bas && i < bas + 6 && d.c[i] > 0;
  },
  oyna(d, i) {
    const H = [6, 13], p = d.sira, rh = H[1 - p];
    let n = d.c[i], pos = i;
    d.c[i] = 0;
    const ilerle = () => { do { pos = (pos + 1) % 14; } while (pos === rh); };
    if (n === 1) { ilerle(); d.c[pos]++; }
    else for (let s = 0; s < n; s++) { if (s > 0) ilerle(); d.c[pos]++; }
    const kuyu = pos !== 6 && pos !== 13, sahip = pos <= 6 ? 0 : 1;
    let tekrar = false;
    if (pos === H[p]) tekrar = true;
    else if (kuyu && sahip !== p && d.c[pos] % 2 === 0) { d.c[H[p]] += d.c[pos]; d.c[pos] = 0; }
    else if (kuyu && sahip === p && d.c[pos] === 1 && d.c[12 - pos] > 0) {
      d.c[H[p]] += 1 + d.c[12 - pos]; d.c[pos] = 0; d.c[12 - pos] = 0;
    }
    for (let q = 0; q < 2; q++) {
      const bas = q === 0 ? 0 : 7;
      let top = 0;
      for (let j = bas; j < bas + 6; j++) top += d.c[j];
      if (top === 0) {
        const ob = q === 0 ? 7 : 0;
        for (let j = ob; j < ob + 6; j++) { d.c[H[q]] += d.c[j]; d.c[j] = 0; }
        d.bitti = true;
        break;
      }
    }
    if (!d.bitti && !tekrar) d.sira = 1 - p;
  },
  kazanan(d) { return d.c[6] === d.c[13] ? -1 : (d.c[6] > d.c[13] ? 0 : 1); }
};

const KURALLAR = { toguz: TOGUZ, mangala: MANGALA };

/* ---------------- Yardımcılar ---------------- */

function kokenBasliklari(istek) {
  const koken = istek.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': IZINLI_KOKENLER.includes(koken) ? koken : IZINLI_KOKENLER[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function json(istek, veri, durum = 200) {
  return new Response(JSON.stringify(veri), {
    status: durum,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...kokenBasliklari(istek) }
  });
}

const KOD_HARFLERI = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function yeniKod() {
  const b = new Uint8Array(6);
  crypto.getRandomValues(b);
  let s = '';
  for (const x of b) s += KOD_HARFLERI[x % KOD_HARFLERI.length];
  return s;
}

function temizAd(ad) {
  return String(ad || '').replace(/[<>&"'`]/g, '').trim().slice(0, 24) || 'Oyuncu';
}

function temizId(id) {
  const s = String(id || '');
  return /^[A-Za-z0-9_-]{8,64}$/.test(s) ? s : null;
}

function kokenUygun(istek) {
  const koken = istek.headers.get('Origin');
  return !koken || IZINLI_KOKENLER.includes(koken);
}

/* ---------------- Oda: tek bir maç ---------------- */

export class Oda extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.blockConcurrencyWhile(async () => {
      this.kayit = (await this.ctx.storage.get('kayit')) || null;
    });
  }

  async kaydet() { await this.ctx.storage.put('kayit', this.kayit); }

  async fetch(istek) {
    const url = new URL(istek.url);
    if (url.pathname === '/kur') {
      const oyun = url.searchParams.get('oyun');
      if (!this.kayit) {
        this.kayit = { oyun, kod: url.searchParams.get('kod'), oyuncular: [null, null], durum: null, hamleNo: 0, olusma: Date.now(), rovans: [false, false] };
        await this.kaydet();
      }
      return new Response('ok');
    }
    if (istek.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket gerekli', { status: 426 });
    if (!this.kayit) return new Response('Oda yok', { status: 404 });

    const id = temizId(url.searchParams.get('id'));
    if (!id) return new Response('Geçersiz kimlik', { status: 400 });
    const ad = temizAd(url.searchParams.get('ad'));
    const av = Math.max(0, Math.min(15, parseInt(url.searchParams.get('av'), 10) || 0));

    let koltuk = this.kayit.oyuncular.findIndex((o) => o && o.id === id);
    if (koltuk === -1) {
      koltuk = this.kayit.oyuncular.findIndex((o) => !o);
      if (koltuk === -1) return new Response('Oda dolu', { status: 409 });
      this.kayit.oyuncular[koltuk] = { id, ad, av };
    } else {
      this.kayit.oyuncular[koltuk].ad = ad;
      this.kayit.oyuncular[koltuk].av = av;
    }
    if (!this.kayit.durum && this.kayit.oyuncular[0] && this.kayit.oyuncular[1]) {
      this.kayit.durum = KURALLAR[this.kayit.oyun].baslangic();
      this.kayit.hamleNo = 0;
    }
    await this.kaydet();

    // Aynı oyuncunun eski bağlantısını kapat
    for (const ws of this.ctx.getWebSockets('k' + koltuk)) {
      try { ws.close(4000, 'yeni-baglanti'); } catch (e) {}
    }
    const [istemci, sunucu] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(sunucu, ['k' + koltuk]);
    sunucu.serializeAttachment({ koltuk });
    this.yayinla({ tip: 'oda' });
    return new Response(null, { status: 101, webSocket: istemci });
  }

  bagliMi(koltuk) { return this.ctx.getWebSockets('k' + koltuk).length > 0; }

  odaMesaji(koltuk, ekstra) {
    const k = this.kayit;
    return {
      tip: 'oda', oyun: k.oyun, kod: k.kod, koltuk,
      oyuncular: k.oyuncular.map((o, i) => (o ? { ad: o.ad, av: o.av || 0, bagli: this.bagliMi(i) } : null)),
      durum: k.durum, hamleNo: k.hamleNo, rovans: k.rovans, sonuc: k.sonuc || null, ...ekstra
    };
  }

  yayinla(ekstra) {
    for (const ws of this.ctx.getWebSockets()) {
      const { koltuk } = ws.deserializeAttachment() || {};
      try { ws.send(JSON.stringify(this.odaMesaji(koltuk, ekstra))); } catch (e) {}
    }
  }

  async webSocketMessage(ws, veri) {
    let m;
    try { m = JSON.parse(veri); } catch (e) { return; }
    const { koltuk } = ws.deserializeAttachment() || {};
    const k = this.kayit;
    if (!k) return;

    if (m.tip === 'hamle') {
      const d = k.durum;
      if (!d || d.bitti || d.sira !== koltuk || m.hamleNo !== k.hamleNo || !KURALLAR[k.oyun].yasal(d, m.i)) {
        ws.send(JSON.stringify(this.odaMesaji(koltuk, { tip: 'oda', hata: 'gecersiz-hamle' })));
        return;
      }
      KURALLAR[k.oyun].oyna(d, m.i);
      k.hamleNo++;
      if (d.bitti) k.sonuc = { kazanan: KURALLAR[k.oyun].kazanan(d), neden: 'oyun' };
      await this.kaydet();
      this.yayinla({ tip: 'hamle', i: m.i, oynayan: koltuk });
    } else if (m.tip === 'teslim') {
      if (!k.durum || k.durum.bitti) return;
      k.durum.bitti = true;
      k.sonuc = { kazanan: 1 - koltuk, neden: 'teslim' };
      await this.kaydet();
      this.yayinla({ tip: 'oda', sonuc: k.sonuc });
    } else if (m.tip === 'rovans') {
      if (!k.durum || !k.durum.bitti) return;
      k.rovans[koltuk] = true;
      if (k.rovans[0] && k.rovans[1]) {
        // Rövanşta ilk hamle sırası el değiştirir
        k.baslayan = 1 - (k.baslayan || 0);
        k.durum = KURALLAR[k.oyun].baslangic();
        k.durum.sira = k.baslayan;
        k.hamleNo = 0; k.rovans = [false, false]; k.sonuc = null;
        await this.kaydet();
        this.yayinla({ tip: 'oda', yeniOyun: true });
        return;
      }
      await this.kaydet();
      this.yayinla({ tip: 'oda' });
    } else if (m.tip === 'sohbet') {
      const metin = String(m.metin || '').slice(0, 200).replace(/[<>]/g, '');
      if (metin) this.yayinla({ tip: 'oda', sohbet: { koltuk, metin } });
    } else if (m.tip === 'ping') {
      ws.send('{"tip":"pong"}');
    }
  }

  async webSocketClose() { this.yayinla({ tip: 'oda' }); }
  async webSocketError() { this.yayinla({ tip: 'oda' }); }
}

/* ---------------- Lobi: rastgele rakip eşleştirme (oyun başına bir tane) ---------------- */

export class Lobi extends DurableObject {
  async fetch(istek) {
    if (istek.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket gerekli', { status: 426 });
    const url = new URL(istek.url);
    const id = temizId(url.searchParams.get('id'));
    if (!id) return new Response('Geçersiz kimlik', { status: 400 });
    const oyun = url.searchParams.get('oyun');

    const [istemci, sunucu] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(sunucu);
    sunucu.serializeAttachment({ id });

    // Bekleyen başka biri var mı?
    const bekleyen = this.ctx.getWebSockets().find((ws) => {
      if (ws === sunucu) return false;
      const a = ws.deserializeAttachment() || {};
      return a.id !== id && !a.eslesti;
    });
    if (bekleyen) {
      const kod = yeniKod();
      const oda = this.env.ODA.get(this.env.ODA.idFromName(kod));
      await oda.fetch(`https://oda/kur?oyun=${oyun}&kod=${kod}`);
      for (const ws of [bekleyen, sunucu]) {
        const a = ws.deserializeAttachment() || {};
        ws.serializeAttachment({ ...a, eslesti: true });
        try { ws.send(JSON.stringify({ tip: 'eslesti', kod })); ws.close(1000, 'eslesti'); } catch (e) {}
      }
    } else {
      sunucu.send(JSON.stringify({ tip: 'bekle' }));
    }
    return new Response(null, { status: 101, webSocket: istemci });
  }
  async webSocketMessage(ws, veri) { if (veri === 'ping') ws.send('pong'); }
}

/* ---------------- Giriş noktası ---------------- */

export default {
  async fetch(istek, env) {
    const url = new URL(istek.url);
    if (istek.method === 'OPTIONS') return new Response(null, { headers: kokenBasliklari(istek) });
    if (!kokenUygun(istek)) return new Response('İzin yok', { status: 403 });

    const parca = url.pathname.split('/').filter(Boolean);

    if (parca[0] === 'durum') return json(istek, { ok: true, oyunlar: OYUNLAR });

    // POST /oda?oyun=toguz : yeni oda kodu
    if (parca[0] === 'oda' && parca.length === 1 && istek.method === 'POST') {
      const oyun = url.searchParams.get('oyun');
      if (!OYUNLAR.includes(oyun)) return json(istek, { hata: 'oyun' }, 400);
      const kod = yeniKod();
      const oda = env.ODA.get(env.ODA.idFromName(kod));
      await oda.fetch(`https://oda/kur?oyun=${oyun}&kod=${kod}`);
      return json(istek, { kod });
    }

    // GET /oda/KOD/ws : odaya bağlan
    if (parca[0] === 'oda' && parca.length === 3 && parca[2] === 'ws') {
      const kod = parca[1].toUpperCase();
      if (!/^[A-Z0-9]{6}$/.test(kod)) return new Response('Geçersiz kod', { status: 400 });
      const oda = env.ODA.get(env.ODA.idFromName(kod));
      return oda.fetch(istek);
    }

    // GET /eslestir/OYUN : rastgele rakip
    if (parca[0] === 'eslestir' && parca.length === 2) {
      const oyun = parca[1];
      if (!OYUNLAR.includes(oyun)) return new Response('Geçersiz oyun', { status: 400 });
      const lobi = env.LOBI.get(env.LOBI.idFromName(oyun));
      const u = new URL(istek.url);
      u.searchParams.set('oyun', oyun);
      return lobi.fetch(new Request(u, istek));
    }

    return new Response('VuMaTech Game', { status: 404 });
  }
};
