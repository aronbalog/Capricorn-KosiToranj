import type { Locale } from "./locale";

export type Dictionary = {
  meta: { title: string; description: string };
  brandSub: string;
  nav: { href: string; label: string }[];
  navAriaPrimary: string;
  navAriaSections: string;
  langSwitcher: { aria: string; hr: string; en: string };
  instagram: string;
  visitCta: string;
  hero: {
    location: string;
    titleCoffee: string;
    titleLounge: string;
    tagline: string;
    body: string;
    exploreSpace: string;
    instagramHandle: string;
  };
  about: {
    title: string;
    body: string;
    bullets: [string, string, string];
    imageAlt: string;
  };
  excellence: {
    brand: string;
    title: string;
    body: string;
    note: string;
    imageAlt: string;
  };
  gallery: {
    title: string;
    subtitle: string;
    moreInstagram: string;
    items: { src: string; alt: string }[];
  };
  visit: {
    title: string;
    addressName: string;
    addressStreet: string;
    addressCity: string;
    body: string;
    openMaps: string;
    followInstagram: string;
  };
  footer: {
    copyright: string;
    instagram: string;
    maps: string;
    top: string;
  };
};

const gallerySrc = [
  "/images/interior-bar.png",
  "/images/interior-mural.png",
  "/images/interior-lounge.png",
  "/images/interior-detail.png",
  "/images/exterior.png",
  "/images/hausbrandt-excellence.png",
] as const;

