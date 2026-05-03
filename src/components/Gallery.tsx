import { motion } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

const photos = [
  { src: "/images/works/landscape-1.jpg",       label: "Landscaping",       caption: "Front yard — paving, turf and fencing" },
  { src: "/images/works/pergola-2.jpg",          label: "Pergola",           caption: "Glass pergola and alfresco overview" },
  { src: "/images/works/landscape-2.jpg",        label: "Decking",           caption: "Composite decking and artificial lawn" },
  { src: "/images/works/landscape-3-night.jpg",  label: "Feature Lighting",  caption: "Decorative wall panels — night view" },
  { src: "/images/works/pergola-1.jpg",          label: "Concreting",        caption: "Steel frame detail and drainage channel" },
  { src: "/images/works/landscape-4-night.jpg",  label: "Landscaping",       caption: "Full backyard transformation at night" },
];

// CSS grid placement for each photo
const gridStyles: React.CSSProperties[] = [
  { gridColumn: "1 / 3", gridRow: "1 / 3" },  // big feature — landscape-1
  { gridColumn: "3",     gridRow: "1" },        // pergola-2
  { gridColumn: "3",     gridRow: "2" },        // landscape-2
  { gridColumn: "1",     gridRow: "3 / 5" },   // tall night shot — landscape-3-night
  { gridColumn: "2 / 4", gridRow: "3" },        // pergola-1
  { gridColumn: "2 / 4", gridRow: "4" },        // landscape-4-night
];

function Lightbox({ src, caption, onClose }: { src: string; caption: string; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        className="absolute top-5 right-5 text-white bg-white/10 hover:bg-white/20 rounded-full p-2.5 transition-colors backdrop-blur-sm"
        onClick={onClose}
      >
        <X className="w-5 h-5" />
      </button>
      <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
        <motion.img
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          src={src}
          alt={caption}
          className="w-full max-h-[82vh] object-contain rounded-xl shadow-2xl"
        />
        <p className="text-white/50 text-center text-sm mt-4 tracking-wide">{caption}</p>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  return (
    <section id="gallery" className="py-24 relative" style={{ background: "#0f1014" }}>
      {lightbox && (
        <Lightbox src={lightbox.src} caption={lightbox.caption} onClose={() => setLightbox(null)} />
      )}

      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase mb-4 px-4 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/10">
            Our Work
          </span>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
            Real projects.<br />
            <span className="text-primary/80">Real results.</span>
          </h3>
        </motion.div>

        {/* Editorial grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="w-full"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(4, 240px)",
            gap: "10px",
          }}
        >
          {photos.map((photo, i) => (
            <div
              key={i}
              style={gridStyles[i]}
              className="relative overflow-hidden cursor-pointer group"
              onClick={() => setLightbox({ src: photo.src, caption: photo.caption })}
            >
              {/* Photo */}
              <img
                src={photo.src}
                alt={photo.caption}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.07]"
              />

              {/* Default gradient (bottom fade) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-400" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Label — always visible at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                <span className="inline-block text-[10px] font-bold tracking-[0.18em] uppercase text-white/60 bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10 mb-1.5">
                  {photo.label}
                </span>
                <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75 leading-snug">
                  {photo.caption}
                </p>
              </div>

              {/* Zoom icon on hover */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/15 backdrop-blur-sm rounded-full p-2 border border-white/20">
                  <ZoomIn className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Subtle border glow on hover */}
              <div className="absolute inset-0 ring-0 group-hover:ring-2 group-hover:ring-primary/40 transition-all duration-400 pointer-events-none" />
            </div>
          ))}
        </motion.div>

        {/* Drop shadow beneath grid */}
        <div className="w-full h-12 -mt-4 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, #0f1014)" }} />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-10"
        >
          <p className="text-white/40 text-sm mb-5 tracking-wide">Want your yard looking like this?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-sm font-bold px-9 py-3.5 rounded-full transition-all duration-300 hover:scale-105 shadow-xl shadow-primary/30"
          >
            Get a Free Quote
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
