const sorular = [
    {
        seviye: "Seviye 1 - HTML",
        konu: "HTML",
        soru: "HTML5 sayfasının en başında, tarayıcıya 'Ben yeni nesil bir web sayfasıyım' diyen kod hangisidir?",
        secenekler: ["<html>", "<head>", "<!DOCTYPE html>", "<body>"],
        dogruCevap: "<!DOCTYPE html>",
        ipucu: "Bu ifade, belge turunu bildirir ve genelde dosyanin en ilk satirinda yer alir.",
        aciklama: "<!DOCTYPE html> bildirimi tarayiciya bunun HTML5 belgesi oldugunu soyler. Bu sayede sayfa modern standartlara gore yorumlanir."
    },
    {
        seviye: "Seviye 1 - HTML",
        konu: "HTML",
        soru: "Atölye Vizyon'un web sitesine sihirli bir kapı açıp (bağlantı verip) geçiş yapmak için hangi etiketi kullanmalıyız?",
        secenekler: ["<img>", "<a>", "<link>", "<br>"],
        dogruCevap: "<a>",
        ipucu: "Baglanti vermek icin kullanilan etiketin adi 'anchor' kelimesinden gelir.",
        aciklama: "<a> etiketi baglanti olusturur. Bir sayfaya, baska bir siteye veya ayni sayfa icindeki bir bolume gecis yapmayi saglar."
    },
    {
        seviye: "Seviye 1 - HTML",
        konu: "HTML",
        soru: "Tarayicida dogrudan gorunen metinler ve butonlar genellikle hangi etiketin icinde yer alir?",
        secenekler: ["<head>", "<body>", "<!DOCTYPE html>", "<link>"],
        dogruCevap: "<body>",
        ipucu: "Sayfanin ziyaretciya gorunen kismi burada bulunur.",
        aciklama: "<body> etiketi, sayfanin ekranda gorunen tum icerigini tasir. Basliklar, paragraflar, butonlar ve resimler burada yer alir."
    },
    {
        seviye: "Seviye 1 - HTML",
        konu: "HTML",
        soru: "Bir HTML dosyasinda <head> ve <body> bolumlerini birlikte saran ana etiket hangisidir?",
        secenekler: ["<html>", "<a>", "<img>", "<br>"],
        dogruCevap: "<html>",
        ipucu: "Belgenin ana catisi gibi dusunebilirsin.",
        aciklama: "<html> etiketi, sayfanin kok etiketidir. <head> ve <body> genellikle bunun icinde yer alir."
    },
    {
        seviye: "Seviye 1 - HTML",
        konu: "HTML",
        soru: "Sekme basligi gibi bilgiler genellikle hangi bolumde yer alir?",
        secenekler: ["<head>", "<body>", "<a>", "<div>"],
        dogruCevap: "<head>",
        ipucu: "Bu kisim ekranda ana icerik olarak degil, daha cok sayfa bilgileri icin kullanilir.",
        aciklama: "<head> bolumu, sayfa hakkinda tarayiciya bilgi veren alandir. Baslik ve benzeri ayarlar burada bulunur."
    },
    {
        seviye: "Seviye 2 - CSS",
        konu: "CSS",
        soru: "Sadece sayfanın en üstündeki tek bir özel başlığın rengini değiştirmek istiyorsak, CSS'te bu başlığı nasıl seçmeliyiz?",
        secenekler: ["# (ID) ile", ". (Class) ile", "<div> ile", "<img> ile"],
        dogruCevap: "# (ID) ile",
        ipucu: "Tek ve ozel bir ogeyi secmek icin CSS'te kare isareti kullanilir.",
        aciklama: "ID secicisi, sayfadaki tek bir ogeyi hedeflemek icin kullanilir ve CSS'te # isareti ile yazilir."
    },
    {
        seviye: "Seviye 2 - CSS",
        konu: "CSS",
        soru: "Yazıların rengini kırmızı, boyutunu ise kocaman yapmak için hangi CSS özelliklerini kullanmalıyız?",
        secenekler: ["padding ve margin", "color ve font-size", "background ve src", "id ve class"],
        dogruCevap: "color ve font-size",
        ipucu: "Bir ozellik rengin kendisini, digeri de yazi boyutunu yonetir.",
        aciklama: "color metnin rengini belirler. font-size ise yazinin buyuklugunu kontrol eder. Bu ikili, temel metin bicimlendirme icin cok kullanilir."
    },
    {
        seviye: "Seviye 2 - CSS",
        konu: "CSS",
        soru: "Ayni tasarimi birden fazla kutuya vermek istiyorsak hangisi daha uygundur?",
        secenekler: ["# (ID) ile", ". (Class) ile", "<body> ile", "src ile"],
        dogruCevap: ". (Class) ile",
        ipucu: "Tek degil, bir grup oge hedeflenmek isteniyor.",
        aciklama: "Class secicisi birden fazla ogeye ayni stili vermek icin cok uygundur. Bu nedenle ortak tasarimlarda sik kullanilir."
    },
    {
        seviye: "Seviye 2 - CSS",
        konu: "CSS",
        soru: "Bir kutunun ic boslugunu artirmak istiyorsak hangi CSS ozelligi daha uygundur?",
        secenekler: ["padding", "margin", "font-size", "color"],
        dogruCevap: "padding",
        ipucu: "Bu ozellik icerikle kutu kenari arasindaki mesafeyi yonetir.",
        aciklama: "padding, bir kutunun icindeki icerik ile kenarlari arasindaki boslugu arttirir. Daha rahat okunan kartlar icin oldukca kullanislidir."
    },
    {
        seviye: "Seviye 2 - CSS",
        konu: "CSS",
        soru: "Bir kutunun disaridaki diger ogelerle arasindaki mesafeyi arttirmak istiyorsak hangisini kullaniriz?",
        secenekler: ["margin", "padding", "background", "class"],
        dogruCevap: "margin",
        ipucu: "Bu bosluk, kutunun icinde degil disinda olusur.",
        aciklama: "margin, bir ogenin dis cevresindeki boslugu kontrol eder. Ogeyi diger kutulardan ayirmak icin kullanilir."
    },
    {
        seviye: "Seviye 3 - JavaScript",
        konu: "JavaScript",
        soru: "JavaScript'te bir kelime oyununda, torbada (dizide) kaç tane seçenek kaldığını bulmak için hangi komutu kullanırız?",
        secenekler: ["Math.random()", "Math.floor()", "appendChild()", ".length"],
        dogruCevap: ".length",
        ipucu: "Bu yapi, bir dizinin veya metnin uzunlugunu verir.",
        aciklama: ".length ozelligi dizide kac eleman oldugunu ogrenmemizi saglar. Oyun ve alistirma ekranlarinda sayim yapmak icin cok kullanislidir."
    },
    {
        seviye: "Seviye 3 - JavaScript",
        konu: "JavaScript",
        soru: "Rastgele bir secenegin sira numarasini tam sayi olarak elde etmek istersek hangi ikili birlikte kullanilir?",
        secenekler: ["Math.random() ve Math.floor()", "appendChild() ve .length", "color ve font-size", "# ve ."],
        dogruCevap: "Math.random() ve Math.floor()",
        ipucu: "Biri rastgele sayi uretir, digeri ondalik kismi atar.",
        aciklama: "Math.random() rastgele bir sayi uretir. Math.floor() ise bu sayiyi asagi yuvarlayarak dizi sirasi gibi tam sayilara uygun hale getirir."
    },
    {
        seviye: "Seviye 3 - JavaScript",
        konu: "JavaScript",
        soru: "Sayfada yeni bir odul kutusunu var olan puan alanina eklemek icin hangi komut kullanilir?",
        secenekler: ["appendChild()", "Math.floor()", ".length", "font-size"],
        dogruCevap: "appendChild()",
        ipucu: "Bu komut, bir ogenin icine yeni bir cocuk oge ekler.",
        aciklama: "appendChild(), JavaScript ile uretilen yeni bir HTML ogesini sayfadaki baska bir ogenin icine yerlestirir."
    },
    {
        seviye: "Seviye 3 - JavaScript",
        konu: "JavaScript",
        soru: "Bir dizi icinde 4 secenek varsa, .length bize hangi sonucu verir?",
        secenekler: ["3", "4", "5", "0"],
        dogruCevap: "4",
        ipucu: "Bu ozellik toplam eleman sayisini verir.",
        aciklama: ".length, dizinin icinde kac eleman oldugunu soyler. 4 secenek varsa sonucun 4 olmasi gerekir."
    },
    {
        seviye: "Seviye 3 - JavaScript",
        konu: "JavaScript",
        soru: "Bir oyunda rastgele secenek secmek isterken neden sadece Math.random() yetmeyebilir?",
        secenekler: ["Cunku ondalikli sayi uretebilir", "Cunku sadece yazi rengi degistirir", "Cunku sadece HTML icin calisir", "Cunku dizi uzunlugunu siler"],
        dogruCevap: "Cunku ondalikli sayi uretebilir",
        ipucu: "Dizi siralari tam sayi bekler.",
        aciklama: "Math.random() tek basina ondalikli bir deger uretebilir. Dizi sirasina uygun bir tam sayi elde etmek icin genelde Math.floor() ile birlikte kullanilir."
    }
];

