const siteUrl = "https://mersinpilates.com.tr";
const studioId = `${siteUrl}/#studio`;
const websiteId = `${siteUrl}/#website`;
const personId = `${siteUrl}/mersin-pilates-hocasi-bahar-hancer/#bahar-hancer`;
const servicesId = `${siteUrl}/#services`;
const packagesId = `${siteUrl}/uyelik-ve-ders-kurallari/#packages`;

const socialProfiles = [
  "https://www.instagram.com/baharhancerpilates/",
  "https://www.facebook.com/baharhancerpilates",
  "https://www.threads.com/@baharhancerpilates",
  "https://www.youtube.com/@baharhancerpilates",
];

const serviceDefinitions = [
  {
    "@type": "Service",
    "@id": `${siteUrl}/reformer-pilates-toroslar/#service`,
    name: "Reformer Pilates ve Cadillac",
    alternateName: ["Aletli Pilates", "Toroslar Reformer Pilates"],
    description: "Kadınlara özel butik stüdyoda, program türüne göre en fazla 5-7 kişilik küçük gruplarla Reformer Pilates ve Cadillac dersleri.",
    url: `${siteUrl}/reformer-pilates-toroslar/`,
    provider: { "@id": studioId },
    areaServed: { "@type": "City", name: "Mersin" },
    audience: { "@type": "PeopleAudience", suggestedGender: "female" },
  },
  {
    "@type": "Service",
    "@id": `${siteUrl}/mersin-hamak-yogasi/#service`,
    name: "Hamak Yogası",
    alternateName: ["Aerial Yoga", "Mersin Hamak Yogası"],
    description: "İpek hamak desteğiyle esneklik, denge, nefes ve kontrollü hareket odaklı kadınlara özel Hamak Yogası dersleri.",
    url: `${siteUrl}/mersin-hamak-yogasi/`,
    provider: { "@id": studioId },
    areaServed: { "@type": "City", name: "Mersin" },
    audience: { "@type": "PeopleAudience", suggestedGender: "female" },
  },
  {
    "@type": "Service",
    "@id": `${siteUrl}/toroslar-hamile-klinik-pilates/#hamile-pilates`,
    name: "Hamile Pilatesi",
    description: "Doktor onayı ve kişisel değerlendirmeyle planlanan; nefes, duruş, pelvik taban ve günlük konfor odaklı Hamile Pilatesi dersleri.",
    url: `${siteUrl}/toroslar-hamile-klinik-pilates/#hamile`,
    provider: { "@id": studioId },
    areaServed: { "@type": "City", name: "Mersin" },
    audience: { "@type": "PeopleAudience", suggestedGender: "female" },
  },
  {
    "@type": "Service",
    "@id": `${siteUrl}/toroslar-hamile-klinik-pilates/#klinik-pilates`,
    name: "Klinik Pilates",
    description: "Hareket geçmişi, kişisel ihtiyaçlar ve varsa hekim yönlendirmeleri dikkate alınarak hazırlanan kontrollü Pilates programı.",
    url: `${siteUrl}/toroslar-hamile-klinik-pilates/#klinik`,
    provider: { "@id": studioId },
    areaServed: { "@type": "City", name: "Mersin" },
    audience: { "@type": "PeopleAudience", suggestedGender: "female" },
  },
];

const serviceCatalog = {
  "@type": "OfferCatalog",
  "@id": servicesId,
  name: "Pilates ve Yoga Hizmetleri",
  itemListElement: serviceDefinitions.map((service) => ({ "@id": service["@id"] })),
};

const packageCatalog = {
  "@type": "OfferCatalog",
  "@id": packagesId,
  name: "Pilates Ders Paketleri",
  url: `${siteUrl}/uyelik-ve-ders-kurallari/`,
  itemListElement: [
    {
      "@type": "Offer",
      name: "Haftada 2 Gün — Ayda 8 Ders",
      price: "3300",
      priceCurrency: "TRY",
      url: `${siteUrl}/uyelik-ve-ders-kurallari/#paketler`,
      itemOffered: {
        "@type": "Service",
        name: "8 Derslik Pilates Paketi",
        description: "Dört hafta içinde tamamlanan, haftada iki gün ve ayda sekiz derslik küçük grup Pilates paketi.",
        provider: { "@id": studioId },
      },
    },
    {
      "@type": "Offer",
      name: "Haftada 3 Gün — Ayda 12 Ders",
      price: "3800",
      priceCurrency: "TRY",
      url: `${siteUrl}/uyelik-ve-ders-kurallari/#paketler`,
      itemOffered: {
        "@type": "Service",
        name: "12 Derslik Pilates Paketi",
        description: "Dört hafta içinde tamamlanan, haftada üç gün ve ayda on iki derslik küçük grup Pilates paketi.",
        provider: { "@id": studioId },
      },
    },
  ],
};

