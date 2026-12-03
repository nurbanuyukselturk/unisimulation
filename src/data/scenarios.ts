import { Ending, FacultyProfile, ScenarioNode } from '../types/game';

export const FACULTIES: FacultyProfile[] = [
  {
    id: 'muhendislik',
    name: 'Mühendislik Fakültesi',
    campus: 'Maltepe Yerleşkesi',
    motto: 'Kareli defter, soğumuş filtre kahve ve 0.49 ile kalan devre teorisi.',
    startingStats: { aura: 64, gpa: 2.35, money: 340 },
  },
  {
    id: 'iibf',
    name: 'İktisadi ve İdari Bilimler',
    campus: 'Beşevler Merkez',
    motto: 'Takım elbiseli sunum, kantinde 4 saat langırt ve son gece makro iktisat.',
    startingStats: { aura: 74, gpa: 2.55, money: 380 },
  },
  {
    id: 'egitim',
    name: 'Gazi Eğitim Fakültesi',
    campus: 'Beşevler Tarihi Bina',
    motto: 'KPSS stresi 1. sınıfta başlar, sınıf panosu hazırlamaktan elleri uhu kokar.',
    startingStats: { aura: 70, gpa: 2.75, money: 300 },
  },
  {
    id: 'tip',
    name: 'Tıp & Sağlık Bilimleri',
    campus: 'Beşevler Hastane Yanı',
    motto: '1400 sayfalık komite notu ve önlüğün cebinde unutulmuş bayat poğaça.',
    startingStats: { aura: 60, gpa: 2.65, money: 320 },
  },
  {
    id: 'iletisim',
    name: 'İletişim & Güzel Sanatlar',
    campus: 'Emek / Gölbaşı Hattı',
    motto: 'Bütçe sıfır ama aura sonsuz; her proje son gece Render bekler.',
    startingStats: { aura: 78, gpa: 2.45, money: 290 },
  },
];

export const ENDINGS: Record<string, Ending> = {
  HOCA_ANNE_DEDI: {
    id: 'HOCA_ANNE_DEDI',
    title: "Hocaya Yanlışlıkla 'Anne' Dedin",
    stamp: 'OKUL DONDURULDU',
    type: 'absurd',
    subtitle: 'Amfi sessizliğe gömüldü, sen o sessizliğe gömüldün.',
    story:
      'Sabah 08:30 dersinde uykusuzluktan beynin kısa devre yaptı. Soru soran 30 yıllık ordinaryüs profesöre gözlerinin içine baka baka "Tamam anne" dedin. Hoca gülümsedi, sen o gülüşün dehşetinden aynı gün e-Devlet üzerinden kaydını dondurup memleket otobüsüne bindin.',
    badgeQuote: '“Tamam anne” dedim, 4 yıllık eğitim hayatım 3 saniyede bitti.',
    hint: 'Sabah 08:30 dersinde hocayla göz teması kurduğun bir yolda saklı.',
  },
  HOCA_SANDALYESI_YAKALAMA: {
    id: 'HOCA_SANDALYESI_YAKALAMA',
    title: 'Hocanın Tek Kişilik Sandalyesinde Yakalandın',
    stamp: 'AMFİDEN İHRAÇ',
    type: 'absurd',
    subtitle: 'Cesaretin +20 ama hocanın sabrı 0 çıktı.',
    story:
      'Yer bulamayınca en öndeki kürsü sandalyesine kuruldun. Tam bacak bacak üstüne atmışken kapı açıldı ve bölüm başkanı içeri girdi. “Koltuk rahat mı evladım, dersi de sen anlat istersen?” sorusuyla okul hayatın o an dondu.',
    badgeQuote: 'Hocanın kürsüsüne oturduğum 45 saniye boyunca fakültenin sahibi gibiydim.',
    hint: 'Amfi savaşlarında hoca sandalyesine oturma riskini al.',
  },
  YANLIS_WHATSAPP_IFSA: {
    id: 'YANLIS_WHATSAPP_IFSA',
    title: 'Hocayı Gömen Mesajı Ders Grubuna Attın',
    stamp: 'DİSİPLİN SEVKİ',
    type: 'absurd',
    subtitle: '“Herkesten Sil” yerine “Benden Sil” tuşuna bastın.',
    story:
      'Kankana atacağın “Bu hoca slayt okumaktan başka ne yapıyor ya” mesajını yanlışlıkla bölümün resmi duyuru grubuna gönderdin. Panikle “Benden Sil”e basınca mesaj herkesin ekranında 4K kaldı. Dekanlık seni çay içmeye davet etti.',
    badgeQuote: '“Benden Sil” butonunu icat eden yazılımcıyı vicdanıyla baş başa bırakıyorum.',
    hint: 'WhatsApp grubunda aceleci davranırsan yaşanır.',
  },
  KYK_TOST_BASKINI: {
    id: 'KYK_TOST_BASKINI',
    title: 'Kaçak Tost Makinesiyle Yakalandın',
    stamp: 'KYK İHRAÇ',
    type: 'absurd',
    subtitle: 'Kaşarlar erimeden yurt müdürlüğü kapıya dayandı.',
    story:
      'Ay sonu açlıktan gözün dönünce dolabın arkasındaki 2000 Watt kaçak tost makinesini çıkardın. Tam sucuklu kaşarlıyı bastığın an bütün katın sigortası attı. Güvenlik dumanları takip ederek seni suçüstü yakaladı.',
    badgeQuote: 'Bir yarım ekmek kaşarlı uğruna evsiz kaldım, ama o tost güzeldi.',
    hint: 'KYK odasında yasa dışı mutfak ekipmanı çalıştır.',
  },
  MUCIZE_IMZA_SAHTECILIGI: {
    id: 'MUCIZE_IMZA_SAHTECILIGI',
    title: 'İmza Föyünde Kendine İki Kere İmza Attın',
    stamp: 'DEVAMSIZLIKTAN KALDI',
    type: 'absurd',
    subtitle: 'Hem kendi yerine hem de sıradaki hayali arkadaşına imza attın.',
    story:
      'Arkadaşının yerine imza atayım derken dalgınlıkla kendi adını bir üst satıra bir daha yazıp iki farklı imza attın. Hoca föyü incelerken “Aynı derste klonlanmışsın” diyerek bütün dönem yoklamalarını sildi.',
    badgeQuote: 'Kendi yerime iki kez imza atıp tek başıma iki kişilik yok yazıldım.',
    hint: 'Yoklama föyü eline geçtiğinde aşırı yaratıcı olma.',
  },
  KUTUPHANE_HAYALETI: {
    id: 'KUTUPHANE_HAYALETI',
    title: 'Merkez Kütüphane 3. Kat Masasıyla Bütünleştin',
    stamp: 'SİVİL KAYIP',
    type: 'absurd',
    subtitle: 'Montun senden daha çok okula devam etti.',
    story:
      'Vize haftası yer kapmak için sabah 06:15’te bıraktığın montunla birlikte kütüphanede yaşamaya başladın. Yemekhaneye inmeden sadece otomat kahvesi ve krakerle 11 gün geçirince güvenlik seni demirbaş sanıp barkod yapıştırdı.',
    badgeQuote: 'Kütüphane demirbaş numaram: GAZİ-KTP-2026-404.',
    hint: 'Kütüphane masa savaşlarında fazla ileri git.',
  },
  OGRENCI_ISLERI_SONSUZLUK: {
    id: 'OGRENCI_ISLERI_SONSUZLUK',
    title: 'Öğrenci İşleri Labirentinde Kayboldun',
    stamp: 'EVRAK EKSİK',
    type: 'absurd',
    subtitle: '“İmzalı kaşe yok, 2. kata çık” döngüsü hiç bitmedi.',
    story:
      'Tek bir transkript onayı için 4 bina, 9 oda ve 14 mühür arasında mekik dokudun. Saat 16:59’da son kapıya ulaştığında memur “Sistem kapandı yarın gel” dedi. O günden beri koridorda sıranı beklediğin söyleniyor.',
    badgeQuote: 'Bana sadece bir imza lazımdı, gençliğimi 3. kat veznesinde bıraktım.',
    hint: 'Öğrenci İşleri ile inatlaşmaya çalış.',
  },
  KANTIN_EVLILIK: {
    id: 'KANTIN_EVLILIK',
    title: 'Kantin Çaycısıyla Ortak Oldun',
    stamp: 'OKUL TERK',
    type: 'absurd',
    subtitle: 'Diplomadan vazgeçip tost ekonomisine geçtin.',
    story:
      'Ay sonu sıfırı tüketince borcunu ödemek için kantinde yarım gün çıraklığa başladın. Yaptığın salçalı kaşarlı tostlar fakültede efsane olunca dersleri komple bıraktın. Şimdi mezunlardan daha çok kazanıyorsun.',
    badgeQuote: 'Mühendis olamadım ama Beşevler’in en iyi yarım ekmek karışığını basıyorum.',
    hint: 'Kantin borcu krizini alternatif yollarla çöz.',
  },
  BIM_CIGKOFTE_ZEHIRLENME: {
    id: 'BIM_CIGKOFTE_ZEHIRLENME',
    title: 'Son Kullanma Tarihi Geçmiş Çiğköfteye Yenildin',
    stamp: 'VİZE KAÇIRILDI',
    type: 'absurd',
    subtitle: '25 TL tasarruf edeyim derken acil serviste sabahladın.',
    story:
      'Cebindeki son parayı kurtarmak için yurt dolabında 6 gündür bekleyen indirimli çiğköfteyi nar ekşisiyle gömdün. Sabah 08:30’daki vize yerine Gazi Hastanesi Acil Servisi’nde serumla sınava girdin.',
    badgeQuote: 'Midemi değil ama çan eğrisini fena bozdu o son dürüm.',
    hint: 'Ekonomi krizinde ucuz ama şüpheli yiyeceklere yönel.',
  },
  STAJ_DEFTERI_IFSA: {
    id: 'STAJ_DEFTERI_IFSA',
    title: 'Staj Defterine ChatGPT Promptunu Kopyaladın',
    stamp: 'STAJ İPTAL',
    type: 'absurd',
    subtitle: '“Tabii ki! İşte 20 günlük mühendislik stajı günlüğün:”',
    story:
      'Son gece 20 sayfalık staj defterini yetiştirirken giriş cümlesini silmeyi unuttun. Komisyon başkanı gözlüğünü indirip “Harika özetlemişsin ama yapay zeka şablonunu bari silseydin” diyerek stajı yaktı.',
    badgeQuote: 'Staj defterimin 14. sayfasında hâlâ “Umarım yardımcı olabilmişimdir” yazıyor.',
    hint: 'Staj defteri krizinde kolay yolu seç.',
  },
  CAN_EGRISI_001: {
    id: 'CAN_EGRISI_001',
    title: '0.01 Puanla Çan Altında Kaldın',
    stamp: 'BÜTE KALDI',
    type: 'absurd',
    subtitle: 'Hoca 49.99’u 50’ye yuvarlamadı, auran yere çakıldı.',
    story:
      'Bütün dönem verdiğin emeklerin ardından ortalama 49.99 çıktı. Hocanın odasına gidip "Hocam 0.01 puan" dediğinde "Ben adaletliyim, 50 geçer" cevabını aldın. Kalbin ve transkriptin aynı anda kırıldı.',
    badgeQuote: '0.01 puan yüzünden bir dönemim daha gitti, artık sayısal veriye küstüm.',
    hint: 'Hoca odasında not pazarlığını yanlış oynarsan olur.',
  },
  AURA_SIFIRLANDI: {
    id: 'AURA_SIFIRLANDI',
    title: 'Aura -9999: Kampüste Görünmez Oldun',
    stamp: 'AURA ÇÖKÜŞÜ',
    type: 'disaster',
    subtitle: 'Karizma sıfırlandı, kampüse girmeye yüzün kalmadı.',
    story:
      'Üst üste gelen gaflar, kantin rezillikleri ve koridor düşüşleri sonrası auran tamamen tükendi. Kapıdan girdiğinde turnike bile seni okumayı reddedince kaydını dondurup yeni bir şehirde temiz sayfa açtın.',
    badgeQuote: 'Aura borcum o kadar büyüdü ki fakülte turnikesi beni tanımazdan geldi.',
    hint: 'Aura puanını %0’a düşür.',
  },
  CUZDAN_IFLAS: {
    id: 'CUZDAN_IFLAS',
    title: 'EGO Kartında 0.00 TL Bakiye İle Kampüste Mahsur Kaldın',
    stamp: 'EKONOMİK KRİZ',
    type: 'disaster',
    subtitle: 'Cüzdan sıfırlandı, yürüyecek ayakkabı tabanı bile kalmadı.',
    story:
      'Ayın 19’unda cüzdanında sadece 3 adet 25 kuruş ve eski bir yemekhane fişi kaldı. Beşevler’den yurda yürürken kar yağışı başlayınca “Böyle hayat mı olur” deyip memleket bileti için babana IBAN attın.',
    badgeQuote: 'Kampüsten çıkacak metro param olmadığı için 4 gün fakültede kamp kurdum.',
    hint: 'Bütçeni 0 TL ve altına düşür.',
  },
  GANO_COKUSU: {
    id: 'GANO_COKUSU',
    title: 'GANO 0.50 Altına İndi: Akademik Sürgün',
    stamp: 'SINAMALI ÖĞRENCİ',
    type: 'disaster',
    subtitle: 'Transkriptin baştan aşağı FF harfleriyle alfabetik şiire dönüştü.',
    story:
      'OBS sistemine girdiğinde ekran kıpkırmızı kesildi. Danışman hocan sana mail atıp "Senin ders kaydını onaylamaya elim gitmiyor, bir dönem nefes al" yazdı. Harç borcu da cabası.',
    badgeQuote: 'Transkriptim o kadar kırmızı ki gece lambası niyetine kullanıyorum.',
    hint: 'Not ortalamanı 0.50’nin altına düşür.',
  },
  KOPYA_TUTANAGI: {
    id: 'KOPYA_TUTANAGI',
    title: 'Sıra Altına Yazdığın Formülü Gözetmen Fotoğrafladı',
    stamp: '1 YIL UZAKLAŞTIRMA',
    type: 'disaster',
    subtitle: '“Hocam o geçen seneden kalma” savunması tutmadı.',
    story:
      'Sıraya kurşun kalemle yazdığın 12 formül tam senin el yazınla parlıyordu. Araştırma görevlisi kağıdının üstüne kırmızı kalemle kocaman bir "K" çizdiğinde zaman durdu.',
    badgeQuote: 'Sıraya sanat eseri gibi formül yazdım, gözetmen de tutanakla imzaladı.',
    hint: 'Sınavda riskli kopya yöntemlerine başvur.',
  },
  EGO_KIZILAY_KAYIP: {
    id: 'EGO_KIZILAY_KAYIP',
    title: 'Kızılay Aktarmada Yanlış Metroya Binip OSB’ye Gittin',
    stamp: 'SINAVA GEÇ KALDI',
    type: 'absurd',
    subtitle: 'Uykusuzlukla Tandoğan yerine Sincan yönüne bindin.',
    story:
      'Sabah 07:55’te gözlerin kapalı metroya atladın. “Bir sonraki durak Maltepe” anonsu beklerken kendini Eryaman’da buldun. Geri dönene kadar vize süresi doldu, hocan kapıyı kilitledi.',
    badgeQuote: 'Beşevler vizesine diye çıktım, Sincan’da kahvaltı ettim.',
    hint: 'Sabah uykusuzluğuyla metroda dalgınlık yaşa.',
  },
  MEZUNIYET_ONUR: {
    id: 'MEZUNIYET_ONUR',
    title: 'Yüksek Onur Derecesiyle Mucize Mezuniyet!',
    stamp: 'MEZUN · ONUR LİSTESİ',
    type: 'graduation',
    subtitle: 'Hem auran zirvede hem GANO 3.20 üstünde hem de cebin dolu.',
    story:
      'Sabah 08:30 derslerine yetiştin, ay sonlarını makarna-çorba mühendisliğiyle atlattın, langırt masalarında efsaneleştin. Beşevler’de kepini gökyüzüne fırlatırken bütün kampüs seni alkışladı!',
    badgeQuote: 'Son 300 TL ile başladım, Yüksek Onur belgesiyle cübbeyi giydim!',
    hint: '14. haftayı GANO >= 3.20 ve güçlü bir bütçe/aura ile tamamla.',
  },
  MEZUNIYET_HAYATTA_KALAN: {
    id: 'MEZUNIYET_HAYATTA_KALAN',
    title: '“Şükür Bitti” Diplomasıyla Hayatta Kaldın!',
    stamp: 'MEZUNİYET ONAYLANDI',
    type: 'graduation',
    subtitle: 'Cüzdan biraz inceldi ama o diploma ve karizma artık senin.',
    story:
      'Sayısız vize, 3 büt, 14 kantin tostu ve çöken Wi-Fi ağlarının arasından sıyrılarak 14. haftanın sonuna ulaştın. Mezuniyet fotoğrafında gülüşün paha biçilemez!',
    badgeQuote: 'Dönem başında 300 TL’m vardı, şimdi diplomam ve sarsılmaz bir auram var.',
    hint: 'Tüm 14 haftayı batmadan tamamla.',
  },
  MEZUNIYET_UCUNDAN_KIL_PAYI: {
    id: 'MEZUNIYET_UCUNDAN_KIL_PAYI',
    title: '2.01 GANO ile Sırat Köprüsünden Geçtin',
    stamp: 'KIL PAYI MEZUN',
    type: 'graduation',
    subtitle: 'Tek bir DC daha gelseydi okul uzuyordu, ucundan kurtardın.',
    story:
      'Büt gecesi sabaha kadar içtiğin 4 kupa kahve işe yaradı. Danışman hocan “Nasıl geçtin bilmiyorum ama hayırlı olsun” diyerek mezuniyet onayını bastı. Cübbe kiralarken bile son paranı denkleştirdin.',
    badgeQuote: 'GANO 2.01: Gereksiz efor yok, tam mühendislik optimizasyonu.',
    hint: 'Dönemi 2.15 altında bir GANO ile hayatta kalarak bitir.',
  },
  MEZUNIYET_ZENGIN_GIRISIMCI: {
    id: 'MEZUNIYET_ZENGIN_GIRISIMCI',
    title: 'Kampüsün Kriz Krali / Kraliçesi Olarak Mezun Oldun',
    stamp: 'MEZUN · FİNANS DEHASI',
    type: 'graduation',
    subtitle: 'Öğrenci bütçesiyle artı bakiyeye geçip diploma aldın!',
    story:
      'İkinci el not satışı, burs kovalama ve yemekhane optimizasyonuyla dönem sonunda cebinde hatırı sayılır nakitle mezun oldun. Arkadaşların hâlâ mezuniyet yemeğini senin ısmarlamanı bekliyor.',
    badgeQuote: '300 TL sermayeyle başladım, hem mezun oldum hem kâra geçtim.',
    hint: 'Dönemi yüksek bakiye (>= 900 TL) ile bitir.',
  },
  AURA_TANRISI_OLDU: {
    id: 'AURA_TANRISI_OLDU',
    title: 'Aura %100: Kampüsün Yaşayan Efsanesi Oldun',
    stamp: 'EFSANEVİ AURA',
    type: 'absurd',
    subtitle: 'Koridordan geçtiğinde kantinci bile selam duruyor.',
    story:
      'İngilizce dersinde attığın dans, langırt masasındaki plase golün ve hocalarla kurduğun karizmatik diyaloglar seni rektörlükten bile ünlü yaptı. Mezun olmana gerek kalmadan kampüs efsanesi ilan edildin!',
    badgeQuote: 'Diplomasız da olur; benim auram fakülte binasını aydınlatıyor.',
    hint: 'Aura puanını %100’e çıkar.',
  },
  BUTC_EFSANESI: {
    id: 'BUTC_EFSANESI',
    title: 'Bütünleme Kralı Olarak Temmuz Güneşinde Kaldın',
    stamp: 'YAZ OKULUNA KALDI',
    type: 'absurd',
    subtitle: 'Herkes tatile giderken sen 35 derece Ankara sıcağında amfidesin.',
    story:
      'Finallerde kıl payı kaçan 3 ders yüzünden herkes sahilde fotoğraf atarken sen Temmuz ayında Beşevler’de klima çalışmayan sınıfta ter döktün. Ama seneye kesin geçersin!',
    badgeQuote: 'Millet Bodrum’da, ben A Blok 204’te terleyerek büt çözüyorum.',
    hint: 'Final haftasında riskli ama komik bir karar al.',
  },
  OBS_COKMESI_KAZASI: {
    id: 'OBS_COKMESI_KAZASI',
    title: 'Ders Seçiminde Yanlışlıkla 1. Sınıf Dersi Aldın',
    stamp: 'DÖNEM KAYBI',
    type: 'absurd',
    subtitle: 'OBS 00:01’de çöktü, tıkladığın ders başkaymış.',
    story:
      'Saatler süren F5 savaşının ardından sistem açıldığı saniye rastgele butonlara bastın. Mezuniyet dersin yerine “Temel Ofis Yazılımları” almışsın. Danışman onayı da kapandı!',
    badgeQuote: 'Son sınıfta “Word nasıl açılır” dersi alınca insan hayata küsüyor.',
    hint: 'OBS ders seçim krizinde panikle rastgele tıkla.',
  },
  ASK_DRAMA_YATAY_GECIS: {
    id: 'ASK_DRAMA_YATAY_GECIS',
    title: 'Aşk Acısından Başka Şehre Yatay Geçiş Başlattın',
    stamp: 'YATAY GEÇİŞ',
    type: 'absurd',
    subtitle: 'Aynı amfide nefes alamayınca e-Devlet’ten kaçış yaptın.',
    story:
      'Eski sevgilinle yan yana oturup üstüne bir de vize öncesi “Konuşmamız lazım” mesajını görünce bütün Ankara sana dar geldi. Aynı gece yatay geçiş dilekçesini verip bavulunu topladın.',
    badgeQuote: 'GANO 3.00 değildi ama aşk acısından başka şehre transfer oldum.',
    hint: 'Aşk draması senaryolarında kalbine yenik düş.',
  },
  SEVGILIDEN_NOT_DILENME_IFSA: {
    id: 'SEVGILIDEN_NOT_DILENME_IFSA',
    title: 'Eski Sevgiliden Not İsterken Ekran Görüntüsü Oldun',
    stamp: 'ARŞİVLENDİ',
    type: 'absurd',
    subtitle: '“Sadece PDF lazımdı” cümlen bölüm grubunda sticker oldu.',
    story:
      'Finalden bir gece önce gururunu çiğneyip eski sevgiline “Notları atar mısın?” yazdın. Mesajın 10 dakika içinde bütün sınıfın WhatsApp çıkartmasına dönüştü; utancından okula adım atamadın.',
    badgeQuote: 'Bir PDF uğruna 4 yıllık gururumu sticker yaptım.',
    hint: 'Eski sevgiliden ders notu isterken aşırı ısrar et.',
  },
};

