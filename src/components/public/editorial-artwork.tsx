/**
 * Original multi-layer architectural & academic CSS/SVG placeholder visuals
 * created exclusively for AI Campus OS (IET, University of Calicut prototype).
 * Zero external media, zero copyrighted photos, zero official university logos.
 */

export function CampusQuadHeroArt() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[#180B0D]"
    >
      {/* Ambient dusk glow */}
      <div className="ed-glow-drift pointer-events-none absolute -top-24 right-[10%] h-[520px] w-[520px] rounded-full bg-[#8C1515]/55 blur-[120px]" />
      <div className="ed-glow-drift pointer-events-none absolute bottom-[-80px] left-[4%] h-[420px] w-[420px] rounded-full bg-[#B8862E]/25 blur-[110px]" />

      <svg
        viewBox="0 0 1600 920"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ed-slow-zoom h-full w-full"
      >
        <defs>
          <linearGradient id="quadSky" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#12090B" />
            <stop offset="38%" stopColor="#2B1216" />
            <stop offset="72%" stopColor="#5C191C" />
            <stop offset="100%" stopColor="#8C3A2B" />
          </linearGradient>
          <linearGradient id="horizonMist" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E0B45B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#14080A" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="pillarLight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B1A1D" />
            <stop offset="50%" stopColor="#6D2E2E" />
            <stop offset="100%" stopColor="#230E10" />
          </linearGradient>
          <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D0B0D" />
            <stop offset="100%" stopColor="#3D1719" />
          </linearGradient>
          <radialGradient id="sunHalo" cx="72%" cy="56%" r="36%">
            <stop offset="0%" stopColor="#F5D793" stopOpacity="0.48" />
            <stop offset="45%" stopColor="#C9733A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#180B0D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Atmospheric sky */}
        <rect width="1600" height="920" fill="url(#quadSky)" />
        <rect width="1600" height="920" fill="url(#sunHalo)" />

        {/* Subtle geometric constellation / sky grid lines */}
        <g stroke="#F5D793" strokeOpacity="0.06" strokeWidth="1">
          <line x1="0" y1="200" x2="1600" y2="200" />
          <line x1="0" y1="360" x2="1600" y2="360" />
          <circle cx="1152" cy="512" r="240" />
          <circle cx="1152" cy="512" r="380" />
        </g>

        {/* Distant Kerala-inspired layered hills */}
        <path
          d="M0 610 Q280 515 560 570 T1120 545 T1600 585 V920 H0 Z"
          fill="#260E11"
          fillOpacity="0.65"
        />
        <path
          d="M0 650 Q360 585 720 625 T1420 595 L1600 610 V920 H0 Z"
          fill="#1B0A0C"
          fillOpacity="0.88"
        />

        {/* Monumental central engineering academic hall silhouette */}
        <g transform="translate(760, 260)">
          {/* Central tower spire */}
          <rect x="260" y="0" width="96" height="390" fill="#1F0B0D" />
          <polygon points="244,0 308,-68 372,0" fill="#2A0F12" stroke="#E0B45B" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="308" cy="58" r="18" fill="none" stroke="#E0B45B" strokeOpacity="0.6" strokeWidth="2" />
          <rect x="282" y="102" width="52" height="104" rx="26" fill="#F5D793" fillOpacity="0.16" />

          {/* Left & right sloped wings */}
          <polygon points="-20,175 260,115 260,205 -20,235" fill="url(#roofGrad)" />
          <polygon points="356,115 680,175 680,235 356,205" fill="url(#roofGrad)" />
          <rect x="0" y="205" width="660" height="225" fill="#1A0A0C" />

          {/* Illuminated arched colonnade bays */}
          {[28, 108, 188, 396, 476, 556].map((x) => (
            <g key={x}>
              <path
                d={`M ${x} 430 V 290 A 26 26 0 0 1 ${x + 52} 290 V 430`}
                fill="#E0B45B"
                fillOpacity="0.14"
                stroke="#E0B45B"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <rect x={x + 12} y="294" width="28" height="44" rx="14" fill="#F7DCA0" fillOpacity="0.22" />
            </g>
          ))}
          {/* Main grand archway */}
          <path
            d="M276 430 V298 A32 32 0 0 1 340 298 V430"
            fill="#F7DCA0"
            fillOpacity="0.24"
            stroke="#E0B45B"
            strokeOpacity="0.55"
            strokeWidth="1.8"
          />
          <rect x="-16" y="424" width="692" height="10" fill="#2A0F12" />
        </g>

        {/* Left foreground colonnade perspective */}
        <g>
          <polygon points="0,120 340,260 340,680 0,760" fill="#140709" fillOpacity="0.92" />
          {[42, 138, 224, 294].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y={170 + idx * 36}
              width={26 - idx * 3}
              height={540 - idx * 72}
              fill="url(#pillarLight)"
              fillOpacity="0.88"
            />
          ))}
        </g>

        {/* Reflective academic courtyard foreground */}
        <path d="M0 690 H1600 V920 H0 Z" fill="url(#horizonMist)" />
        <g stroke="#E0B45B" strokeOpacity="0.16" strokeWidth="1.5">
          <line x1="800" y1="690" x2="260" y2="920" />
          <line x1="800" y1="690" x2="1340" y2="920" />
          <line x1="800" y1="690" x2="540" y2="920" />
          <line x1="800" y1="690" x2="1060" y2="920" />
        </g>
        {/* Subtle water/walkway reflection lines */}
        <rect x="640" y="715" width="420" height="3" rx="1.5" fill="#F5D793" fillOpacity="0.22" />
        <rect x="680" y="742" width="340" height="2" rx="1" fill="#F5D793" fillOpacity="0.16" />
        <rect x="720" y="772" width="260" height="2" rx="1" fill="#F5D793" fillOpacity="0.11" />
      </svg>
    </div>
  );
}

