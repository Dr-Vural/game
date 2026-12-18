# Sistem notu: game

Bu dosya deponun bütün yapı içindeki yerini anlatır. Bir değişikliğe başlamadan önce okunur; yapı, alan adı, bağlama ya da yayın düzeni değişince aynı gönderimde güncellenir. Son gözden geçirme: 18.12.2026.

## Ne
Türk dünyası geleneksel oyunları portalı (reklamsız).

## Canlı adres
`game.vumatech.net`

## Yayın
Cloudflare Pages, Git bağlantısı. `main` dalına her gönderim otomatik yayına çıkar. (Pages projesi `game`).

## Cloudflare kaynakları
Yapılandırma dosyası: `sunucu/wrangler.toml`
- Worker adı: `game-online`
- Durable Objects: `Oda`, `Lobi`

`sunucu/` klasörü ayrı bir Worker'dır: `game-online` (Durable Objects `Oda`, `Lobi`), çevrim içi oyun odaları. Pages yayınından bağımsızdır; `sunucu/` içinden `npx wrangler deploy` ile yayınlanır.

## Gizli değerler
Gizli değerler depoda tutulmaz; Cloudflare panelinde Worker secret olarak (`npx wrangler secret put AD`) durur. Değerler hiçbir belgeye yazılmaz, yalnız adları burada.

## Çalışma kuralları
- Varsayılan dal `main`; `main` canlıdır. Değişiklik ayrı dalda yapılır, birleştirmeden önce denenir.
- Kod, yorum ve gönderim mesajlarında altyapı ya da üretim aracı izi bırakılmaz; dil Türkçe, gönderen kimliği depo sahibidir.
- Aynı işi yapan ikinci bir dosya, Worker ya da veritabanı açılmaz; önce bu not ve ana harita kontrol edilir.
