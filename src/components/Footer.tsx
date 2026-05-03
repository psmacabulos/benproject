import { Phone, MapPin } from "lucide-react";
import { SiFacebook } from "react-icons/si";
import { Logo } from "@/components/Logo";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Gallery",  href: "#gallery" },
  { label: "About",    href: "#about" },
  { label: "Contact",  href: "#contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#0f1114" }}>
      {/* Main row */}
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">

          {/* Left — logo + tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Logo inverted />
            <p className="text-white/40 text-xs leading-relaxed text-center md:text-left max-w-[220px]">
              Quality home improvements across Melbourne & surrounding suburbs.
            </p>
          </div>

          {/* Centre — nav links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-white/50 hover:text-white transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Right — contact + social */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <a
              href="tel:0448095523"
              className="flex items-center gap-2 text-white hover:text-[#6B9E3A] transition-colors duration-200 group"
            >
              <Phone className="w-3.5 h-3.5 text-[#6B9E3A]" />
              <span className="text-sm font-semibold tracking-tight">0448 095 523</span>
            </a>

            <div className="flex items-center gap-2 text-white/40">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="text-xs">Melbourne & Surrounding Suburbs</span>
            </div>

            <a
              href="https://www.facebook.com/BenProjectHomeImprovements"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/40 hover:text-[#1877F2] transition-colors duration-200"
            >
              <SiFacebook className="w-3.5 h-3.5" />
              <span className="text-xs">Ben Project Home Improvements</span>
            </a>
          </div>

        </div>
      </div>

      {/* Copyright strip */}
      <div className="border-t border-white/[0.07]">
        <div className="container mx-auto px-4 md:px-6 py-3 flex flex-col sm:flex-row justify-between items-center gap-1">
          <p className="text-[11px] text-white/25">
            &copy; {year}{" "}
            <span style={{ color: "#2B3080" }} className="opacity-60">BEN PROJECT</span>{" "}
            <span style={{ color: "#6B9E3A" }} className="opacity-60">Home Improvements</span>
            {" "}· All rights reserved.
          </p>
          <p className="text-[11px] text-white/20">Melbourne, VIC</p>
        </div>
      </div>
    </footer>
  );
}
