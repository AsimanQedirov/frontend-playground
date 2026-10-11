import { getProducts } from "@architecture-approach/products";
import { applyDiscount } from "@architecture-approach/money";
import dayjs from "dayjs";
const products = getProducts();
const discountedProducts = products.map((product) => ({
  ...product,
  discountedPrice: applyDiscount(product.price, 0.1), // Apply a 10% discount
}));

console.log(
  `Dashboard - ${dayjs().format("YYYY-MM-DD HH:mm:ss")} Products:`,
  discountedProducts,
);