const studio = {
  "@type": ["HealthClub", "SportsActivityLocation"],
  "@id": studioId,
  name: "Bahar Hançer Pilates & Yoga",
  alternateName: "Bahar Hançer Pilates Yoga",
  legalName: "Hançer Spor Güzellik Salonu Kozmetik Dış Ticaret ve Sanayi Limited Şirketi",
  description: "Mersin Toroslar'da kadınlara özel butik stüdyoda Reformer Pilates, Cadillac, Hamak Yogası, Hamile Pilatesi ve Klinik Pilates dersleri.",
  url: `${siteUrl}/`,
  logo: {
    "@type": "ImageObject",
    url: `${siteUrl}/assets/images/bahar-hancer-logo.webp`,
  },
  image: [
    `${siteUrl}/assets/images/bahar-hancer-reformer-hero.webp`,
    `${siteUrl}/assets/images/bahar-hancer-studio-interior.webp`,
    `${siteUrl}/assets/images/bahar-hancer-studio-exterior.webp`,
  ],
  telephone: "+905319765656",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+905319765656",
    contactType: "customer service",
    availableLanguage: ["Turkish"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mustafa Kemal Mahallesi, 201. Cadde, Toros Park Apartmanı No: 76/C",
    addressLocality: "Toroslar",
    addressRegion: "Mersin",
    postalCode: "33090",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.8124819,
    longitude: 34.5951655,
  },
  areaServed: [
    { "@type": "City", name: "Mersin" },
    { "@type": "AdministrativeArea", name: "Toroslar" },
  ],
  hasMap: "https://www.google.com/maps/place/Bahar+Han%C3%A7er+Pilates+Yoga/@36.8124819,34.5951655,17z/data=!3m1!4b1!4m6!3m5!1s0x1527f31a5b0d93e1:0x6ac1494a71af9372!8m2!3d36.8124819!4d34.5951655!16s%2Fg%2F11x86ng2lb?hl=tr&entry=ttu",
  priceRange: "₺₺",
  currenciesAccepted: "TRY",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "16:00",
    },
  ],
  sameAs: socialProfiles,
  employee: { "@id": personId },
  hasOfferCatalog: [{ "@id": servicesId }, { "@id": packagesId }],
  knowsAbout: [
    "Reformer Pilates",
    "Cadillac Pilates",
    "Hamak Yogası",
    "Aerial Yoga",
    "Hamile Pilatesi",
    "Klinik Pilates",
    "Postür çalışmaları",
  ],
};

