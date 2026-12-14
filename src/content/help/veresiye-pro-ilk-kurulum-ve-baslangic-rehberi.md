---
title: 'Veresiye Pro İlk Kurulum ve Başlangıç Rehberi'
description: 'Veresiye Pro ilk açılış rehberi: yönetici hesabı, işletme bilgileri, sözleşmeler, anahtar güvenliği, lisans bağlantısı ve ilk ekran.'
category: 'baslangic'
order: 3
updated: 2026-12-15
keywords:
  - 'ilk kurulum'
  - 'onboarding'
  - 'yönetici hesabı'
  - 'işletme bilgileri'
  - 'lisans'
  - 'anahtar güvenliği'
draft: false
reviewed: true
---

Veresiye Pro'yu bilgisayarınıza normal kurulumla kurdunuz ve programı ilk kez açıyorsunuz. Bu rehber, ilk açılıştan ana ekrana kadar karşınıza çıkan adımları sırasıyla ve anlaşılır biçimde anlatır.

**Bu rehber kimler için?**

- Veresiye Pro'yu Windows bilgisayarına **Normal Kurulum** ile kurmuş ve uygulamayı henüz ilk kez açacak kullanıcılar için.
- **Demo Modu** kullanıyorsanız bu adımlar gösterilmez; demo ortamı hazır bir hesapla açılır (bkz. [Veresiye Pro Demo Modu Nasıl Kurulur ve Kullanılır?](/yardim/veresiye-pro-demo-modu-nasil-kurulur-ve-kullanilir/)).
- Programın indirilmesi ve bilgisayara kurulması bu rehberin kapsamı dışındadır (bkz. [Veresiye Pro Nasıl İndirilir ve Kurulur?](/yardim/veresiye-pro-nasil-indirilir-ve-kurulur/)).

**Başlamadan önce hazırda bulundurun**

- İşletme adınız/ünvanınız ve telefon numaranız
- Bir lisans hesabı (hesabınız yoksa kurulum sırasında tarayıcıdan birkaç adımda oluşturabilirsiniz)
- Anahtar yedeğinizi saklamak için güvenli bir yer (kâğıt defter, güvenli bir klasör) ve en az 12 karakterlik bir yedek parolası
- İnternet bağlantısı

> Görsellerdeki işletme adı, kullanıcı adı, telefon gibi bilgiler test ortamına ait örnek değerlerdir.

## 1. İlk açılış: Yönetici Hesabı Oluştur

Uygulamayı ilk kez açtığınızda **İlk Kurulum — Yönetici Hesabı Oluştur** ekranı gelir.

<img src="/images/general/yardim-ilk-kurulum-01-yonetici-hesabi.png" alt="İlk açılışta Yönetici Hesabı Oluştur ekranı" width="1280" height="720" loading="lazy" />

**Bu ekran ne işe yarar?** Programı açtığınızda giriş yapacağınız yerel yönetici hesabınızı oluşturur. Bu hesap **yalnızca bu bilgisayarda** geçerlidir; bir sunucu hesabı değildir. Ekranda da belirtildiği gibi bu bilgileri güvenli bir yere kaydetmelisiniz.

**Bu ekranda ne yapmalısınız?**

1. **Kullanıcı Adı** alanına girişte kullanacağınız adı yazın (ör. adınız).
2. **Şifre** alanına güçlü bir şifre yazın.
3. **Şifre Tekrar** alanına aynı şifreyi tekrar yazın.
4. **Hesap Oluştur ve Giriş Yap** butonuna tıklayın.

| Alan | Zorunlu mu? | Açıklama |
|---|---|---|
| Kullanıcı Adı | Evet | Girişte kullanacağınız ad. Örnek: `ahmet` |
| Şifre | Evet | En az 8 karakter; en az bir harf ve en az bir rakam içermelidir |
| Şifre Tekrar | Evet | Şifrenizin aynısı olmalıdır |

**Şifre kuralları:** Şifre yazdıkça ekrandaki **Şifre kuralları** listesi güncellenir; karşılanan kuralın yanına yeşil onay işareti gelir: *En az 8 karakter*, *En az bir harf*, *En az bir rakam*. Sağdaki göz simgesiyle şifrenizi geçici olarak görünür kılabilirsiniz.

