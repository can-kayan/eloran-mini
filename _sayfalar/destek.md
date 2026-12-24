---
baslik: Destek ve İletişim
menu_adi: Destek
aciklama: Eloran Mini için yardım ve iletişim.
menude: true
altbilgide: true
sira: 5
korumali: true
karsilik: /en/support/
---
{% assign a = site.data.ayarlar %}
Bir sorun mu yaşıyorsun, bir önerin mi var? Bize yaz, en kısa sürede dönüş yapıyoruz.

**E-posta:** {% include eposta.html %}

Sorunu bildirirken şunları yazarsan daha hızlı yardımcı olabiliriz:

- Telefonunun markası ve modeli
- Uygulamanın sürümü (Menü ekranının en altında)
- Ne yaptığında ne olduğu; mümkünse bir ekran görüntüsü

## Sık sorulanlar

{% for s in site.data.sss %}
**{{ s.soru }}**  
{{ s.cevap }}
{% endfor %}

## Faydalı bağlantılar

- [Gizlilik Politikası]({{ '/gizlilik/' | relative_url }})
- [Veri ve Hesap Silme]({{ '/veri-silme/' | relative_url }})
- [Kullanım Koşulları]({{ '/kullanim-kosullari/' | relative_url }})
- Ekipli işletmeler için: [Eloran]({{ a.eloran_url }})