const tebrikler = ["Harika!", "Süper Gidiyorsun!", "Mükemmel!", "İşte Bu!", "Web Master Doğuyor!"];

let seviyeler = [];
let oyunSorulari = [];

let mevcutSoruSirasi = 0;
let dogruSayisi = 0;
let aktifSeviyeIndex = 0;
let gecisZamanlayici = null;

const soruMetni = document.getElementById("soru-metni");
const seceneklerDivi = document.getElementById("secenekler");
const mesajKutusu = document.getElementById("mesaj-kutusu");
const seviyeOzetPaneli = document.getElementById("seviye-ozet-paneli");
const ozetBaslik = document.getElementById("ozet-baslik");
const ozetMetin = document.getElementById("ozet-metin");
const ozetDevamButon = document.getElementById("ozet-devam-buton");
const oyunuBastanBaslatButon = document.getElementById("oyunu-bastan-baslat-buton");
const puanAlani = document.getElementById("puan-alani");
const puanSayisi = document.getElementById("puan-sayisi");
const konuEtiketi = document.getElementById("konu-etiketi");
const seviyeEtiketi = document.getElementById("seviye-etiketi");
const ilerlemeYazisi = document.getElementById("ilerleme-yazisi");
const soruSayaci = document.getElementById("soru-sayaci");
const ilerlemeCubugu = document.getElementById("ilerleme-cubugu");
const durumBadgesi = document.getElementById("durum-badgesi");

