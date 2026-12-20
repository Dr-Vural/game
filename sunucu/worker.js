// game.vumatech.net çevrim içi sunucusu: oda (maç) ve eşleştirme
// Cloudflare Worker + Durable Objects. Hamleler sunucuda kurala göre doğrulanır.

import { DurableObject } from 'cloudflare:workers';
import '../oyunlar/satranc/kurallar.js';
import '../oyunlar/tavla/kurallar.js';
import '../oyunlar/dama/kurallar.js';
import '../oyunlar/dokuz-tas/kurallar.js';
import '../oyunlar/uc-tas/kurallar.js';
import '../oyunlar/reversi/kurallar.js';
import '../oyunlar/go/kurallar.js';
import '../oyunlar/timur/kurallar.js';
import '../oyunlar/xox/kurallar.js';
import '../oyunlar/kart.js';
import '../oyunlar/pisti/kurallar.js';
import '../oyunlar/pis-yedili/kurallar.js';
import '../oyunlar/batak/kurallar.js';
import '../oyunlar/batak/zeka.js';
import '../oyunlar/okey/kurallar.js';
import '../oyunlar/okey/zeka.js';
import { Sayac, canliIstek } from './sayac.js';

const SK = globalThis.SatrancKural;
const TK = globalThis.TavlaKural;
const DK = globalThis.DamaKural;
const DTK = globalThis.DokuzKural;
const UTK = globalThis.UcKural;
const RVK = globalThis.ReversiKural;
const GOK = globalThis.GoKural;
const TMK = globalThis.TimurKural;
const XK = globalThis.XoxKural;
const PK = globalThis.PistiKural;
const PYK = globalThis.PisKural;
const BK = globalThis.BatakKural;
const BZ = globalThis.BatakZeka;
const OK = globalThis.OkeyKural;
const OZ = globalThis.OkeyZeka;

const IZINLI_KOKENLER = ['https://game.vumatech.net', 'https://game-5d5.pages.dev', 'http://localhost:8765'];
const OYUNLAR = ['toguz', 'mangala', 'satranc', 'tavla', 'dama', 'dokuz', 'uctas', 'reversi', 'go9', 'go13', 'go19', 'timur', 'xox3', 'xox5', 'xox7', 'pisti', 'yedili', 'batak', 'okey'];
const TEMPOLAR = ['0', '1+0', '3+2', '5+0', '10+0', '15+10', '30+0'];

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

// Satranç: kurallar istemciyle aynı dosyadan (oyunlar/satranc/kurallar.js) gelir.
// durum.sira koltuk numarasıdır; durum.beyaz beyaz taşları alan koltuk.
function satrancTahta(d) {
  const t = SK.fenOku(SK.BASLANGIC);
  for (const m of d.hamleler) SK.yap(t, m);
  return t;
}
const SATRANC = {
  baslangic() { return { hamleler: [], sira: 0, beyaz: 0, bitti: false }; },
  yasal(d, i) {
    if (!Number.isInteger(i) || d.hamleler.length > 1200) return false;
    return SK.yasalHamleler(satrancTahta(d)).includes(i);
  },
  oyna(d, i) {
    const t = satrancTahta(d);
    SK.yap(t, i);
    d.hamleler.push(i);
    const s = SK.sonuc(t);
    if (s) { d.bitti = true; d.son = s; } else d.sira = 1 - d.sira;
  },
  kazanan(d) {
    if (!d.son || !d.son.kazanan) return -1;
    return d.son.kazanan === 1 ? d.beyaz : 1 - d.beyaz;
  },
  // Süre bitince: rakibin mat edecek taşı yoksa berabere
  matYeterli(d, koltuk) {
    const t = satrancTahta(d), renk = koltuk === d.beyaz ? 1 : -1, l = [];
    for (let q = 0; q < 64; q++) { const x = t.b[q] * renk; if (x > 0 && x !== 6) l.push(x); }
    return !(l.length === 0 || (l.length === 1 && (l[0] === 2 || l[0] === 3)));
  }
};

// Tavla: zarı sunucu atar; açılış zarı ilk oyuncuyu belirler.
const TAVLA = {
  kendiSirasi: true,
  baslangic() { return TK.baslangic(); },
  yasal(d, adimlar) { return TK.turYasal(d, adimlar); },
  oyna(d, adimlar) { TK.turOyna(d, adimlar.map((a) => ({ f: a.f, z: a.z }))); },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; }
};

