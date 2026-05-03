interface LogoProps {
  className?: string;
  inverted?: boolean;
}

export function Logo({ className = "", inverted = false }: LogoProps) {
  const houseColor = inverted ? "#ffffff" : "#2B3080";
  const windowColor = inverted ? "#1a2a4a" : "white";
  const greenColor = "#6B9E3A";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="64" height="56" viewBox="0 0 64 56" fill="none" xmlns="http://www.w3.org/2000/svg">

        {/* ── Roof outer shape (triangle with overhang) ── */}
        <path d="M32 3L58 24H6L32 3Z" fill={houseColor} />
        {/* Roof inner highlight line (overhang effect) */}
        <path d="M32 8L54 24H10L32 8Z" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

        {/* ── House body ── */}
        <rect x="10" y="24" width="44" height="20" rx="0.5" fill={houseColor} />

        {/* ── 4-pane window ── */}
        <rect x="23" y="27" width="18" height="13" rx="1" fill={windowColor} />
        {/* vertical divider */}
        <rect x="31.5" y="27" width="1.5" height="13" fill={houseColor} />
        {/* horizontal divider */}
        <rect x="23" y="33" width="18" height="1.5" fill={houseColor} />

        {/* ── Left leaf cluster ── */}
        {/* bottom-left leaf (pointing down-left) */}
        <path d="M8 36 C4 30 -2 30 0 36 C2 41 8 39 8 36Z" fill={greenColor} />
        {/* middle-left leaf */}
        <path d="M6 29 C2 23 -3 25 0 30 C2 34 7 31 6 29Z" fill={greenColor} />
        {/* top-left small leaf */}
        <path d="M9 24 C6 19 2 21 4 25 C6 28 10 26 9 24Z" fill={greenColor} />
        {/* leaf veins */}
        <path d="M4 36 C5 33 7 35 8 36" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
        <path d="M3 29 C4 26 6 28 6 29" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>

        {/* ── Right leaf cluster (mirrored) ── */}
        <path d="M56 36 C60 30 66 30 64 36 C62 41 56 39 56 36Z" fill={greenColor} />
        <path d="M58 29 C62 23 67 25 64 30 C62 34 57 31 58 29Z" fill={greenColor} />
        <path d="M55 24 C58 19 62 21 60 25 C58 28 54 26 55 24Z" fill={greenColor} />
        <path d="M60 36 C59 33 57 35 56 36" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
        <path d="M61 29 C60 26 58 28 58 29" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>

        {/* ── Wave lines ── */}
        {/* Wave 1 (top) */}
        <path
          d="M1 42 C9 38 16 46 24 42 C32 38 40 46 48 42 C54 38 60 42 63 40"
          stroke={greenColor}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Wave 2 (middle) */}
        <path
          d="M1 47 C9 43 16 51 24 47 C32 43 40 51 48 47 C54 43 60 47 63 45"
          stroke={greenColor}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* Wave 3 (bottom) */}
        <path
          d="M4 52 C11 48 18 56 26 52 C34 48 42 56 50 52 C55 49 60 52 63 50"
          stroke={greenColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-black tracking-wider text-xl uppercase"
          style={{ color: inverted ? "#ffffff" : "#2B3080", letterSpacing: "0.1em" }}
        >
          BEN PROJECT
        </span>
        <span
          className="text-[10px] font-semibold tracking-widest uppercase mt-0.5"
          style={{ color: "#6B9E3A", letterSpacing: "0.18em" }}
        >
          Home Improvements
        </span>
      </div>
    </div>
  );
}
