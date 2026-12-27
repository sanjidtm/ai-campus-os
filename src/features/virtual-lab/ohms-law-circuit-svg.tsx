"use client";

import { useLocale } from "@/i18n/use-locale";

/**
 * Original SVG DC circuit schematic for Ohm's Law educational prototype.
 * Shows DC Source (V), Series Ammeter (A), Resistor Load (R), and Parallel Voltmeter (V).
 */
export function OhmsLawCircuitSvg({
  voltageV,
  resistanceOhm,
  currentA,
  isValid,
}: {
  voltageV: number | null;
  resistanceOhm: number | null;
  currentA: number | null;
  isValid: boolean;
}) {
  const { t, tf } = useLocale();
  const activeColor = isValid && (currentA ?? 0) > 0 ? "#236B61" : "#94A3B8";
  const meterStroke = isValid ? "#102A43" : "#B42318";

  return (
    <div className="rounded-xl border border-border bg-surface p-3.5 sm:p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">{t("lab.circuitTitle")}</span>
        <span className="font-mono text-[11px]">
          {isValid && currentA !== null ? `I = ${currentA.toFixed(4)} A` : t("lab.circuitErr")}
        </span>
      </div>
      <svg
        viewBox="0 0 460 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={t("lab.circuitAria")}
        className="h-auto w-full"
      >
        {/* Main loop wiring */}
        <path
          d="M70 155 V55 H165 M225 55 H355 V82 M355 138 V165 H70"
          stroke={activeColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Parallel voltmeter branch */}
        <path
          d="M355 68 H410 V94 M410 126 V152 H355"
          stroke="#D6A84F"
          strokeWidth="2"
          strokeDasharray="4 3"
        />

        {/* DC Voltage Source */}
        <circle cx="70" cy="110" r="24" fill="#102A43" stroke={meterStroke} strokeWidth="2.5" />
        <text x="70" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          V
        </text>
        <text x="70" y="121" textAnchor="middle" fill="#F4D285" fontSize="9.5" fontFamily="monospace">
          {voltageV !== null ? `${voltageV}V` : "ERR"}
        </text>
        <text x="70" y="76" textAnchor="middle" fill="#236B61" fontSize="11" fontWeight="700">+</text>
        <text x="70" y="149" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">−</text>

        {/* Series Ammeter */}
        <circle cx="195" cy="55" r="26" fill="#236B61" stroke="#FFFFFF" strokeWidth="2" />
        <text x="195" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">
          A
        </text>
        <text x="195" y="65" textAnchor="middle" fill="#F4D285" fontSize="9" fontFamily="monospace">
          {currentA !== null ? `${currentA.toFixed(3)}A` : "—"}
        </text>
        <text x="195" y="20" textAnchor="middle" fill="currentColor" className="fill-muted-foreground" fontSize="9.5">
          {t("lab.circuitAmmeter")}
        </text>

        {/* Resistor zig-zag */}
        <path
          d="M355 82 L343 90 L367 99 L343 108 L367 117 L343 126 L355 138"
          stroke={isValid ? "#102A43" : "#B42318"}
          className={isValid ? "dark:stroke-sky-200" : ""}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text x="322" y="109" textAnchor="end" fill="currentColor" className="fill-foreground" fontSize="11" fontWeight="700">
          R
        </text>
        <text x="322" y="123" textAnchor="end" fill="#236B61" className="dark:fill-emerald-300" fontSize="9.5" fontFamily="monospace">
          {resistanceOhm !== null ? `${resistanceOhm}Ω` : "ERR"}
        </text>

        {/* Parallel Voltmeter */}
        <circle cx="410" cy="110" r="17" fill="#D6A84F" stroke="#102A43" strokeWidth="1.5" />
        <text x="410" y="114" textAnchor="middle" fill="#102A43" fontSize="10" fontWeight="700">
          V
        </text>
        <text x="410" y="172" textAnchor="middle" fill="currentColor" className="fill-muted-foreground" fontSize="9">
          {t("lab.circuitVoltmeter")}
        </text>

        {/* Current direction hint */}
        {isValid && (currentA ?? 0) > 0 ? (
          <g>
            <path d="M122 49 L134 55 L122 61 Z" fill="#D6A84F" />
            <text x="128" y="42" textAnchor="middle" fill="#D6A84F" fontSize="9" fontWeight="700">
              I →
            </text>
          </g>
        ) : null}

        {/* Ground label */}
        <text x="230" y="198" textAnchor="middle" fill="currentColor" className="fill-muted-foreground" fontSize="9.5" fontFamily="monospace">
          {isValid && currentA !== null
            ? tf("lab.circuitVerified", {
                v: voltageV ?? 0,
                r: resistanceOhm ?? 0,
                i: currentA.toFixed(4),
              })
            : t("lab.circuitAdjustHint")}
        </text>
      </svg>
    </div>
  );
}