**Doğrulama mesajları:** Alanları boş bırakıp butona basarsanız kırmızı uyarılar görünür: `Kullanıcı adı zorunludur`, `Şifre zorunludur`. Şifre kurallarına uyulmazsa `Şifre en az 8 karakter olmalıdır`, `Şifre en az bir harf içermelidir` veya `Şifre en az bir rakam içermelidir`; şifre tekrarı farklıysa `Şifreler eşleşmiyor` mesajı gösterilir.

<img src="/images/general/yardim-ilk-kurulum-02-yonetici-hesabi-dogrulama.png" alt="Boş formda kullanıcı adı ve şifre zorunluluk uyarıları" width="1280" height="720" loading="lazy" />

<img src="/images/general/yardim-ilk-kurulum-03-sifre-eslesmiyor.png" alt="Şifre tekrarı eşleşmediğinde gösterilen uyarı" width="1280" height="720" loading="lazy" />

> **Önemli:** Bu ekranda belirlediğiniz kullanıcı adı ve şifreyi unutmayın; programı her açtığınızda bu bilgilerle giriş yapacaksınız. Şifrenizi güvenli bir yere not edin ve kimseyle paylaşmayın.

Hesap oluşturulduğunda otomatik olarak giriş yapılır ve **İlk Kurulum** sihirbazı başlar.

## 2. İlk Kurulum sihirbazına genel bakış

Sihirbazın sol panelinde ilerleme yüzdeniz ve adım listesi yer alır:

- **Program Yetkilisi** (yönetici hesabınızı oluşturduğunuz için tamamlanmıştır)
- **İşletme Bilgileri**
- **Sözleşmeler**
- **Anahtar Güvenliği**
- **Lisans**
- **Risk Azaltma**
- **Tamamlandı**

Sihirbaz doğrudan **İşletme Bilgileri** adımıyla başlar. İlk adımda **Geri** butonu yoktur; sonraki adımlarda üst soldaki **Geri** butonuyla bir önceki adıma dönebilirsiniz. Sihirbazda ayrı bir "Hoş Geldiniz" veya "Şifre Değiştirme" ekranı gösterilmez; yönetici şifrenizi bir önceki ekranda belirlediniz.

> Kurulumu yarıda bırakıp programı kapatırsanız, yeniden açtığınızda kullanıcı adınız ve şifrenizle giriş yapmanız istenir; sihirbaz kaldığınız adımdan devam eder.

## 3. İşletme Bilgileri

**Bu ekran ne işe yarar?** İşletmenizin temel bilgilerini girersiniz. Bu bilgiler dekont ve raporlarda kullanılır; sonradan **Ayarlar > İşletme > Profil** bölümünden değiştirilebilir.

<img src="/images/general/yardim-ilk-kurulum-04-isletme-bilgileri.png" alt="İşletme Bilgileri adımı" width="1280" height="720" loading="lazy" />

| Alan | Zorunlu mu? | Açıklama |
|---|---|---|
| İşletme Adı / Ünvanı | Evet | Dekont ve raporlarda görünecek işletme adı. Örnek: `Ahmet Ticaret` |
| Telefon | Evet | En az 10 hane. Yazdıkça otomatik biçimlenir: `(0500) 111 22 33` |
| E-posta | Hayır | **Diğer bilgiler (opsiyonel)** bağlantısına tıklayınca açılır |
| Adres | Hayır | Aynı bölümde açılır; işletme adresinizi yazabilirsiniz |
| Vergi No / TCKN | Hayır | 10 hane vergi numarası veya 11 hane TC Kimlik No; yalnızca rakam |

Zorunlu alanlar yıldızla (`*`) işaretlenmiştir. **Diğer bilgiler (opsiyonel)** bağlantısına tıklayarak E-posta, Adres ve Vergi No / TCKN alanlarını açabilirsiniz; bu alanlar isteğe bağlıdır.

<img src="/images/general/yardim-ilk-kurulum-05-isletme-bilgileri-dolu.png" alt="İşletme bilgileri doldurulmuş ve diğer bilgiler bölümü açılmış" width="1280" height="720" loading="lazy" />

