export function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

export function applyDiscount(amount, percent) {
  return amount - amount * percent;
}
