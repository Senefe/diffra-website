export type Language = "de" | "en";

export const translations = {
  de: {
    nav: {
      home: "Startseite",
      archive: "Archiv",
      shop: "Online Shop",
      about: "Über uns",
    },
    language: {
      title: "Willkommen",
      subtitle: "Wähle deine Sprache",
      de: "Deutsch",
      en: "English",
    },
    home: {
      tagline: "Handgefertigt. Limitiert. Einzigartig.",
      heroTitle: "LUCERNA",
      heroSubtitle: "Drop #007 — Frühjahr 2026",
      whatTitle: "Was es ist",
      whatText:
        "Eine von Hand geformte Keramikschale, glasiert in einem einzigartigen Mondschein-Finish. Jedes Stück ist ein Unikat, geformt von der Hand des Künstlers und von der Natur inspiriert.",
      howTitle: "Wie es entsteht",
      howText:
        "Jede Schale wird auf der Töpferscheibe gedreht, langsam luftgetrocknet und bei 1.200 °C im Holzofen gebrannt. Die besondere Glasur entsteht durch eine geheime Mischung aus natürlichen Mineralien.",
      whereTitle: "Wo es entsteht",
      whereText:
        "In unserer kleinen Werkstatt im Schwarzwald, umgeben von Natur und Handwerkstradition. Hier verbinden wir alte Techniken mit modernem Design.",
      orderNow: "Jetzt Bestellen",
      price: "€ 189",
      limited: "Limitiert auf 50 Stück",
    },
    archive: {
      title: "Archiv",
      subtitle: "Vergangene Drops",
      soldOut: "Ausverkauft",
    },
    shop: {
      title: "Online Shop",
      subtitle: "Immer verfügbare Stücke",
      orderNow: "Jetzt Bestellen",
    },
    about: {
      title: "Über uns",
      storyTitle: "Unsere Geschichte",
      storyText:
        "Wir sind ein kleines Atelier, das sich der Kunst der Keramik verschrieben hat. Jedes Stück, das unsere Werkstatt verlässt, trägt die Handschrift seines Schöpfers — kleine Unvollkommenheiten, die es perfekt machen.",
      missionTitle: "Unsere Mission",
      missionText:
        "Wir glauben daran, dass schöne Dinge Zeit brauchen. In einer Welt der Massenproduktion schaffen wir bewusst langsam — mit Respekt vor dem Material, dem Handwerk und den Menschen, die unsere Stücke in ihr Zuhause bringen.",
      makerTitle: "Der Macher",
      makerText:
        "Gegründet 2020 von einem leidenschaftlichen Keramiker mit dem Traum, Kunst und Alltag zu verbinden. Jede Kollektion erzählt eine Geschichte.",
    },
  },
  en: {
    nav: {
      home: "Home",
      archive: "Archive",
      shop: "Online Shop",
      about: "About",
    },
    language: {
      title: "Welcome",
      subtitle: "Choose your language",
      de: "Deutsch",
      en: "English",
    },
    home: {
      tagline: "Handcrafted. Limited. Unique.",
      heroTitle: "Moonlight Ceramic Bowl",
      heroSubtitle: "Drop #007 — Spring 2026",
      whatTitle: "What It Is",
      whatText:
        "A hand-shaped ceramic bowl, glazed in a unique moonlight finish. Each piece is one of a kind, formed by the artist's hands and inspired by nature.",
      howTitle: "How It's Made",
      howText:
        "Each bowl is thrown on the potter's wheel, slowly air-dried, and fired at 1,200°C in a wood kiln. The special glaze is created using a secret blend of natural minerals.",
      whereTitle: "Where It's Made",
      whereText:
        "In our small workshop in the Black Forest, surrounded by nature and craft tradition. Here we combine ancient techniques with modern design.",
      orderNow: "Order Now",
      price: "€ 189",
      limited: "Limited to 50 pieces",
    },
    archive: {
      title: "Archive",
      subtitle: "Past Drops",
      soldOut: "Sold Out",
    },
    shop: {
      title: "Online Shop",
      subtitle: "Always Available Pieces",
      orderNow: "Order Now",
    },
    about: {
      title: "About",
      storyTitle: "Our Story",
      storyText:
        "We are a small studio dedicated to the art of ceramics. Every piece that leaves our workshop carries the signature of its creator — small imperfections that make it perfect.",
      missionTitle: "Our Mission",
      missionText:
        "We believe beautiful things take time. In a world of mass production, we create deliberately slowly — with respect for the material, the craft, and the people who bring our pieces into their homes.",
      makerTitle: "The Maker",
      makerText:
        "Founded in 2020 by a passionate ceramicist with a dream of connecting art and everyday life. Each collection tells a story.",
    },
  },
} as const;

export function t(lang: Language, path: string): string {
  const keys = path.split(".");
  let result: any = translations[lang];
  for (const key of keys) {
    result = result?.[key];
  }
  return result ?? path;
}
