/**
 * Safe prototype calculation & validation engine for Ohm's Law:
 *   I = V / R   (Current in Amperes)
 *   P = V × I   (Power in Watts)
 *
 * Educational prototype ranges only — not certified lab equipment.
 */

export const OHMS_LAW_LIMITS = {
  minVoltageV: 0,
  maxVoltageV: 24,
  minResistanceOhm: 1,
  maxResistanceOhm: 1000,
  defaultVoltageV: 12,
  defaultResistanceOhm: 100,
} as const;

export type OhmsLawErrorCode =
  | "v_invalid"
  | "v_range"
  | "r_invalid"
  | "r_zero"
  | "r_negative"
  | "r_range";

export interface OhmsLawValidationResult {
  isValid: boolean;
  voltageError: string | null;
  resistanceError: string | null;
  voltageErrorCode: OhmsLawErrorCode | null;
  resistanceErrorCode: OhmsLawErrorCode | null;
  voltageV: number | null;
  resistanceOhm: number | null;
  currentA: number | null;
  currentMa: number | null;
  powerW: number | null;
  powerMw: number | null;
}

export function evaluateOhmsLaw(
  voltageRaw: string,
  resistanceRaw: string
): OhmsLawValidationResult {
  let voltageError: string | null = null;
  let resistanceError: string | null = null;
  let voltageErrorCode: OhmsLawErrorCode | null = null;
  let resistanceErrorCode: OhmsLawErrorCode | null = null;

  const trimmedV = voltageRaw.trim();
  const trimmedR = resistanceRaw.trim();

  const parsedV = trimmedV === "" ? Number.NaN : Number(trimmedV);
  const parsedR = trimmedR === "" ? Number.NaN : Number(trimmedR);

  if (trimmedV === "" || !Number.isFinite(parsedV)) {
    voltageError = "Enter a valid numeric voltage value.";
    voltageErrorCode = "v_invalid";
  } else if (parsedV < OHMS_LAW_LIMITS.minVoltageV || parsedV > OHMS_LAW_LIMITS.maxVoltageV) {
    voltageError = `Voltage must stay within ${OHMS_LAW_LIMITS.minVoltageV}–${OHMS_LAW_LIMITS.maxVoltageV} V (safe demo range).`;
    voltageErrorCode = "v_range";
  }

  if (trimmedR === "" || !Number.isFinite(parsedR)) {
    resistanceError = "Enter a valid numeric resistance value.";
    resistanceErrorCode = "r_invalid";
  } else if (parsedR === 0) {
    resistanceError = "Resistance cannot be 0 Ω (division by zero / short circuit).";
    resistanceErrorCode = "r_zero";
  } else if (parsedR < 0) {
    resistanceError = "Resistance must be greater than zero.";
    resistanceErrorCode = "r_negative";
  } else if (
    parsedR < OHMS_LAW_LIMITS.minResistanceOhm ||
    parsedR > OHMS_LAW_LIMITS.maxResistanceOhm
  ) {
    resistanceError = `Resistance must stay within ${OHMS_LAW_LIMITS.minResistanceOhm}–${OHMS_LAW_LIMITS.maxResistanceOhm} Ω (safe demo range).`;
    resistanceErrorCode = "r_range";
  }

  if (voltageError || resistanceError) {
    return {
      isValid: false,
      voltageError,
      resistanceError,
      voltageErrorCode,
      resistanceErrorCode,
      voltageV: null,
      resistanceOhm: null,
      currentA: null,
      currentMa: null,
      powerW: null,
      powerMw: null,
    };
  }

  const currentA = parsedV / parsedR;
  const powerW = parsedV * currentA;

  return {
    isValid: true,
    voltageError: null,
    resistanceError: null,
    voltageErrorCode: null,
    resistanceErrorCode: null,
    voltageV: Number(parsedV.toFixed(2)),
    resistanceOhm: Number(parsedR.toFixed(2)),
    currentA: Number(currentA.toFixed(4)),
    currentMa: Number((currentA * 1000).toFixed(2)),
    powerW: Number(powerW.toFixed(4)),
    powerMw: Number((powerW * 1000).toFixed(2)),
  };
}

export function buildViCurvePoints(resistanceOhm: number, steps = 12): Array<{ v: number; i: number }> {
  if (!Number.isFinite(resistanceOhm) || resistanceOhm <= 0) return [];
  const points: Array<{ v: number; i: number }> = [];
  for (let idx = 0; idx <= steps; idx++) {
    const v = (OHMS_LAW_LIMITS.maxVoltageV / steps) * idx;
    points.push({ v: Number(v.toFixed(2)), i: Number((v / resistanceOhm).toFixed(4)) });
  }
  return points;
}

export function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