// Türk daması: hamle, kareler dizisi (yol) olarak gelir.
const DAMA = {
  baslangic() { return DK.baslangic(); },
  yasal(d, yol) { return Array.isArray(yol) && yol.length >= 2 && yol.length <= 20 && yol.every(Number.isInteger) && !!DK.bul(d, yol); },
  oyna(d, yol) { DK.oyna(d, yol); },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; }
};

// Dokuz Taş: hamle { f: kaynak (-1 elden), t: hedef, al: alınan taş (-1 yok) }.
const DOKUZ = {
  baslangic() { return DTK.baslangic(); },
  yasal(d, h) { return !!h && typeof h === 'object' && Number.isInteger(h.f) && Number.isInteger(h.t) && Number.isInteger(h.al) && !!DTK.bul(d, h); },
  oyna(d, h) { DTK.oyna(d, { f: h.f, t: h.t, al: h.al }); },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; }
};

// Üç Taş: hamle { f: kaynak (-1 elden), t: hedef }.
const UCTAS = {
  baslangic() { return UTK.baslangic(); },
  yasal(d, h) { return !!h && typeof h === 'object' && Number.isInteger(h.f) && Number.isInteger(h.t) && !!UTK.bul(d, h); },
  oyna(d, h) { UTK.oyna(d, { f: h.f, t: h.t }); },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; }
};

// Renkli oyunlar: oyunun kendi durumu d.g içinde, d.sira koltuk, d.beyaz ilk oynayan rengi alan koltuk.
function renkKoltuk(d, ilkMi) { return ilkMi ? d.beyaz : 1 - d.beyaz; }

// Reversi: hamle kare no (0-63). Pas kendiliğinden olur.
const REVERSI = {
  baslangic() { return { g: RVK.baslangic(), sira: 0, beyaz: 0, bitti: false }; },
  yasal(d, k) { return Number.isInteger(k) && k >= 0 && k < 64 && RVK.cevrilenler(d.g.b, k, d.g.sira).length > 0; },
  oyna(d, k) { RVK.oyna(d.g, k); d.bitti = d.g.bitti; d.sira = renkKoltuk(d, d.g.sira === 1); },
  kazanan(d) { const s = RVK.say(d.g); return s.siyah === s.beyaz ? -1 : renkKoltuk(d, s.siyah > s.beyaz); }
};

// Go: hamle kesişim no ya da -1 (pas). İki pasla biter; tahtadaki bütün taşlar sayılır (alan sayımı, komi 7,5).
function goKurali(N) {
  return {
    baslangic() { return { g: GOK.baslangic(N, 7.5), sira: 0, beyaz: 0, bitti: false }; },
    yasal(d, p) { return Number.isInteger(p) && p >= -1 && p < N * N && d.g.hamleSay < N * N * 4 && GOK.yasal(d.g, p); },
    oyna(d, p) { GOK.oyna(d.g, p); d.bitti = d.g.bitti; d.sira = renkKoltuk(d, d.g.sira === 1); },
    kazanan(d) { const s = GOK.say(d.g); return renkKoltuk(d, s.siyah > s.beyaz); }
  };
}

// Timur satrancı: hamle { f, t }. Beyaz başlar. Geri dönülmez hamleden sonra tekrar listesi boşaltılır.
const TIMUR = {
  baslangic() { return { g: TMK.baslangic(), sira: 0, beyaz: 0, bitti: false }; },
  yasal(d, h) {
    if (!h || typeof h !== 'object' || !Number.isInteger(h.f) || !Number.isInteger(h.t) || d.g.gecmis.length > 1500) return false;
    return TMK.hamleler(d.g).some((x) => x.f === h.f && x.t === h.t);
  },
  oyna(d, h) {
    TMK.oyna(d.g, { f: h.f, t: h.t });
    if (d.g.sessiz === 0) d.g.gecmis = [];
    d.bitti = d.g.bitti; d.sira = renkKoltuk(d, d.g.sira === 1);
  },
  kazanan(d) { return d.g.kazanan ? renkKoltuk(d, d.g.kazanan === 1) : -1; }
};

// XOX: hamle hücre no. X ilk oynayandır (d.beyaz koltuğu).
function xoxKurali(n) {
  return {
    baslangic() { return { g: XK.yeni(n), sira: 0, beyaz: 0, bitti: false }; },
    yasal(d, i) { return Number.isInteger(i) && i >= 0 && i < n * n && d.g.t[i] === 0 && !d.g.bitti; },
    oyna(d, i) { XK.oyna(d.g, i); d.bitti = d.g.bitti; d.sira = renkKoltuk(d, d.g.sira === 1); },
    kazanan(d) { return d.g.kazanan ? renkKoltuk(d, d.g.kazanan === 1) : -1; }
  };
}

