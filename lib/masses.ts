// lib/masses.ts – the one place that says which Masses exist on which day.
// Change a time here and the form, the server check and the emails all follow.
export const ALL_MASSES = [
  "All Saints: 6:30am",
  "St. Mary: 8:00am",
  "St. Joseph: 11:00am",
  "St. Mary: 6:30am",
] as const;

export type MassOption = (typeof ALL_MASSES)[number];

/** day: 0 = Sunday ... 6 = Saturday */
export function massesForDay(day: number): MassOption[] {
  if (day === 0) return ["All Saints: 6:30am", "St. Mary: 8:00am", "St. Joseph: 11:00am"];
  if (day === 3) return ["St. Mary: 6:30am", "All Saints: 6:30am"]; // Wednesday
  return ["St. Mary: 6:30am"]; // Monday – Saturday
}