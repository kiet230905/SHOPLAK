
import type { Product } from "../data/products";

export type CartItem = {
  product: Product;
  quantity: number;
};

// Thêm sản phẩm vào giỏ hàng
export function addToCart(
  cart: CartItem[],
  product: Product,
  quantity = 1
): CartItem[] {
  const existing = cart.find(
    (item) => item.product.id === product.id
  );

  if (existing) {
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  }

  return [...cart, { product, quantity }];
}

// Xóa sản phẩm khỏi giỏ hàng
export function removeFromCart(
  cart: CartItem[],
  productId: number
): CartItem[] {
  return cart.filter(
    (item) => item.product.id !== productId
  );
}

// Cập nhật số lượng sản phẩm
export function updateQuantity(
  cart: CartItem[],
  productId: number,
  quantity: number
): CartItem[] {
  if (quantity <= 0) {
    return removeFromCart(cart, productId);
  }

  return cart.map((item) =>
    item.product.id === productId
      ? { ...item, quantity }
      : item
  );
}

// Đếm tổng số lượng sản phẩm
export function countItems(cart: CartItem[]): number {
  return cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
}

// Tính tổng tiền giỏ hàng
export function calcTotal(cart: CartItem[]): number {
  return cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
}
