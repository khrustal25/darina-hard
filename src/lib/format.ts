const priceFormatter = new Intl.NumberFormat("ru-RU");

export function formatPrice(value: number) {
  return `${priceFormatter.format(value)}\u00A0₽`;
}
