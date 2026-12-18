# game: sistem notu

Bu dosya deponun sistemdeki yerini anlatır (18.12.2026). Değişiklikten önce okuyun.

| | |
|---|---|
| Adres | game.vumatech.net |
| Barındırma ve yayın | Cloudflare Pages `game` (kök) + Worker `game-online` (`sunucu/`, Durable Objects `Oda`, `Lobi`). |
| Veri | Statik oyunlar; çevrimiçi oda sunucusu `sunucu/`. |

## Kurallar

- `main` dalı canlıdır: gönderilen her değişiklik yayına çıkar. Değişiklik yeni dalda, PR ile yapılır.
- Açık depo: iç bilgi yazılmaz. Ayrıntı: `CLAUDE.md`.
- Genel çalışma kuralları özel bir depodaki ana sistem haritasındadır.
