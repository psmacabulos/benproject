import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/98 backdrop-blur-md shadow-sm py-3"
          : "bg-white/90 backdrop-blur-sm py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <a href="#" className="z-50">
            <Logo />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <motion.div
              className="relative"
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
            >
              {/* Subtle glow ring */}
              <motion.span
                className="absolute inset-0 rounded-full bg-primary/25"
                animate={{ scale: [1, 1.18], opacity: [0.5, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 4, ease: "easeOut" }}
              />
              <Button
                size="sm"
                className="relative bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-5 font-bold shadow-md shadow-primary/20"
                asChild
              >
                <a href="tel:0448095523">
                  <Phone className="w-4 h-4 mr-2" />
                  0448 095 523
                </a>
              </Button>
            </motion.div>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="text-foreground w-6 h-6" />
            ) : (
              <Menu className="text-foreground w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-border py-4 px-4 md:hidden flex flex-col gap-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-base font-semibold text-foreground py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <Button
            className="w-full mt-2 h-12 text-base rounded-xl font-bold bg-primary hover:bg-primary/90 text-primary-foreground"
            asChild
          >
            <a href="tel:0448095523">
              <Phone className="w-5 h-5 mr-2" />
              Call 0448 095 523
            </a>
          </Button>
        </motion.div>
      )}
    </header>
  );
}
