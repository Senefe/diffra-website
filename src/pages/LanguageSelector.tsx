import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Language, t } from "@/lib/i18n";

const LanguageSelector = () => {
  const { setLanguage } = useLanguage();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMC41IiBmaWxsPSIjOGI3MzU1Ii8+PC9zdmc+')]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative text-center px-8"
      >
        {/* Logo placeholder */}
        <div className="w-20 h-20 mx-auto mb-8 rounded-full border-2 border-accent flex items-center justify-center">
          <span className="font-serif text-2xl text-accent">A</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-3">
          {t("de", "language.title")}
        </h1>
        <p className="text-muted-foreground text-lg mb-12 font-sans">
          {t("de", "language.subtitle")} / {t("en", "language.subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {(["de", "en"] as Language[]).map((lang) => (
            <motion.button
              key={lang}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSelect(lang)}
              className="px-12 py-4 rounded-md border-2 border-primary text-primary font-serif text-xl tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              {t("de", `language.${lang}`)}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LanguageSelector;
