export function formatEuro(cents: number): string {
  return new Intl.NumberFormat("lv-LV", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function formatSize(widthCm: number, heightCm: number): string {
  return `${widthCm} × ${heightCm} cm`;
}
