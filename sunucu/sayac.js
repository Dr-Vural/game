// game.vumatech.net çevrim içi sunucusu: sitede şu an kaç kişi olduğu ve yönetim sayfası

import { DurableObject } from 'cloudflare:workers';
import { YONETIM_SAYFASI } from './yonetim-sayfasi.js';

/* ---------------- Sayaç: sitede şu an kimler var (tek nesne) ---------------- */

// Her açık sayfa buraya bir WebSocket bağlantısı açar. Sayılar bağlantılardan hesaplanır;
// günlük tekil ziyaretçi ve en yüksek eş zamanlı sayı SQLite'ta tutulur.
const SAYFA_DESENI = /^[a-z0-9-]{2,24}$/;

function bugun(t = Date.now()) { return new Date(t).toISOString().slice(0, 10); }

export class Sayac extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS ziyaret (gun TEXT, id TEXT, sayfa TEXT, PRIMARY KEY (gun, id, sayfa))`);
    this.sql.exec(`CREATE TABLE IF NOT EXISTS gunluk (gun TEXT, sayfa TEXT, tekil INTEGER DEFAULT 0, zirve INTEGER DEFAULT 0, PRIMARY KEY (gun, sayfa))`);
    // Canlılık yoklaması nesneyi uyandırmadan yanıtlanır
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  acik() {
    return this.ctx.getWebSockets().filter((ws) => ws.readyState === 1).map((ws) => ws.deserializeAttachment() || {});
  }

  // Aynı kişinin birden çok sekmesi bir kişi sayılır
  ozet() {
    const kisi = new Set(), mac = new Set(), sayfalar = {};
    for (const a of this.acik()) {
      if (!a.id) continue;
      kisi.add(a.id);
      if (a.mac) mac.add(a.id);
      const s = sayfalar[a.sayfa] || (sayfalar[a.sayfa] = { kisi: new Set(), mac: new Set() });
      s.kisi.add(a.id);
      if (a.mac) s.mac.add(a.id);
    }
    const oyunlar = {};
    for (const k in sayfalar) oyunlar[k] = { kisi: sayfalar[k].kisi.size, mac: sayfalar[k].mac.size };
    return { toplam: kisi.size, mac: mac.size, oyunlar };
  }

  zirveYaz(o) {
    const gun = bugun();
    const yaz = (sayfa, n) => this.sql.exec(
      `INSERT INTO gunluk (gun, sayfa, zirve) VALUES (?, ?, ?) ON CONFLICT (gun, sayfa) DO UPDATE SET zirve = MAX(zirve, excluded.zirve)`, gun, sayfa, n);
    yaz('*', o.toplam);
    for (const k in o.oyunlar) yaz(k, o.oyunlar[k].kisi);
  }

  ziyaretYaz(id, sayfa) {
    const gun = bugun();
    for (const s of ['*', sayfa]) {
      const r = this.sql.exec(`INSERT OR IGNORE INTO ziyaret (gun, id, sayfa) VALUES (?, ?, ?)`, gun, id, s);
      if (r.rowsWritten > 0) {
        this.sql.exec(`INSERT INTO gunluk (gun, sayfa, tekil) VALUES (?, ?, 1) ON CONFLICT (gun, sayfa) DO UPDATE SET tekil = tekil + 1`, gun, s);
      }
    }
  }

  // Değişiklikler birkaç saniyede bir toplanıp bütün sayfalara gönderilir
  async yayinIste() {
    if ((await this.ctx.storage.getAlarm()) == null) await this.ctx.storage.setAlarm(Date.now() + 3000);
  }

  async alarm() {
    const o = this.ozet();
    this.zirveYaz(o);
    const mesaj = JSON.stringify({ tip: 'sayi', ...o });
    for (const ws of this.ctx.getWebSockets()) { try { ws.send(mesaj); } catch (e) {} }
    // Kişi kimlikleri yalnız tekil sayım için iki gün tutulur; özetler 400 gün
    this.sql.exec(`DELETE FROM ziyaret WHERE gun < ?`, bugun(Date.now() - 2 * 864e5));
    this.sql.exec(`DELETE FROM gunluk WHERE gun < ?`, bugun(Date.now() - 400 * 864e5));
  }

  istatistik() {
    const o = this.ozet();
    const gunler = this.sql.exec(`SELECT gun, tekil, zirve FROM gunluk WHERE sayfa = '*' ORDER BY gun DESC LIMIT 30`).toArray();
    const bugunSayfalar = this.sql.exec(`SELECT sayfa, tekil, zirve FROM gunluk WHERE gun = ? AND sayfa != '*' ORDER BY tekil DESC`, bugun()).toArray();
    return { simdi: Date.now(), ...o, gunler, bugunSayfalar };
  }

  async fetch(istek) {
    const url = new URL(istek.url);
    if (url.pathname === '/ozet') return Response.json(this.ozet());
    if (url.pathname === '/istatistik') return Response.json(this.istatistik());

    if (istek.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket gerekli', { status: 426 });
    const id = temizId(url.searchParams.get('id'));
    const sayfa = url.searchParams.get('s') || '';
    if (!id || !SAYFA_DESENI.test(sayfa)) return new Response('Geçersiz istek', { status: 400 });

    const [istemci, sunucu] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(sunucu);
    sunucu.serializeAttachment({ id, sayfa, mac: false });
    this.ziyaretYaz(id, sayfa);
    sunucu.send(JSON.stringify({ tip: 'sayi', ...this.ozet() }));
    await this.yayinIste();
    return new Response(null, { status: 101, webSocket: istemci });
  }

  async webSocketMessage(ws, veri) {
    if (veri !== 'mac:1' && veri !== 'mac:0') return;
    const a = ws.deserializeAttachment() || {};
    a.mac = veri === 'mac:1';
    ws.serializeAttachment(a);
    await this.yayinIste();
  }

  async webSocketClose() { await this.yayinIste(); }
  async webSocketError() { await this.yayinIste(); }
}

/* ---------------- Yönetici doğrulaması (Cloudflare Access belirteci) ---------------- */

const ACCESS_ALANI = 'https://round-water-4940.cloudflareaccess.com';
let anahtarlar = null, anahtarZamani = 0;

function b64url(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(s + '='.repeat((4 - s.length % 4) % 4)), (c) => c.charCodeAt(0));
}

async function yoneticiMi(istek, env) {
  const belirtec = istek.headers.get('Cf-Access-Jwt-Assertion');
  if (!belirtec || !env.ACCESS_AUD) return false;
  const [b, g, imza] = belirtec.split('.');
  if (!imza) return false;
  try {
    const baslik = JSON.parse(new TextDecoder().decode(b64url(b)));
    const icerik = JSON.parse(new TextDecoder().decode(b64url(g)));
    const aud = Array.isArray(icerik.aud) ? icerik.aud : [icerik.aud];
    if (!aud.includes(env.ACCESS_AUD) || icerik.iss !== ACCESS_ALANI || !(icerik.exp * 1000 > Date.now())) return false;
    if (!anahtarlar || Date.now() - anahtarZamani > 3600e3) {
      anahtarlar = (await (await fetch(ACCESS_ALANI + '/cdn-cgi/access/certs')).json()).keys;
      anahtarZamani = Date.now();
    }
    const jwk = anahtarlar.find((k) => k.kid === baslik.kid);
    if (!jwk) return false;
    const anahtar = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', anahtar, b64url(imza), new TextEncoder().encode(b + '.' + g));
  } catch (e) { return false; }
}

/* ---------------- İstek yönlendirme ---------------- */

const IZINLI_KOKENLER = ['https://game.vumatech.net', 'https://game-5d5.pages.dev', 'http://localhost:8765'];

function temizId(id) {
  const s = String(id || '');
  return /^[A-Za-z0-9_-]{8,64}$/.test(s) ? s : null;
}

function jsonYanit(istek, veri) {
  const koken = istek.headers.get('Origin') || '';
  return new Response(JSON.stringify(veri), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Vary': 'Origin',
      'Access-Control-Allow-Origin': IZINLI_KOKENLER.includes(koken) ? koken : IZINLI_KOKENLER[0]
    }
  });
}

// GET /canli : şu an sitede kaç kişi var (oyun oyun)
// GET /canli/ws?id=..&s=sayfa : sayfa açık kaldıkça bağlı kalır
// GET /yonetim, /yonetim/veri : yalnız game.vumatech.net üzerinden, erişim kapısından geçmiş yöneticiye
export async function canliIstek(istek, env, url, parca) {
  const sayac = env.SAYAC.get(env.SAYAC.idFromName('genel'));
  if (parca[0] === 'canli') {
    if (parca.length === 1) return jsonYanit(istek, await (await sayac.fetch('https://sayac/ozet')).json());
    if (parca[1] === 'ws' && parca.length === 2) return sayac.fetch(istek);
    return new Response('Bulunamadı', { status: 404 });
  }
  if (url.hostname !== 'game.vumatech.net' || !(await yoneticiMi(istek, env))) return new Response('İzin yok', { status: 403 });
  if (parca[1] === 'veri') {
    const r = await sayac.fetch('https://sayac/istatistik');
    return new Response(r.body, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
  return new Response(YONETIM_SAYFASI, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}