**Nasıl devam edilir?** İşletme Adı ve en az 10 haneli Telefon girilene kadar **Kaydet ve Devam Et** butonu pasif kalır. Bilgileri doldurup **Kaydet ve Devam Et** butonuna tıklayın; kayıt başarılıysa Sözleşmeler adımına geçilir. Hatalı durumlarda `İşletme adı zorunludur`, `Telefon en az 10 hane olmalıdır` veya `Vergi no 10, TCKN 11 hane olmalıdır` uyarıları gösterilir. Kayıt sırasında bir sorun olursa `Kayıt başarısız. Lütfen tekrar deneyin.` mesajı görünür.

## 4. Sözleşmeler

Bu adımda iki belgeyi okumanız ve onaylamanız gerekir: **1. Kullanıcı Sözleşmesi (EULA)** ve **2. KVKK Aydınlatma**. Belgeler iki sekme hâlinde sunulur.

### Kullanıcı Sözleşmesi (EULA)

<img src="/images/general/yardim-ilk-kurulum-06-sozlesmeler-eula.png" alt="Kullanıcı Sözleşmesi sekmesi, metin henüz sonuna kaydırılmadan" width="1280" height="720" loading="lazy" />

- Sözleşme metni kendi alanında kaydırılabilir. Metnin sonuna gelene kadar **Kabul Ediyorum** butonu pasiftir; ekranda `Metnin sonuna geldiğinizde "Kabul Ediyorum" etkinleşir.` notu yer alır.
- Metni sonuna kadar kaydırdığınızda **Kabul Ediyorum** butonu etkinleşir.
- Butona tıkladığınızda sözleşme kabul edilir ve otomatik olarak KVKK Aydınlatma sekmesine geçilir.
- Sözleşmeyi kabul etmeden kurulum ilerlemez. Bir önceki adıma dönmek için **Geri** butonunu kullanabilirsiniz.

<img src="/images/general/yardim-ilk-kurulum-07-eula-son.png" alt="Sözleşme metninin sonuna gelindiğinde Kabul Ediyorum butonu etkinleşir" width="1280" height="720" loading="lazy" />

### KVKK Aydınlatma

<img src="/images/general/yardim-ilk-kurulum-08-kvkk.png" alt="KVKK Aydınlatma sekmesi" width="1280" height="720" loading="lazy" />

- KVKK metni, kişisel verilerinizin nasıl işlendiğine ilişkin bilgilendirmedir; bu metin bir onay değildir.
- Önce Kullanıcı Sözleşmesi'ni kabul etmeniz gerekir. KVKK metnini sonuna kadar kaydırdığınızda **Okudum, Anladım** butonu etkinleşir; tıkladığınızda bu adım tamamlanır ve Anahtar Güvenliği adımına geçilir.
- Kayıt sırasında bir sorun olursa `Sözleşme kaydedilemedi. Lütfen tekrar deneyin.` veya `KVKK bilgisi kaydedilemedi. Lütfen tekrar deneyin.` mesajı gösterilir; tekrar deneyin.

> Kabul ettiğiniz sözleşmenin sürümü ve kabul zamanı uygulamada saklanır.

## 5. Anahtar Güvenliği

Bu adım, verilerinizi koruyan şifreleme anahtarınızla ilgilidir. Kısa bir açıklama:

- Finansal verileriniz bilgisayarınızda **şifrelenerek** saklanır. Bu verileri açan anahtar yalnızca bu cihazdadır.
- Bu anahtar olmadan şifreli verilere ulaşılamaz.
- Cihaz değişikliği, donanım arızası veya işletim sisteminin yeniden kurulması gibi bir durumda eski şifreli verilerinize bu anahtar olmadan erişilemez.
- Anahtarın güvenli biçimde saklanması sizin sorumluluğunuzdadır. Anahtarı kimseyle paylaşmayın.

<img src="/images/general/yardim-ilk-kurulum-09-anahtar-guvenligi.png" alt="Anahtar Güvenliği adımı: şifreleme anahtarınız ve bilgilendirme paneli" width="1280" height="720" loading="lazy" />

**Şifreleme anahtarınız kartı**

