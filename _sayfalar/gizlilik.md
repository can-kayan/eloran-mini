---
baslik: Gizlilik Politikası
menu_adi: Gizlilik
aciklama: Eloran Mini uygulamasının ve mini.eloran.app sitesinin gizlilik politikası.
menude: false
altbilgide: true
sira: 10
guncelleme: 1 Ocak 2027
korumali: true
karsilik: /en/privacy/
---
{% assign a = site.data.ayarlar %}
Bu politika, **{{ a.magaza_basligi }}** mobil uygulamasının ("uygulama") ve **mini.eloran.app** sitesinin hangi bilgileri nasıl işlediğini açıklar. Uygulamayı geliştiren ve yayınlayan: **{{ a.gelistirici_adi | default: "Eloran" }}**.

## Kısaca

- Girdiğiniz müşteri, randevu, ödeme ve fotoğraf kayıtları yalnızca **sizin telefonunuzda** saklanır; bize gönderilmez. iPhone'da kendi iCloud yedeğinize dahil olabilir.
- Hesap açmanız gerekmez. Uygulamanın bize ait bir sunucusu ve reklamı yoktur.
- Fotoğraftan yazı okuyan Google parçası, Google'a yalnızca **teknik kullanım bilgisi** gönderebilir. Fotoğraflarınız ve okunan yazılar gönderilmez.

## Cihazınızda saklanan veriler

Aşağıdaki bilgiler, siz girerseniz, yalnızca cihazınızda uygulamanın kendi kayıtlarında saklanır:

- İşletme adınız, çalışma saatleriniz, hizmetleriniz, fiyatlarınız, IBAN'ınız ve görüşme bağlantınız
- Müşterilerinizin adı, telefon numarası, adresi, doğum günü (gün ve ay), tanıtım mesajı izni, notları ve fotoğrafları
- Öğrenci gibi kişiler için veli adı ve telefonu
- Randevular, ödemeler, kaporalar, paketler, giderler ve bekleme listesi
- Kullanırsanız, müşterilerinizin imzaladığı onam formları: form metni, imza ve imza tarihi

Bu verilere biz erişemeyiz. Android'in bulut yedeği bu uygulama için kapalıdır.

iPhone'da kayıtlarınız, açıksa kendi iCloud yedeğinize dahil olabilir. Telefon takvimine yazdığınız randevular da iCloud takviminizle eşitlenebilir. Bu verilere biz erişemeyiz.

## Rehber erişimi

Android uygulaması rehber izni istemez. "Rehberden seç" düğmesi telefonunuzun kendi rehber ekranını açar; uygulamaya yalnızca seçtiğiniz kişinin adı ve numarası gelir. Rehberinizin geri kalanını uygulama göremez.

iPhone uygulaması da rehber izni istemez; iOS'un kişi seçicisi açılır ve yalnızca seçtiğiniz kişinin adı ve numarası gelir.

## İmzalı onam formları (isteğe bağlı)

Onam formu özelliğini açarsanız müşteriniz yazdığınız metni telefonunuzda okuyup parmağıyla imzalar. Form ve imza müşterinin kaydıyla birlikte telefonunuzda saklanır, bize gönderilmez. İmza yalnızca çizim olarak tutulur; kimlik doğrulamak için kullanılmaz. Yedek dosyası alırsanız formlar ve imzalar da dosyaya girer.

## Kamera ve fotoğraflar

Kamera iznini yalnızca siz fotoğraf çekmek istediğinizde kullanırız:

- **Müşteri fotoğrafı:** Eklediğiniz fotoğraf cihazınızda saklanır. Yedek dosyası alırsanız fotoğraflar da dosyaya girer.
- **Fotoğraftan içe aktarma (yalnızca Android):** Randevu defterinizin veya fiyat listenizin fotoğrafı ya da PDF dosyası cihazınızda okunur, uygulama kayıtlarına eklenmez. Yalnızca onayladığınız müşteri, randevu ve hizmet bilgileri kaydedilir.

## Google ML Kit (fotoğraftan yazı okuma)

Bu bölüm yalnızca Android uygulaması içindir. Fotoğraf ve PDF'lerdeki yazıyı cihazınızda Google'ın ML Kit bileşeni okur. Google'ın açıklamasına göre görüntüler ve okunan yazılar Google'a gönderilmez. ML Kit ise tanılama ve kullanım analizi için Google'a şunları gönderebilir: telefonun üreticisi, modeli ve Android sürümü; uygulamanın adı ve sürümü; işlem süresi, veri boyutu ve hata kodları; kişiyi tanımlamak için kullanılmayan, kuruluma özel bir kimlik. Bu bilgiler şifreli iletilir. Bu bilgileri biz almayız ve göremeyiz. Ayrıntılar: [ML Kit koşulları ve gizlilik](https://developers.google.com/ml-kit/terms).

## Sesle randevu

Android'de "Sesle randevu"yu kullandığınızda telefonunuzun kendi ses tanıma uygulaması (ör. Google veya Samsung) açılır ve konuşmanızı yazıya çevirir. Uygulamamızın mikrofon izni yoktur; yalnızca ortaya çıkan cümleyi alır. Ses tanıma uygulaması sesinizi kendi gizlilik politikasına göre işler ve internet kullanabilir.