// Pişti: hamle kart kodu. Desteyi sunucu karıştırır; her oyuncu yalnız kendi elini görür.
function rastgele() { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] / 4294967296; }
const PISTI = {
  kendiSirasi: true,
  baslangic() {
    const ilk = rastgele() < 0.5 ? 0 : 1, m = PK.yeniEl(ilk, rastgele);
    return { m, toplam: [0, 0], ilk, elNo: 1, sonEl: null, olay: null, sira: m.sira, bitti: false, kazanan: null };
  },
  yasal(d, k) { return Number.isInteger(k) && d.m.eller[d.sira].includes(k); },
  oyna(d, k) {
    d.olay = PK.oyna(d.m, d.sira, k);
    if (d.m.bitti) {
      const p = d.m.puan;
      d.toplam[0] += p[0].toplam; d.toplam[1] += p[1].toplam;
      d.sonEl = { elNo: d.elNo, puan: p };
      const lider = d.toplam[0] >= d.toplam[1] ? 0 : 1;
      if (d.toplam[lider] >= PK.HEDEF && d.toplam[0] !== d.toplam[1]) { d.bitti = true; d.kazanan = lider; return; }
      d.ilk = 1 - d.ilk; d.elNo++;
      d.m = PK.yeniEl(d.ilk, rastgele);
    }
    d.sira = d.m.sira;
  },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; },
  // Oyuncuya giden görünüm: rakibin eli, deste ve yerdeki kapalı kartlar gizlenir
  gorunum(d, koltuk) {
    const m = d.m, gizle = (a) => a.map(() => null);
    return {
      ...d,
      m: {
        ...m,
        deste: gizle(m.deste),
        eller: m.eller.map((e, s) => (s === koltuk ? e : gizle(e))),
        yer: m.yer.map((k, j) => (j < m.kapali ? null : k)),
        aldi: m.aldi.map(gizle)
      }
    };
  }
};

// Pis Yedili (iki kişi): hamle { t: 'at', k: kart, r: renk (vale için) } | { t: 'cek' } | { t: 'pas' }.
// Ceza puanı 101'e ulaşınca oyun biter; toplam cezası az olan kazanır.
function yediliUygula(m, s, h) {
  if (h.t === 'at') return PYK.oyna(m, s, h.k, h.r);
  if (h.t === 'cek') return PYK.cek(m, s);
  if (h.t === 'pas') return PYK.pas(m, s);
  return false;
}
const YEDILI = {
  kendiSirasi: true,
  baslangic() {
    const ilk = rastgele() < 0.5 ? 0 : 1, m = PYK.yeniEl(2, ilk, rastgele);
    return { m, toplam: [0, 0], ilk, elNo: 1, sonEl: null, sira: m.sira, bitti: false, kazanan: null };
  },
  yasal(d, h) {
    if (!h || typeof h !== 'object' || !['at', 'cek', 'pas'].includes(h.t)) return false;
    if (h.t === 'at' && (!Number.isInteger(h.k) || (h.r != null && !Number.isInteger(h.r)))) return false;
    return !!yediliUygula(JSON.parse(JSON.stringify(d.m)), d.sira, h);
  },
  oyna(d, h) {
    yediliUygula(d.m, d.sira, { t: h.t, k: h.k, r: h.r });
    if (d.m.bitti) {
      const p = d.m.puan;
      d.toplam[0] += p[0]; d.toplam[1] += p[1];
      d.sonEl = { elNo: d.elNo, puan: p, kazanan: d.m.kazanan };
      if (Math.max(d.toplam[0], d.toplam[1]) >= PYK.HEDEF) {
        d.bitti = true;
        d.kazanan = d.toplam[0] === d.toplam[1] ? -1 : d.toplam[0] < d.toplam[1] ? 0 : 1;
        return;
      }
      d.ilk = 1 - d.ilk; d.elNo++;
      d.m = PYK.yeniEl(2, d.ilk, rastgele);
    }
    d.sira = d.m.sira;
  },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; },
  // Rakibin eli, deste, yığının alttaki kartları ve rakibin çektiği kart gizlenir
  gorunum(d, koltuk) {
    const m = d.m, gizle = (a) => a.map(() => null);
    const son = m.son && m.son.tur === 'cek' && m.son.oyuncu !== koltuk ? { ...m.son, kart: null } : m.son;
    return {
      ...d,
      m: {
        ...m, son,
        deste: gizle(m.deste),
        eller: m.eller.map((e, s) => (s === koltuk || m.bitti ? e : gizle(e))),
        yigin: m.yigin.map((k, j) => (j === m.yigin.length - 1 ? k : null))
      }
    };
  }
};