- **Kopyala:** Anahtarı panoya kopyalar. Panoya kopyaladığınız anahtarı güvenli bir yere (ör. defterinize) yazabilirsiniz.
- **Dosya Olarak Kaydet:** Parola korumalı bir `.vkbu` dosyası oluşturur.
- Kartın altında `Bu anahtarı kimseyle paylaşmayın.` notu yer alır.
- Sağdaki panelde **Bu anahtar neyi korur?**, **Kaybederseniz ne olur?** ve **Nasıl saklamalısınız?** başlıkları altında ayrıntılı bilgi bulunur.

**Öneri:** Anahtarınızın iki ayrı kopyasını bulundurun: hem dosya olarak kaydedin hem de her zaman erişebileceğiniz bir deftere yazın. Parolayı dosyadan ayrı bir yerde saklayın.

### Anahtar yedeği dosyası (.vkbu) oluşturma

**Dosya Olarak Kaydet** butonuna tıkladığınızda **Anahtarı şifreleyerek sakla** penceresi açılır.

<img src="/images/general/yardim-ilk-kurulum-10-anahtar-parola-dialogu.png" alt="Anahtarı şifreleyerek sakla penceresi" width="1280" height="720" loading="lazy" />

- **Yeni yedek parolası (en az 12 karakter)** ve **Yeni yedek parolası (tekrar)** alanlarına aynı parolayı yazın. **Parolayı göster** bağlantısı iki alanı birlikte görünür yapar.
- Bu parola yalnızca kaydettiğiniz anahtar dosyasını açmak içindir. Uygulamaya giriş şifreniz değildir; sunucuya gönderilmez ve uygulamada saklanmaz.
- Parola en az 12 karakter olmalıdır. Kısa girilirse `Parola en az 12 karakter olmalı`, iki alan farklıysa `Parolalar eşleşmiyor` uyarısı gösterilir.
- **Parolayı unutursanız dosya açılamaz.** Parolayı dosyadan ayrı bir yerde saklayın.

<img src="/images/general/yardim-ilk-kurulum-11-anahtar-kisa-parola.png" alt="Yedek parolası 12 karakterden kısa olduğunda gösterilen uyarı" width="1280" height="720" loading="lazy" />

**Dosya Olarak Kaydet** butonuna tıkladıktan sonra dosyayı kaydetmek istediğiniz klasörü seçin (örneğin `veresiye-anahtar-yedegi.vkbu`). Kayıt tamamlandığında butonun metni **Dosya Kaydedildi** olur.

### Devam etme

Ekranın altında şu onay cümlesi yer alır: *Anahtarı kaydettim ve güvenli bir şekilde saklayacağım. Kaybı durumundaki riskleri biliyorum ve kabul ediyorum.* Altındaki **Anahtarı Kaydettim, Sorumluluğumu Biliyorum** butonuna tıklayarak sonraki adıma geçebilirsiniz.

> Kopyalama ve dosya kaydetme işlemleri program tarafından zorunlu tutulmaz; buton, anahtarınızı kaydedip kaydetmediğinizi denetlemez. Sorumluluk size aittir: devam etmeden önce anahtarınızı güvenli bir yere kaydettiğinizden emin olun.

> **Anahtar yedeğinden içe aktarma:** Bu seçenek normalde görünmez. Yalnızca bu cihazda şifreleme anahtarı bulunamazsa ekranda **Anahtar Yedeğinden Kurtar** butonu görünür; bu butonla daha önce sakladığınız `.vkbu` dosyasını ve parolasını girerek anahtarınızı geri yükleyebilirsiniz.

## 6. Lisans hesabına bağlanma

**Bu ekran ne işe yarar?** Veresiye Pro'yu kullanmak için bir lisans hesabı gerekir. Hesabınız yoksa tarayıcıda birkaç adımda oluşturabilirsiniz. Bu adımda **lisans hesabına bağlanmadan ilerlemenin bir yolu yoktur**; ekranda atlama veya "lisans olmadan devam et" seçeneği bulunmaz.

<img src="/images/general/yardim-ilk-kurulum-12-lisans-secim.png" alt="Lisans hesabınızı bağlayın ekranı" width="1280" height="720" loading="lazy" />