iPhone'da cümleyi yazar ya da klavyenin mikrofonuyla söylersiniz. Sesinizi iPhone'un kendi dikte özelliği yazıya çevirir; uygulama yalnızca ortaya çıkan cümleyi alır.

## Bildirimler ve uygulama kilidi

Hatırlatma bildirimleri cihazınızda yerel olarak planlanır; bildirim sunucusu kullanılmaz. Uygulama kilidi telefonunuzun kendi parmak izi veya yüz tanıma sistemini kullanır; biyometrik verilerinize uygulama erişmez.

## WhatsApp mesajları

"Hatırlat" veya "Mesaj" düğmesine bastığınızda uygulama hazırladığı mesajı ve müşterinin (varsa velisinin) telefon numarasını cihazınızdaki WhatsApp uygulamasına iletir. Mesaj, ancak siz WhatsApp'ta gönder düğmesine bastığınızda gider; uygulama kendiliğinden mesaj göndermez. WhatsApp'ın verileri nasıl işlediği WhatsApp'ın kendi gizlilik politikasına tabidir.

## WhatsApp soru yardımcısı (isteğe bağlı)

Bu özellik kapalı gelir ve Android'in "Bildirim erişimi" iznini siz verirseniz çalışır. Android bu izinle telefondaki bütün bildirimleri uygulamaya iletir; uygulama WhatsApp dışındakileri işlemeden geçer. WhatsApp bildiriminde yalnızca gönderenin adına ve mesaj metnine bakar, metinde randevu sorusu varsa size boş saatlerinizi önerir. Randevusu olan bir müşteriniz "geliyorum" ya da "gelemem" yazarsa bunu size bir bildirimle gösterir; randevu ancak siz dokununca işaretlenir.

Mesajlar uygulamanın kayıtlarına yazılmaz ve cihaz dışına gönderilmez. Önerilen bir saate dokunursanız cevap WhatsApp'ınızdan gider; gönderenin adı ve seçtiğiniz saat randevu taslağı olarak cihazınızda saklanır. İzni istediğiniz an Android ayarlarından kapatabilirsiniz.

## Yedekleme

"Yedek al" özelliği verilerinizi bir dosyaya kaydeder. Bu dosyayı nereye göndereceğinizi (ör. Google Drive, e-posta, WhatsApp) siz seçersiniz; yedek dosyası sizin kontrolünüzdedir.

Android'de "Otomatik gece yedeği"ni (Pro) açarsanız uygulama her gece seçtiğiniz klasöre bir yedek yazar ve son 7 dosyayı tutar. O klasörü bir bulut uygulaması eşitliyorsa dosya o hizmete de gider. Yedek dosyaları şifreli değildir; müşteri bilgisi içerdiği için güvenli bir yerde saklayın.

Uygulama ayrıca güncellemelerden önce ve günde bir kez kendi alanına, telefonunuzun içinde bir kopya alır. Bu kopyalar telefondan çıkmaz ve uygulama silinince silinir.

## Satın almalar

Pro satın alımı Google Play veya App Store üzerinden yapılır. Ödeme bilgileriniz bizimle paylaşılmaz; uygulama yalnızca satın alımın yapılıp yapılmadığını ve yeni sürüm olup olmadığını mağazadan öğrenir. iPhone'da ücretsiz denemeyi başlatırsanız denemenin başlangıç tarihini de App Store'dan öğrenir.

## Müşterilerinizin verileri (KVKK)

Uygulamaya müşteri bilgisi giren işletme, bu veriler için 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında **veri sorumlusudur**. Müşterilerinizin bilgilerini yalnızca randevu amacıyla kaydetmenizi ve talep ettiklerinde silmenizi öneririz. Bir müşteriyi uygulamadan sildiğinizde ona ait randevular, paketler, fotoğraflar ve imzalı formlar da silinir. Öğrenci gibi 18 yaş altındaki kişilerin bilgilerini kaydediyorsanız velisinin onayını almanız gerekir.

## Saklama süresi ve silme

Kayıtlar siz silene ya da uygulamayı kaldırana kadar cihazınızda kalır. Verileriniz yalnızca cihazınızda olduğu için silme işlemini kendiniz yaparsınız. Ayrıntılar: [Veri silme]({{ '/veri-silme/' | relative_url }}).

## Bu web sitesi

mini.eloran.app çerez, analiz aracı, reklam veya izleme kodu kullanmaz; form içermez ve sizden bilgi toplamaz. Site GitHub Pages üzerinde barındırılır. GitHub, siteyi ziyaret ettiğinizde güvenlik ve hizmet amacıyla IP adresi gibi teknik bilgileri kendi sunucu kayıtlarında işleyebilir; bu konuda [GitHub Gizlilik Bildirimi](https://docs.github.com/tr/site-policy/privacy-policies/github-general-privacy-statement) geçerlidir.

## Güvenlik

Kayıtlar uygulamanın, diğer uygulamalara kapalı olan alanında durur. İsterseniz uygulama kilidini de açabilirsiniz.

## Çocuklar

Uygulama işletmeler için tasarlanmıştır ve 18 yaş altındaki kişilere yönelik değildir.

## Değişiklikler

Bu politikayı güncellersek yeni hâlini bu sayfada yayınlar, üstteki tarihi değiştiririz.

## İletişim

Sorularınız için: {% include eposta.html %}