/* ---------------- Dört kişilik oyunlar ----------------
   koltuk: 4 olan oyunlarda boş yerlere bilgisayar oyuncu oturabilir; bot(d, koltuk) onun hamlesini seçer. */

function enYuksekKoltuk(t) {
  const en = Math.max(...t);
  return t.filter((x) => x === en).length === 1 ? t.indexOf(en) : -1;
}
const gizle = (a) => a.map(() => null);

// Batak: hamle { t: 'teklif', n } | { t: 'koz', r } | { t: 'kart', k }. On el oynanır, en çok puan kazanır.
function batakSira(m) { return m.asama === 'ihale' ? m.ihaleSira : m.asama === 'koz' ? m.alici : m.sira; }
function batakUygula(m, s, h) {
  if (h.t === 'teklif') return Number.isInteger(h.n) && h.n >= 0 && h.n <= 13 && BK.teklif(m, s, h.n);
  if (h.t === 'koz') return Number.isInteger(h.r) && BK.kozSec(m, s, h.r);
  if (h.t === 'kart') return Number.isInteger(h.k) && BK.oyna(m, s, h.k);
  return false;
}
const BATAK = {
  koltuk: 4,
  kendiSirasi: true,
  baslangic() {
    const dagitan = Math.floor(rastgele() * 4), m = BK.yeniEl(dagitan, rastgele);
    return { m, toplam: [0, 0, 0, 0], dagitan, elNo: 1, sonEl: null, sira: batakSira(m), bitti: false, kazanan: null };
  },
  yasal(d, h) {
    if (!h || typeof h !== 'object' || !['teklif', 'koz', 'kart'].includes(h.t)) return false;
    return !!batakUygula(JSON.parse(JSON.stringify(d.m)), d.sira, h);
  },
  oyna(d, h) {
    batakUygula(d.m, d.sira, h);
    const m = d.m;
    if (m.bitti) {
      for (let s = 0; s < 4; s++) d.toplam[s] += m.puan[s];
      d.sonEl = { elNo: d.elNo, puan: m.puan, alici: m.alici, ihale: m.enYuksek, tuttu: m.tuttu, sonLevye: m.sonLevye };
      if (d.elNo >= BK.EL_SAYISI) { d.bitti = true; d.kazanan = enYuksekKoltuk(d.toplam); d.sira = -1; return; }
      d.elNo++; d.dagitan = (d.dagitan + 1) % 4;
      d.m = BK.yeniEl(d.dagitan, rastgele);
    }
    d.sira = batakSira(d.m);
  },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; },
  gorunum(d, koltuk) {
    const m = d.m;
    return { ...d, m: { ...m, eller: m.eller.map((e, s) => (s === koltuk || m.bitti ? e : gizle(e))) } };
  },
  bot(d, s) {
    const m = d.m;
    if (m.asama === 'ihale') return { t: 'teklif', n: BZ.teklifSec(m, s, 2) };
    if (m.asama === 'koz') return { t: 'koz', r: BZ.kozSecimi(m, s) };
    return { t: 'kart', k: BZ.kartSec(m, s, 2) };
  },
  // Levye bitince ya da yeni el dağıtılınca bilgisayar biraz daha bekler
  botBekle(d) { return d.m.masa.length === 0 && d.m.oynanan.length === 0 ? 2600 : d.m.masa.length === 0 && d.m.sonLevye ? 1700 : 850; }
};

