import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import Navigation from "@/components/Navigation";
import ScrollSection from "@/components/ScrollSection";
import LanguageSelector from "@/pages/LanguageSelector";

const archiveItems = [
  { id: 1, nameKey: "Sonnenglut-Vase", nameEn: "Sunfire Vase", date: "2025-12", soldOut: true },
  { id: 2, nameKey: "Erdton-Teller Set", nameEn: "Earthtone Plate Set", date: "2025-09", soldOut: true },
  { id: 3, nameKey: "Waldgeist-Skulptur", nameEn: "Forest Spirit Sculpture", date: "2025-06", soldOut: true },
  { id: 4, nameKey: "Flusstein-Schale", nameEn: "Riverstone Bowl", date: "2025-03", soldOut: false },
  { id: 5, nameKey: "Winterlicht-Kerzenhalter", nameEn: "Winterlight Candle Holder", date: "2024-12", soldOut: true },
  { id: 6, nameKey: "Morgenröte-Krug", nameEn: "Dawn Pitcher", date: "2024-09", soldOut: true },
];

const Archive = () => {
  const { language } = useLanguage();

  if (!language) return <LanguageSelector />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-28 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-3">
            {t(language, "archive.title")}
          </h1>
          <p className="text-muted-foreground font-sans text-lg">
            {t(language, "archive.subtitle")}
          </p>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {archiveItems.map((item, i) => (
            <ScrollSection key={item.id} delay={i * 0.1}>
              <div className="group relative bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground font-sans text-sm">Product Image</span>
                </div>
                {item.soldOut && (
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-sm text-xs font-sans uppercase tracking-wider">
                    {t(language, "archive.soldOut")}
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-serif text-xl text-foreground mb-1">
                    {language === "de" ? item.nameKey : item.nameEn}
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm">
                    Drop — {item.date}
                  </p>
                </div>
              </div>
            </ScrollSection>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Archive;
