
import { products } from "../src/data/products.ts";

import {
  addToCart,
  updateQuantity,
  removeFromCart,
  countItems,
  calcTotal,
} from "../src/utils/cart.ts";

import type { CartItem } from "../src/utils/cart.ts";

import { formatPrice } from "../src/utils/format.ts";

import {
  filterProducts,
  getCategories,
  searchByPriceRange,
  groupByCategory,
} from "../src/utils/product.ts";

// Khởi tạo giỏ hàng
let cart: CartItem[] = [];

// Thêm sản phẩm
cart = addToCart(cart, products[0]);
cart = addToCart(cart, products[0], 2);
cart = addToCart(cart, products[3]);

console.log("Số sản phẩm:", countItems(cart));
console.log("Tổng tiền:", formatPrice(calcTotal(cart)));

// Cập nhật số lượng và xóa sản phẩm
cart = updateQuantity(cart, products[0].id, 1);
cart = removeFromCart(cart, products[3].id);

console.log(
  cart.map((i) => `${i.product.name} x${i.quantity}`)
);

// Lấy danh mục
console.log("Danh mục:", getCategories(products));

// Lọc sản phẩm theo danh mục và giá tăng dần
console.log(
  "Đĩa sứ, giá tăng dần:",
  filterProducts(products, {
    category: "Đĩa sứ",
    sort: "asc",
  }).map((p) => p.name)
);

// Tìm chén có giá tối đa 500.000đ
console.log(
  "Tìm 'chén', tối đa 500k:",
  filterProducts(products, {
    keyword: "chén",
    maxPrice: 500000,
  }).map((p) => p.name)
);
// Tìm sản phẩm theo khoảng giá
console.log(
  "Sản phẩm từ 100.000 đến 500.000đ:",
  searchByPriceRange(products, 100000, 500000).map((p) => p.name)
);

// Đếm số sản phẩm theo danh mục
console.log(
  "Số sản phẩm theo danh mục:",
  groupByCategory(products)
);