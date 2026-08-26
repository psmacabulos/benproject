import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const slides = [
  { src: "/images/works/lawn-renovation.jpg",    alt: "Lawn renovation with timber steps and artificial turf" },
  { src: "/images/works/landscape-1.jpg",         alt: "Full front yard landscaping with paving and fencing" },
  { src: "/images/works/suspended-deck.jpg",      alt: "Suspended timber deck with balustrade" },
  { src: "/images/works/landscape-3-night.jpg",   alt: "Feature lighting and decorative wall panels at night" },
  { src: "/images/works/pergola-2.jpg",           alt: "Glass pergola and alfresco area" },
  { src: "/images/works/vinyl-floor.jpg",         alt: "Interior vinyl flooring installation" },
];

const INTERVAL = 5000;

export function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Slideshow backgrounds — every slide is mounted once up front; switching
          slides only ever toggles opacity/scale on already-loaded <img>
          elements, so no image is re-requested after the initial page load. */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, i) => (
          <motion.img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            initial={false}
            animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 1.08 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        ))}
      </div>

      {/* Overlays — left-side text shield, right side shows photo */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
      {/* Subtle top darkening for header legibility */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-transparent to-black/25" />

      {/* Content */}
      <div className="container relative z-20 mx-auto px-4 md:px-6 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-foreground mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium tracking-wide">Trusted Melbourne Local Tradie</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-serif">
              Honest work. <br />
              <span className="text-accent">Beautiful</span> outdoor spaces.
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light leading-relaxed">
              Landscaping, pergola, concreting, decking, wall cladding and garden maintenance — quality workmanship delivered honestly across Melbourne.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105"
                asChild
              >
                <a href="tel:0448095523">
                  <Phone className="mr-2 h-5 w-5" />
                  Call 0448 095 523
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-md rounded-full transition-all duration-300"
                asChild
              >
                <a href="#contact">Get a Free Quote</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 rounded-full ${
              i === current
                ? "w-6 h-2 bg-white"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