// Okey: hamle { t: 'cek', k: 'deste' | 'sol' } | { t: 'at', k: taş }. Elini bitiren el puanını alır; dört el oynanır.
const OKEY_EL = 4;
const OKEY = {
  koltuk: 4,
  kendiSirasi: true,
  baslangic() {
    const baslayan = Math.floor(rastgele() * 4), m = OK.yeniEl(baslayan, rastgele);
    return { m, toplam: [0, 0, 0, 0], baslayan, elNo: 1, sonEl: null, alinan: [[], [], [], []], sira: m.sira, bitti: false, kazanan: null };
  },
  yasal(d, h) {
    if (!h || typeof h !== 'object') return false;
    const m = d.m, s = d.sira;
    if (h.t === 'cek') {
      if (m.cekti) return false;
      if (h.k === 'deste') return true;
      return h.k === 'sol' && m.atilan[(s + 3) % 4].length > 0;
    }
    return h.t === 'at' && m.cekti && Number.isInteger(h.k) && m.eller[s].includes(h.k);
  },
  oyna(d, h) {
    const m = d.m, s = d.sira;
    if (h.t === 'cek') {
      if (h.k === 'sol') { const t = m.atilan[(s + 3) % 4].pop(); m.eller[s].push(t); d.alinan[s].push(t); }
      else if (!m.deste.length) { m.bitti = true; m.kazanan = -1; m.puan = 0; return this.elSonu(d); }
      else m.eller[s].push(m.deste.pop());
      m.cekti = true;
      return;
    }
    const el = m.eller[s];
    el.splice(el.indexOf(h.k), 1);
    m.atilan[s].push(h.k);
    const bitti = OK.bitmis(el, m.okey);
    if (bitti) {
      let p = bitti === 'cift' ? 4 : 2;
      if (h.k === m.okey) p *= 2;
      m.bitti = true; m.kazanan = s; m.puan = p; m.tur = bitti;
      d.toplam[s] += p;
      return this.elSonu(d, h.k === m.okey);
    }
    m.sira = (s + 1) % 4; m.cekti = false;
    d.sira = m.sira;
  },
  elSonu(d, okeyle) {
    const m = d.m;
    d.sonEl = { elNo: d.elNo, kazanan: m.kazanan, puan: m.puan, tur: m.tur, okeyle: !!okeyle, el: m.kazanan >= 0 ? m.eller[m.kazanan] : null };
    if (d.elNo >= OKEY_EL) { d.bitti = true; d.kazanan = enYuksekKoltuk(d.toplam); d.sira = -1; return; }
    d.elNo++; d.baslayan = (d.baslayan + 1) % 4; d.alinan = [[], [], [], []];
    d.m = OK.yeniEl(d.baslayan, rastgele);
    d.sira = d.m.sira;
  },
  kazanan(d) { return d.bitti && d.kazanan != null ? d.kazanan : -1; },
  gorunum(d, koltuk) {
    const m = d.m;
    return { ...d, alinan: undefined, m: { ...m, deste: gizle(m.deste), eller: m.eller.map((e, s) => (s === koltuk ? e : gizle(e))) } };
  },
  bot(d, s) {
    const m = d.m, el = m.eller[s];
    if (!m.cekti) {
      const sol = m.atilan[(s + 3) % 4], tas = sol.length ? sol[sol.length - 1] : null;
      return { t: 'cek', k: OZ.alsinMi(el, tas, m.okey, 2) ? 'sol' : 'deste' };
    }
    const sonraki = (s + 1) % 4;
    const tehlike = (k) => d.alinan[sonraki].some((a) => {
      if (a === OK.SAHTE || k === OK.SAHTE) return false;
      return a % 13 === k % 13 || (((a / 13) | 0) === ((k / 13) | 0) && Math.abs((a % 13) - (k % 13)) <= 1);
    });
    return { t: 'at', k: el[OZ.atilacak(el, m.okey, 3, tehlike).i] };
  },
  botBekle(d) { return d.m.atilan.every((a) => !a.length) ? 2600 : d.m.cekti ? 600 : 900; }
};

const KURALLAR = { toguz: TOGUZ, mangala: MANGALA, satranc: SATRANC, tavla: TAVLA, dama: DAMA, dokuz: DOKUZ, uctas: UCTAS, reversi: REVERSI, go9: goKurali(9), go13: goKurali(13), go19: goKurali(19), timur: TIMUR,
  xox3: xoxKurali(3), xox5: xoxKurali(5), xox7: xoxKurali(7), pisti: PISTI, yedili: YEDILI, batak: BATAK, okey: OKEY };

function tempoCoz(v) {
  if (!TEMPOLAR.includes(v) || v === '0') return null;
  const [dk, sn] = v.split('+').map(Number);
  return { sure: dk * 60000, ek: sn * 1000 };
}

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

