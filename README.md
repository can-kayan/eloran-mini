# mini.eloran.app

Eloran Mini tanıtım sitesi. GitHub Pages bu depoyu Jekyll ile kendisi derler; ayrıca bir derleme adımı yoktur.

- `_data/ayarlar.json` mağaza bağlantıları, fiyatlar, destek e-postası. `lansman_bitis` (yıl-ay-gün) günü Türkiye saatiyle 00:00'da lansman fiyatı kendiliğinden kalkar (`assets/js/lansman.js`); duyuruda `[lansman]...[/lansman]` arasına yazılan cümle de onunla kalkar
- `_data/duyurular.json`, `_data/ozellikler.json`, `_data/sss.json` ana sayfa içerikleri (`_en` ile bitenler İngilizcesi)
- `_data/metinler.json` menüdeki ve sayfalardaki diğer yazılar, Türkçe ve İngilizce
- `_data/tanitim.json` ana sayfadaki widget, menü ve meslek listeleri; `_data/widget.json` telefondaki örnek gün (uygulamanın kendi çıktısı)
- `assets/js/tanitim.js` ana sayfanın sahneleri ve çalışan telefon; `assets/css/tanitim.css` görünümü. Betik kapalıyken sayfa alt alta okunur
- `assets/img/uygulama/{tr,en}/` uygulamanın gerçek ekran görüntüleri (örnek kayıtlarla)
- `_sayfalar/` her `.md` dosyası `/dosya-adi/` adresinde bir sayfa olur (gizlilik, destek, veri silme, kullanım koşulları burada)
- `_sayfalar_en/` İngilizce sayfalar, `/en/dosya-adi/` adresinde; `karsilik` alanı diğer dildeki sayfayı gösterir
- `en/` İngilizce ana sayfa ve duyurular

İçerik, depo dışında tutulan yönetim paneliyle (yonetim-paneli.html) düzenlenir.
