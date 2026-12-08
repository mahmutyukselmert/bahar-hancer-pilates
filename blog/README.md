# Bahar Hançer Blogger teması

Yüklenecek dosya: `bahar-hancer-blogger-theme.xml`

## Kurulum

1. Blogger panelinde **Tema** bölümünü açın.
2. Mevcut temayı **Yedekle** seçeneğiyle indirin.
3. Tema menüsünden **Geri yükle** seçeneğine girin.
4. `bahar-hancer-blogger-theme.xml` dosyasını yükleyin.
5. **Ayarlar → Yayınlar** bölümünde ana sayfada gösterilecek yayın sayısını 7 olarak ayarlayın. İlk yayın öne çıkan, kalan altı yayın kart olarak görünür.
6. Blog başlığını `Bahar Hançer Pilates Rehberi` ve açıklamasını kısa bir yerel tanıtım metni olarak ayarlayın.

## Menü ve kalıcı sayfalar

- Üst menü tema içinde sabittir ve blog ana sayfası, yayınlar ve Blogger sayfalarının tamamında görünür.
- Menü sırası: Ana Sayfa, Stüdyomuz, Hizmetler, Neden biz?, SSS, Rehber, Blog, İletişim.
- Kalıcı Blogger sayfaları **Sayfalar → Yeni sayfa** ile oluşturulabilir.
- Blog ana sayfasındaki “Uzmanlık Rehberi” alanı yayın listesinden sonra, footer’dan önce görünür ve mevcut hizmet sayfalarına bağlanır.
- Yeni Blogger sayfaları hazırlandığında gerçek URL’leri bu tema alanına eklenmelidir.
- Ana sitede bulunan hizmet sayfalarının metnini Blogger sayfalarında aynen tekrar etmeyin. Aynı konuda iki URL oluşturmak yerine Blogger sayfasını daha ayrıntılı bir rehber olarak farklılaştırın veya mevcut ana site sayfasına bağlantı verin.

## Önerilen etiketler

Tema ana sayfasındaki konu bağlantılarının çalışması için yazılarda şu etiketleri aynı yazımla kullanın:

- `Reformer Pilates`
- `Hamak Yogası`
- `Hamile Pilatesi`
- `Postür`

## Görsel kullanımı

Her yazının ilk görseli kart ve öne çıkan yayın görseli olarak kullanılır. Yatay, en az 1200 × 800 piksel ve yazısız fotoğraflar tercih edilmelidir.

## SEO notu

Blog Cloudflare Worker ile `https://mersinpilates.com.tr/blog/` altında sunuluyorsa Worker; Blogger tarafından üretilen canonical, Open Graph ve dahili Blogspot bağlantılarını da genel alan adına dönüştürmelidir. Tema tek başına proxy katmanındaki URL dönüşümünü yapamaz.
