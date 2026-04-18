import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";
import Navigation from "@/components/Navigation";
import ScrollSection from "@/components/ScrollSection";
import LanguageSelector from "@/pages/LanguageSelector";
import { motion } from "framer-motion";

const shopItems = [
  { id: 1, nameDe: "Keramik-Becher", nameEn: "Ceramic Mug", price: "€ 45" },
  { id: 2, nameDe: "Handgemachte Seife", nameEn: "Handmade Soap", price: "€ 18" },
  { id: 3, nameDe: "Leinen-Tischset", nameEn: "Linen Placemat", price: "€ 32" },
  { id: 4, nameDe: "Tonuntersetzer Set", nameEn: "Clay Coaster Set", price: "€ 28" },
  { id: 5, nameDe: "Räucherstäbchenhalter", nameEn: "Incense Holder", price: "€ 35" },
  { id: 6, nameDe: "Teekanne", nameEn: "Teapot", price: "€ 78" },
];

const Shop = () => {
  const { language } = useLanguage();

  if (!language) return <LanguageSelector />;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-28 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-3">
            {t(language, "shop.title")}
          </h1>
          <p className="text-muted-foreground font-sans text-lg">
            {t(language, "shop.subtitle")}
          </p>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {shopItems.map((item, i) => (
            <ScrollSection key={item.id} delay={i * 0.1}>
              <div className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="aspect-square bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground font-sans text-sm">Product Image</span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-foreground mb-1">
                    {language === "de" ? item.nameDe : item.nameEn}
                  </h3>
                  <p className="text-accent font-serif text-lg mb-4">{item.price}</p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-md font-sans text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors"
                  >
                    {t(language, "shop.orderNow")}
                  </motion.button>
                </div>
              </div>
            </ScrollSection>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;