- **Tarayıcıda Devam Et:** Tarayıcıyı açar; hesabınızla giriş yapıp (veya yeni hesap oluşturup) bu cihazı onaylarsınız.
- **Kodla Bağlan:** Tarayıcı açılmıyorsa veya otomatik onay yapılamıyorsa, web panelinden alacağınız 8 haneli cihaz koduyla devam edersiniz.
- Ekranda `Deneme süresi, lisans hesabı bağlandığında başlar.` ve `İşlem 1-2 dakika sürer. Bağlantı 3 dakika geçerlidir.` notları yer alır.

### Tarayıcı ile bağlanma

**Tarayıcıda Devam Et** butonuna tıkladığınızda uygulama **Bağlantı kuruldu** ekranına geçer ve bir bağlantı adresi oluşturur.

<img src="/images/general/yardim-ilk-kurulum-15-lisans-tarayici-bekleme.png" alt="Tarayıcı ile lisans bağlantısı bekleme ekranı" width="1280" height="720" loading="lazy" />

1. Açılan tarayıcıda (veya **Adresi Kopyala** ile kopyalayıp başka bir cihazın tarayıcısında) `panel.veresiyepro.com.tr` adresini açın.
2. Lisans hesabınıza giriş yapın; hesabınız yoksa aynı sayfadan yeni hesap oluşturun.
3. Bu cihazı onaylayın.
4. Uygulama cihazı otomatik olarak kaydeder ve bir sonraki adıma geçer.

- Geri sayım (`Kalan: 3:00`) bittiğinde başlık **Talep süresi doldu** olur; **Yeni Talep** butonuyla yeni bir bağlantı oluşturabilirsiniz.
- Tarayıcı otomatik açılmazsa ekranda bağlantı adresini kopyalayıp tarayıcınızda açmanız için bir kutu ve **Adresi Kopyala** butonu görünür.
- Her durumda **Kodla Bağlan** yolu da kullanılabilir.

### 8 haneli kodla bağlanma

**Kodla Bağlan** butonuna tıkladığınızda **Kodla cihaz bağla** ekranı açılır.

<img src="/images/general/yardim-ilk-kurulum-13-kodla-baglan.png" alt="Kodla cihaz bağla ekranı" width="1280" height="720" loading="lazy" />

1. Telefonunuzda veya başka bir cihazda `panel.veresiyepro.com.tr` adresini açın.
2. Lisans hesabınıza giriş yapın; hesabınız yoksa aynı sayfadan yeni hesap oluşturun.
3. Hesap sayfanızda **Cihaz Ekle (Kod)** düğmesine basın; 8 haneli kod görünecek.
4. Kodu **8 haneli cihaz kodu** alanına girip **Kodla Bağlan** butonuna basın.

Kod 15 dakika geçerlidir ve yalnızca bir kez kullanılabilir. Gerekirse **Yapıştır** butonuyla kodu panodan yapıştırabilirsiniz.

<img src="/images/general/yardim-ilk-kurulum-14-gecersiz-kod.png" alt="Geçersiz kod girildiğinde gösterilen hata ve Yeni Talep butonu" width="1280" height="720" loading="lazy" />

Kod geçersizse `CODE_INVALID: Kod geçersiz` mesajı görünür. Bu durumda hesap sayfanızdan yeni bir kod oluşturun; kodun süresi dolduysa ekranda `Kodun süresi dolduysa hesap sayfanızdan yeni bir kod oluşturun.` notu ve **Yeni Talep** butonu gösterilir.

### Deneme süresi ve kısıtlı durum

- Deneme süresi lisans hesabı bağlandığında başlar ve en fazla 30 gündür. Deneme süresinde reklam gösterilebilir; sunucuda yedek barındırma dışındaki özellikler kullanılabilir.
- Deneme süresi sona erdiğinde ücretli lisans alınmadıysa verileriniz silinmez; program Freemium kurallarına (reklamlı ve bazı özellikleri sınırlı) geçer.
- **Kısıtlı durum** kurulumda seçilebilecek bir seçenek değildir. Lisans bağlantısı doğrulanamadığında (ör. lisans hesabı bağlı değilse, çevrimdışı tolerans süresi aştığında veya lisans süresi dolduğunda) uygulamanın devreye girdiği koruyucu bir durumdur. Bu durumda ana ekranın üstünde `Lisans bulunamadı — lisans hesabınızı bağlayın.` uyarısı ve **Hesaba Bağlan** butonu görünür; butona tıklayarak lisans bağlama ekranını açabilirsiniz.