export function DiscoverVisualArt({ variant }: { variant: "about" | "dept" | "faculty" }) {
  const palette =
    variant === "about"
      ? { bg: "#2B1114", accent: "#E0B45B", mid: "#7A1818" }
      : variant === "dept"
        ? { bg: "#1B1615", accent: "#D69E3B", mid: "#8C1515" }
        : { bg: "#261419", accent: "#E2BA6B", mid: "#63161E" };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    >
      <rect width="600" height="360" fill={palette.bg} />
      <circle cx="470" cy="80" r="160" fill={palette.mid} fillOpacity="0.45" />
      <circle cx="110" cy="300" r="130" fill={palette.accent} fillOpacity="0.12" />

      {variant === "about" ? (
        <g stroke={palette.accent} strokeOpacity="0.5">
          {[80, 165, 250, 335, 420].map((x) => (
            <path key={x} d={`M${x} 360 V180 A30 30 0 0 1 ${x + 60} 180 V360`} fill={palette.mid} fillOpacity="0.24" strokeWidth="1.5" />
          ))}
          <line x1="40" y1="115" x2="560" y2="115" strokeWidth="2" />
          <polygon points="40,115 300,48 560,115" fill={palette.mid} fillOpacity="0.32" strokeWidth="1.5" />
        </g>
      ) : null}

      {variant === "dept" ? (
        <g>
          {/* Abstract power grid & engineering blueprint waves */}
          <path d="M0 210 Q120 110 240 205 T480 185 T600 140" stroke={palette.accent} strokeWidth="2.5" strokeOpacity="0.7" />
          <path d="M0 250 Q150 180 300 245 T600 195" stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.28" />
          {[120, 260, 400, 500].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="60" x2={x} y2="300" stroke="#FFFFFF" strokeOpacity="0.08" strokeDasharray="4 6" />
              <circle cx={x} cy={180 - (i % 2) * 35} r="8" fill={palette.accent} />
              <circle cx={x} cy={180 - (i % 2) * 35} r="20" stroke={palette.accent} strokeOpacity="0.4" />
            </g>
          ))}
        </g>
      ) : null}

      {variant === "faculty" ? (
        <g>
          {/* Abstract lecture amphitheatre & mentorship rings */}
          {[90, 145, 200, 255].map((r, i) => (
            <ellipse key={r} cx="300" cy="310" rx={r * 1.35} ry={r * 0.45} stroke={palette.accent} strokeOpacity={0.55 - i * 0.1} strokeWidth="1.5" />
          ))}
          {[190, 260, 340, 410].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={150 + (i % 2) * 20} r="18" fill="#FFFFFF" fillOpacity="0.16" stroke={palette.accent} strokeOpacity="0.6" />
              <path d={`M${x - 24} 225 A24 24 0 0 1 ${x + 24} 225`} fill="#FFFFFF" fillOpacity="0.12" />
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  );
}

export function ResearchInnovationArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 680 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <rect width="680" height="460" fill="#180D0F" />
      <defs>
        <radialGradient id="resGlow" cx="62%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#8C1515" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#180D0F" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="680" height="460" fill="url(#resGlow)" />
      {/* Precision drafting grid */}
      <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 60} y1="0" x2={i * 60} y2="460" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 60} x2="680" y2={i * 60} />
        ))}
      </g>
      {/* Orbital nodes representing interdisciplinary research */}
      <ellipse cx="360" cy="230" rx="220" ry="96" transform="rotate(-14 360 230)" stroke="#E0B45B" strokeOpacity="0.45" strokeWidth="1.5" />
      <ellipse cx="360" cy="230" rx="185" ry="118" transform="rotate(22 360 230)" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.2" />
      <circle cx="360" cy="230" r="54" fill="#8C1515" fillOpacity="0.45" stroke="#E0B45B" strokeWidth="2" />
      <circle cx="360" cy="230" r="14" fill="#E0B45B" />
      {/* Sine & control waveforms */}
      <path d="M50 320 C140 210 230 410 340 250 S520 120 630 220" stroke="#E0B45B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50 350 C150 280 260 390 360 280 S540 200 630 290" stroke="#D44D4D" strokeWidth="2" strokeDasharray="6 6" />
      {/* Floating indicator dots */}
      {[
        [176, 178],
        [520, 146],
        [242, 318],
        [498, 294],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="#FAF9F6" stroke="#8C1515" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function CampusLifeArt({ variant }: { variant: "clubs" | "workshops" | "community" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
    >
      <rect width="560" height="340" fill={variant === "clubs" ? "#2C1013" : variant === "workshops" ? "#1E1916" : "#3A1416"} />
      <circle cx="440" cy="70" r="145" fill="#E0B45B" fillOpacity="0.16" />
      {variant === "clubs" ? (
        <g stroke="#E0B45B" strokeOpacity="0.65" strokeWidth="2">
          <polygon points="150,240 280,90 410,240" fill="#8C1515" fillOpacity="0.32" />
          <circle cx="280" cy="180" r="56" stroke="#FFFFFF" strokeOpacity="0.4" />
          <circle cx="280" cy="180" r="12" fill="#E0B45B" />
        </g>
      ) : variant === "workshops" ? (
        <g>
          <rect x="90" y="75" width="380" height="190" rx="10" fill="#2A221E" stroke="#E0B45B" strokeOpacity="0.4" />
          <rect x="122" y="108" width="150" height="10" rx="5" fill="#E0B45B" fillOpacity="0.6" />
          <rect x="122" y="132" width="220" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.3" />
          <rect x="122" y="150" width="180" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.2" />
          <path d="M122 225 L195 190 L268 210 L350 165 L435 195" stroke="#D44D4D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          {[140, 220, 300, 380].map((x, idx) => (
            <path key={x} d={`M${x} 270 L${x + 28} ${120 + idx * 14} L${x + 56} 270`} fill="#E0B45B" fillOpacity={0.18 + idx * 0.06} />
          ))}
          <line x1="70" y1="270" x2="490" y2="270" stroke="#E0B45B" strokeOpacity="0.55" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}

export function LibraryVisualArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <rect width="640" height="460" fill="#1F1210" />
      <defs>
        <radialGradient id="libLamp" cx="50%" cy="22%" r="60%">
          <stop offset="0%" stopColor="#E0B45B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1F1210" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="460" fill="url(#libLamp)" />
      {/* Editorial architectural bookshelves */}
      {[70, 195, 320, 445].map((x, col) => (
        <g key={x}>
          <rect x={x} y="60" width="98" height="340" rx="4" fill="#2A1715" stroke="#E0B45B" strokeOpacity="0.22" />
          {[120, 190, 260, 330].map((y, row) => (
            <g key={y}>
              <line x1={x} y1={y} x2={x + 98} y2={y} stroke="#E0B45B" strokeOpacity="0.35" strokeWidth="2" />
              {[10, 26, 42, 60, 74].map((bx, i) => (
                <rect
                  key={bx}
                  x={x + bx}
                  y={y - (28 + ((col + row + i) % 3) * 8)}
                  width="11"
                  height={28 + ((col + row + i) % 3) * 8}
                  rx="1.5"
                  fill={(col + row + i) % 3 === 0 ? "#8C1515" : (col + row + i) % 3 === 1 ? "#C99A3E" : "#E6DDD2"}
                  fillOpacity="0.72"
                />
              ))}
            </g>
          ))}
        </g>
      ))}
      {/* Open folio silhouette */}
      <path d="M210 385 Q265 362 320 385 Q375 362 430 385 V422 Q375 400 320 422 Q265 400 210 422 Z" fill="#FAF9F6" fillOpacity="0.92" />
      <line x1="320" y1="385" x2="320" y2="422" stroke="#8C1515" strokeWidth="2" />
    </svg>
  );
}

