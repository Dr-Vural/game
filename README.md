# game.vumatech.net

VuMaTech Game: Türk dünyasının geleneksel oyunları, reklamsız ve ücretsiz.

## Yapı

```
/
├── index.html            Ana sayfa (oyun kartları, bilgi sayfaları)
├── assets/site.js|css    Ana sayfa metinleri (KY, RU, TR, EN) ve stili
├── oyunlar/ortak.*       Oyun sayfalarının ortak iskeleti (dil, tema)
└── oyunlar/<oyun>/       Her oyun: index.html, oyun.js, stil.css
```

## Geliştirme

```bash
python3 -m http.server 8000
```

## Yayın

`main` dalına push, Cloudflare Pages'i tetikler. Canlı adres: https://game.vumatech.net

VuMaTech © 2026
