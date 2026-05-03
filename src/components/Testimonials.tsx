import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const testimonials = [
  {
    name: "Sarah M.",
    suburb: "Camberwell",
    text: "Ben completely transformed our disaster of a backyard in just two days. He was on time, incredibly polite, and his attention to detail was fantastic. Can't recommend him highly enough!",
  },
  {
    name: "David & Emma",
    suburb: "Ringwood",
    text: "Finding a reliable tradie can be a nightmare, but Ben was a breath of fresh air. He brought our dead lawn back to life and now maintains our hedges. A genuinely good bloke who does great work.",
  },
  {
    name: "Michael T.",
    suburb: "St Kilda",
    text: "Quoted fairly, showed up when he said he would, and the clean-up job he did was immaculate. It's rare to find someone who takes this much pride in their work. 5 stars.",
  },
];

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
};

export function Testimonials() {
  const [[current, direction], setCurrent] = useState([0, 0]);
  const [paused, setPaused] = useState(false);

  const navigate = useCallback((newDir: number) => {
    setCurrent(([prev]) => {
      const next = (prev + newDir + testimonials.length) % testimonials.length;
      return [next, newDir];
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => navigate(1), 5500);
    return () => clearInterval(timer);
  }, [paused, navigate]);

  return (
    <section
      className="relative py-32 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-bleed background photo */}
      <div className="absolute inset-0">
        <img
          src="/images/works/landscape-4-night.jpg"
          alt="Project background"
          className="w-full h-full object-cover object-center"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,20,10,0.88) 0%, rgba(20,40,20,0.80) 100%)" }} />
        {/* Subtle vignette */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)" }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full border border-white/20 text-white/70 bg-white/5 mb-5">
            Testimonials
          </span>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            Word on the street
          </h3>
        </motion.div>

        {/* Slider */}
        <div className="max-w-3xl mx-auto relative">

          {/* Prev arrow — floated left outside the card */}
          <button
            onClick={() => navigate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-11 h-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next arrow — floated right outside the card */}
          <button
            onClick={() => navigate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-11 h-11 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-200 hover:scale-110 z-10"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="overflow-hidden">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.42, ease: "easeInOut" }}
                  className="bg-white/8 backdrop-blur-md border border-white/15 rounded-3xl px-10 py-10 shadow-2xl"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                >
                  {/* Large quote icon */}
                  <Quote className="w-10 h-10 text-primary/70 mb-5" fill="currentColor" strokeWidth={0} />

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="text-white/90 text-xl md:text-2xl leading-relaxed font-light mb-8 italic">
                    "{testimonials[current].text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {testimonials[current].name[0]}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-base leading-tight">{testimonials[current].name}</p>
                      <p className="text-white/50 text-sm">{testimonials[current].suburb}, Melbourne</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent([i, i > current ? 1 : -1])}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-7 h-2.5 bg-primary"
                    : "w-2.5 h-2.5 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
