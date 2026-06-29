export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}

export function formatINRCompact(amount: number): string {
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
  if (amount >= 1000)   return `₹${(amount / 1000).toFixed(1)}k`
  return formatINR(amount)
}

export function savings(mrp: number, price: number): number {
  return Math.round(((mrp - price) / mrp) * 100)
}
