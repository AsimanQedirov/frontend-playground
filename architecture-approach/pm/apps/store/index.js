import { getProducts } from "@architecture-approach/products";
import { formatPrice } from "@architecture-approach/money";
const products = getProducts();

console.log("Products:", products);
console.log(
  "Formatted Prices:",
  products.map((product) => formatPrice(product.price)),
);
