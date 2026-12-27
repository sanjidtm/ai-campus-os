/**
 * Shared attendance calculation helper.
 * Formula from blueprint:
 *   Attendance % = (Present Classes / Total Conducted Classes) × 100
 */
export function calculateAttendancePercentage(
  presentClasses: number,
  totalConductedClasses: number
): number {
  if (totalConductedClasses <= 0) {
    return 0;
  }

  const boundedPresent = Math.max(0, Math.min(presentClasses, totalConductedClasses));
  return Number(((boundedPresent / totalConductedClasses) * 100).toFixed(1));
}