ozetDevamButon.addEventListener("click", ozettenDevamEt);
oyunuBastanBaslatButon.addEventListener("click", oyunuBastanBaslat);

oyunuHazirla();
soruyuGoster();

function soruyuGoster() {
    if (mevcutSoruSirasi >= oyunSorulari.length) {
        oyunuBitir();
        return;
    }

    seviyeOzetPaneli.classList.add("gizli");

    const siradakiSoru = oyunSorulari[mevcutSoruSirasi];
    soruMetni.textContent = siradakiSoru.soru;
    seceneklerDivi.innerHTML = "";
    gostergeyiGuncelle();
    mesajKutusu.className = "mesaj-kutusu mesaj-bilgi";
    mesajKutusu.textContent = "Dogru cevabi bulmak icin secenekleri dikkatlice incele.";

    for (let i = 0; i < siradakiSoru.secenekler.length; i++) {
        const buton = document.createElement("button");
        buton.className = "secenek-btn";
        buton.type = "button";
        buton.textContent = siradakiSoru.secenekler[i];

        buton.onclick = function() {
            cevapKontrol(siradakiSoru.secenekler[i], buton, siradakiSoru);
        };

        seceneklerDivi.appendChild(buton);
    }
}

function cevapKontrol(secilen, tiklananButon, soru) {
    if (secilen === soru.dogruCevap) {
        const rastgeleSayi = Math.floor(Math.random() * tebrikler.length);
        const tamamlananSeviyeIndex = aktifSeviyeIndex;
        const sonrakiSoru = oyunSorulari[mevcutSoruSirasi + 1];
        const seviyeBitti = !sonrakiSoru || sonrakiSoru.seviye !== soru.seviye;

        mesajKutusu.className = "mesaj-kutusu mesaj-dogru";
        mesajKutusu.textContent = `${tebrikler[rastgeleSayi]} ${soru.aciklama}`;

        butonlariKapat();
        tiklananButon.disabled = false;
        dogruSayisi++;
        puanSayisi.textContent = dogruSayisi;
        seviyeler[tamamlananSeviyeIndex].dogru++;
        rozetEkle();
        mevcutSoruSirasi++;

        if (seviyeBitti) {
            if (aktifSeviyeIndex < seviyeler.length - 1) {
                aktifSeviyeIndex++;
            }

            gecisPlanla(function() {
                seviyeOzetiniGoster(tamamlananSeviyeIndex, mevcutSoruSirasi >= oyunSorulari.length);
            }, 1800);
            return;
        }

        gecisPlanla(soruyuGoster, 1800);
    } else {
        mesajKutusu.className = "mesaj-kutusu mesaj-yanlis";
        mesajKutusu.textContent = `Bu cevap henuz dogru degil. Ipucu: ${soru.ipucu}`;
        tiklananButon.disabled = true;
        tiklananButon.classList.add("yanlis");
    }
}