const BOT_ADLARI = ['Aybek', 'Gülnara', 'Nurlan'];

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
        const n = (KURALLAR[oyun] && KURALLAR[oyun].koltuk) || 2;
        this.kayit = { oyun, kod: url.searchParams.get('kod'), oyuncular: Array(n).fill(null), durum: null, hamleNo: 0, olusma: Date.now(), rovans: Array(n).fill(false) };
        if (oyun === 'satranc') this.kayit.tempo = tempoCoz(url.searchParams.get('tempo') || '10+0');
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

    const k = this.kayit;
    let koltuk = k.oyuncular.findIndex((o) => o && o.id === id);
    if (koltuk === -1) {
      koltuk = k.oyuncular.findIndex((o) => !o);
      // Dört kişilik masada sonradan gelen, bilgisayarın yerine oturur
      if (koltuk === -1) koltuk = k.oyuncular.findIndex((o) => o.bot);
      if (koltuk === -1) return new Response('Oda dolu', { status: 409 });
      k.oyuncular[koltuk] = { id, ad, av };
    } else {
      k.oyuncular[koltuk].ad = ad;
      k.oyuncular[koltuk].av = av;
    }
    if (k.kopuk) delete k.kopuk[koltuk];
    if (!k.durum && k.oyuncular.every(Boolean)) {
      k.durum = this.yeniDurum(0);
      k.hamleNo = 0;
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
    await this.botPlanla();
    return new Response(null, { status: 101, webSocket: istemci });
  }

  yeniDurum(sira) {
    const k = this.kayit, d = KURALLAR[k.oyun].baslangic();
    if (!KURALLAR[k.oyun].kendiSirasi) d.sira = sira;
    if ('beyaz' in d) d.beyaz = sira;
    if (k.tempo) { d.saat = [k.tempo.sure, k.tempo.sure]; d.sonZaman = Date.now(); }
    k.teklif = null;
    return d;
  }

  bagliMi(koltuk, haric = this.kapanan) { return this.ctx.getWebSockets('k' + koltuk).some((ws) => ws !== haric); }

  odaMesaji(koltuk, ekstra) {
    const k = this.kayit;
    return {
      tip: 'oda', oyun: k.oyun, kod: k.kod, koltuk,
      oyuncular: k.oyuncular.map((o, i) => (o ? { ad: o.ad, av: o.av || 0, bagli: o.bot ? true : this.bagliMi(i), bot: !!o.bot } : null)),
      durum: k.durum && KURALLAR[k.oyun].gorunum ? KURALLAR[k.oyun].gorunum(k.durum, koltuk) : k.durum, hamleNo: k.hamleNo, rovans: k.rovans, sonuc: k.sonuc || null,
      teklif: k.teklif ?? null, skor: k.skor || k.oyuncular.map(() => 0), tempo: k.tempo || null, simdi: Date.now(), ...ekstra
    };
  }

  yayinla(ekstra) {
    for (const ws of this.ctx.getWebSockets()) {
      const { koltuk } = ws.deserializeAttachment() || {};
      try { ws.send(JSON.stringify(this.odaMesaji(koltuk, ekstra))); } catch (e) {}
    }
  }

  // Doğrulanmış hamleyi uygular, kaydeder ve herkese duyurur
  async hamleUygula(koltuk, i) {
    const k = this.kayit, d = k.durum;
    // Satranç saati: her iki tarafın ilk hamlesi süreden düşmez
    if (d.saat) {
      const simdi = Date.now();
      if (d.hamleler.length >= 2) {
        d.saat[koltuk] -= simdi - d.sonZaman;
        if (d.saat[koltuk] <= 0) { await this.sureBitti(koltuk); return; }
        d.saat[koltuk] += k.tempo.ek;
      }
      d.sonZaman = simdi;
    }
    KURALLAR[k.oyun].oyna(d, i);
    k.hamleNo++;
    if (k.teklif != null && k.teklif !== koltuk) k.teklif = null; // hamle yapmak teklifi reddetmektir
    if (d.bitti) {
      k.sonuc = { kazanan: KURALLAR[k.oyun].kazanan(d), neden: 'oyun' };
      k.skor = k.skor || k.oyuncular.map(() => 0);
      if (k.sonuc.kazanan >= 0) k.skor[k.sonuc.kazanan] += d.puan || 1;
    }
    else if (d.saat && d.hamleler.length >= 2) await this.ctx.storage.setAlarm(Date.now() + d.saat[d.sira] + 100);
    await this.kaydet();
    this.yayinla({ tip: 'hamle', i, oynayan: koltuk });
    await this.botPlanla();
  }

  // Sıra bilgisayardaysa ya da bağlantısı kopan oyuncudaysa (20 sn sonra) bilgisayar oynar
  async botPlanla() {
    const k = this.kayit, d = k && k.durum, kr = k && KURALLAR[k.oyun];
    if (!kr || !kr.bot || !d || d.bitti || !(d.sira >= 0)) return;
    const o = k.oyuncular[d.sira];
    if (!o) return;
    let zaman;
    if (o.bot) zaman = Date.now() + (kr.botBekle ? kr.botBekle(d) : 800);
    else if (!this.bagliMi(d.sira)) zaman = Math.max(Date.now() + 900, ((k.kopuk && k.kopuk[d.sira]) || Date.now()) + 20000);
    else return;
    await this.ctx.storage.setAlarm(zaman);
  }

  async botOyna() {
    const k = this.kayit, d = k.durum, kr = KURALLAR[k.oyun];
    if (!d || d.bitti || !(d.sira >= 0)) return;
    const s = d.sira, o = k.oyuncular[s];
    if (!o) return;
    if (!o.bot) {
      if (this.bagliMi(s)) return;
      if (Date.now() < ((k.kopuk && k.kopuk[s]) || 0) + 19500) { await this.botPlanla(); return; }
    }
    const h = kr.bot(d, s);
    if (!kr.yasal(d, h)) return;
    await this.hamleUygula(s, h);
  }

  async webSocketMessage(ws, veri) {
    let m;
    try { m = JSON.parse(veri); } catch (e) { return; }
    const { koltuk } = ws.deserializeAttachment() || {};
    const k = this.kayit;
    if (!k) return;
    const n = k.oyuncular.length;

    if (m.tip === 'hamle') {
      const d = k.durum;
      if (!d || d.bitti || d.sira !== koltuk || m.hamleNo !== k.hamleNo || !KURALLAR[k.oyun].yasal(d, m.i)) {
        ws.send(JSON.stringify(this.odaMesaji(koltuk, { tip: 'oda', hata: 'gecersiz-hamle' })));
        return;
      }
      await this.hamleUygula(koltuk, m.i);
    } else if (m.tip === 'botEkle') {
      // Dört kişilik masada boş yerlere bilgisayar oyuncu oturt ve oyunu başlat
      if (k.durum || n === 2 || !k.oyuncular[koltuk]) return;
      let b = 0;
      k.oyuncular = k.oyuncular.map((o) => o || { id: null, bot: true, ad: BOT_ADLARI[b++ % BOT_ADLARI.length], av: 0 });
      k.durum = this.yeniDurum(0);
      k.hamleNo = 0;
      await this.kaydet();
      this.yayinla({ tip: 'oda' });
      await this.botPlanla();
    } else if (m.tip === 'teslim') {
      if (!k.durum || k.durum.bitti || n !== 2) return;
      k.durum.bitti = true;
      k.sonuc = { kazanan: 1 - koltuk, neden: 'teslim' };
      k.skor = k.skor || [0, 0];
      k.skor[1 - koltuk] += 1;
      await this.kaydet();
      this.yayinla({ tip: 'oda', sonuc: k.sonuc });
    } else if (m.tip === 'rovans') {
      if (!k.durum || !k.durum.bitti) return;
      k.rovans[koltuk] = true;
      // Bilgisayarlar ve dört kişilik masada ayrılmış oyuncular hazır sayılır
      const hazir = k.oyuncular.every((o, i) => k.rovans[i] || (o && o.bot) || (n > 2 && !this.bagliMi(i)));
      if (hazir) {
        // Rövanşta ilk hamle sırası el değiştirir
        k.baslayan = ((k.baslayan || 0) + 1) % n;
        k.durum = this.yeniDurum(k.baslayan);
        k.hamleNo = 0; k.rovans = Array(n).fill(false); k.sonuc = null;
        await this.kaydet();
        this.yayinla({ tip: 'oda', yeniOyun: true });
        await this.botPlanla();
        return;
      }
      await this.kaydet();
      this.yayinla({ tip: 'oda' });
    } else if (m.tip === 'beraberlik') {
      if (!k.durum || k.durum.bitti || k.teklif === koltuk || n !== 2) return;
      if (k.teklif === 1 - koltuk) {
        k.durum.bitti = true;
        k.sonuc = { kazanan: -1, neden: 'anlasma' };
        k.teklif = null;
      } else k.teklif = koltuk;
      await this.kaydet();
      this.yayinla({ tip: 'oda' });
    } else if (m.tip === 'sohbet') {
      const metin = String(m.metin || '').slice(0, 200).replace(/[<>]/g, '');
      if (metin) this.yayinla({ tip: 'oda', sohbet: { koltuk, metin } });
    } else if (m.tip === 'ping') {
      ws.send('{"tip":"pong"}');
    }
  }

  async sureBitti(koltuk) {
    const k = this.kayit, d = k.durum;
    d.saat[koltuk] = 0;
    d.bitti = true;
    const rakipYeter = KURALLAR[k.oyun].matYeterli ? KURALLAR[k.oyun].matYeterli(d, 1 - koltuk) : true;
    k.sonuc = { kazanan: rakipYeter ? 1 - koltuk : -1, neden: 'sure' };
    await this.kaydet();
    this.yayinla({ tip: 'oda' });
  }

  async alarm() {
    const k = this.kayit;
    if (!k || !k.durum || k.durum.bitti) return;
    if (KURALLAR[k.oyun].bot) { await this.botOyna(); return; }
    if (!k.durum.saat || k.durum.hamleler.length < 2) return;
    const d = k.durum, kalan = d.saat[d.sira] - (Date.now() - d.sonZaman);
    if (kalan > 0) { await this.ctx.storage.setAlarm(Date.now() + kalan + 100); return; }
    await this.sureBitti(d.sira);
  }

  async kopma(ws) {
    const { koltuk } = ws.deserializeAttachment() || {};
    const k = this.kayit;
    this.kapanan = ws;
    try {
      if (k && KURALLAR[k.oyun] && KURALLAR[k.oyun].bot && koltuk != null && !this.bagliMi(koltuk)) {
        k.kopuk = k.kopuk || {};
        k.kopuk[koltuk] = Date.now();
        await this.kaydet();
        await this.botPlanla();
      }
      this.yayinla({ tip: 'oda' });
    } finally { this.kapanan = null; }
  }
  async webSocketClose(ws) { await this.kopma(ws); }
  async webSocketError(ws) { await this.kopma(ws); }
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
      await oda.fetch(`https://oda/kur?oyun=${oyun}&kod=${kod}&tempo=${encodeURIComponent(url.searchParams.get('tempo') || '')}`);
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

