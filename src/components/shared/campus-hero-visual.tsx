"use client";

import { useLocale } from "@/i18n/use-locale";

/**
 * Original abstract geometric campus & network SVG illustration.
 * Uses brand palette (#102A43, #236B61, #D6A84F) — zero copyrighted images,
 * zero official university logos.
 */
export function CampusHeroVisual() {
  const { t } = useLocale();
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#102A43] via-[#173A54] to-[#1D5450] p-6 shadow-2xl"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <pattern id="campus-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="accent-beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D6A84F" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2F8F81" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        <rect width="480" height="340" rx="16" fill="url(#campus-grid)" />

        {/* Subtle glowing backdrop nodes */}
        <circle cx="385" cy="70" r="82" fill="#236B61" fillOpacity="0.28" />
        <circle cx="95" cy="270" r="90" fill="#D6A84F" fillOpacity="0.14" />

        {/* Architectural campus blocks */}
        <path
          d="M68 232L180 170L292 232L180 294L68 232Z"
          fill="#0C2135"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1.5"
        />
        <path
          d="M110 185L180 146L250 185V228L180 267L110 228V185Z"
          fill="#1B4666"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M110 185L180 224L250 185"
          stroke="#D6A84F"
          strokeWidth="2"
          strokeOpacity="0.85"
        />
        <path
          d="M180 224V267"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.5"
        />

        {/* Secondary wing */}
        <path
          d="M276 140L342 104L408 140V192L342 228L276 192V140Z"
          fill="#1D5B53"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M276 140L342 176L408 140"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
        />
        <path d="M342 176V228" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

        {/* Central hexagonal AI node */}
        <path
          d="M240 48L290 77V135L240 164L190 135V77L240 48Z"
          fill="#0E263D"
          stroke="url(#accent-beam)"
          strokeWidth="2.5"
        />
        <path d="M240 82L264 128H216L240 82Z" fill="#D6A84F" />

        {/* Connector lines symbolizing unified platform */}
        <path
          d="M210 148L180 176M270 148L310 142M190 106H118M290 106H362"
          stroke="#9FB3C8"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />

        {/* Role & workspace nodes */}
        <circle cx="106" cy="106" r="18" fill="#173D5B" stroke="#D6A84F" strokeWidth="1.8" />
        <circle cx="106" cy="106" r="5" fill="#D6A84F" />

        <circle cx="374" cy="106" r="18" fill="#1D5B53" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.5" />
        <circle cx="374" cy="106" r="5" fill="#FFFFFF" />

        <rect x="52" y="256" width="128" height="44" rx="10" fill="rgba(12,33,53,0.9)" stroke="rgba(255,255,255,0.2)" />
        <circle cx="72" cy="278" r="5" fill="#2F8F81" />
        <rect x="86" y="270" width="76" height="6" rx="3" fill="rgba(255,255,255,0.75)" />
        <rect x="86" y="282" width="52" height="5" rx="2.5" fill="rgba(159,179,200,0.65)" />

        <rect x="292" y="256" width="136" height="44" rx="10" fill="rgba(12,33,53,0.9)" stroke="rgba(214,168,79,0.5)" />
        <circle cx="312" cy="278" r="5" fill="#D6A84F" />
        <rect x="326" y="270" width="84" height="6" rx="3" fill="rgba(255,255,255,0.75)" />
        <rect x="326" y="282" width="58" height="5" rx="2.5" fill="rgba(159,179,200,0.65)" />
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] text-sky-100/80">
        <span className="font-medium">{t("common.pilotContext")}</span>
        <span className="font-mono text-[#F4D285]">PILOT-EE · {t("common.demoMode")}</span>
      </div>
    </div>
  );
}