function seviyeOzetiniGoster(seviyeIndex, sonSeviyeMi) {
    const seviye = seviyeler[seviyeIndex];
    const basariYuzdesi = Math.round((seviye.dogru / seviye.toplam) * 100);

    konuEtiketi.textContent = seviye.konu;
    seviyeEtiketi.textContent = seviye.ad;
    soruSayaci.textContent = sonSeviyeMi ? "Final Ozeti" : "Seviye Ozeti";
    durumBadgesi.textContent = sonSeviyeMi ? "Final Ozeti" : "Seviye Tamamlandi";
    soruMetni.textContent = sonSeviyeMi ? "Tum seviyeler tamamlandi." : `${seviye.ad} tamamlandi.`;
    seceneklerDivi.innerHTML = "";
    mesajKutusu.className = "mesaj-kutusu mesaj-bilgi";
    mesajKutusu.textContent = sonSeviyeMi
        ? "Genel sonucu gormek icin alttaki butona bas."
        : `${seviye.ad} turu bitti. Sonraki seviyeye gecmeden once sonucunu incele.`;

    ozetBaslik.textContent = `${seviye.ad} icin sonuc: ${seviye.dogru} / ${seviye.toplam}`;
    ozetMetin.textContent = `Bu turda basari oranin %${basariYuzdesi}. ${seviye.konu} konusunda guclu gidiyorsun. Hazirsan devam edebilirsin.`;
    ozetDevamButon.textContent = sonSeviyeMi ? "Genel Sonucu Goster" : "Sonraki Seviyeye Gec";
    seviyeOzetPaneli.classList.remove("gizli");
}

function ozettenDevamEt() {
    seviyeOzetPaneli.classList.add("gizli");

    if (mevcutSoruSirasi >= oyunSorulari.length) {
        oyunuBitir();
        return;
    }

    soruyuGoster();
}

function oyunuBitir() {
    gecisZamanlayicisiniTemizle();
    konuEtiketi.textContent = "Tamamlandi";
    seviyeEtiketi.textContent = "Tum Seviyeler";
    ilerlemeYazisi.textContent = `${oyunSorulari.length} / ${oyunSorulari.length}`;
    soruSayaci.textContent = "Bolum Sonu";
    durumBadgesi.textContent = "Usta Seviye";
    soruMetni.textContent = "Tum sorular tamamlandi. Artik kendi mini web sayfani tasarlamaya hazirsin.";
    seceneklerDivi.innerHTML = "";
    ilerlemeCubugu.style.width = "100%";
    seviyeOzetPaneli.classList.add("gizli");
    mesajKutusu.className = "mesaj-kutusu mesaj-dogru";
    mesajKutusu.textContent = `Toplam ${dogruSayisi} dogru cevap verdin. Harika calisma.`;
}

