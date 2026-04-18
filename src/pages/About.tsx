import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import Navigation from "@/components/Navigation";
import ScrollSection from "@/components/ScrollSection";
import LanguageSelector from "@/pages/LanguageSelector";

const About = () => {
  const { language } = useLanguage();

  if (!language) return <LanguageSelector />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-28 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-3">
            {t(language, "about.title")}
          </h1>
        </div>
      </section>

      <section className="pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollSection>
            <div className="aspect-[16/9] bg-secondary rounded-lg border border-border flex items-center justify-center mb-12">
              <img src="/assets/about/us(levisven).jpg" alt="Workshop" className="text-muted-foreground font-sans text-sm"/> 
            </div>
          </ScrollSection>

          <ScrollSection delay={0.2}>
            <h2 className="text-3xl font-serif text-foreground mb-4">
              {t(language, "about.storyTitle")}
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed text-lg mb-12">
              {t(language, "about.storyText")}
            </p>
          </ScrollSection>

          <ScrollSection delay={0.1}>
            <h2 className="text-3xl font-serif text-foreground mb-4">
              {t(language, "about.missionTitle")}
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed text-lg mb-12">
              {t(language, "about.missionText")}
            </p>
          </ScrollSection>

          <ScrollSection delay={0.1}>
            <div className="bg-card rounded-lg border border-border p-8 md:p-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-secondary border border-border flex items-center justify-center">
                <img src="/assets/about/levi.jpg" alt="King of diffra" className="max-h-full max-w-full object-contain"/>
              </div>
              <h2 className="text-3xl font-serif text-foreground mb-4 text-center">
                {t(language, "about.makerTitle")}
              </h2>
              <p className="text-muted-foreground font-sans leading-relaxed text-lg text-center">
                {t(language, "about.makerText")}
              </p>
            </div>
          </ScrollSection>
        </div>
      </section>
    </div>
  );
};

export default About;
