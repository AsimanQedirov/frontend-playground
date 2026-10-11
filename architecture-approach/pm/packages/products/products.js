import { formatPrice } from "@architecture-approach/money";

const products = [
  { id: 1, name: "Product A", price: 10.0 },
  { id: 2, name: "Product B", price: 20.0 },
  { id: 3, name: "Product C", price: 30.0 },
];

export function getProducts() {
  return products.map((product) => ({
    ...product,
    formattedPrice: formatPrice(product.price),
  }));
}