export const scenarios: Record<string, ScenarioNode> = {
  // === 1. ÖZEL KAMPÜS KRİZLERİ (KULLANICI SENARYOLARI) ===
  yoklama_tribi: {
    id: 'yoklama_tribi',
    title: 'Yoklama Tribi · Kalem İsteyen Öndeki Arkadaş',
    location: 'Amfi Orta Sıra · Ders Ortası',
    category: 'Kampüs Kaosu',
    phase: 'early',
    illustration: 'exam',
    description:
      'Yoklama listesi dolaşırken öndeki arkadaşın sana baktı, hiçbir şey söylemeden önüne dönüp trip attı ve yanındakinden kalem istedi. Kağıt sende duruyor ve sıra sana geldi. Ne yaparsın?',
    choices: [
      {
        id: 'c1',
        text: 'Hiç bozuntuya vermeden kendi adını yazar, kağıdı yanındakine paslarsın',
        outcome:
          'Buz gibi soğukkanlılıkla imzanı attın (+5 Aura). Ama arka sırada minik bir gerginlik rüzgarı esti.',
        effects: { aura: +5, gpa: +0.05 },
      },
      {
        id: 'c2',
        text: '“Kanka kalem lazımsa vereyim” deyip ortamı yumuşatmaya çalışırsın',
        outcome:
          'İyi niyetinle ortamı yumuşattın! Ama arkadaşın kalemi alırken havalı bir “sağ ol” bile demeyince auran hafif çizildi.',
        effects: { aura: -4, gpa: +0.04 },
      },
      {
        id: 'c3',
        text: 'Onun adını listede bulup yanına minik bir soru işareti koyarsın',
        outcome:
          'Kaos seviyesi tavan! Hoca listeyi kontrol ederken o soru işaretine takılınca arkadaşın kıpkırmızı oldu.',
        effects: { aura: +10, gpa: -0.05 },
      },
    ],
  },

  amfi_savaslari: {
    id: 'amfi_savaslari',
    title: 'Amfi Savaşları · Ayakta Kalmak mı Kantin mi?',
    location: 'Büyük Amfi B-101 · Sabah Dersi',
    category: 'Sabah 08:30',
    phase: 'early',
    illustration: 'exam',
    description:
      'Sabah dersine yer tutmak için çok geç kaldın. Amfi ağzına kadar dolu; ya arka duvarda ayakta duracaksın ya da dersi ekip kantine ineceksin.',
    choices: [
      {
        id: 'c1',
        text: 'Ayakta dikilir, dersi sonuna kadar dinlersin',
        outcome:
          'Bacakların koptu ama hocanın “Şu duvar dibindeki çalışkan öğrenci” bakışını kaptın!',
        effects: { aura: -6, gpa: +0.2 },
      },
      {
        id: 'c2',
        text: 'Dersi eker, kantine inip çay söylersin',
        outcome:
          'Kantin sıcağında çayını yudumlayıp keyfine baktın ama yoklamada adın boş kaldı.',
        effects: { aura: +8, gpa: -0.15, money: -25 },
        nextId: 'langirt_rovansi',
      },
      {
        id: 'c3',
        text: 'En öndeki boş tek kişilik hoca sandalyesine göz dikip oturursun',
        outcome: 'Kürsüye doğru cesur bir adım attın... Gözler kapıda!',
        effects: { aura: +18 },
        chance: {
          probability: 0.45,
          successOutcome:
            'İnanılmaz ama hoca bugün ayakta anlatmayı sevdiği için ses çıkarmadı! Bütün amfi senin cesaretini konuştu.',
          successEffects: { aura: +18, gpa: +0.12 },
          failOutcome:
            'Tam oturduğun saniye kapı açıldı ve profesör içeri girdi!',
          failEffects: { aura: -25 },
          failEndingId: 'HOCA_SANDALYESI_YAKALAMA',
        },
      },
    ],
  },

  ingilizce_dersi_cezasi: {
    id: 'ingilizce_dersi_cezasi',
    title: 'İngilizce Dersi Cezası · 3 Türkçe Hakkın Bitti!',
    location: 'Yabancı Diller Dersliği',
    category: 'Kampüs Kaosu',
    phase: 'any',
    illustration: 'exam',
    description:
      'İngilizce dersinde hocanın sana verdiği 3 Türkçe konuşma hakkını az önce heyecanla konuşurken bitirdin. Kural net: Ya tahtaya kalkıp dans edeceksin ya da sözlü notun 20 girilecek.',
    choices: [
      {
        id: 'c1',
        text: 'Müziği açtırır, sınıfın ortasında efsane bir dans performansı sergilersin',
        outcome:
          'Utanç bariyerini kırdın, bütün sınıf tempo tuttu! Hoca kahkahalarla sözlüne 85 yazdı ve auran uçtu!',
        effects: { aura: +18, gpa: +0.25 },
      },
      {
        id: 'c2',
        text: 'Karizmayı çizdirmemek için “20 olsun hocam” der, yerine oturursun',
        outcome:
          'Ağırbaşlılığını korudun, havalı durdun ama sözlü 20 girilince transkript fena sarsıldı.',
        effects: { aura: +10, gpa: -0.32 },
      },
    ],
  },

  biyolojik_acil_durum: {
    id: 'biyolojik_acil_durum',
    title: 'Biyolojik Acil Durum · Kuralcı Hoca Krizi',
    location: 'A Blok 3. Kat · Dersin 40. Dakikası',
    category: 'Kampüs Kaosu',
    phase: 'any',
    illustration: 'bureaucracy',
    description:
      'Dersin ortasında çok fena tuvaletin geldi. Hocadan izin istemen lazım ama hoca aşırı kuralcı; dışarı çıkarsan geri döndüğünde seni derse almayabilir.',
    choices: [
      {
        id: 'c1',
        text: 'İzin isteyip çıkarsın, şansını denersin',
        outcome: 'Koridora çıktın, dünya varmış! Şimdi kapıdan geri girme vakti...',
        effects: { aura: +5 },
        chance: {
          probability: 0.5,
          successOutcome:
            'Hoca tahtaya bir şey yazarken sessizce yerine süzüldün! Hem rahatladın hem yok yazılmadın.',
          successEffects: { aura: +10, gpa: +0.05 },
          failOutcome:
            'Döndüğünde kapı kilitliydi! Pencereden çantanı işaret edip yok yazılmayı kabullendin.',
          failEffects: { aura: -10, gpa: -0.18 },
        },
      },
      {
        id: 'c2',
        text: 'Ders bitene kadar dişini sıkar, kendini tutarsın',
        outcome:
          'Son 25 dakika boyunca tek bir cümle bile anlayamadın ama yoklama garantisini kaptın.',
        effects: { aura: -14, gpa: -0.08 },
      },
    ],
  },

  koridor_kovalamacasi: {
    id: 'koridor_kovalamacasi',
    title: 'Koridor Kovalamacası · Hoca Kapıya Doğru Hamle Yaptı!',
    location: 'Fakülte Ana Koridoru · 08:40',
    category: 'Sabah 08:30',
    phase: 'early',
    illustration: 'alarm',
    description:
      'Derse 10 dakika geç kaldın. Tam sınıfa doğru giderken koridorun ucunda hocayla göz göze geldin. Hoca seni gördü ve kapıyı kapatmak için adımlarını hızlandırdı!',
    choices: [
      {
        id: 'c1',
        text: 'Depar atar, hocadan önce kapıdan içeri süzülürsün',
        outcome:
          'Usain Bolt kıskandı! Sırt çantan duvara sürttü ama hocadan 1 saniye önce sıraya oturdun.',
        effects: { aura: +12, gpa: +0.1 },
      },
      {
        id: 'c2',
        text: 'Hiç istifini bozmaz, ağır çekimde rahat rahat yürürsün',
        outcome: 'Gözlüklerini düzeltip sarsılmaz bir yavaşlıkla kapıya ilerledin...',
        effects: { aura: +10 },
        chance: {
          probability: 0.15,
          successOutcome:
            'İnanılmaz! Hoca o kadar soğukkanlı yürüdüğünü görünce dekanlık müfettişi sanıp kapıyı açık tuttu!',
          successEffects: { aura: +18, gpa: +0.12 },
          failOutcome:
            'Hoca suratına bakıp kapıyı tık diye kilitledi! Bütün koridorun önünde kapıda kaldın.',
          failEffects: { aura: -12, gpa: -0.15 },
        },
      },
    ],
  },

  // === 2. BÜTÇE VE ÖĞRENCİ EKONOMİSİ KRİZLERİ ===
  ay_sonu_ekonomisi_180tl: {
    id: 'ay_sonu_ekonomisi_180tl',
    title: 'Ay Sonuna 5 Gün Var · Hesapta Son 180 TL',
    location: 'Bahçelievler 7. Cadde Girişi',
    category: 'Öğrenci Ekonomisi',
    phase: 'late',
    illustration: 'wallet',
    description:
      'Ay sonuna 5 gün var, hesabında son 180 TL kalmış. Arkadaş grubun çıkışta “Hadi bir şeyler yiyip kahve içelim” diye ısrar ediyor.',
    choices: [
      {
        id: 'c1',
        text: '“Bana uyar” der, menüdeki en ucuz şeyi sipariş edersin',
        outcome:
          'Sadece küçük bir su ve sade çay içip “Ben az önce yedim” rolü yaptın. Sosyal uyum tam, bakiye 60 TL’ye indi.',
        effects: { aura: +10, money: -120 },
      },
      {
        id: 'c2',
        text: '“Midem biraz bozuk, siz gidin” yalanıyla eve dönersin',
        outcome:
          'Paran cebinde kaldı ama gruptan atılan kahve fotoğraflarına bakarken auran hafif düştü.',
        effects: { aura: -6 },
      },
    ],
  },

  fotokopi_tuzagi_250tl: {
    id: 'fotokopi_tuzagi_250tl',
    title: 'Fotokopi Tuzağı · “Altın Set” 250 TL!',
    location: 'Kampüs Kırtasiyesi',
    category: 'Öğrenci Ekonomisi',
    phase: 'midterm',
    illustration: 'exam',
    description:
      'Vize haftası yaklaştı. Kırtasiyeci, hocanın derste anlattığı tüm slaytların ve çıkmış soruların olduğu “Altın Set” fotokopisine 250 TL istiyor.',
    choices: [
      {
        id: 'c1',
        text: 'Paraya kıyar, seti hemen alırsın',
        outcome:
          'Cüzdan yandı ama spiral ciltli sarı sayfalar elinde! Konular akıp gidiyor.',
        effects: { aura: +4, gpa: +0.25, money: -250 },
      },
      {
        id: 'c2',
        text: '“Ben PDF’ten çalışırım” der almazsın',
        outcome: '250 TL cebinde kaldı, tableti açıp çalışmaya niyetlendin ama...',
        effects: { aura: 0 },
        chance: {
          probability: 0.3,
          successOutcome:
            'İraden çelik gibi çıktı! Dikkatin hiç dağılmadan 400 sayfa PDF’i tek gecede yuttun.',
          successEffects: { aura: +10, gpa: +0.2 },
          failOutcome:
            'İlk 10 dakikada Reels batağına düştün ve sabaha kadar tek slayt bile okuyamadın!',
          failEffects: { aura: -8, gpa: -0.22 },
        },
      },
    ],
  },

  kredi_karti_asgari_odeme: {
    id: 'kredi_karti_asgari_odeme',
    title: 'Genç Kart Ekstresi Geldi · Asgari Ödeme Kabusu',
    location: 'Banka Mobil Uygulaması',
    category: 'Öğrenci Ekonomisi',
    phase: 'late',
    illustration: 'wallet',
    description:
      'Geçen ay arkadaş ortamında “Ben öderim” diye bastığın kartın ekstresi düştü. Harçlık gelmeden asgari ödemeyi kapatman lazım, yoksa faiz binecek.',
    choices: [
      {
        id: 'c1',
        text: 'Cüzdandaki nakitle asgari ödemeyi hemen kapat, 1 hafta makarna ye',
        outcome:
          'Kredi notunu kurtardın! Dolaptaki salça + makarna ikilisiyle 5 günü temiz atlattın.',
        effects: { aura: +4, money: -240 },
      },
      {
        id: 'c2',
        text: 'Kullanmadığın eski kulaklık ve ders kitaplarını ikinci el uygulamada sat',
        outcome:
          'Aynı gün 340 TL’ye alıcı çıktı! Hem borcu ödedin hem artıya geçtin.',
        effects: { aura: +8, money: +160 },
      },
      {
        id: 'c3',
        text: 'Uygulamayı silip görmezden gel',
        outcome:
          'Banka SMS’leri geldikçe stresin arttı, üstüne gecikme faizi bindi!',
        effects: { aura: -14, money: -320 },
      },
    ],
  },

  bim_indirim_kuyrugu: {
    id: 'bim_indirim_kuyrugu',
    title: 'Salı İndirimi · Öğrenci Evi Mutfak Operasyonu',
    location: 'Mahalle Zincir Marketi · 09:00',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'canteen',
    description:
      'Market broşüründe 5 kiloluk pirinç, zeytin ve kahve indirime girmiş. Ama kapıda sabah 08:45’ten beri bekleyen mahalle teyzeleri var.',
    choices: [
      {
        id: 'c1',
        text: 'Teyzelerle omuz omuza girip 1 aylık erzak stokunu kap',
        outcome:
          'Biraz ezildin ama aylık mutfak masrafını yarıya düşürdün! Tam bütçe mühendisliği.',
        effects: { aura: -4, money: +180 },
      },
      {
        id: 'c2',
        text: 'Sadece acil ihtiyaç olan kahveyi alıp çık',
        outcome:
          'Sıraya girmedin ama ay sonu market masrafı biraz daha fazla tutacak.',
        effects: { aura: +4, money: -90 },
      },
    ],
  },

  kyk_yattigi_gece: {
    id: 'kyk_yattigi_gece',
    title: 'Saat 00:05 · KYK / Burs Hesaba Yattı!',
    location: 'Yurt / Öğrenci Evi',
    category: 'Öğrenci Ekonomisi',
    phase: 'midterm',
    illustration: 'wallet',
    description:
      'Bildirim geldi: Hesabına taze burs yattı! Oda arkadaşların “Hadi bu gece krallar gibi pizza + tatlı söylüyoruz!” diye bağırıyor.',
    choices: [
      {
        id: 'c1',
        text: '“Bu gece bizim gecemiz!” deyip büyük boy menüyü patlat',
        outcome:
          'İlk gün milyoner gibi yaşadınız! Auran tavan yaptı ama ay sonu yine makarna görünüyor.',
        effects: { aura: +16, money: +350 },
      },
      {
        id: 'c2',
        text: 'Paranın yarısını ayrı bir hesaba kilitle, sadece bütçe dahilinde kutla',
        outcome:
          'Hem çay-simit kutlaması yaptın hem ay sonu garantisini cebine koydun!',
        effects: { aura: +8, money: +620 },
      },
    ],
  },

  ortak_kahve_makinesi: {
    id: 'ortak_kahve_makinesi',
    title: 'Dışarıda Kahve 130 TL Olunca Evde Çözüm Arayışı',
    location: 'Kızılay Elektronik Mağazası',
    category: 'Öğrenci Ekonomisi',
    phase: 'early',
    illustration: 'coffee',
    description:
      'Her gün kampüs kafesine 130 TL vermekten bıktın. Ev arkadaşınla ortak 450 TL’ye basit bir filtre kahve makinesi alma fikri çıktı.',
    choices: [
      {
        id: 'c1',
        text: '225 TL’ni koyup ortak makineyi al, termosla kampüse getir',
        outcome:
          'İlk hafta masraflıydı ama dönem boyunca dışarıya tek kuruş kahve parası vermedin!',
        effects: { aura: +12, gpa: +0.08, money: +110 },
      },
      {
        id: 'c2',
        text: '“Gerek yok” deyip 3’ü 1 arada çözünebilir kahveye devam et',
        outcome:
          'Başta ucuzdu ama her vize gecesi kafeinden miden yandı, sık sık dışarıdan almak zorunda kaldın.',
        effects: { aura: -5, money: -140 },
      },
    ],
  },

  bayram_harcligi_diplomasisi: {
    id: 'bayram_harcligi_diplomasisi',
    title: 'Memleketten Akraba Ziyareti · Harçlık Diplomasisi',
    location: 'Ankara AŞTİ / Aile Buluşması',
    category: 'Öğrenci Ekonomisi',
    phase: 'late',
    illustration: 'wallet',
    description:
      'Dayın ve teyzen Ankara’ya gelmiş, seni yemeğe çıkardılar. Tam ayrılırken “Okul nasıl gidiyor, harçlık lazım mı?” diye sordular.',
    choices: [
      {
        id: 'c1',
        text: '“Hiç gerek yok ama kitap masrafları arttı biraz...” diye nazikçe ima et',
        outcome:
          'Hem mütevazı göründün hem cebine çıtır 500 TL harçlık girdi!',
        effects: { aura: +6, money: +500 },
      },
      {
        id: 'c2',
        text: '“Ben kendi paramı kazanıyorum, hiç lazım değil” deyip dik dur',
        outcome:
          'Auran tavan yaptı, herkes gurur duydu ama eve dönünce 45 TL kalan bakiye ile yüzleştin.',
        effects: { aura: +16 },
      },
    ],
  },

  // === 3. VİZE & FİNAL DÖNEMİ (KULLANICI + MEVCUT ZİNCİR) ===
  sabahlama_sendromu: {
    id: 'sabahlama_sendromu',
    title: 'Sabahlama Sendromu · Saat 02:30 ve Final Sabah 09:00’da',
    location: 'Çalışma Masası · Gece Vardiyası',
    category: 'Vize & Final',
    phase: 'final',
    illustration: 'coffee',
    description:
      'Yarın sabah 09.00’da en zor dersin finali var ve konuların yarısı duruyor. Saat gece 02.30.',
    choices: [
      {
        id: 'c1',
        text: 'Çift shot kahve yapıp sabaha kadar uyumadan çalışırsın',
        outcome:
          'Sabaha karşı gözlerin bulanıklaştı ama bütün konuları bitirdin! Sınavda kalem durmadı.',
        effects: { aura: -10, gpa: +0.3, money: -30 },
      },
      {
        id: 'c2',
        text: 'Alarmı 06.30’a kurup uyursun (ve alarmı duymama riskini alırsın)',
        outcome: 'Başını yastığa koydun... Bakalım 06.30 alarmı seni uyandırabilecek mi?',
        effects: { aura: +6 },
        chance: {
          probability: 0.6,
          successOutcome:
            '06:30’da zımba gibi kalktın! Zinde kafayla son 2 saati okuyup sınavı rahat geçtin.',
          successEffects: { aura: +10, gpa: +0.18 },
          failOutcome:
            'Gözünü açtığında saat 09:14’tü! Sınava koşa koşa son anda yetişip yarım kağıt verdin.',
          failEffects: { aura: -14, gpa: -0.25 },
        },
      },
    ],
  },

  can_egrisi_ihaneti: {
    id: 'can_egrisi_ihaneti',
    title: 'Çan Eğrisi İhaneti · “Aslında Kolaydı Ya”',
    location: 'Sınav Salonu Çıkışı',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'exam',
    description:
      'Sınavdan çıktın, herkes “Çok zordu, kesin kalacağız” diye ağlıyor ama sınıfın en çalışkanı gizlice “Aslında kolaydı ya” diye gülümsüyor.',
    choices: [
      {
        id: 'c1',
        text: 'Panikleyip hemen bütünleme tarihlerine bakmaya başlarsın',
        outcome:
          'Daha sınav açıklanmadan kendini büte yazdın. Moral ve aura darbe aldı.',
        effects: { aura: -14, gpa: -0.05 },
      },
      {
        id: 'c2',
        text: 'Çan eğrisine güvenir, kutlama kahvesi içmeye gidersin',
        outcome:
          '“Olan oldu” deyip keyif kahveni yudumladın. Özgüvenin bütün masaya yayıldı!',
        effects: { aura: +12, money: -85 },
      },
    ],
  },

  // === 4. ÖĞRENCİ AŞK HAYATI (ZİNCİRLİ SENARYOLAR) ===
  kutuphane_bakismasi: {
    id: 'kutuphane_bakismasi',
    title: 'Kütüphane Bakışması · Üçüncü Göz Teması!',
    location: 'Gazi Merkez Kütüphane 2. Kat',
    category: 'Aşk & Kantin',
    phase: 'midterm',
    illustration: 'coffee',
    description:
      'Kütüphanede tam karşındaki masada oturan kişiyle üçüncü kez göz göze geldiniz ve hafifçe gülümsedi. Yanında boş bir sandalye var.',
    choices: [
      {
        id: 'c1',
        text: 'Elindeki notları alıp “Pardon, şu konuyu biliyor musun?” bahanesiyle yanına gidersin',
        outcome:
          'Cesaretin ödüllendirildi! Gülümseyerek “Gel otur, beraber bakalım” dedi ve akşam için kahve sözleştiniz!',
        effects: { aura: +18, gpa: +0.05 },
        nextId: 'ilk_bulusma_hesabi',
      },
      {
        id: 'c2',
        text: 'Utanıp kafanı kitaba gömer, bir daha kafanı kaldırmazsın',
        outcome:
          'Fırsat kaçtı ama en azından 2 saat kesintisiz ders çalıştın. Özgüven hafif burkuldu.',
        effects: { aura: -10, gpa: +0.14 },
      },
    ],
  },

  ilk_bulusma_hesabi: {
    id: 'ilk_bulusma_hesabi',
    title: 'İlk Buluşma Hesabı · Şık Kafe İmtihanı',
    location: 'Bahçelievler Şık Kafe',
    category: 'Aşk & Kantin',
    phase: 'late',
    illustration: 'wallet',
    description:
      'Hoşlandığın kişiyle kampüs dışındaki şık bir kafede ilk kez kahve içiyorsunuz. Hesap geldi ve bütçeni biraz aşıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Kartı uzatıp “Ben hallederim” dersin',
        outcome:
          '350 TL uçtu ama karşındaki kişinin gözleri parladı. Auran zirveye çıktı!',
        effects: { aura: +20, money: -350 },
      },
      {
        id: 'c2',
        text: '“Alman usulü yapalım mı?” diye teklif edersin',
        outcome: 'Cüzdanı korumaya çalıştın, şimdi karşı tarafın tepkisini bekliyorsun...',
        effects: { money: -175 },
        chance: {
          probability: 0.5,
          successOutcome:
            '“Tabii ki, en doğrusu bu” diyerek gülümsedi! Hem bütçen korundu hem puan kaptın.',
          successEffects: { aura: +8 },
          failOutcome:
            'Garip bir sessizlik oldu, cüzdan çıkarılırken ortam bir anda soğudu...',
          failEffects: { aura: -12 },
        },
      },
    ],
  },

  // === 5. KANTİN VE LANGIRT ARENASI ===
  langirt_rovansi: {
    id: 'langirt_rovansi',
    title: 'Langırt Rövanşı · Skor 9-9, Çayına Maç!',
    location: 'Fakülte Kantini Langırt Masası',
    category: 'Aşk & Kantin',
    phase: 'any',
    illustration: 'canteen',
    description:
      'Kantinde boş ders arasında efsane bir langırt maçı dönüyor. Skor 9-9, son golü atan kazanacak ve kaybeden masanın çaylarını ısmarlayacak. Top sende!',
    choices: [
      {
        id: 'c1',
        text: 'Bileğini kilitleyip fırıldak gibi çevirerek sert bir şut çekersin',
        outcome:
          '“Fırıldak yasak!” itirazları yükseldi! Hakem golü iptal etti, üstüne saygınlığın çizildi.',
        effects: { aura: -12, money: -90 },
      },
      {
        id: 'c2',
        text: 'Soğukkanlı bir pasla orta sahadan plase bırakırsın',
        outcome: 'Top filelere doğru süzülüyor, bütün kantin nefesini tuttu...',
        effects: { aura: +4 },
        chance: {
          probability: 0.65,
          successOutcome:
            'GOL! Çataldan içeri girdi! “Kantin Efsanesi” ünvanıyla bedava çayını içtin, auran fırladı!',
          successEffects: { aura: +22 },
          failOutcome:
            'Direkten döndü ve kontradan golü yedin! Masadaki 6 kişinin çay hesabı sana kaldı.',
          failEffects: { aura: -6, money: -90 },
        },
        nextId: 'langirt_turnuva_ortakligi',
      },
    ],
  },

  langirt_turnuva_ortakligi: {
    id: 'langirt_turnuva_ortakligi',
    title: 'Bölüm İçi Langırt Turnuvası · Ortak Seçimi',
    location: 'Kantin Turnuva Panosu',
    category: 'Aşk & Kantin',
    phase: 'late',
    illustration: 'canteen',
    description:
      'Bölüm içi langırt turnuvası var. Ya çok iyi oynayan ama aşırı agresif biriyle takım olacaksın ya da hiç bilmeyen ama çok eğlenceli yakın arkadaşınla.',
    choices: [
      {
        id: 'c1',
        text: 'Kazanmak için agresif profesyonelle takım olursun',
        outcome:
          'Yarı finale kadar çıktınız ama partnerin her pasında bağırınca sinirlerin ve auran yıprandı.',
        effects: { aura: -10, money: +100 },
      },
      {
        id: 'c2',
        text: 'Eğlenmek için yakın arkadaşını seçersin',
        outcome:
          'İlk turda 10-1 elendiniz ama gülmekten karnınıza ağrılar girdi! Tüm kantin sizi alkışladı.',
        effects: { aura: +16 },
      },
    ],
  },

  // === MEVCUT ZİNCİRLEME SENARYOLAR (AURA İLE GÜNCELLENDİ) ===
  sabah_0830_baslangic: {
    id: 'sabah_0830_baslangic',
    title: 'Saat 07:15 · Alarm 6. Kez Erteledi',
    location: 'KYK / Öğrenci Evi · Güz Dönemi İlk Haftalar',
    category: 'Sabah 08:30',
    phase: 'early',
    illustration: 'alarm',
    description:
      'Gözünü açtığında saat 07:48. İlk dersin 08:30’da Beşevler’de ve hocanın yoklama takıntısı efsaneleşmiş durumda. Dışarıda Ankara ayazı var, yorgan ise 300 derecelik konfor sunuyor.',
    choices: [
      {
        id: 'c1',
        text: 'Yüzünü yıkamadan fırlayıp metroya koş',
        outcome:
          'Pijama üstüne mont geçirip evden çıktın. Karizma hafif düştü ama zamanla yarışıyorsun!',
        effects: { aura: -6, gpa: +0.05 },
        nextId: 'ego_metro_izdiham',
        advancesWeek: false,
      },
      {
        id: 'c2',
        text: 'Taksi çağır, kalan paranla krallar gibi git',
        outcome:
          'Taksimetre Ankara trafiğinde kalbin gibi attı. Derse şık yetiştin ama cüzdan ağlıyor.',
        effects: { aura: +8, gpa: +0.1, money: -180 },
        nextId: 'sinif_giris_krizi',
        advancesWeek: false,
      },
      {
        id: 'c3',
        text: '“İlk hafta yoklama alınmaz” deyip uyu',
        outcome:
          'Deliksiz 3 saat daha uyudun. Rahat uyku auranı tazeledi ama hoca ilk günden quiz yapmış!',
        effects: { aura: +10, gpa: -0.25 },
      },
    ],
  },

  ego_metro_izdiham: {
    id: 'ego_metro_izdiham',
    title: 'Kızılay Aktarmada Sardalya Konservesi Modu',
    location: 'Ankara Metrosu · Kızılay İstasyonu',
    category: 'Sabah 08:30',
    phase: 'early',
    illustration: 'bus',
    description:
      'Vagon ağzına kadar dolu. Yanındaki amcanın montu yüzüne yapışmış, kulaklığın tek teki düşmüş. Uyku sersemi gözlerin kapanıyor ve anons sesleri boğuklaşıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Gözlerini kapatıp sadece anonsu dinle',
        outcome:
          'Gözünü açtığında tren bambaşka bir yöne gidiyordu! Paniğin sonu fena oldu.',
        effects: { aura: -15 },
        endingId: 'EGO_KIZILAY_KAYIP',
      },
      {
        id: 'c2',
        text: 'Kalabalığı yarıp kapı önüne sız, Beşevler’de fırlamaya hazırlan',
        outcome:
          'Sırt çantanı kalkan yaparak kapıya ulaştın. Montunun düğmesi koptu ama durakta indin!',
        effects: { aura: -6, gpa: +0.08 },
        nextId: 'sinif_giris_krizi',
        advancesWeek: false,
      },
      {
        id: 'c3',
        text: 'İnip yürüyerek kampüse depar at (25 dk)',
        outcome:
          'Kuru Ankara soğuğunda ciğerlerin yandı ama uykun tamamen açıldı. Beşevler kapısındasın.',
        effects: { aura: +4, gpa: +0.1 },
        nextId: 'sinif_giris_krizi',
        advancesWeek: false,
      },
    ],
  },

  sinif_giris_krizi: {
    id: 'sinif_giris_krizi',
    title: '08:36 · Kapı Çıt Çıkmayan Amfiye Açılıyor',
    location: 'Amfi B-102 · Dersin 6. Dakikası',
    category: 'Sabah 08:30',
    phase: 'early',
    illustration: 'exam',
    description:
      'Nefes nefese kapıyı araladın. 120 kişi aynı anda kafasını çevirdi. Tahtadaki sert bakışlı profesör gözlüğünün üstünden sana bakıp “Evet genç, sabah şerifler hayrolsun?” diyor.',
    choices: [
      {
        id: 'c1',
        text: 'Uykulu kafayla “Günaydın, hemen geçiyorum” demeye çalış',
        outcome:
          'Beynin o an evdeki mutfağa ışınlandı ve ağzından korkunç bir kelime çıktı...',
        effects: { aura: -30 },
        endingId: 'HOCA_ANNE_DEDI',
      },
      {
        id: 'c2',
        text: 'Hiç konuşmadan başını eğip en arka sıraya süzül',
        outcome:
          'Hoca iç çekip derse döndü. En arkada uyuklamadan not tutmayı başardın.',
        effects: { aura: -4, gpa: +0.15 },
      },
      {
        id: 'c3',
        text: '“Hocam EGO bozuldu, mağdurum” diye dramatik savunma yap',
        outcome:
          'Hoca da Ankara trafiğinden dertliymiş! 5 dakika metro gömüp seni en ön sıraya oturttu.',
        effects: { aura: +8, gpa: +0.2 },
      },
    ],
  },

  son_300_tl: {
    id: 'son_300_tl',
    title: 'Ayın 21’i · Cüzdandaki Son 300 TL',
    location: 'Bankamatik Önü · Kampüs Çıkışı',
    category: 'Öğrenci Ekonomisi',
    phase: 'early',
    illustration: 'wallet',
    description:
      'Hesap özetine baktın, bursun yatmasına daha 12 gün var. Arkadaşların “Hadi Beşevler’de kahve içelim, çıkışta da döner gömeriz” diye ısrar ediyor.',
    choices: [
      {
        id: 'c1',
        text: '“Benim işim var” deyip yemekhanede 2. öğün sırasına gir',
        outcome:
          'Mercimek çorbası + bulgur pilavı seni hayata bağladı. Sosyal ortam kaçtı ama cebin sağlam.',
        effects: { aura: -5, money: -25 },
        nextId: 'yemekhane_mucizesi',
        advancesWeek: false,
      },
      {
        id: 'c2',
        text: '“Bir kere mi geldik üniversiteye!” deyip ekibe katıl',
        outcome:
          'Kahveye 140 TL, dönere 180 TL gitti. Ortamın yıldızı oldun ama eve yürüyerek döndün.',
        effects: { aura: +14, money: -260 },
      },
      {
        id: 'c3',
        text: 'İkinci el ders kitabını bölüm grubunda satışa çıkar',
        outcome:
          'Alt dönemden biri kitabın üzerindeki kahve lekelerine rağmen 220 TL’ye kaptı!',
        effects: { aura: +6, gpa: -0.05, money: +220 },
      },
    ],
  },

  yemekhane_mucizesi: {
    id: 'yemekhane_mucizesi',
    title: 'Yemekhane Sırası 400 Metre ve Turnike Krizi',
    location: 'Merkez Yemekhane Önü',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'canteen',
    description:
      'Yarım saat kuyruk bekledin, tam tepsiyi alacakken kartında bakiye yetersiz çıktı! Arkada 80 aç öğrenci sabırsızca söyleniyor.',
    choices: [
      {
        id: 'c1',
        text: 'Arkadaki yabancıdan “Kanka yarın IBAN atayım” diye rica et',
        outcome:
          'Tanımadığın bir Elektrik-Elektronik öğrencisi tereddütsüz bastı. Kardeşlik kazandı!',
        effects: { aura: +8, money: -20 },
      },
      {
        id: 'c2',
        text: 'Utançla sıradan çıkıp dolaptaki 6 günlük çiğköfteyi yemeye git',
        outcome:
          'Yemekhaneden kaçtın ama odadaki şüpheli çiğköfte midene savaş açtı...',
        effects: { aura: -12 },
        endingId: 'BIM_CIGKOFTE_ZEHIRLENME',
      },
      {
        id: 'c3',
        text: 'Kantin borcunu açtırıp yarım ekmek salçalı tosta talim et',
        outcome:
          'Kantin abisi veresiye defterine adını yazdı. Tost sıcak, aura hafif kırık.',
        effects: { aura: -6, money: -45 },
        nextId: 'kantin_borc_hesabi',
      },
    ],
  },

  kantin_borc_hesabi: {
    id: 'kantin_borc_hesabi',
    title: 'Kantin Veresiye Defteri Kabardı',
    location: 'Fakülte Kantini',
    category: 'Öğrenci Ekonomisi',
    phase: 'late',
    illustration: 'canteen',
    description:
      'Kantin işletmecisi Sadık Abi elinde veresiye defteriyle yolunu kesti: “Evladım çaylar tostlar birikti, bir çözüm bulalım.”',
    choices: [
      {
        id: 'c1',
        text: '“Abi yoğun saatlerde tost basayım, borçtan düşelim” de',
        outcome:
          'Bastığın tostlar o kadar meşhur oldu ki derse girmeyi tamamen unuttun!',
        effects: { aura: +10, money: +300 },
        endingId: 'KANTIN_EVLILIK',
      },
      {
        id: 'c2',
        text: 'Babana “Kitap seti alacağım, acil” mesajı atıp borcu kapat',
        outcome:
          'Baban biraz söylense de 400 TL gönderdi. Borcu ödeyip üstüne kahve bile aldın.',
        effects: { aura: +6, money: +180 },
      },
      {
        id: 'c3',
        text: 'Kulaklık ve powerbankini rehine bırakıp yarın ödeyeceğine söz ver',
        outcome:
          'Sessiz yolculuklarla dolu bir hafta seni bekliyor ama en azından karnın tok.',
        effects: { aura: -12, money: -90 },
      },
    ],
  },

  kyk_tost_krizi: {
    id: 'kyk_tost_krizi',
    title: 'Gece 01:30 · KYK’da Efsane Açlık',
    location: 'KYK Yurdu · 4. Kat B Blok',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'dorm',
    description:
      'Oda arkadaşlarınla midelerinizden koro sesleri geliyor. Dışarıdan sipariş en az 250 TL. Dolabın gizli köşesinde ise fişi sarılı kaçak tost makinesi göz kırpıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Perdeleri çekip kaçak tost makinesini fişe tak',
        outcome:
          'İlk tost güzeldi ama ikinciyi basarken katın şalteri indirip alarmı tetikledin!',
        effects: { aura: -10 },
        endingId: 'KYK_TOST_BASKINI',
      },
      {
        id: 'c2',
        text: 'Kettle içinde makarna haşlamayı dene',
        outcome:
          'Kettle’ın dibi tuttu, makarna lapa oldu ama kimse yakalanmadı. Oda şefi oldun!',
        effects: { aura: +4, money: -25 },
      },
      {
        id: 'c3',
        text: 'Herkes 70 TL ateşlesin, ortak soğuk sandviç söyleyin',
        outcome:
          'Bütçe biraz sarsıldı ama gece muhabbeti efsaneydi. Takım ruhu tavan yaptı.',
        effects: { aura: +12, money: -70 },
      },
    ],
  },

  vize_haftasi_baslangic: {
    id: 'vize_haftasi_baslangic',
    title: 'Vize Haftası Geldi · Toplam 1400 Slayt Var',
    location: 'Fakülte Fotokopici Önü',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'exam',
    description:
      'Yarın sabah en zor bölüm dersinin vizesi var. Fotokopici önünde 50 kişilik kuyruk uzamış, “Geçmiş yıl çıkmışları” alanlar havaya girmiş.',
    choices: [
      {
        id: 'c1',
        text: 'Çıkmış sorular + tam özet setini bastır (160 TL)',
        outcome:
          'Kuyrukta 45 dakika bekledin ama elinde efsane bir kaynak var. Sıra çalışmaya geldi.',
        effects: { aura: +4, money: -160, gpa: +0.15 },
        nextId: 'bir_gecede_slayt',
        advancesWeek: false,
      },
      {
        id: 'c2',
        text: 'PDF’leri tabletten/telefondan bedavaya okumaya çalış',
        outcome:
          'Gözlerin 2 saatte ekrandan kan çanağına döndü, bildirimlere bakmaktan 14. slaytta kaldın.',
        effects: { aura: -8, gpa: -0.05 },
        nextId: 'bir_gecede_slayt',
        advancesWeek: false,
      },
      {
        id: 'c3',
        text: 'Bölümün en çalışkan öğrencisinin notlarını tatlı ısmarlayarak kap',
        outcome:
          'Bir profiterol parasına renkli fosforlu kalemle çizilmiş altın değerinde notlar aldın!',
        effects: { aura: +8, money: -110, gpa: +0.25 },
      },
    ],
  },

  bir_gecede_slayt: {
    id: 'bir_gecede_slayt',
    title: 'Gece 03:20 · Kalan 9 Ünite ve İki Seçenek',
    location: 'Çalışma Masası · 3. Kupa Kahve',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'coffee',
    description:
      'Göz kapaklarına sanki kurşun bağlamışlar. Önünde 9 ünite duruyor. Sabah 09:00’da sınav salonunda olmalısın.',
    choices: [
      {
        id: 'c1',
        text: 'Enerji içeceği + sade Türk kahvesi karışımı içip sabahla',
        outcome:
          'Kalbin 140 nabızla attı, konuları yetiştirdin ama sınavda ellerin titriyor.',
        effects: { aura: -12, gpa: +0.25, money: -60 },
        nextId: 'vize_salonu_krizi',
        advancesWeek: false,
      },
      {
        id: 'c2',
        text: '“Buraya kadar, kalanını sallarım” deyip 4 saat uyu',
        outcome:
          'Zihnin berrak uyandı ama son 4 üniteden soru gelirse doğaçlama yapacaksın.',
        effects: { aura: +8, gpa: -0.08 },
        nextId: 'vize_salonu_krizi',
        advancesWeek: false,
      },
      {
        id: 'c3',
        text: 'Küçük kağıda formülleri mikroskobik puntoda yaz',
        outcome:
          'Cebinde tehlikeli bir kağıt parçasıyla uyuyakaldın. Sınav salonu gerilimli olacak.',
        effects: { aura: -10 },
        nextId: 'vize_salonu_kopya',
        advancesWeek: false,
      },
    ],
  },

  vize_salonu_krizi: {
    id: 'vize_salonu_krizi',
    title: 'Vize Kağıdı Önünde · İlk Soru Hiç Tanıdık Değil',
    location: 'A-301 Sınav Salonu',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'exam',
    description:
      'Sınav başladı. Önündeki 4 sorudan biri doğrudan hocanın derste “Burası kesin çıkar” dediği yer, ama diğer üçü sanki başka bir üniversitenin müfredatı.',
    choices: [
      {
        id: 'c1',
        text: 'Bildiğin tek soruyu 2 sayfa destan gibi yaz, diğerlerine formül doldur',
        outcome:
          'Hoca emeğini ve el yazını takdir etmiş olacak ki beklediğinden 15 puan fazla verdi!',
        effects: { aura: +6, gpa: +0.22 },
      },
      {
        id: 'c2',
        text: 'Öndeki arkadaşının kağıdına çaktırmadan göz ucuyla bak',
        outcome:
          'Arkadaşının cevaplarını yazdın ama çıkışta onun da salladığını öğrendin.',
        effects: { aura: -10, gpa: -0.15 },
      },
      {
        id: 'c3',
        text: 'Panikle boş kağıt verip çık, “Çana güvenirim” de',
        outcome:
          'Salondan erken çıkmanın havalı yürüyüşü 5 dakika sürdü, sonuçlar açıklanınca şok geçirdin.',
        effects: { aura: -12, gpa: -0.35 },
      },
    ],
  },

  vize_salonu_kopya: {
    id: 'vize_salonu_kopya',
    title: 'Gözetmen Asistan Tam Arkanda Durdu',
    location: 'Büyük Amfi · Vize Dakika 28',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'exam',
    description:
      'Sıranın kenarına veya cebine hazırladığın notu çıkaracaktın ki araştırma görevlisi tam omzunun arkasında durup nefesini hissettirdi.',
    choices: [
      {
        id: 'c1',
        text: 'Kağıdı yutacak kadar ileri gitmeden hemen cebine sokup dürüst çöz',
        outcome:
          'Adrenalinden kalbin duracaktı ama risk almadın. Yarım yamalak kendi bilgilerinle kurtardın.',
        effects: { aura: -10, gpa: +0.05 },
      },
      {
        id: 'c2',
        text: 'Asistan uzaklaşır gibi olunca sıranın altına hızlıca bak',
        outcome:
          'Meğer sıranın çaprazındaki aynadan seni izliyormuş! Tutanak kağıdı masana indi.',
        effects: { aura: -25 },
        endingId: 'KOPYA_TUTANAGI',
      },
    ],
  },

  hoca_odasi_not_pazarligi: {
    id: 'hoca_odasi_not_pazarligi',
    title: 'Kağıt İnceleme · 49 ile Kaldığını Gördün',
    location: 'Profesör Odası Koridoru',
    category: 'Vize & Final',
    phase: 'late',
    illustration: 'bureaucracy',
    description:
      'OBS açıklandı ve notun tam 49! 1 puanla DD yerine FF görünce koridorun sonundaki hocanın kapısına dayandın. Kapı aralık, içeriden klasik müzik sesi geliyor.',
    choices: [
      {
        id: 'c1',
        text: '“Hocam 0.01 puanım eksik kalmış, vicdanınıza sığınıyorum” de',
        outcome:
          'Hoca “Benim vicdanım cetvelle ölçülür” deyip 49.99 bıraktı!',
        effects: { aura: -20 },
        endingId: 'CAN_EGRISI_001',
      },
      {
        id: 'c2',
        text: '3. sorudaki çözüm mantığını tek tek savunarak 2 puan ara',
        outcome:
          'Hoca haklı olduğunu kabul etti! Notun 54’e çıktı, ders kurtuldu.',
        effects: { aura: +8, gpa: +0.28 },
      },
      {
        id: 'c3',
        text: 'Hiç gitme, “Finale asılırım” deyip moralini koru',
        outcome:
          'Gereksiz azar yemedin, enerjini ve auranı finale sakladın.',
        effects: { aura: +6, gpa: -0.05 },
      },
    ],
  },

  yanlis_whatsapp_grubu: {
    id: 'yanlis_whatsapp_grubu',
    title: 'WhatsApp Bildirim Krizi · Yanlış Sohbet!',
    location: 'Beşevler Çimler',
    category: 'Kampüs Kaosu',
    phase: 'any',
    illustration: 'laptop',
    description:
      'Ders çok sıkıcı geçerken arkadaş grubuna hocanın gömleği ve slayt okuma hızıyla ilgili 3 satırlık ağır bir eleştiri yazdın. Gönder’e bastıktan 0.5 saniye sonra grubun adının “Bölüm Resmi Duyuru (Hocalar Dahil)” olduğunu fark ettin!',
    choices: [
      {
        id: 'c1',
        text: 'Panikle mesajın üstüne basıp çıkan ilk “Sil” butonuna aban',
        outcome:
          'Elin titreyince “Benden Sil” seçeneğine bastın! Mesaj herkeste duruyor, sadece sen görmüyorsun.',
        effects: { aura: -25 },
        endingId: 'YANLIS_WHATSAPP_IFSA',
      },
      {
        id: 'c2',
        text: 'Soğukkanlılıkla “Herkesten Sil” yapıp üstüne “Kuzenim telefonumu almış” yaz',
        outcome:
          'Hoca 2 dakika önce çevrimiçi olmuştu, görmüş olabilir ama kimse ses çıkarmadı. Yırttın!',
        effects: { aura: -10, gpa: -0.05 },
      },
      {
        id: 'c3',
        text: 'Hemen ardından 15 tane akademik makale linki atıp mesajı yukarı it',
        outcome:
          'Herkes senin dersle ilgili aşırı heyecanlı bir araştırmacı olduğunu sandı. Dâhiyane!',
        effects: { aura: +8, gpa: +0.12 },
      },
    ],
  },

  yoklama_foyu_tuzagi: {
    id: 'yoklama_foyu_tuzagi',
    title: 'Önünden Dönen Yoklama Föyü ve 3 Arkadaşın',
    location: 'Büyük Amfi · Arka Sıralar',
    category: 'Kampüs Kaosu',
    phase: 'early',
    illustration: 'exam',
    description:
      'Sınıfta sadece 30 kişi var ama imza föyü eline geldiğinde 48 imza atılmış! Yakın arkadaşın da mesaj atıp “Kanka benim yerime de karala, kahve borcum olsun” diyor.',
    choices: [
      {
        id: 'c1',
        text: 'Sol elinle arkadaşının yerine estetik bir imza at',
        outcome:
          'Aslında başarmıştın ama föy geri dönerken dalgınlıkla kendi adını iki kere imzaladın!',
        effects: { aura: -15 },
        endingId: 'MUCIZE_IMZA_SAHTECILIGI',
      },
      {
        id: 'c2',
        text: 'Sadece kendi imzanı at, “Hoca tek tek sayıyor” deyip pas geç',
        outcome:
          'Arkadaşın biraz trip attı ama hoca cidden sınıftaki kafaları tek tek saydı! Ucuz kurtuldun.',
        effects: { aura: +4, gpa: +0.15 },
      },
      {
        id: 'c3',
        text: 'Föyü elden ele verirken çantana sokmuş gibi yapıp çıkışta masaya bırak',
        outcome:
          'Kimse fark etmedi, arkadaşın da kurtuldu. Kahve parasını da kaptın.',
        effects: { aura: -4, money: +50 },
      },
    ],
  },

  kutuphane_masa_savasi: {
    id: 'kutuphane_masa_savasi',
    title: 'Merkez Kütüphanede Sabah 06:45 Masa Savaşı',
    location: 'Gazi Merkez Kütüphane',
    category: 'Kampüs Kaosu',
    phase: 'midterm',
    illustration: 'coffee',
    description:
      'Bütün masalarda sadece boş su şişesi, tek bir kalem ve mont var; sahipleri ortada yok. Tek prizli köşe masayı kapmak için bir başkasıyla aynı anda hamle yaptın.',
    choices: [
      {
        id: 'c1',
        text: 'Masaya kamp kur ve günlerce buradan hiç ayrılma',
        outcome:
          '11 gün boyunca sadece otomat krakeriyle beslenince gerçeklikle bağın koptu.',
        effects: { aura: -20 },
        endingId: 'KUTUPHANE_HAYALETI',
      },
      {
        id: 'c2',
        text: '“Beraber oturalım, üçlü prizim var” deyip ittifak kur',
        outcome:
          'Üçlü priz diplomasisi her zaman kazanır! Hem çalıştınız hem ortak çay söylediniz.',
        effects: { aura: +12, gpa: +0.2, money: -35 },
      },
      {
        id: 'c3',
        text: 'Masayı bırakıp kantinin gürültüsünde çalışmayı dene',
        outcome:
          'Langırt sesleri arasında formül ezberlemeye çalışmak biraz baş ağrıttı.',
        effects: { aura: -6, gpa: +0.05 },
      },
    ],
  },

  ogrenci_isleri_krizi: {
    id: 'ogrenci_isleri_krizi',
    title: '“Islak İmzalı Dilekçe Olmadan İşlem Yapamayız”',
    location: 'Öğrenci İşleri Vezne 3',
    category: 'Öğrenci İşleri',
    phase: 'any',
    illustration: 'bureaucracy',
    description:
      'Burs/belge onayı için sadece tek bir mühür lazım. Memur bey kafasını monitörden kaldırmadan “Bunun ek-4 formunu Dekanlık’tan onaylat, sonra Muhasebe’ye kaşelet” diyor. Saat 16:35.',
    choices: [
      {
        id: 'c1',
        text: 'Binalar arası olimpik koşu başlat, son dakikaya kadar diren',
        outcome:
          'Koridorlarda kaybolup zaman döngüsüne yakalandın. Saat 17:00 oldu, kapılar kapandı!',
        effects: { aura: -20 },
        endingId: 'OGRENCI_ISLERI_SONSUZLUK',
      },
      {
        id: 'c2',
        text: 'Güleryüzle “Abi/Abla bugün son gün, yardımcı olsan duacın olurum” de',
        outcome:
          'İyi niyet ve tatlı dil her bürokrasi kilidini açar. Memur gülümsedi ve mührü bastı!',
        effects: { aura: +12, gpa: +0.05 },
      },
      {
        id: 'c3',
        text: '“Yarın sabah ilk iş gelirim” deyip evrakları düzenli dosyala',
        outcome:
          'Bir gün kaybettin ama sıfır stresle sabah 09:05’te işini 3 dakikada hallettin.',
        effects: { aura: +4, money: -30 },
      },
    ],
  },

  obs_ders_secimi: {
    id: 'obs_ders_secimi',
    title: 'Saat 00:00 · OBS Ders Seçimi Açıldı (Ve Çöktü)',
    location: 'Tarayıcıda 14 Açık Sekme',
    category: 'Öğrenci İşleri',
    phase: 'early',
    illustration: 'laptop',
    description:
      'En iyi saatli ve kolay geçen seçmeli dersin kontenjanı sadece 25 kişi. Ekran bembeyaz dönüyor, herkes aynı anda F5’e abanıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Sayfa yarım açıldığı saniye gözün kapalı çıkan her şeye tıkla',
        outcome:
          'Kontenjanı kaptın sandın ama yanlış bölümden bambaşka bir ders eklemişsin!',
        effects: { aura: -15 },
        endingId: 'OBS_COKMESI_KAZASI',
      },
      {
        id: 'c2',
        text: 'Sabaha karşı 04:15’e alarm kurup sistem boşken rahatça seç',
        outcome:
          'Uykundan bölündün ama 04:17’de tereyağından kıl çeker gibi bütün dersleri aldın!',
        effects: { aura: +6, gpa: +0.25 },
      },
      {
        id: 'c3',
        text: 'Kalan boş kontenjanlı sabah 08:30 dersine razı ol',
        outcome:
          'Kolay yol seçtin ama bütün dönem sabah ayazında uyanmak zorunda kalacaksın.',
        effects: { aura: -6, gpa: +0.05 },
      },
    ],
  },

  besevler_kediler: {
    id: 'besevler_kediler',
    title: 'Beşevler Çimlerde Terapi Seansı',
    location: 'Rektörlük Önü Çimler',
    category: 'Aşk & Kantin',
    phase: 'any',
    illustration: 'coffee',
    description:
      'Sınav stresinden başın zonklarken güneş açtı. Yanına üç tane tombul kampüs kedisi yanaştı. Bir yandan da 15 dakika sonra lab dersi var.',
    choices: [
      {
        id: 'c1',
        text: 'Bir saat daha otur, kedilere yaş mama alıp dünyayı unut',
        outcome:
          'Kediler peşinden yürüyünce kampüste kedi fısıldayıcısı gibi ekstra aura kazandın!',
        effects: { aura: +20, gpa: -0.1, money: -55 },
      },
      {
        id: 'c2',
        text: '5 dakika sevip enerjini topla, lab dersine zamanında koş',
        outcome:
          'Hem kedi dopamini aldın hem laboratuvar yoklamasına yetiştin.',
        effects: { aura: +8, gpa: +0.12 },
      },
      {
        id: 'c3',
        text: 'Kedileri görmezden gelip telefonda slayt oku',
        outcome:
          'Kedi kucağına atlayıp telefonunu düşürdü. Herkes güldü, auran çizildi.',
        effects: { aura: -10 },
      },
    ],
  },

  staj_defteri_krizi: {
    id: 'staj_defteri_krizi',
    title: 'Staj Defteri Teslimine 6 Saat Kaldı',
    location: 'Yurt Masası · Panik Modu',
    category: 'Vize & Final',
    phase: 'late',
    illustration: 'laptop',
    description:
      'Yazın yaptığın (veya sadece çay taşıdığın) stajın 20 iş günü raporunu hâlâ yazmadın. Yarın sabah 09:00’da komisyona ciltli teslim etmen gerekiyor.',
    choices: [
      {
        id: 'c1',
        text: 'Yapay zekaya “20 gün yaz” de, çıktıyı hiç okumadan ciltlet',
        outcome:
          'Sayfanın tepesindeki “Elbette! İşte staj günlüğün:” yazısını silmeyi unuttun...',
        effects: { aura: -15 },
        endingId: 'STAJ_DEFTERI_IFSA',
      },
      {
        id: 'c2',
        text: 'Eski mezun abinin defterini referans alıp kendi cümlelerinle uyarla',
        outcome:
          'Gece 03:00’te bitti. Sabah kırtasiyede spiral cilt parası biraz tuzluya patladı.',
        effects: { aura: -4, gpa: +0.18, money: -130 },
      },
      {
        id: 'c3',
        text: 'Gerçekten ne yaptıysan (Excel, kahve, arşiv) dürüstçe teknik dille yaz',
        outcome:
          'Komisyon dürüstlüğünü ve temiz anlatımını çok beğendi, staj tam puanla geçti!',
        effects: { aura: +10, gpa: +0.28, money: -75 },
      },
    ],
  },

  grup_projesi_ihaneti: {
    id: 'grup_projesi_ihaneti',
    title: '4 Kişilik Grup Ödevinde Herkes Hayalet Oldu',
    location: 'Sunumdan 1 Gün Önce',
    category: 'Kampüs Kaosu',
    phase: 'late',
    illustration: 'laptop',
    description:
      'Sunuma 18 saat kala WhatsApp grubuna “Arkadaşlar slaytlar nerede?” yazdın. Biri memlekete gitmiş, biri hasta, diğeri “Ben sunumu okurum kanka” diyor.',
    choices: [
      {
        id: 'c1',
        text: 'Gece boyu tek başına tüm projeyi ve slaytları tamamla',
        outcome:
          'Sabah gözlerinin altı mor ama proje taş gibi. Sunumda grubu tek başına sırtladın.',
        effects: { aura: +14, gpa: +0.3 },
      },
      {
        id: 'c2',
        text: 'Sadece kendi kısmını yap, sunumda diğerlerinin adını slayttan sil',
        outcome:
          'Hoca olayı çaktı ve sadece sana tam not verdi. Grup arkadaşlarınla aranız 2 hafta limoni.',
        effects: { aura: -6, gpa: +0.2 },
      },
      {
        id: 'c3',
        text: 'Hazır şablon bulup 40 dakikada süslü ama içi boş bir sunum kurgula',
        outcome:
          'Grafikler harikaydı ama ilk soru gelince herkes sustu. Orta karar bir not aldınız.',
        effects: { aura: -8, gpa: -0.1 },
      },
    ],
  },

  part_time_anket: {
    id: 'part_time_anket',
    title: 'Hafta Sonu Günlük 600 TL Anketörlük Teklifi',
    location: 'Kızılay Karanfil Sokak',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'wallet',
    description:
      'Cüzdan alarm verirken üst sınıftan biri günlük 600 TL’ye sokak anketi işi pasladı. Ama tam da vize öncesi hafta sonuna denk geliyor.',
    choices: [
      {
        id: 'c1',
        text: 'İki gün boyunca soğukta anket yap, 1100 TL kap',
        outcome:
          'Ayakların dondu, 400 kişiden ret yedin ama cüzdan şenlendi!',
        effects: { aura: -8, gpa: -0.15, money: +1100 },
      },
      {
        id: 'c2',
        text: 'Sadece Cumartesi git (550 TL), Pazar ders çalış',
        outcome:
          'Mükemmel denge! Hem fatura/yemek parası çıktı hem notlar çökmedi.',
        effects: { aura: +4, gpa: +0.05, money: +550 },
      },
      {
        id: 'c3',
        text: 'İşi reddet, evde makarna yiyip derse odaklan',
        outcome:
          'Parayı kaçırdın ama konu eksiklerini kapatıp GANO’yu yükselttin.',
        effects: { aura: +2, gpa: +0.22, money: -60 },
      },
    ],
  },

  kripto_ve_iddaa_tuzagi: {
    id: 'kripto_ve_iddaa_tuzagi',
    title: 'Oda Arkadaşından “Kesin Katlayacak” Tavsiye',
    location: 'Yurt Odası',
    category: 'Öğrenci Ekonomisi',
    phase: 'midterm',
    illustration: 'wallet',
    description:
      'Oda arkadaşın elindeki grafiklere bakıp “Kanka bu hafta sonu kesin uçuyor, 200 TL at, ay sonuna kadar iskender yeriz” diye beynini yıkıyor.',
    choices: [
      {
        id: 'c1',
        text: '200 TL’yi yatır, şansını dene',
        outcome:
          'Sabah kalktığında grafik yerin dibindeydi. İskender hayali suya, bulgur pilavına devam.',
        effects: { aura: -12, money: -200 },
      },
      {
        id: 'c2',
        text: '“Benim parayı yemek fişine bağladım” deyip uzak dur',
        outcome:
          'Ertesi gün arkadaşın dertlenirken sen sıcak çayını bilgece yudumladın.',
        effects: { aura: +10, money: +20 },
      },
    ],
  },

  kulup_standi_kalem: {
    id: 'kulup_standi_kalem',
    title: 'Kampüs Şenliği · Bedava Çay ve Kalem Avı',
    location: 'Kültür Merkezi Önü',
    category: 'Aşk & Kantin',
    phase: 'early',
    illustration: 'canteen',
    description:
      'Fakülte bahçesinde kulüpler ve şirket stantları kurulmuş. Bedava kalem, defter ve ikramlık poğaça dağıtılıyor ama her stant 10 dakikalık tanıtım yapıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Bütün stantları gezip 1 dönemlik kırtasiye ve atıştırmalık topla',
        outcome:
          '4 defter, 9 tükenmez kalem, 2 bez çanta ve bedava filtre kahve kaptın!',
        effects: { aura: +4, money: +140 },
      },
      {
        id: 'c2',
        text: 'Sadece kariyer standına CV bırakıp hızlıca derse geç',
        outcome:
          'İK uzmanı ile etkileyici bir sohbet ettin, gelecek staj için kapı aralandı.',
        effects: { aura: +8, gpa: +0.12 },
      },
    ],
  },

  final_haftasi_zirve: {
    id: 'final_haftasi_zirve',
    title: 'Final Haftası · 3 Zor Sınav Peş Peşe',
    location: 'Kampüs Genel Karargâhı',
    category: 'Vize & Final',
    phase: 'final',
    illustration: 'exam',
    description:
      'Dönemin kader haftası! Pazartesi, Salı ve Çarşamba sabahları üç ağır dersin finali var. Bütlere kalmamak için strateji belirlemen şart.',
    choices: [
      {
        id: 'c1',
        text: 'Üçüne de uyku düzenini bozmadan dengeli çalış',
        outcome:
          'Çok yorucu oldu ama her dersten geçer notu garantiledin!',
        effects: { aura: +6, gpa: +0.32, money: -80 },
      },
      {
        id: 'c2',
        text: 'İki derse tam yüklen, birini bilerek “Büt’e bırakıyorum” de',
        outcome:
          'İkisinden AA/BA geldi ama bıraktığın dersten dolayı Temmuz güneşi seni bekliyor olabilir...',
        effects: { aura: -4, gpa: +0.15 },
        nextId: 'butunleme_karari',
      },
      {
        id: 'c3',
        text: 'Kütüphane kafede sabahlara kadar kahve + çikolata kombosuyla bas',
        outcome:
          'Kafein masrafı cüzdanı deldi ama final kağıtlarını doldura doldura verdin.',
        effects: { aura: -8, gpa: +0.38, money: -210 },
      },
    ],
  },

  butunleme_karari: {
    id: 'butunleme_karari',
    title: 'Final Sonuçları · Tek Ders Bütünlemeye Kaldı',
    location: 'OBS Not Ekranı',
    category: 'Vize & Final',
    phase: 'final',
    illustration: 'exam',
    description:
      'Diğer tüm derslerin temiz ama tek bir ders 44 ile DC/FF sınırında kaldı. Bütünleme sınavı ise tatil planının tam ortasında.',
    choices: [
      {
        id: 'c1',
        text: 'Tatili iptal edip 4 gün sıkı çalış ve büt’e gir',
        outcome:
          'Sıcakta terledin ama büt’ten 72 alıp tek seferde tertemiz geçtin!',
        effects: { aura: +10, gpa: +0.24, money: -60 },
      },
      {
        id: 'c2',
        text: '“Zaten tek ders, seneye veya yaz okulunda alırım” deyip sal',
        outcome:
          'Büt sabahı uyuyakaldın ve Temmuz sıcağında yaz okulu sırasına yazıldın!',
        effects: { aura: -10 },
        endingId: 'BUTC_EFSANESI',
      },
    ],
  },

  ev_arkadasi_fatura_krizi: {
    id: 'ev_arkadasi_fatura_krizi',
    title: 'Doğalgaz Faturası 2.400 TL Geldi',
    location: 'Öğrenci Evi Mutfağı',
    category: 'Öğrenci Ekonomisi',
    phase: 'late',
    illustration: 'wallet',
    description:
      'Ankara’nın ayazında kombiyi biraz açayım dediniz, fatura kirayla yarışıyor. Ev arkadaşı “Ben bu hafta evde yoktum, yarısını ödemem” diye tutturdu.',
    choices: [
      {
        id: 'c1',
        text: 'Mecburen kendi payını öde, üstüne kalın çorap + polar kombinine geç',
        outcome:
          'Kombiyi 35 dereceye kısıp battaniye altında ders çalıştın. Cüzdan hafifledi ama kavga çıkmadı.',
        effects: { aura: -4, money: -280 },
      },
      {
        id: 'c2',
        text: 'Bütün gün kütüphanenin bedava kaloriferinde yaşa',
        outcome:
          'Evdeki ısıtma masrafını sıfırladın, üstüne 3 saat ekstra ders çalıştın!',
        effects: { aura: +4, gpa: +0.16, money: -120 },
      },
      {
        id: 'c3',
        text: 'Excel tablosu açıp ev arkadaşının duş sürelerini hesapla',
        outcome:
          'Tartışma 3 saat sürdü, sonunda adam başı eşit ödediniz ama auran biraz düştü.',
        effects: { aura: -12, money: -190 },
      },
    ],
  },

  kantin_zam_soku: {
    id: 'kantin_zam_soku',
    title: 'Çay 20 TL, Tost 115 TL Olmuş!',
    location: 'Fakülte Kantin Panosu',
    category: 'Öğrenci Ekonomisi',
    phase: 'midterm',
    illustration: 'canteen',
    description:
      'Hafta sonu gelen zam sonrası menü fiyatlarına bakarken gözlerin yaşardı. Yanındaki arkadaşın “Çay söyleyecek misin?” diye soruyor.',
    choices: [
      {
        id: 'c1',
        text: 'Termos devrimini başlat: Evden 1 litre sallama çay getir',
        outcome:
          'Bütün sıraya kendi termosundan çay ikram edince kampüste saygın bir figüre dönüştün!',
        effects: { aura: +14, money: +90 },
      },
      {
        id: 'c2',
        text: '“Ben diyetteyim” deyip sadece su iç',
        outcome:
          'Hem paran cebinde kaldı hem 2 kilo verdin ama canın feci tost çekti.',
        effects: { aura: -5 },
      },
      {
        id: 'c3',
        text: '“Boşver yarın düşünürüz” deyip tostu ve çayı söyle',
        outcome:
          'Çok lezzetliydi ama cüzdan uygulamasını açınca hafif bir çarpıntı geldi.',
        effects: { aura: +8, money: -135 },
      },
    ],
  },

  aile_goruntulu_arama: {
    id: 'aile_goruntulu_arama',
    title: 'Annen Görüntülü Aradı: “Ne Yedin Yavrum?”',
    location: 'Dağınık Oda',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'dorm',
    description:
      'Arka planda dağ gibi bulaşık/çamaşır yığını ve 3 günlük boş kahve bardakları var. Annen tam “Odanı göster bakayım” demek üzere.',
    choices: [
      {
        id: 'c1',
        text: 'Kamerayı sadece tavana çevirip “İyiyim anne ders çalışıyordum” de',
        outcome:
          'Annen ses tonundan aç olduğunu anladı ve hemen 500 TL harçlık gönderdi!',
        effects: { aura: +10, money: +500 },
      },
      {
        id: 'c2',
        text: 'Dürüstçe odanın halini göster ve “Yetişemiyorum” de',
        outcome:
          '25 dakika boyunca “Oda böyle mi bırakılır” nasihati dinledin ama harçlık da geldi.',
        effects: { aura: -6, money: +250 },
      },
    ],
  },

  wifi_kopma_krizi: {
    id: 'wifi_kopma_krizi',
    title: 'Ödev Yüklemeye 4 Dakika Kala Eduroam Koptu!',
    location: 'Kampüs Bahçesi',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'laptop',
    description:
      'Ödev yükleme sistemi 23:59’da kapanıyor, saat 23:55. Kampüs Wi-Fi’ı bir anda gitti ve telefonun kendi internet paketi %99 dolmuş.',
    choices: [
      {
        id: 'c1',
        text: 'Hemen ek 2 GB internet paketi satın al (140 TL) ve yükle',
        outcome:
          '23:58:42’de “Yüklendi” yeşil tikini gördün! Pahalı bir 140 TL ama ödev kurtuldu.',
        effects: { aura: +4, gpa: +0.22, money: -140 },
      },
      {
        id: 'c2',
        text: 'Yan masadaki yabancıdan hotspot şifresi iste',
        outcome:
          'İyi kalpli bir öğrenci internetini açtı, 23:58’de ödev gitti. Bir de çay ısmarladın.',
        effects: { aura: +8, gpa: +0.2, money: -25 },
      },
      {
        id: 'c3',
        text: 'Modemi/telefonu havaya kaldırıp Eduroam’ın gelmesini bekle',
        outcome:
          'Saat 00:01 olduğunda internet geldi ama sistem kapandı. Hocaya mail atıp şansını denedin.',
        effects: { aura: -12, gpa: -0.2 },
      },
    ],
  },

  burs_mulakati: {
    id: 'burs_mulakati',
    title: 'Vakıf Bursu Mülakatına Çağrıldın',
    location: 'Kızılay İş Merkezi',
    category: 'Öğrenci Ekonomisi',
    phase: 'midterm',
    illustration: 'bureaucracy',
    description:
      'Aylık 2.500 TL burs verecek bir vakıf seni mülakata çağırdı. Tek sorun: Takım elbisen yok ve GANO 2.50 sınırında.',
    choices: [
      {
        id: 'c1',
        text: 'Arkadaştan ceket ödünç al, samimi ve hedefli konuş',
        outcome:
          'Jüri özgüvenini ve auranı çok sevdi! İlk ay bursu cebine yattı.',
        effects: { aura: +14, money: +950 },
      },
      {
        id: 'c2',
        text: 'Hazırlıksız ve stresli git, “Paraya ihtiyacım var” diye kestirip at',
        outcome:
          'Mülakat 3 dakika sürdü. “Biz size döneriz” cümlesini duyunca anladın.',
        effects: { aura: -12 },
      },
    ],
  },

  mezuniyet_cubbe_macerasi: {
    id: 'mezuniyet_cubbe_macerasi',
    title: 'Mezuniyet Töreni Yaklaştı · Cübbe Depozitosu!',
    location: 'Tören Hazırlık Masası',
    category: 'Kampüs Kaosu',
    phase: 'final',
    illustration: 'diploma',
    description:
      '14 haftalık maratonun son düzlüğündesin! Cübbe ve kep kiralamak için depozito isteniyor, arkadaşların fotoğrafçı tutmak için para topluyor.',
    choices: [
      {
        id: 'c1',
        text: 'Paraya kıy, cübbeyi kirala ve Beşevler önünde efsane poz ver',
        outcome:
          'Auran fotoğraftan taşıyor, ailen bakıp duygulandı. O cübbe her kuruşuna değdi!',
        effects: { aura: +18, money: -220 },
      },
      {
        id: 'c2',
        text: 'Geçen sene mezun olan arkadaştan cübbe ödünç al',
        outcome:
          'Bedavaya şık cübbe! Sadece kep püskülü biraz yamuk ama kimse fark etmedi.',
        effects: { aura: +10, gpa: +0.05 },
      },
    ],
  },

  // === ÖNCEKİ TURDAN GERİ YÜKLENEN 18 KAMPÜS SENARYOSU ===
  hoca_slayt_paylasmiyor: {
    id: 'hoca_slayt_paylasmiyor',
    title: 'Hoca: “Slaytları Yüklemeyeceğim, Derste Not Tutun”',
    location: 'Amfi B-204',
    category: 'Vize & Final',
    phase: 'early',
    illustration: 'exam',
    description:
      'Hoca dakikada 4 slayt geçiyor ve “Fotoğraf çekmek yasak, dinleyerek yazın” dedi. Defterinde sadece başlık ve rastgele karalamalar var.',
    choices: [
      {
        id: 'c1',
        text: 'En öndeki hızlı yazan arkadaşla not paylaşım anlaşması yap',
        outcome:
          'Sen ona çay ısmarladın, o sana PDF çıkardı. Kazan-kazan diplomasisi!',
        effects: { aura: +6, gpa: +0.18, money: -50 },
      },
      {
        id: 'c2',
        text: 'Ses kaydı açmaya çalış',
        outcome:
          'Eve gidip dinlediğinde sadece yanındakinin cips çıtırtısı ve öksürüğü kaydedilmiş.',
        effects: { aura: -8, gpa: -0.1 },
      },
      {
        id: 'c3',
        text: 'Kısaltma dili icat edip her şeyi yazmaya çalış',
        outcome:
          'Sınav öncesi kendi el yazını çözmek için 2 saat arkeolojik kazı yaptın ama başardın.',
        effects: { aura: +2, gpa: +0.12 },
      },
    ],
  },

  yagmurlu_ankara_otobusu: {
    id: 'yagmurlu_ankara_otobusu',
    title: 'Sağanak Yağmurda 40 Dakikadır Gelmeyen Otobüs',
    location: 'Beşevler Durak',
    category: 'Sabah 08:30',
    phase: 'any',
    illustration: 'bus',
    description:
      'Şemsiyen ters döndü, ayakkabın su aldı ve uygulamada otobüs 20 dakikadır “2 dk kaldı” gösteriyor. 10 dakika sonra sunumun var.',
    choices: [
      {
        id: 'c1',
        text: 'Martı / Scooter kirala, yağmurda rüzgarla yarış',
        outcome:
          'Saçların diken diken ama tam vaktinde kapıdan girdin. Üstün biraz çamur.',
        effects: { aura: -4, gpa: +0.15, money: -95 },
      },
      {
        id: 'c2',
        text: 'Beklemeye devam et, hocaya fotoğraflı mazeret maili at',
        outcome:
          'Hoca ıslak ayakkabı fotoğrafına acıyıp sunum sıranı sonraya aldı.',
        effects: { aura: +2, gpa: +0.05 },
      },
    ],
  },

  asansor_bozuldu_7_kat: {
    id: 'asansor_bozuldu_7_kat',
    title: 'Fakülte Asansörü Yine Arızalı · Ders 7. Katta',
    location: 'Mühendislik / Eğitim Binası Zemin Kat',
    category: 'Kampüs Kaosu',
    phase: 'any',
    illustration: 'bureaucracy',
    description:
      'Tek çalışan asansörün önünde 60 kişilik kuyruk var, dersin başlamasına ise 3 dakika. Merdivenler Everest gibi görünüyor.',
    choices: [
      {
        id: 'c1',
        text: '7 katı ikişer ikişer koşarak çık',
        outcome:
          'Sınıfa girdiğinde 10 dakika nefes nefese kaldın ama hocadan “Aferin vaktinde geldin” kaptın.',
        effects: { aura: +4, gpa: +0.1 },
      },
      {
        id: 'c2',
        text: 'Asansöre 14 kişi sıkışmayı dene',
        outcome:
          'Aşırı yük alarmı öttü, son inen sen oldun. Derse 12 dakika geç kaldın.',
        effects: { aura: -10, gpa: -0.08 },
      },
    ],
  },

  surpriz_quiz: {
    id: 'surpriz_quiz',
    title: '“Çıkarın Boş Kağıtları, Sürpriz Quiz!”',
    location: 'Derslik 108',
    category: 'Vize & Final',
    phase: 'early',
    illustration: 'exam',
    description:
      'Sırf uyku açmak için girdiğin 2. ders saatinde hoca elinde kağıtlarla içeri girdi. Yanında tek bir tükenmez kalem bile yok.',
    choices: [
      {
        id: 'c1',
        text: 'Öndekinden yarım sayfa yırtıp kalem iste, aklında ne varsa yaz',
        outcome:
          'Geçen hafta duyduğun 3 terimi harika süsledin, 10 üzerinden 7 aldın!',
        effects: { aura: +4, gpa: +0.16 },
      },
      {
        id: 'c2',
        text: '“Hocam kalemim yok” deyip lavaboya kaç',
        outcome:
          'Quizden 0 aldın ama rezil olmaktan kurtuldun. Sonuçta yoklama sayıldı.',
        effects: { aura: -8, gpa: -0.18 },
      },
    ],
  },

  kargo_ve_kitap_tuzagi: {
    id: 'kargo_ve_kitap_tuzagi',
    title: 'Hoca: “Kendi Yazdığım 850 TL’lik Kitabı Alın”',
    location: 'Dersin İlk Günü',
    category: 'Öğrenci Ekonomisi',
    phase: 'early',
    illustration: 'wallet',
    description:
      'Hoca kürsüye kalın bir kitap koydu ve “Bu dönem sadece buradan soracağım, fotokopisi yasak” dedi. Cüzdanın şu an ağlıyor.',
    choices: [
      {
        id: 'c1',
        text: '3 arkadaş ortak alıp dönüşümlü çalışın',
        outcome:
          'Kişi başı uygun fiyata geldi, herkes dersini çalıştı. Kolektif öğrenci zekası!',
        effects: { aura: +6, gpa: +0.15, money: -220 },
      },
      {
        id: 'c2',
        text: 'Kitapçının arka sokağında “ikinci el eski baskı” ara',
        outcome:
          'Biraz yıpranmış 2022 baskısını 180 TL’ye buldun. Tek farkı sayfa numaraları!',
        effects: { aura: +4, gpa: +0.12, money: -180 },
      },
      {
        id: 'c3',
        text: 'Almayıp sadece ders notlarıyla yetin',
        outcome:
          'Hoca vizede kitabın dipnotundan soru sordu, 15 puan oradan uçtu.',
        effects: { aura: -4, gpa: -0.15 },
      },
    ],
  },

  kampus_konseri_ve_ertesi_gun: {
    id: 'kampus_konseri_ve_ertesi_gun',
    title: 'Bahar Şenliği Konseri vs Yarınki Lab Teslimi',
    location: 'Kampüs Açık Alan',
    category: 'Aşk & Kantin',
    phase: 'late',
    illustration: 'coffee',
    description:
      'Tüm kampüs sahne önünde toplanmış, ortam yıkılıyor! Senin ise sabah 09:00’da teslim etmen gereken raporun yarısı duruyor.',
    choices: [
      {
        id: 'c1',
        text: '“Üniversite bir daha gelmez!” deyip konsere katıl, gece halledersin',
        outcome:
          'Sesin kısılana kadar şarkı söyledin. Gece 02:00’de raporu yarı uykulu bitirdin.',
        effects: { aura: +16, gpa: -0.08, money: -80 },
      },
      {
        id: 'c2',
        text: 'Önce raporu bitir, sadece son 2 şarkıya yetiş',
        outcome:
          'Hem ödev tertemiz teslim edildi hem son şarkıda arkadaşlarınla zıpladın!',
        effects: { aura: +10, gpa: +0.15, money: -30 },
      },
    ],
  },

  yurt_oda_arkadasi_horlama: {
    id: 'yurt_oda_arkadasi_horlama',
    title: 'Oda Arkadaşın Traktör Motoru Gibi Horluyor',
    location: 'KYK Oda 304 · Saat 02:40',
    category: 'Kampüs Kaosu',
    phase: 'any',
    illustration: 'dorm',
    description:
      'Yarın çok önemli dersin var ama karşı ranzadan gelen desibel seviyesi inşaat şantiyesini aratmıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Kulak tıkacı tak + beyaz gürültü açıp uyumaya çalış',
        outcome:
          'Kulakların biraz ağrıdı ama 5 saat kesintisiz uyku çekebildin.',
        effects: { aura: +2, money: -35 },
      },
      {
        id: 'c2',
        text: 'Etüt odasına inip masada başını koyarak uyu',
        outcome:
          'Boynun tutuldu ama en azından sessizlik vardı. Sabah diğer uykusuzlarla kahve içtin.',
        effects: { aura: -6, gpa: +0.05 },
      },
    ],
  },

  danisman_onayi_krizi: {
    id: 'danisman_onayi_krizi',
    title: 'Danışman Hocan 3 Haftadır Maillere Dönmüyor',
    location: 'Bölüm Katı · Kapı Önü',
    category: 'Öğrenci İşleri',
    phase: 'late',
    illustration: 'bureaucracy',
    description:
      'Mezuniyet / staj imzan danışmanın tek tıkına bağlı ama attığın 4 mail de yanıtsız. Ofis kapısının ışığı şu an içeriden yanıyor!',
    choices: [
      {
        id: 'c1',
        text: 'Kibar bir şekilde kapıyı çal ve dosyanı elden sun',
        outcome:
          'Hoca “Aa senin mail spam’e düşmüş” deyip 10 saniyede onayladı!',
        effects: { aura: +10, gpa: +0.1 },
      },
      {
        id: 'c2',
        text: 'Bir hafta daha bekleyip 5. hatırlatma mailini at',
        outcome:
          'Süre dolmak üzereyken son dakika onayı geldi, saçlarına iki tel ak düştü.',
        effects: { aura: -10 },
      },
    ],
  },

  kampus_ask_itirafi: {
    id: 'kampus_ask_itirafi',
    title: 'Kütüphane Masasına Bırakılan Gizli Kahve Kuponu',
    location: 'Kütüphane 2. Kat',
    category: 'Aşk & Kantin',
    phase: 'midterm',
    illustration: 'coffee',
    description:
      'Masanın köşesinde el yazısıyla yazılmış bir not ve kahve kuponu buldun: “Bu vize haftası çok yoruldun, 15 dakika molaya ne dersin?”',
    choices: [
      {
        id: 'c1',
        text: 'Kuponu kapıp peşinden git, 1 saat kahve molası ver',
        outcome:
          'Bütün vize stresin bir anda uçtu! Hem yeni tanışma hem bedava kahve.',
        effects: { aura: +16, gpa: -0.05 },
      },
      {
        id: 'c2',
        text: '“Şu an sadece diferansiyel denklemlere aşığım” deyip çalışmaya devam et',
        outcome:
          'Romantizmi reddedip akademiyi seçtin. Türevler seni yarı yolda bırakmadı.',
        effects: { aura: -4, gpa: +0.2 },
      },
    ],
  },

  ek_sinav_sansi: {
    id: 'ek_sinav_sansi',
    title: 'Hoca Ödev Telafisi İçin Ekstra Proje Verdi',
    location: 'OBS Duyurular',
    category: 'Vize & Final',
    phase: 'late',
    illustration: 'laptop',
    description:
      'Vizeden düşük alanlar için hoca +15 puanlık ek araştırma ödevi açtı. Ama teslim süresi tam 48 saat ve hafta sonuna denk geliyor.',
    choices: [
      {
        id: 'c1',
        text: 'Hafta sonunu feda et, tertemiz bir analiz raporu teslim et',
        outcome:
          'O +15 puan transkriptine ilaç gibi geldi! GANO sıçrama yaptı.',
        effects: { aura: +4, gpa: +0.32 },
      },
      {
        id: 'c2',
        text: '“Zaten finalde hallederim” deyip hafta sonu uyu',
        outcome:
          'Dinlendin ama herkes o ek puanı alınca çan ortalaması yukarı fırladı!',
        effects: { aura: +6, gpa: -0.14 },
      },
    ],
  },

  lab_deneyi_patlamasi: {
    id: 'lab_deneyi_patlamasi',
    title: 'Laboratuvar Deneyinde Sonuçlar Hiç Tutmuyor',
    location: 'Laboratuvar B-12',
    category: 'Kampüs Kaosu',
    phase: 'midterm',
    illustration: 'exam',
    description:
      'Ölçüm cihazı garip sayılar veriyor, grafiğin olması gereken doğru çizgi yerine kalp ritmi gibi zikzak çiziyor. Asistan 5 dakika sonra kontrol edecek.',
    choices: [
      {
        id: 'c1',
        text: '“Hocam cihaz kalibrasyonunda sapma var galiba” deyip tekrar ölç',
        outcome:
          'Meğer kablo gerçekten gevşekmiş! Doğru sonucu alıp artı puan kazandın.',
        effects: { aura: +8, gpa: +0.2 },
      },
      {
        id: 'c2',
        text: 'Grafiği elinle biraz yumuşatıp teorik değere benzet',
        outcome:
          'Asistan “Bu veriler fazla kusursuz, şüpheli” deyip puan kırdı.',
        effects: { aura: -10, gpa: -0.15 },
      },
    ],
  },

  gece_yarisi_simit: {
    id: 'gece_yarisi_simit',
    title: 'Gece 00:30 · Çıtır Ankara Simidi Kokusu',
    location: 'Tandoğan Meydanı',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'canteen',
    description:
      'Kütüphane çıkışı fırından taze çıkmış Ankara simidi kokusu burnuna vurdu. Yanında bir de küçük üçgen peynir alsan efsane olur.',
    choices: [
      {
        id: 'c1',
        text: 'Sıcak simit + üçgen peynir alıp banka otur, Ankara’yı izle',
        outcome:
          '30 TL’ye satın alınabilecek en yüksek huzur seviyesi. Auran yenilendi.',
        effects: { aura: +10, money: -30 },
      },
      {
        id: 'c2',
        text: 'Kokuyu içine çekip direkt eve koş, tasarruf modu',
        outcome:
          '30 TL cebinde kaldı ama gözün o simit tezgahında kaldı.',
        effects: { aura: -4 },
      },
    ],
  },

  sinif_temsilcisi_secimi: {
    id: 'sinif_temsilcisi_secimi',
    title: 'Sınıf Grubu Seni “Hoca İle Pazarlık Elçisi” Seçti',
    location: 'Bölüm Grubu',
    category: 'Kampüs Kaosu',
    phase: 'midterm',
    illustration: 'bureaucracy',
    description:
      'Vize tarihini erteletmek için sınıftaki 80 kişi “Senin ağzın iyi laf yapar, hocaya sen yaz” diyerek seni öne attı.',
    choices: [
      {
        id: 'c1',
        text: 'Sınıf adına nazik ve mantıklı bir erteleme maili yaz',
        outcome:
          'Hoca sınavı 4 gün erteledi! Bütün sınıf seni kahraman ilan etti, bedava çaylar yağdı.',
        effects: { aura: +18, gpa: +0.1, money: +60 },
      },
      {
        id: 'c2',
        text: '“Ben karışmam, sonra ihale bana kalıyor” deyip reddet',
        outcome:
          'Kimse yazamayınca sınav ertelenmedi ama en azından hocanın kara listesine girmedin.',
        effects: { aura: -4 },
      },
    ],
  },

  yurt_yangin_tatbikati: {
    id: 'yurt_yangin_tatbikati',
    title: 'Sabah 06:00 · KYK’da Sürpriz Yangın Alarmı',
    location: 'KYK Yurt Bahçesi · Pijama Partisi',
    category: 'Kampüs Kaosu',
    phase: 'any',
    illustration: 'alarm',
    description:
      'Tam derin uykudayken koridordaki siren kulak zarını titretti. Bütün blok terlik ve eşofmanla bahçeye döküldü.',
    choices: [
      {
        id: 'c1',
        text: 'Hazır uyanmışken 08:30 dersine en erken giden öğrenci ol',
        outcome:
          'Sabah 07:10’da boş amfiye ilk sen girdin! Hoca bile senden sonra geldi ve seni tebrik etti.',
        effects: { aura: +6, gpa: +0.2 },
      },
      {
        id: 'c2',
        text: 'Alarm bitince geri yatıp öğlene kadar uyu',
        outcome:
          'Sabahki iki dersi kaçırdın ama uyku açığını kapattın.',
        effects: { aura: +4, gpa: -0.14 },
      },
    ],
  },

  kizilay_midye_tuzagi: {
    id: 'kizilay_midye_tuzagi',
    title: 'Kızılay Çıkışı Saat 23:00 · Şüpheli Sokak Lezzeti',
    location: 'Sakarya Caddesi Köşesi',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'canteen',
    description:
      'Çok açsın ve cebindeki para kısıtlı. Köşedeki tezgah “Tanesi 10 TL” diye bağırıyor ama midyelerin limonları dünden kalmış gibi görünüyor.',
    choices: [
      {
        id: 'c1',
        text: 'Risk alma, eve gidip salçalı makarna yap',
        outcome:
          'Miden güvende, cebin güvende. 20 dakikada mis gibi öğrenci yemeği hazır.',
        effects: { aura: +4, money: -35 },
      },
      {
        id: 'c2',
        text: '“Bize bir şey olmaz” deyip 12 tane göm',
        outcome:
          'Ertesi gün öğlene kadar mide spazmıyla kıvrandın, iki dersi kaçırdın!',
        effects: { aura: -14, gpa: -0.15, money: -120 },
      },
    ],
  },

  not_dilenciligi_grubu: {
    id: 'not_dilenciligi_grubu',
    title: 'WhatsApp’ta 150 Kişiye Aynı Anda “Not Var Mı?” Yazdın',
    location: 'Bölüm Sohbet Grubu',
    category: 'Vize & Final',
    phase: 'midterm',
    illustration: 'laptop',
    description:
      'Sınava 2 gün kala grupta kimseden ses çıkmıyor. Herkes “Ben de çalışmadım kanka” modunda ama aslında herkes gizli gizli kütüphanede sabahlıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Kendi çıkardığın 3 sayfalık özetle takas teklif et',
        outcome:
          'Takas ekonomisi çalıştı! Karşılığında çıkmış vize sorularının tam arşivi geldi.',
        effects: { aura: +10, gpa: +0.22 },
      },
      {
        id: 'c2',
        text: 'Boşverip eski çıkmış soruları kendi başına çözmeye başla',
        outcome:
          'Yavaş ilerledin ama konunun mantığını gerçekten kavradın.',
        effects: { aura: +2, gpa: +0.16 },
      },
    ],
  },

  tez_danismani_kacis: {
    id: 'tez_danismani_kacis',
    title: 'Bitirme Projesi · “Bu Konu Çok Basit Olmuş”',
    location: 'Proje Jüri Odası',
    category: 'Vize & Final',
    phase: 'final',
    illustration: 'bureaucracy',
    description:
      '2 aydır hazırladığın bitirme projesi taslağını hocaya gösterdin. Hoca tek kaşını kaldırıp “Bunu lise öğrencisi de yapar, kapsamı genişlet” dedi.',
    choices: [
      {
        id: 'c1',
        text: 'Gece gündüz çalışıp projeye yeni modül ve grafikler ekle',
        outcome:
          'Tükendin ama jüri sunumda ayağa kalkıp alkışlamadığı kaldı. Tam puan!',
        effects: { aura: +12, gpa: +0.35, money: -90 },
      },
      {
        id: 'c2',
        text: 'Mevcut projeyi teknik terimlerle süsleyip tekrar sun',
        outcome:
          '“Analitik yaklaşımın iyi” deyip orta karar bir notla geçirdi.',
        effects: { aura: +4, gpa: +0.1 },
      },
    ],
  },

  evde_su_kesintisi: {
    id: 'evde_su_kesintisi',
    title: 'Sınav Sabahı Sular Kesildi · Musluktan Hava Geliyor',
    location: 'Öğrenci Evi Banyosu',
    category: 'Sabah 08:30',
    phase: 'any',
    illustration: 'dorm',
    description:
      'Saçların birbirine girmiş, gözlerin çapaklı ve musluktan tek damla akmıyor. Kampüste sunuma çıkmana 55 dakika var.',
    choices: [
      {
        id: 'c1',
        text: 'Buzdolabındaki 1.5 litrelik içme suyuyla hızlıca yüzünü yıka',
        outcome:
          'Buz gibi su şok etkisi yarattı, tamamen ayıldın! Sunumda roket gibiydin.',
        effects: { aura: +8, gpa: +0.14, money: -20 },
      },
      {
        id: 'c2',
        text: 'Şapka takıp hiçbir şey olmamış gibi derse git',
        outcome:
          'Hoca “Sınıfta şapka çıkaralım” deyince saçların elektrik çarpmış gibi ortaya çıktı.',
        effects: { aura: -12, gpa: +0.05 },
      },
    ],
  },

  // === YENİ AŞK DRAMASI & BÜTÇE SENARYOLARI (12 YENİ OLAY) ===
  eski_sevgili_ayni_amfi: {
    id: 'eski_sevgili_ayni_amfi',
    title: 'Aşk Draması · Eski Sevgiliyle Aynı Amfide Yan Yana!',
    location: 'Büyük Amfi · Tek Boş Sıra',
    category: 'Aşk & Kantin',
    phase: 'early',
    illustration: 'exam',
    description:
      'Ortak seçmeli derste tek boş koltuk var ve tam eski sevgilinin yanı! 6 aydır birbirinizi engelli tutuyorsunuz, bütün sınıf ikinize bakıyor.',
    choices: [
      {
        id: 'c1',
        text: 'Hiç tanımıyormuş gibi yanına otur ve buz gibi not tut',
        outcome:
          'Sarsılmaz duruşunla sınıftan saygı topladın (+12 Aura), ama 90 dakika nefes almayı unuttun.',
        effects: { aura: +12, gpa: +0.05 },
        nextId: 'eski_sevgiliden_not_isteme',
      },
      {
        id: 'c2',
        text: 'Arka merdiven basamağına oturmayı tercih et',
        outcome:
          'Eski sevgili hafifçe gülümsedi, sırtın tutuldu ama drama büyümedi.',
        effects: { aura: -6, gpa: +0.08 },
      },
      {
        id: 'c3',
        text: 'Sınıftan çıkıp direkt başka şehre yatay geçiş dilekçesi ver',
        outcome:
          'Bu amfideki oksijen ikinize yetmedi...',
        effects: { aura: -20 },
        endingId: 'ASK_DRAMA_YATAY_GECIS',
      },
    ],
  },

  eski_sevgiliden_not_isteme: {
    id: 'eski_sevgiliden_not_isteme',
    title: 'Finalden 1 Gün Önce · Tek Eksiksiz Not Eski Sevgilide',
    location: 'WhatsApp · “Yazıyor...”',
    category: 'Aşk & Kantin',
    phase: 'final',
    illustration: 'laptop',
    description:
      'Yarınki zor derste hocanın derste anlattığı özel sorular sadece eski sevgilinin defterinde var. Ortak arkadaşınız “İstersen iste” dedi. Gurur mu, GANO mu?',
    choices: [
      {
        id: 'c1',
        text: 'Gururu rafa kaldırıp “Selam, dünkü notları atabilir misin?” yaz',
        outcome: 'Mesaj iletildi... İki mavi tik yandı, cevap geliyor...',
        effects: { aura: -8 },
        chance: {
          probability: 0.55,
          successOutcome:
            'Hiç uzatmadan tertemiz 18 sayfa PDF attı! Medeniyet kazandı, notun uçtu.',
          successEffects: { aura: +6, gpa: +0.28 },
          failOutcome:
            'Sadece “İyi çalışmalar” yazıp seni görüldüde bıraktı, üstüne mesajın ss’i gruba düştü!',
          failEffects: { aura: -20 },
          failEndingId: 'SEVGILIDEN_NOT_DILENME_IFSA',
        },
      },
      {
        id: 'c2',
        text: 'Asla yazma! Sabaha kadar kendi eksik notlarınla savaş',
        outcome:
          'Gururundan taviz vermedin, auran sağlam kaldı ama sınav biraz zorladı.',
        effects: { aura: +12, gpa: -0.05 },
      },
    ],
  },

  kanka_ile_ayni_kisi: {
    id: 'kanka_ile_ayni_kisi',
    title: 'Kanka Krizi · İkiniz De Aynı Kişiden Hoşlanıyorsunuz!',
    location: 'Kantin Köşe Masası',
    category: 'Aşk & Kantin',
    phase: 'midterm',
    illustration: 'coffee',
    description:
      'Yakın arkadaşın az önce sana gizli sırrını açtı: Meğer o da 3 haftadır senin göz göze geldiğin kişiye vurulmuş! Tam o sırada o kişi masaya doğru yürüyor.',
    choices: [
      {
        id: 'c1',
        text: '“Önce dostluk” deyip geri çekil ve kankanın önünü aç',
        outcome:
          'Kardeşlik yasasına sadık kaldın! Kankan sana minnettar, tüm kantin masrafını o ödedi.',
        effects: { aura: +14, money: +90 },
      },
      {
        id: 'c2',
        text: 'Açıkça “Ben de hoşlanıyorum, şansını deneyen kazansın” de',
        outcome:
          'Masada soğuk savaş başladı! İkiniz de aynı anda espri yapmaya çalışırken ortam gerildi.',
        effects: { aura: -8 },
      },
    ],
  },

  story_begeni_krizi: {
    id: 'story_begeni_krizi',
    title: 'Gece 02:14 · Kütüphane Story’ne Kalp Geldi!',
    location: 'Yurt Yatağı · Telefon Ekranı',
    category: 'Aşk & Kantin',
    phase: 'any',
    illustration: 'laptop',
    description:
      'Aylardır konuştuğun ama bir türlü açılamadığın kişi, gece 02:14’te attığın kahveli kütüphane hikayeni beğendi. Nabız 130!',
    choices: [
      {
        id: 'c1',
        text: 'Anında “Sen de mi uyumadın?” diye DM’den yürü',
        outcome:
          'Sabah 04:30’a kadar sohbet ettiniz! Auran uçtu ama ertesi günkü ilk dersi uyuyakaldın.',
        effects: { aura: +18, gpa: -0.14 },
      },
      {
        id: 'c2',
        text: 'Cool kalıp yarın öğlene kadar bekle, sadece story’sine alev bırak',
        outcome:
          'Taktiksel hamle işe yaradı, öğleden sonra kahveye çağıran taraf o oldu!',
        effects: { aura: +14, money: -110 },
      },
    ],
  },

  sevgililer_gunu_butce_krizi: {
    id: 'sevgililer_gunu_butce_krizi',
    title: 'Özel Gün Geldi · Cüzdanda Sadece 210 TL Var!',
    location: 'Kızılay Hediye Dükkanları Önü',
    category: 'Öğrenci Ekonomisi',
    phase: 'midterm',
    illustration: 'wallet',
    description:
      'Hoşlandığın kişiyle veya sevgilinle buluşacaksın ama vitrindeki en küçük hediye bile 450 TL. Cebindeki tüm nakit 210 TL.',
    choices: [
      {
        id: 'c1',
        text: 'El yapımı mektup + sevdiği çikolata + parkta termos kahve konsepti yap',
        outcome:
          'Samimi ve yaratıcı jestin hazır pahalı hediyeleri solladı! Hem romantik hem ekonomik.',
        effects: { aura: +16, money: -120 },
      },
      {
        id: 'c2',
        text: 'Arkadaşından borç alıp pahalı parfüm/hediye al',
        outcome:
          'Karşı taraf çok sevindi ama ay sonuna kadar borç ödemekten belin büküldü.',
        effects: { aura: +10, money: -450 },
      },
    ],
  },

  vize_haftasi_ayrilik_mesaji: {
    id: 'vize_haftasi_ayrilik_mesaji',
    title: 'Saat 23:40 · Vizeden Önce “Konuşmamız Lazım...” Mesajı',
    location: 'Ders Çalışma Masası',
    category: 'Aşk & Kantin',
    phase: 'midterm',
    illustration: 'laptop',
    description:
      'Yarın sabah 09:00’da döneminin en kritik vizesi var. Tam formülleri ezberlerken telefon titredi: “Müsait misin, konuşmamız lazım...”',
    choices: [
      {
        id: 'c1',
        text: '“Yarın 11:00’de vizeden sonra konuşalım” deyip telefonu uçak moduna al',
        outcome:
          'Soğukkanlılığın zirvesi! Geceyi kurtarıp sınavdan yüksek aldın, ertesi gün meseleyi sakin çözdün.',
        effects: { aura: +14, gpa: +0.22 },
      },
      {
        id: 'c2',
        text: 'Hemen ara ve gece 03:00’e kadar telefonda ağla/tartış',
        outcome:
          'İlişki bitti, uyku bitti, sabah sınava şiş gözlerle girdin...',
        effects: { aura: -16, gpa: -0.25 },
      },
    ],
  },

  yanlis_kisiye_kalp_emojisi: {
    id: 'yanlis_kisiye_kalp_emojisi',
    title: 'Asistanın Duyurusuna Yanlışlıkla Kalp Bıraktın!',
    location: 'Bölüm Duyuru Grubu',
    category: 'Aşk & Kantin',
    phase: 'any',
    illustration: 'laptop',
    description:
      'Genç ve karizmatik araştırma görevlisinin “Lab saatleri güncellendi” mesajına elin kaydı ve dev bir kırmızı kalp tepkisi bıraktın!',
    choices: [
      {
        id: 'c1',
        text: 'Hemen kaldırıp yerine standart başparmak emojisi koy',
        outcome:
          'Birkaç kişi gördü ama hızlı refleksle olayı kapattın.',
        effects: { aura: -4 },
      },
      {
        id: 'c2',
        text: 'Bütün sınıfı trollemek için diğer herkesin mesajına da kalp bas',
        outcome:
          '“Ben herkese sevgi dağıtıyorum” stratejisi tuttu, olay kahkahaya döndü!',
        effects: { aura: +12 },
      },
    ],
  },

  depozito_ev_sahibi_savasi: {
    id: 'depozito_ev_sahibi_savasi',
    title: 'Ev Sahibi Depozitoyu Vermemek İçin Bahane Arıyor',
    location: 'Öğrenci Evi Salonu',
    category: 'Öğrenci Ekonomisi',
    phase: 'final',
    illustration: 'wallet',
    description:
      'Evden çıkıyorsun ama ev sahibi duvarın köşesindeki 2 cm’lik lekeyi gösterip “Burası komple boyanacak, depozitondan 2.000 TL keserim” diyor.',
    choices: [
      {
        id: 'c1',
        text: 'Eve girerken çektiğin tarihli fotoğrafları çıkarıp hakkını savun',
        outcome:
          'Ev sahibi fotoğrafları görünce sustu! Haklı olduğun depozitonu kuruşu kuruşuna geri aldın.',
        effects: { aura: +14, money: +650 },
      },
      {
        id: 'c2',
        text: 'Tartışmaktan yorulup “Tamam yarısını verin” diye razı ol',
        outcome:
          'Strese girmedin ama cebinden temiz para uçup gitti.',
        effects: { aura: -8, money: -250 },
      },
    ],
  },

  ikinci_el_dolap_pazarligi: {
    id: 'ikinci_el_dolap_pazarligi',
    title: 'Kışlık Mont Lazım · İkinci El Uygulamada Ölücü Pazarlık',
    location: 'Telefon Uygulaması · Gece',
    category: 'Öğrenci Ekonomisi',
    phase: 'early',
    illustration: 'wallet',
    description:
      'Ankara soğuğu bastırdı, yeni montlar 2.500 TL’den başlıyor. İkinci el uygulamasında 900 TL’ye tertemiz bir mont buldun.',
    choices: [
      {
        id: 'c1',
        text: '“Öğrenciyim abi son 450 TL olur mu?” diye teklif gönder',
        outcome:
          'Satıcı da eski Gazi mezunu çıktı! “Genç kardeşime feda olsun” deyip 450’ye verdi.',
        effects: { aura: +8, money: +150 },
      },
      {
        id: 'c2',
        text: 'Pazarlık yapmadan 900 TL’ye sıfır ayarında al',
        outcome:
          'Sıcacık ve çok şık bir montun oldu ama cüzdan ciddi hafifledi.',
        effects: { aura: +10, money: -300 },
      },
    ],
  },

  kurye_bahsis_utanci: {
    id: 'kurye_bahsis_utanci',
    title: 'Kapıda 180 TL’lik Sipariş ve 200 TL Banknot Krizi',
    location: 'Yurt / Apartman Kapısı',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'canteen',
    description:
      'Yağmurda sipariş getiren kuryeye 200 TL uzattın, cebinde başka tek kuruş yok. Kurye “Üstünü vereyim mi?” diye soruyor.',
    choices: [
      {
        id: 'c1',
        text: '“Üstü kalsın abi, kolay gelsin” de ve son 20 TL’ni helal et',
        outcome:
          'Kuryenin yüzündeki gülümseme bütün gününü aydınlattı. Karma +100, Aura +10!',
        effects: { aura: +10, money: -200 },
      },
      {
        id: 'c2',
        text: '“Maalesef yol param yok, alayım” deyip 20 TL’yi geri al',
        outcome:
          'Kurye anlayışla verdi, yarınki metro paranı kurtardın ama için hafif burkuldu.',
        effects: { aura: -4, money: -180 },
      },
    ],
  },

  ortak_yemek_hirsizi: {
    id: 'ortak_yemek_hirsizi',
    title: 'Buzdolabındaki İsim Yazılı Sütünü Biri İçmiş!',
    location: 'KYK Ortak Buzdolabı / Ev Mutfağı',
    category: 'Öğrenci Ekonomisi',
    phase: 'any',
    illustration: 'dorm',
    description:
      'Ay sonu için sakladığın son kahvaltılıklarını ve üzerine marker ile adını yazdığın sütü buzdolabında boş kutu olarak buldun!',
    choices: [
      {
        id: 'c1',
        text: 'Gruba “Afiyet olsun ama en azından kutuyu çöpe atsaydın” diye efsane mesaj at',
        outcome:
          'Suçlu utancından akşam kapına 2 paket börek ve yeni süt bıraktı!',
        effects: { aura: +10, money: +120 },
      },
      {
        id: 'c2',
        text: 'Sessizce yutkunup dışarıdan simit-çay almak zorunda kal',
        outcome:
          'Hem kahvaltın gitti hem cebinden ekstra para çıktı.',
        effects: { aura: -8, money: -65 },
      },
    ],
  },

  ucuz_ucak_bileti_kumpasi: {
    id: 'ucuz_ucak_bileti_kumpasi',
    title: 'Gece 03:45 Otobüsü 350 TL Daha Ucuz Ama Sınav Var!',
    location: 'Bilet Uygulaması',
    category: 'Öğrenci Ekonomisi',
    phase: 'final',
    illustration: 'bus',
    description:
      'Dönem bitiyor, memlekete bilet bakıyorsun. Akşam bileti 950 TL, gece 03:45 bileti ise 600 TL. Tek sorun: sabah son sunumun olabilir.',
    choices: [
      {
        id: 'c1',
        text: 'Risikoya girme, akşam biletini al ve sunumunu garantiye çek',
        outcome:
          '350 TL fazla verdin ama son sunumdan AA alıp rahatça yola çıktın!',
        effects: { aura: +6, gpa: +0.15, money: -250 },
      },
      {
        id: 'c2',
        text: 'Ucuz gece biletini kap, “Hocadan erken izin alırım” de',
        outcome:
          'Hoca erken sunum talebini kabul etti! Hem 350 TL tasarruf ettin hem erken döndün.',
        effects: { aura: +8, money: +100 },
      },
    ],
  },

  mezuniyet_son_duzluk: {
    id: 'mezuniyet_son_duzluk',
    title: 'Dönem Finali · Tüm Notlar Giriliyor!',
    location: 'Gazi Merkez Kampüs · Dönem Sonu',
    category: 'Vize & Final',
    phase: 'final',
    illustration: 'diploma',
    description:
      'Son sınavından çıktın. Dışarıda hafif bir rüzgar var, kampüs sokakları birazdan boşalacak. OBS sisteminde “Harf Notu Açıklandı” bildirimleri birer birer düşüyor.',
    choices: [
      {
        id: 'c1',
        text: 'Derin bir nefes al ve Transkript Sonucunu aç',
        outcome:
          'Bütün dönem verdiğin kararların bilançosu ekranda beliriyor...',
        effects: { aura: +5 },
      },
      {
        id: 'c2',
        text: 'Önce arkadaşlarınla vedalaş, sonra kutlama çayını içip sonuca bak',
        outcome:
          'İyi ki geldik bu kampüse dedin ve sonuca baktın...',
        effects: { aura: +10, money: -40 },
      },
    ],
  },
};
