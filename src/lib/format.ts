// Format numeric prices consistently across all cards, drawers, and totals (e.g. "$14.50")
export function formatMoney(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