export function VirtualLabVisualArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
    >
      <rect width="640" height="460" fill="#161412" />
      {/* Precision circuit frame */}
      <rect x="64" y="64" width="512" height="332" rx="14" fill="#1F1A17" stroke="#E0B45B" strokeOpacity="0.35" strokeWidth="1.5" />
      <g stroke="#FFFFFF" strokeOpacity="0.06">
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`gx-${i}`} x1={64 + i * 64} y1="64" x2={64 + i * 64} y2="396" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`gy-${i}`} x1="64" y1={64 + i * 55} x2="576" y2={64 + i * 55} />
        ))}
      </g>
      {/* Live Ohm's Law schematic styling */}
      <path d="M135 285 V150 H260 M335 150 H485 V195 M485 260 V295 H135" stroke="#E0B45B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="135" cy="220" r="30" fill="#8C1515" stroke="#FAF9F6" strokeWidth="2" />
      <text x="135" y="226" textAnchor="middle" fill="#FAF9F6" fontSize="18" fontWeight="700">V</text>
      <circle cx="298" cy="150" r="32" fill="#2A1F1C" stroke="#E0B45B" strokeWidth="2.5" />
      <text x="298" y="156" textAnchor="middle" fill="#E0B45B" fontSize="17" fontWeight="700">A</text>
      <path d="M485 195 L469 207 L501 220 L469 233 L501 246 L485 260" stroke="#FAF9F6" strokeWidth="3.5" strokeLinejoin="round" />
      {/* V-I line preview footer */}
      <text x="320" y="352" textAnchor="middle" fill="#E0B45B" fontFamily="monospace" fontSize="18" fontWeight="700">
        I = V / R  ·  P = V × I
      </text>
    </svg>
  );
}

export function EventEditorialThumb({ category }: { category: string }) {
  const bg =
    category === "event"
      ? "#3B1014"
      : category === "workshop"
        ? "#211B16"
        : category === "notice"
          ? "#5E1414"
          : "#1E1918";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
    >
      <rect width="480" height="240" fill={bg} />
      <circle cx="400" cy="40" r="110" fill="#E0B45B" fillOpacity="0.16" />
      <path d="M0 190 Q120 120 260 175 T480 125 V240 H0 Z" fill="#8C1515" fillOpacity="0.35" />
      <line x1="36" y1="54" x2="120" y2="54" stroke="#E0B45B" strokeWidth="2.5" />
      <circle cx="36" cy="54" r="3.5" fill="#E0B45B" />
    </svg>
  );
}
