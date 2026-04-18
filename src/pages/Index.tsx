import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import ScrollSection from "@/components/ScrollSection";
import Navigation from "@/components/Navigation";
import LanguageSelector from "@/pages/LanguageSelector";
import { motion } from "framer-motion";

const Index = () => {
  const { language } = useLanguage();

  if (!language) return <LanguageSelector />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative text-center max-w-3xl mx-auto"
        >
          <p className="text-accent font-sans uppercase tracking-[0.3em] text-sm mb-6">
            {t(language, "home.heroSubtitle")}
          </p>
          {/* Product image placeholder */}
          {/* FROM HERE: <div className="relative w-full w-full mx-auto mb-12 overflow-hidden">
            <img src="/assets/home/lucerna_main.jpg" alt="lucerna product" className="w-full h-full object-cover"/>
          </div>  TO HERE -> OLD CODE */}


<div className="relative w-full max-w-5xl mx-auto mb-12">
  <img
    src="/assets/home/lucerna_main.jpg"
    alt="Mondlicht Keramikschale"
    className="w-full h-auto select-none"
    draggable={false}
  />

  {/* Hotspot 1 */}
  <div
    className="absolute group cursor-pointer"
    style={{ left: "62%", top: "28%", width: "14%", height: "14%" }}
  >
    {/* highlight */}
    <div className="w-full h-full rounded-full bg-primary/25 opacity-100 group-hover:opacity-100 transition ring-2 ring-primary" />
    {/* tooltip */}
    <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-background/95 px-3 py-2 text-xs shadow-lg opacity-0 group-hover:opacity-100 transition">
      Handgefertigter Rand
    </div>
  </div>

  {/* Hotspot 2 */}
  <div
    className="absolute group cursor-pointer"
    style={{ left: "25%", top: "60%", width: "18%", height: "12%" }}
  >
    <div className="w-full h-full rounded-md bg-primary/25 opacity-100 group-hover:opacity-100 transition ring-2 ring-primary" />
    <div className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-background/95 px-3 py-2 text-xs shadow-lg opacity-0 group-hover:opacity-100 transition">
      Glasur-Details
    </div>
  </div>
</div>


          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-foreground mb-4 leading-tight">
            {t(language, "home.heroTitle")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-sans italic">
            {t(language, "home.tagline")}
          </p>
        </motion.div>
      </section>

      {/* What It Is */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <ScrollSection>
            <div className="aspect-[4/5] bg-secondary rounded-lg border border-border flex items-center justify-center">
              <span className="text-muted-foreground font-sans text-sm">Detail Image</span>
            </div>
          </ScrollSection>
          <ScrollSection delay={0.2}>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
              {t(language, "home.whatTitle")}
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed text-lg">
              {t(language, "home.whatText")}
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* How It's Made */}
      <section className="py-24 md:py-32 px-6 bg-card">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <ScrollSection className="md:order-2">
            <div className="aspect-[4/5] bg-secondary rounded-lg border border-border flex items-center justify-center">
              <span className="text-muted-foreground font-sans text-sm">Process Image</span>
            </div>
          </ScrollSection>
          <ScrollSection delay={0.2} className="md:order-1">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
              {t(language, "home.howTitle")}
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed text-lg">
              {t(language, "home.howText")}
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* Where It's Made */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <ScrollSection>
            <div className="aspect-[4/5] bg-secondary rounded-lg border border-border flex items-center justify-center">
              <span className="text-muted-foreground font-sans text-sm">Workshop Image</span>
            </div>
          </ScrollSection>
          <ScrollSection delay={0.2}>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
              {t(language, "home.whereTitle")}
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed text-lg">
              {t(language, "home.whereText")}
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 px-6 bg-primary text-primary-foreground">
        <ScrollSection>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-serif mb-4">
              {t(language, "home.heroTitle")}
            </h2>
            <p className="text-primary-foreground/80 font-sans text-lg mb-2">
              {t(language, "home.limited")}
            </p>
            <p className="text-4xl font-serif mb-8">
              {t(language, "home.price")}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-12 py-4 bg-accent text-accent-foreground rounded-md font-serif text-xl tracking-wide hover:bg-accent/90 transition-colors"
            >
              {t(language, "home.orderNow")}
            </motion.button>
          </div>
        </ScrollSection>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center border-t border-border">
        <p className="text-muted-foreground font-sans text-sm">
          © 2026 — {t(language, "home.tagline")}
        </p>
      </footer>
    </div>
  );
};

export default Index;