export const dictionaries: Record<Locale, Dictionary> = {
  hr: {
    meta: {
      title: "Kosi Toranj Coffee & Lounge bar | Rijeka",
      description:
        "Kava i lounge u srcu Rijeke. Hausbrandt Place of Excellence. Dnevna kava, večernji lounge.",
    },
    brandSub: "Kava i lounge",
    nav: [
      { href: "#about", label: "O nama" },
      { href: "#excellence", label: "Izvrsnost" },
      { href: "#gallery", label: "Galerija" },
      { href: "#visit", label: "Posjet" },
    ],
    navAriaPrimary: "Glavna navigacija",
    navAriaSections: "Odjeljci",
    langSwitcher: { aria: "Jezik", hr: "HR", en: "EN" },
    instagram: "Instagram",
    visitCta: "Posjet",
    hero: {
      location: "Rijeka · Hrvatska",
      titleCoffee: "Kava",
      titleLounge: "i lounge",
      tagline: "od jutra — do noći",
      body: "Urbani lounge u staklu gdje precizni espresso susreće tamno svjetlo, smjeli mural i šum grada s one strane stakla.",
      exploreSpace: "Istražite prostor",
      instagramHandle: "@kosi_toranj_rijeka",
    },
    about: {
      title: "Prostor za kontrast",
      body: "Industrijske linije, toplo drvo i svjetlo koje reže kroz tamu — prostor djeluje filmski jer i jest: svako mjesto nudi pogled na bar, mural i ulicu iza stakla.",
      bullets: [
        "Program specijalitet kave i večernji lounge",
        "Minimalna staklena arhitektura prema trgu",
        "Ime noseći po riječkom kosom toranju — nagib koji prevodimo u prostor",
      ],
      imageAlt: "Bar i espresso servis u Kosi Toranju",
    },
    excellence: {
      brand: "Hausbrandt Trieste 1892",
      title: "Place of Excellence",
      body: "Službeno priznanje za ispunjavanje standarda Place of Excellence — partnerstvo na konstantnoj kvaliteti, gostoprimstvu i ritualima odlične kave, od jutarnjih šalica do kasnog loungea.",
      note: "Potvrda datirana 12.11.2023. · Partner Ribili d.o.o.",
      imageAlt: "Hausbrandt Place of Excellence potvrda i nagrada za Kosi Toranj",
    },
    gallery: {
      title: "Galerija",
      subtitle: "Svjetlo, staklo, pigment — isti sastojci u pikselima.",
      moreInstagram: "Više na Instagramu →",
      items: [
        { src: gallerySrc[0], alt: "Interijer bara s muralom i toplim svjetlom" },
        { src: gallerySrc[1], alt: "Lounge zona s umjetnošću i neonskim akcentima" },
        { src: gallerySrc[2], alt: "Sjedeći dio i atmosfersko narančasto svjetlo" },
        { src: gallerySrc[3], alt: "Detalj kavnog bara" },
        { src: gallerySrc[4], alt: "Staklena fasada na trgu" },
        { src: gallerySrc[5], alt: "Hausbrandt Place of Excellence potvrda u Kosi Toranju" },
      ],
    },
    visit: {
      title: "Posjet",
      addressName: "Kosi Toranj Coffee & Lounge bar",
      addressStreet: "Pul Vele Crikve 1",
      addressCity: "51000 Rijeka, Hrvatska",
      body: "U starom gradu, korake od kosog toranja po kojem smo dobili ime. Energija terase na trgu — sjednite na stolac uz staklo.",
      openMaps: "Otvori u Google kartama",
      followInstagram: "Pratite na Instagramu",
    },
    footer: {
      copyright: "Coffee & Lounge bar · Rijeka",
      instagram: "Instagram",
      maps: "Karte",
      top: "Vrh",
    },
  },
  en: {
    meta: {
      title: "Kosi Toranj Coffee & Lounge bar | Rijeka",
      description:
        "Coffee & lounge in the heart of Rijeka. Hausbrandt Place of Excellence. Daytime coffee, evening lounge.",
    },
    brandSub: "Coffee & Lounge",
    nav: [
      { href: "#about", label: "About" },
      { href: "#excellence", label: "Excellence" },
      { href: "#gallery", label: "Gallery" },
      { href: "#visit", label: "Visit" },
    ],
    navAriaPrimary: "Primary",
    navAriaSections: "Sections",
    langSwitcher: { aria: "Language", hr: "HR", en: "EN" },
    instagram: "Instagram",
    visitCta: "Visit",
    hero: {
      location: "Rijeka · Croatia",
      titleCoffee: "Coffee",
      titleLounge: "& Lounge",
      tagline: "by day — into the night",
      body: "A glass-wrapped urban lounge where precision espresso meets low light, bold art, and the hum of the city just outside.",
      exploreSpace: "Explore space",
      instagramHandle: "@kosi_toranj_rijeka",
    },
    about: {
      title: "Designed for contrast",
      body: "Industrial lines, warm wood, and light that cuts through darkness — the room feels cinematic because it is: every seat is a front-row view to the bar, the mural, and the street beyond the glass.",
      bullets: [
        "Specialty coffee program and evening lounge service",
        "Minimal glass architecture opening onto the plaza",
        "Named for Rijeka's leaning tower — a landmark tilt, translated into space",
      ],
      imageAlt: "Coffee bar and espresso service at Kosi Toranj",
    },
    excellence: {
      brand: "Hausbrandt Trieste 1892",
      title: "Place of Excellence",
      body: "Official recognition for meeting the Place of Excellence standard — a partnership built on consistent quality, hospitality, and the rituals of great coffee, from morning shots to late lounge hours.",
      note: "Certificate dated 12.11.2023 · Partner Ribili d.o.o.",
      imageAlt: "Hausbrandt Place of Excellence certificate and award for Kosi Toranj",
    },
    gallery: {
      title: "Gallery",
      subtitle: "Light, glass, pigment — the same ingredients in pixels.",
      moreInstagram: "More on Instagram →",
      items: [
        { src: gallerySrc[0], alt: "Bar interior with mural and warm lighting" },
        { src: gallerySrc[1], alt: "Lounge area with art and neon accents" },
        { src: gallerySrc[2], alt: "Seating and atmospheric orange accent light" },
        { src: gallerySrc[3], alt: "Coffee bar detail" },
        { src: gallerySrc[4], alt: "Glass facade on the plaza" },
        { src: gallerySrc[5], alt: "Hausbrandt Place of Excellence certificate at Kosi Toranj" },
      ],
    },
    visit: {
      title: "Visit",
      addressName: "Kosi Toranj Coffee & Lounge bar",
      addressStreet: "Pul Vele Crikve 1",
      addressCity: "51000 Rijeka, Croatia",
      body: "Old town, steps from the leaning tower that lent us the name. Terrace energy on the plaza — pull up a stool at the glass.",
      openMaps: "Open in Google Maps",
      followInstagram: "Follow on Instagram",
    },
    footer: {
      copyright: "Coffee & Lounge bar · Rijeka",
      instagram: "Instagram",
      maps: "Maps",
      top: "Top",
    },
  },
};
