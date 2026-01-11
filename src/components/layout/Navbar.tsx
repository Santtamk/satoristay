import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CONTENT } from "@/constants/content";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/70 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a 
          href="#" 
          className={cn(
            "text-2xl font-bold tracking-tight font-sans transition-all",
            scrolled 
              ? "text-foreground" 
              : "text-foreground drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
          )}
        >
          {CONTENT.nav.logo}
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {CONTENT.nav.links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "font-medium text-sm transition-all",
                scrolled
                  ? "text-foreground/80 hover:text-primary"
                  : "text-foreground/90 hover:text-primary drop-shadow-[0_1px_3px_rgba(0,0,0,0.3)]"
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity text-sm shadow-md">
            {CONTENT.nav.cta}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden transition-all",
            scrolled 
              ? "text-foreground" 
              : "text-foreground drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]"
          )}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-lg p-6 md:hidden flex flex-col space-y-4"
          >
            {CONTENT.nav.links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-foreground/90 font-medium text-lg border-b border-border pb-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-primary text-primary-foreground w-full py-3 rounded-xl font-bold mt-4">
              {CONTENT.nav.cta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
