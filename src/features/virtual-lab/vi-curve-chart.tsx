"use client";

import { useLocale } from "@/i18n/use-locale";
import { buildViCurvePoints, OHMS_LAW_LIMITS } from "@/lib/ohms-law";

/**
 * Live SVG Voltage vs Current (V–I) relationship graph for Ohm's Law.
 */
export function ViCurveChart({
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
  const { t } = useLocale();
  const width = 440;
  const height = 220;
  const padL = 52;
  const padR = 20;
  const padT = 18;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const validR = isValid && resistanceOhm !== null && resistanceOhm > 0 ? resistanceOhm : null;
  const points = validR ? buildViCurvePoints(validR, 12) : [];
  const maxI = validR ? Math.max(OHMS_LAW_LIMITS.maxVoltageV / validR, 0.01) : 1;

  const xScale = (v: number) => padL + (v / OHMS_LAW_LIMITS.maxVoltageV) * plotW;
  const yScale = (i: number) => padT + plotH - (i / maxI) * plotH;

  const polyline = points.map((p) => `${xScale(p.v)},${yScale(p.i)}`).join(" ");

  return (
    <div className="rounded-xl border border-border bg-surface p-3.5 sm:p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="font-semibold text-foreground">{t("lab.viTitle")}</span>
        <span className="font-mono text-[11px]">
          {validR ? `R = ${validR} Ω` : t("lab.viWaiting")}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={t("lab.viAria")}
      >
        {/* Grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((step) => {
          const y = padT + plotH * (1 - step);
          return (
            <g key={`y-${step}`}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="currentColor" className="stroke-border" strokeDasharray="3 3" />
              <text x={padL - 8} y={y + 3} textAnchor="end" fontSize="9" fontFamily="monospace" className="fill-muted-foreground">
                {(maxI * step).toFixed(2)}
              </text>
            </g>
          );
        })}

        {[0, 6, 12, 18, 24].map((v) => {
          const x = xScale(v);
          return (
            <g key={`x-${v}`}>
              <line x1={x} y1={padT} x2={x} y2={padT + plotH} stroke="currentColor" className="stroke-border" strokeOpacity="0.5" />
              <text x={x} y={padT + plotH + 14} textAnchor="middle" fontSize="9" fontFamily="monospace" className="fill-muted-foreground">
                {v}V
              </text>
            </g>
          );
        })}

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="currentColor" className="stroke-foreground" strokeWidth="1.5" />
        <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="currentColor" className="stroke-foreground" strokeWidth="1.5" />

        {/* Curve */}
        {validR && polyline ? (
          <polyline
            fill="none"
            stroke="#236B61"
            strokeWidth="2.8"
            strokeLinecap="round"
            points={polyline}
          />
        ) : null}

        {/* Operating point marker */}
        {isValid && voltageV !== null && currentA !== null ? (
          <g>
            <line
              x1={xScale(voltageV)}
              y1={yScale(currentA)}
              x2={xScale(voltageV)}
              y2={padT + plotH}
              stroke="#D6A84F"
              strokeDasharray="3 3"
            />
            <circle
              cx={xScale(voltageV)}
              cy={yScale(currentA)}
              r="6"
              fill="#D6A84F"
              stroke="#102A43"
              strokeWidth="2"
            />
            <text
              x={Math.min(xScale(voltageV) + 8, width - padR - 68)}
              y={Math.max(yScale(currentA) - 8, padT + 12)}
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="700"
              className="fill-foreground"
            >
              ({voltageV}V, {currentA.toFixed(3)}A)
            </text>
          </g>
        ) : null}

        {/* Axis labels */}
        <text x={padL + plotW / 2} y={height - 6} textAnchor="middle" fontSize="9.5" className="fill-muted-foreground">
          {t("lab.viAxisX")}
        </text>
        <text x="12" y={padT + plotH / 2} textAnchor="middle" fontSize="9.5" className="fill-muted-foreground" transform={`rotate(-90 12 ${padT + plotH / 2})`}>
          {t("lab.viAxisY")}
        </text>
      </svg>
    </div>
  );
}