<img src="/images/general/yardim-ilk-kurulum-22-hesaba-baglan.png" alt="Ana ekrandaki Hesaba Bağlan butonundan açılan lisans hesabını bağlama ekranı" width="1280" height="720" loading="lazy" />

## 7. Risk Azaltma: Anahtar Saklama Hizmeti (isteğe bağlı)

**Bu ekran ne işe yarar?** Risk Azaltma adımında, şifreleme anahtarınızın bir kopyasının isteğe bağlı olarak Hüma Bilişim sunucularında saklanması için bilgilendirme ve açık rıza istenir. Bu hizmet **isteğe bağlıdır**; onay vermezseniz Veresiye Pro'yu aynı şekilde kullanırsınız. Sunucuda veri yedeği barındırma ayrı bir hizmettir.

<img src="/images/general/yardim-ilk-kurulum-16-risk-azaltma.png" alt="Risk Azaltma adımı: Anahtar Saklama Hizmeti bilgilendirmesi" width="1280" height="720" loading="lazy" />

**1. Hizmet Bilgilendirmesi sekmesinde** hizmetin özet kartları yer alır:

- *Ek bir kurtarma seçeneğidir.*
- *Zorunlu değil, isteğe bağlıdır.*
- *Sorumluluğu bize devretmez. Sorumluluk hâlâ sizde.*
- *Kurtarma garantisi vermez.*
- *Teknik olarak verilerinize erişebileceğimiz anlamına gelir.*
- *Yetkisiz erişimde risk artar.*
- *Kesintisiz ve süresiz hizmet garantisi yoktur.*

Bu sekmede **İstemiyorum** veya **Rıza Metnini Oku** butonları bulunur.

**2. Açık Rıza sekmesinde** metnin tamamı yer alır. Onay kutularının etkinleşmesi için metni sonuna kadar kaydırmanız gerekir.

<img src="/images/general/yardim-ilk-kurulum-17-acik-riza.png" alt="Açık Rıza sekmesi; onay kutuları metin sonuna gelinince etkinleşir" width="1280" height="720" loading="lazy" />

<img src="/images/general/yardim-ilk-kurulum-18-acik-riza-son.png" alt="Açık Rıza metninin sonunda etkinleşen onay kutuları" width="1280" height="720" loading="lazy" />

- **Onay vermek istemiyorsanız:** 1. sekmede **İstemiyorum** veya 2. sekmede **Şimdi değil** butonuna tıklayın; hiçbir şey onaylanmadan sonraki adıma geçilir.
- **Onay vermek istiyorsanız:** Metni sonuna kadar kaydırın; etkinleşen iki kutuyu işaretleyin: *Bölüm A'yı (Hizmet Bilgilendirmesi ve Risk Bildirimi) ve Madde 9'u okudum, anladım.* ve *Madde 10.1'de sayılan işlemlere, 10.3'teki beyanım doğrultusunda açık rıza veriyorum.* Ardından **Rıza veriyorum ve anahtarımı sakla** butonuna tıklayın.
- Onayınızı istediğiniz zaman geri çekebilirsiniz; anahtar kopyası silinir.

> Onay vermek zorunlu değildir; her iki seçenek de kurulumu engellemeden sonraki adıma geçirir.

## 8. Kurulumun tamamlanması

Son adımda **Kurulum Tamamlandı!** ekranı görünür.

<img src="/images/general/yardim-ilk-kurulum-19-tamamlandi.png" alt="Kurulum Tamamlandı ekranı ve Uygulamaya Başla butonu" width="1280" height="720" loading="lazy" />

- **Uygulamaya Başla** butonuna tıklayın (üst sağdaki **Bitir** butonu da aynı işi yapar). Sihirbaz kapanır ve Veresiye ana ekranı açılır.
- Ekranda *Veresiye başarıyla kuruldu. Artık cari hesap takibinize başlayabilirsiniz.* mesajı yer alır.
- Bu ekrandaki bilgi notunda "Yeni Cari" ifadesi geçer; sonraki ekranda bu butonun adı **Müşteri Ekle** olarak görünür.

