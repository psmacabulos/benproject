import { motion, type Variants } from "framer-motion";
import { Trees, Warehouse, HardHat, Leaf, Grid3x3, Layers } from "lucide-react";

const services = [
  {
    title: "Landscaping",
    description: "Complete garden transformations — we design and build functional, beautiful outdoor spaces tailored to your Melbourne home.",
    icon: Trees,
    stat: "Full design & build",
  },
  {
    title: "Pergola",
    description: "Custom pergola design and construction to extend your living space outdoors. Built to last in Melbourne's climate.",
    icon: Warehouse,
    stat: "Alfresco & entertaining",
  },
  {
    title: "Concreting",
    description: "Professional concreting for driveways, paths, patios and more. Clean finishes, durable results, reliable workmanship.",
    icon: HardHat,
    stat: "Driveways, paths & patios",
  },
  {
    title: "Maintenance & Care",
    description: "Ongoing garden upkeep to keep your outdoor spaces looking their best year-round — weeding, planting, and seasonal care.",
    icon: Leaf,
    stat: "Year-round programs",
  },
  {
    title: "Decking",
    description: "Beautiful timber and composite deck installations that transform your entertaining area into a space you'll love.",
    icon: Grid3x3,
    stat: "Timber & composite",
  },
  {
    title: "Wall Cladding",
    description: "Enhance your home's look with professional wall cladding. Modern materials, expert installation, lasting quality.",
    icon: Layers,
    stat: "Feature walls & facades",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden" style={{ background: "linear-gradient(160deg, hsl(140,30%,96%) 0%, hsl(45,30%,97%) 50%, hsl(100,25%,95%) 100%)" }}>
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.06]" style={{ background: "hsl(140,40%,30%)", transform: "translate(30%, -30%)" }} />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-[0.05]" style={{ background: "hsl(100,50%,45%)", transform: "translate(-30%, 30%)" }} />

      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-bold tracking-[0.2em] text-primary uppercase mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5">
              What We Do
            </span>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-5 leading-tight">
              Six services.<br />
              <span className="text-primary">One reliable team.</span>
            </h3>
            <p className="text-base text-muted-foreground leading-relaxed">
              Specialised trades delivered with honest pricing and quality workmanship across Melbourne.
            </p>
          </motion.div>
        </div>

        {/* Service cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-1.5 border border-white"
                style={{ borderTop: "3px solid transparent", backgroundClip: "padding-box" }}
              >
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] transition-all duration-500" style={{ backgroundPosition: "100%" }} />

                <div className="p-7">
                  {/* Icon */}
                  <div className="mb-5 flex items-start justify-between">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ background: "hsl(140,40%,30%,0.1)" }}>
                      <Icon className="w-7 h-7 text-primary transition-colors duration-300 group-hover:text-primary" strokeWidth={1.75} />
                    </div>
                    <span className="text-[10px] font-semibold tracking-widest text-muted-foreground/60 uppercase text-right leading-tight max-w-[100px]">
                      {service.stat}
                    </span>
                  </div>

                  {/* Text */}
                  <h4 className="text-lg font-bold text-foreground mb-2 font-serif leading-snug group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>

                  {/* Bottom CTA hint */}
                  <div className="mt-5 flex items-center gap-1.5 text-primary text-xs font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Get a quote</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-muted-foreground text-sm mb-4">Not sure which service you need?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/25"
          >
            Talk to Ben — it's free
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
