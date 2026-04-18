import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { t } from "@/lib/i18n";

const Navigation = () => {
  const [open, setOpen] = useState(false);
  const { language } = useLanguage();
  const location = useLocation();

  if (!language) return null;

  const links = [
    { to: "/", label: t(language, "nav.home") },
    { to: "/archive", label: t(language, "nav.archive") },
    { to: "/shop", label: t(language, "nav.shop") },
    { to: "/about", label: t(language, "nav.about") },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed top-6 left-6 z-50 p-2 rounded-md bg-background/80 backdrop-blur-sm border border-border hover:bg-secondary transition-colors"
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6 text-foreground" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-md hover:bg-secondary transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-foreground" />
            </button>

            <nav className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`text-3xl md:text-5xl font-serif tracking-wide transition-colors hover:text-accent ${
                      location.pathname === link.to ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
