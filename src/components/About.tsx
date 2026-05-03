import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import benImg from "@/assets/images/ben.png";

export function About() {
  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] md:aspect-square lg:aspect-[3/4] shadow-2xl">
              <img 
                src={benImg} 
                alt="Ben from Ben HomeImprovements" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary rounded-full blur-3xl opacity-20 -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent rounded-full blur-3xl opacity-20 -z-10" />
          </motion.div>

          <motion.div 
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">About Ben</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Your local, reliable Melbourne tradie</h3>
            
            <div className="space-y-6 text-lg text-muted-foreground mb-10">
              <p>
                G'day! I'm Ben. I started Ben HomeImprovements with a simple goal: to provide honest, high-quality, and reliable service to homeowners across Melbourne.
              </p>
              <p>
                There's nothing more frustrating than a tradie who doesn't show up or leaves a mess behind. I pride myself on doing exactly what I say I'll do, arriving on time, and treating your property with the same respect I treat my own.
              </p>
              <p>
                Whether it's taming an overgrown garden, breathing life back into a tired lawn, or tackling those jobs around the house you just haven't had time for — I'm here to help make your home a place you love.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Fully Insured",
                "Free, No-Obligation Quotes",
                "Melbourne-Wide Service",
                "No Job Too Big or Small"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary w-6 h-6 flex-shrink-0" />
                  <span className="font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
