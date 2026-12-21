// Both shares are percentages on a 0–100 scale.
export function estimate(weekly: number, afterHoursPercent: number, closePercent: number, deal: number) {
  return weekly * 4.3 * (afterHoursPercent / 100) * (closePercent / 100) * deal;
}