function oyunuBastanBaslat() {
    gecisZamanlayicisiniTemizle();
    oyunuHazirla();
    soruyuGoster();
    mesajKutusu.className = "mesaj-kutusu mesaj-bilgi";
    mesajKutusu.textContent = "Oyun bastan basladi. Sorular yeni sirayla yeniden hazirlandi.";
}

function gostergeyiGuncelle() {
    const soruNumarasi = Math.min(mevcutSoruSirasi + 1, oyunSorulari.length);
    const aktifSoru = oyunSorulari[mevcutSoruSirasi];
    const oran = oyunSorulari.length === 0 ? 0 : (soruNumarasi / oyunSorulari.length) * 100;

    konuEtiketi.textContent = aktifSoru.konu;
    seviyeEtiketi.textContent = aktifSoru.seviye;
    ilerlemeYazisi.textContent = `${soruNumarasi} / ${oyunSorulari.length}`;
    soruSayaci.textContent = `Soru ${soruNumarasi}`;
    durumBadgesi.textContent = aktifSoru.seviye;
    ilerlemeCubugu.style.width = `${oran}%`;
}

function rozetEkle() {
    const yeniRozet = document.createElement("div");
    yeniRozet.className = "odul-kutusu";
    yeniRozet.textContent = "★";
    puanAlani.appendChild(yeniRozet);
}

function butonlariKapat() {
    const butonlar = seceneklerDivi.querySelectorAll("button");

    for (const buton of butonlar) {
        buton.disabled = true;
    }
}

function oyunuHazirla() {
    seviyeler = seviyeleriHazirla(sorular);
    oyunSorulari = seviyeler.flatMap(function(seviye) {
        return seviye.sorular;
    });
    mevcutSoruSirasi = 0;
    dogruSayisi = 0;
    aktifSeviyeIndex = 0;
    puanSayisi.textContent = "0";
    puanAlani.innerHTML = "";
    seviyeOzetPaneli.classList.add("gizli");
}

function gecisPlanla(callback, gecikme) {
    gecisZamanlayicisiniTemizle();
    gecisZamanlayici = setTimeout(function() {
        gecisZamanlayici = null;
        callback();
    }, gecikme);
}

function gecisZamanlayicisiniTemizle() {
    if (gecisZamanlayici !== null) {
        clearTimeout(gecisZamanlayici);
        gecisZamanlayici = null;
    }
}

function seviyeleriHazirla(soruListesi) {
    const seviyeHaritasi = new Map();

    for (const soru of soruListesi) {
        if (!seviyeHaritasi.has(soru.seviye)) {
            seviyeHaritasi.set(soru.seviye, {
                ad: soru.seviye,
                konu: soru.konu,
                sorular: [],
                toplam: 0,
                dogru: 0
            });
        }

        seviyeHaritasi.get(soru.seviye).sorular.push(soru);
    }

    return Array.from(seviyeHaritasi.values()).map(function(seviye) {
        const karisikSorular = karistirDizi(seviye.sorular);

        return {
            ad: seviye.ad,
            konu: seviye.konu,
            sorular: karisikSorular,
            toplam: karisikSorular.length,
            dogru: 0
        };
    });
}

function karistirDizi(dizi) {
    const kopya = dizi.slice();

    for (let i = kopya.length - 1; i > 0; i--) {
        const rastgeleIndex = Math.floor(Math.random() * (i + 1));
        const gecici = kopya[i];

        kopya[i] = kopya[rastgeleIndex];
        kopya[rastgeleIndex] = gecici;
    }

    return kopya;
}