const person = {
  "@type": "Person",
  "@id": personId,
  name: "Bahar Hançer",
  jobTitle: "Pilates ve Yoga Eğitmeni",
  url: `${siteUrl}/mersin-pilates-hocasi-bahar-hancer/`,
  worksFor: { "@id": studioId },
  knowsAbout: [
    "Reformer Pilates",
    "Cadillac Pilates",
    "Hamak Yogası",
    "Hamile Pilatesi",
    "Klinik Pilates",
  ],
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${siteUrl}/`,
  name: "Bahar Hançer Pilates & Yoga",
  inLanguage: "tr-TR",
  publisher: { "@id": studioId },
};

const pageData = {
  "/": {
    name: "Bahar Hançer | Mersin Pilates & Yoga Salonu",
    description: "Mersin Toroslar'da kadınlara özel butik stüdyo: Reformer Pilates, Cadillac, Hamak Yogası, Klinik Pilates ve Hamile Pilatesi.",
    mainEntity: { "@id": studioId },
  },
  "/mersin-pilates-salonu/": {
    name: "Mersin Pilates Salonu | Bahar Hançer Pilates & Yoga",
    description: "Mersin Toroslar'da kadınlara özel butik Pilates ve Yoga stüdyosu; hizmetler, yaklaşım ve başlangıç bilgileri.",
    mainEntity: { "@id": studioId },
    breadcrumb: "Mersin Pilates Salonu",
  },
  "/mersin-pilates-hocasi-bahar-hancer/": {
    type: "ProfilePage",
    name: "Mersin Pilates Hocası | Bahar Hançer",
    description: "Pilates ve Yoga eğitmeni Bahar Hançer'in yaklaşımı ve uzmanlık alanları.",
    mainEntity: { "@id": personId },
    breadcrumb: "Pilates Hocası Bahar Hançer",
  },
  "/reformer-pilates-toroslar/": {
    name: "Toroslar Reformer Pilates | Bahar Hançer",
    description: "Kadınlara özel küçük grup Reformer Pilates ve Cadillac dersleri.",
    mainEntity: { "@id": serviceDefinitions[0]["@id"] },
    breadcrumb: "Reformer Pilates",
  },
  "/mersin-hamak-yogasi/": {
    name: "Mersin Hamak Yogası ve Aerial Yoga | Bahar Hançer",
    description: "Kadınlara özel Hamak Yogası ve Aerial Yoga dersleri.",
    mainEntity: { "@id": serviceDefinitions[1]["@id"] },
    breadcrumb: "Hamak Yogası",
  },
  "/toroslar-hamile-klinik-pilates/": {
    name: "Toroslar Hamile ve Klinik Pilates | Bahar Hançer",
    description: "Kadınlara özel Hamile Pilatesi ve Klinik Pilates programları.",
    mainEntity: [
      { "@id": serviceDefinitions[2]["@id"] },
      { "@id": serviceDefinitions[3]["@id"] },
    ],
    breadcrumb: "Hamile ve Klinik Pilates",
  },
  "/uyelik-ve-ders-kurallari/": {
    name: "Üyelik, Paket ve Ders Kuralları | Bahar Hançer Pilates",
    description: "Ders paketleri, güncel ücretler, telafi, iptal, paket süresi ve stüdyo kullanım esasları.",
    mainEntity: { "@id": packagesId },
    breadcrumb: "Üyelik ve Ders Kuralları",
  },
  "/gizlilik-politikasi/": {
    name: "Gizlilik Politikası ve KVKK | Bahar Hançer Pilates",
    description: "Kişisel verilerin işlenmesi, saklanması, aktarılması ve ilgili kişi hakları.",
    breadcrumb: "Gizlilik Politikası ve KVKK",
    dateModified: "2026-10-19",
  },
  "/kullanim-kosullari/": {
    name: "Kullanım Koşulları | Bahar Hançer Pilates",
    description: "Web sitesi, içerik, sağlık uyarısı, fikrî mülkiyet ve sorumluluk esasları.",
    breadcrumb: "Kullanım Koşulları",
    dateModified: "2026-10-19",
  },
  "/cerez-politikasi/": {
    name: "Çerez Politikası | Bahar Hançer Pilates",
    description: "Zorunlu, ölçüm ve reklam teknolojileri ile çerez tercihlerini yönetme seçenekleri.",
    breadcrumb: "Çerez Politikası",
    dateModified: "2026-10-19",
  },
};

const faq = {
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: [
    ["Pilates paketlerinin fiyatı nedir?", "Haftada 2 gün, ayda 8 ders paketi 3.300 TL; haftada 3 gün, ayda 12 ders paketi 3.800 TL'dir. Fiyatlar dönemsel olarak güncellenebilir."],
    ["Çalışma saatleriniz nedir?", "Pazartesi-Cuma 09:00-22:00, Cumartesi 10:00-16:00 saatleri arasında açığız. Pazar günleri kapalıyız."],
    ["Gruplar kaç kişiliktir?", "Program ve ders planına göre gruplar en fazla 5-7 kişiyle sınırlandırılır."],
    ["Telafi ve ders iptali nasıl uygulanır?", "8 ders paketinde 1, 12 ders paketinde 2 telafi hakkı bulunur. İptal veya saat değişikliği en az 5 saat önce bildirilmelidir; son dakika iptallerinde telafi yapılmaz."],
    ["Toroslar stüdyonuz sadece kadınlara mı özel?", "Evet. Stüdyomuz kadın üyelerimize özel butik bir alandır."],
    ["Daha önce hiç Pilates veya Yoga yapmadım. Başlayabilir miyim?", "Evet. İlk ders öncesinde seviyeniz değerlendirilir ve hareketler kondisyonunuza göre planlanır."],
    ["Hamile Pilatesine ne zaman başlanabilir?", "Kadın doğum uzmanı onayıyla ve kişisel durum değerlendirilerek başlanabilir."],
  ].map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

function breadcrumb(pathname, name) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${siteUrl}${pathname}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: `${siteUrl}${pathname}`,
      },
    ],
  };
}

export function structuredDataForPath(pathname) {
  const data = pageData[pathname];
  if (!data) return null;

  const pageId = `${siteUrl}${pathname}#webpage`;
  const page = {
    "@type": data.type || "WebPage",
    "@id": pageId,
    url: `${siteUrl}${pathname}`,
    name: data.name,
    description: data.description,
    inLanguage: "tr-TR",
    isPartOf: { "@id": websiteId },
    about: { "@id": studioId },
    ...(data.mainEntity ? { mainEntity: data.mainEntity } : {}),
    ...(data.dateModified ? { dateModified: data.dateModified } : {}),
    ...(data.breadcrumb ? { breadcrumb: { "@id": `${siteUrl}${pathname}#breadcrumb` } } : {}),
  };

  const graph = [website, studio, person, page];

  if (pathname === "/") {
    graph.push(serviceCatalog, packageCatalog, ...serviceDefinitions, faq);
  } else {
    graph.push(breadcrumb(pathname, data.breadcrumb));
    if (pathname === "/reformer-pilates-toroslar/") graph.push(serviceDefinitions[0]);
    if (pathname === "/mersin-hamak-yogasi/") graph.push(serviceDefinitions[1]);
    if (pathname === "/toroslar-hamile-klinik-pilates/") graph.push(serviceDefinitions[2], serviceDefinitions[3]);
    if (pathname === "/uyelik-ve-ders-kurallari/") graph.push(packageCatalog);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