## 9. Onboarding sonrası ilk Veresiye ekranı

Kurulum tamamlandığında Veresiye ana ekranı açılır. Henüz müşteri ve işlem yoksa ortada bir yönlendirme kartı görürsünüz:

- **Henüz kayıtlı cari veya işlem bulunmuyor**
- *Uygulamayı ilk kez kullanıyorsunuz. Bir müşteri ekleyip veresiye işlemi oluşturarak başlayabilirsiniz.*
- Başlamak için iki buton: **Müşteri Ekle** ve **İlk İşlem**

Üst bilgi şeridinde de `Henüz işlem bulunmuyor. Başlamak için bir müşteri ekleyip veresiye ya da tahsilat işlemi oluşturun.` mesajı ve bir **Müşteri Ekle** butonu bulunur. Sol menüde **Veresiye**, **İşletme**, **Analiz**, **Yönetim** ve **Çıkış** seçenekleri yer alır.

<img src="/images/general/yardim-ilk-kurulum-20-ilk-veresiye-ekrani.png" alt="Onboarding sonrası ilk Veresiye ekranı: boş durum kartı ve lisans uyarısı" width="1280" height="720" loading="lazy" />

> **Lisans uyarısı hakkında:** Yukarıdaki görüntü, lisans hesabı bağlanmadan ilerlenen test ortamına aittir; bu nedenle üstte `Lisans bulunamadı — lisans hesabınızı bağlayın.` uyarısı ve **Hesaba Bağlan** butonu, sol altta da **Lisans: Sınırlı** yazısı görünür. Lisans hesabınızı yukarıdaki "Lisans hesabına bağlanma" bölümünde anlatıldığı gibi bağladıysanız bu uyarı görünmez. Uyarıyı görüyorsanız **Hesaba Bağlan** butonuna tıklayıp lisans hesabınızı bağlayın.

### İlk müşteriyi ekleme

**Müşteri Ekle** butonuna tıkladığınızda **Yeni Müşteri Ekle** formu açılır.

<img src="/images/general/yardim-ilk-kurulum-21-yeni-musteri-ekle.png" alt="Yeni Müşteri Ekle formu" width="1280" height="720" loading="lazy" />

- **Cari Tipi:** Müşteri (varsayılan), Tedarikçi, Personel
- **Cari Türü:** Şahıs (varsayılan), İşletme
- **Alanlar:** İsim Soyisim, Telefon, E-posta (opsiyonel), Adres (opsiyonel), TC Kimlik No (opsiyonel). Yıldızlı (`*`) alanlar zorunludur.
- Formu doldurup **Kaydet** butonuna tıklayın; vazgeçmek için **İptal** butonunu kullanın.

### İlk işlem

**İlk İşlem** butonu da önce müşteri ekleme formunu açar. Müşteriyi kaydettiğinizde o müşterinin cari ekranı açılır; buradan ilk veresiye veya tahsilat işleminizi başlatabilirsiniz. Müşteri kartındaki **Veresiye ekle** ve **Tahsilat al** butonlarıyla işlem oluşturabilirsiniz (örnek işlem akışı için bkz. [Demo Modu rehberi](/yardim/veresiye-pro-demo-modu-nasil-kurulur-ve-kullanilir/)).

## 10. Sık karşılaşılan sorunlar

