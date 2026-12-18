# game.vumatech.net, çalışma kuralları

- Yayın: `main` dalına push → Cloudflare Pages (`game` projesi) otomatik derler ve yayınlar. Elle adım yok.
- Değişiklikleri doğrudan `main`'e commit edip push et; sonra canlı siteyi kontrol et.
- Site yalnız kendi oyunlarımızdan oluşur, reklam yok (07.12.2026'dan beri GameMonetize ve reklam kodu yok; geri ekleme).
- Her oyun `oyunlar/<ad>/` altında (index.html, oyun.js, stil.css). Ortak iskelet `oyunlar/ortak.css` + `oyunlar/ortak.js` (dil `vmt-lang`, tema `vmt-tema`). Yeni oyunu ana sayfadaki kart listesine (index.html) ve `sitemap.xml`'e ekle, metinleri `assets/site.js`'te 4 dilde yaz.
- CSS/JS değişince bağlayan sayfadaki `?v=` sürümünü artır (önbellek kırılır).
- Statik site: derleme adımı yok, çerçeve yok, dış bağımlılık yok. Oyunlar özgün tasarım; mevcut ticari oyunların kopyası yapılmaz.
- Kodda ve metinlerde eski barındırma platformunun adı geçmesin.
- İletişim: WhatsApp +996 999 101 444 (wa.me/996999101444), e-posta: Türkçe arayüzde iletisim@vumatech.net, diğer dillerde contact@vumatech.net. vumatechnet@gmail.com sayfalarda kullanılmaz. Diller: KY (varsayılan), RU, TR, EN.