export { Sayac };

/* ---------------- Giriş noktası ---------------- */

export default {
  async fetch(istek, env) {
    const url = new URL(istek.url);
    if (istek.method === 'OPTIONS') return new Response(null, { headers: kokenBasliklari(istek) });
    if (!kokenUygun(istek)) return new Response('İzin yok', { status: 403 });

    const parca = url.pathname.split('/').filter(Boolean);

    if (parca[0] === 'durum') return json(istek, { ok: true, oyunlar: OYUNLAR });

    // Şu an sitedekiler (/canli) ve yönetim sayfası (/yonetim): sayac.js
    if (parca[0] === 'canli' || parca[0] === 'yonetim') return canliIstek(istek, env, url, parca);

    // POST /oda?oyun=toguz : yeni oda kodu
    if (parca[0] === 'oda' && parca.length === 1 && istek.method === 'POST') {
      const oyun = url.searchParams.get('oyun');
      if (!OYUNLAR.includes(oyun)) return json(istek, { hata: 'oyun' }, 400);
      const tempo = url.searchParams.get('tempo') || '';
      if (oyun === 'satranc' && !TEMPOLAR.includes(tempo)) return json(istek, { hata: 'tempo' }, 400);
      const kod = yeniKod();
      const oda = env.ODA.get(env.ODA.idFromName(kod));
      await oda.fetch(`https://oda/kur?oyun=${oyun}&kod=${kod}&tempo=${encodeURIComponent(tempo)}`);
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
      let lobiAdi = oyun;
      if (oyun === 'satranc') {
        const tempo = url.searchParams.get('tempo') || '10+0';
        if (!TEMPOLAR.includes(tempo)) return new Response('Geçersiz süre', { status: 400 });
        lobiAdi = oyun + ':' + tempo;
      }
      const lobi = env.LOBI.get(env.LOBI.idFromName(lobiAdi));
      const u = new URL(istek.url);
      u.searchParams.set('oyun', oyun);
      return lobi.fetch(new Request(u, istek));
    }

    return new Response('VuMaTech Game', { status: 404 });
  }
};