| Ne görürsünüz? | Nedeni | Çözüm |
|---|---|---|
| **Kaydet ve Devam Et** pasif | İşletme adı boş veya telefon 10 haneden kısa | İşletme adını yazın, telefonu en az 10 haneli girin |
| `Kullanıcı adı zorunludur` / `Şifre zorunludur` | Zorunlu alan boş | Alanı doldurun |
| `Şifre en az 8 karakter olmalıdır` / `Şifre en az bir harf içermelidir` / `Şifre en az bir rakam içermelidir` | Şifre kurallarına uyulmamış | En az 8 karakterli, harf ve rakam içeren bir şifre belirleyin |
| `Şifreler eşleşmiyor` | Şifre Tekrar alanı farklı | İki alana aynı şifreyi yazın |
| `Vergi no 10, TCKN 11 hane olmalıdır` | Opsiyonel vergi/TCKN alanı hatalı | 10 haneli vergi no veya 11 haneli TCKN girin; istemiyorsanız alanı boş bırakın |
| **Kabul Ediyorum** pasif | Sözleşme metninin sonuna gelinmemiş | Metni sonuna kadar kaydırın |
| KVKK'da **Okudum, Anladım** pasif | Önce Kullanıcı Sözleşmesi kabul edilmemiş veya KVKK metninin sonuna gelinmemiş | Önce EULA'yı kabul edin, ardından KVKK metnini sonuna kaydırın |
| `Parola en az 12 karakter olmalı` | Yedek parolası 12 karakterden kısa | En az 12 karakterli bir yedek parolası belirleyin |
| `Parolalar eşleşmiyor` | Yedek parolası iki alanda farklı | İki alana da aynı parolayı yazın |
| `Anahtar dosyası kaydedilemedi: ...` | Dosya seçilen klasöre yazılamadı | Farklı bir klasör seçin veya klasör izinlerini kontrol edip tekrar deneyin |
| `8 haneli geçerli bir kod girin` | Kod 8 hane değil | 8 haneli kodu eksiksiz girin |
| `CODE_INVALID: Kod geçersiz` | Kod yanlış, süresi dolmuş veya kullanılmış | Hesap sayfanızdan **Cihaz Ekle (Kod)** ile yeni kod alın veya **Yeni Talep** oluşturun |
| `Talep süresi doldu. Yeni bir talep oluşturun.` / `Bu bağlantı zaten kullanıldı. Yeni bir talep oluşturun.` | 3 dakikalık bağlantı süresi geçti veya bağlantı kullanıldı | **Yeni Talep** butonuna tıklayın veya **Kodla Bağlan** yolunu kullanın |
| `Cihaz sınırı aşıldı...` / `Cihaz değiştirme sınırı aşıldı...` | Hesaba bağlı cihaz sayısı veya değişim sınırı | Tarayıcıda açılan hesap sayfasından eski cihazı kaldırın, sonra **Tekrar Dene** butonuna basın |
| Tarayıcı açılmıyor veya onay sayfası görünmüyor | Tarayıcı/bağlantı sorunu | **Adresi Kopyala** ile bağlantıyı başka bir tarayıcıda açın veya **Kodla Bağlan** yolunu kullanın |
| İnternet yok veya sunucuya ulaşılamıyor | Bağlantı sorunu | İnternet bağlantınızı kontrol edip tekrar deneyin; süre dolduysa **Yeni Talep** oluşturun |
| Ana ekranda `Lisans bulunamadı — lisans hesabınızı bağlayın.` | Lisans hesabı bağlı değil veya doğrulanamıyor | **Hesaba Bağlan** butonuna tıklayıp lisans hesabınızı bağlayın |
| `Kurulum durumu okunamadı; adımlar baştan gösteriliyor. Mevcut verileriniz silinmedi.` | Kurulum durumu okunamadı | **Tekrar dene** butonuna tıklayın; verileriniz silinmemiştir |
| Kurulumu yarıda bıraktım | Uygulama kapatıldı | Uygulamayı yeniden açın, yönetici hesabınızla giriş yapın; sihirbaz kaldığınız adımdan devam eder |

> Kurulum lisans hesabı bağlanmadan tamamlanamaz. Lisans bağlantısı sırasında sorun yaşarsanız önce internet bağlantınızı kontrol edin; sorun sürerse destek@veresiyepro.com.tr adresinden bize ulaşın.

## 11. Sonraki adımlar

- Yükleme ve kurulum aşamaları için: [Veresiye Pro Nasıl İndirilir ve Kurulur?](/yardim/veresiye-pro-nasil-indirilir-ve-kurulur/)
- Programı gerçek verilerinize dokunmadan denemek için: [Veresiye Pro Demo Modu Nasıl Kurulur ve Kullanılır?](/yardim/veresiye-pro-demo-modu-nasil-kurulur-ve-kullanilir/)
- İşletme bilgilerinizi sonradan **Ayarlar > İşletme > Profil** bölümünden güncelleyebilirsiniz.
- Müşteri listenizi **Müşteri Ekle** ile oluşturmaya, ilk veresiye ve tahsilat işlemlerinizi eklemeye başlayabilirsiniz.
