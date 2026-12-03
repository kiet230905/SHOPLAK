
import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import type { Product } from "../data/products";
import type { CartItem } from "../utils/cart";

import {
  addToCart,
  calcTotal,
  countItems,
  removeFromCart,
  updateQuantity,
} from "../utils/cart";

// Kiểu dữ liệu dùng chung của giỏ hàng
export type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;

  add: (product: Product, quantity?: number) => void;
  changeQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
};

// Tạo Context
export const CartContext =
  createContext<CartContextValue | null>(null);

// Tên lưu trữ trong Local Storage
const STORAGE_KEY = "shopmini-cart";

// Đọc giỏ hàng đã lưu
function loadCart(): CartItem[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// Provider quản lý giỏ hàng toàn ứng dụng
export function CartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  // Tự động lưu mỗi khi giỏ hàng thay đổi
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value: CartContextValue = {
    items,

    count: countItems(items),

    total: calcTotal(items),

    add: (product, quantity = 1) => {
      setItems((prev) => addToCart(prev, product, quantity));
    },

    changeQuantity: (productId, quantity) => {
      setItems((prev) => updateQuantity(prev, productId, quantity));
    },

    remove: (productId) => {
      setItems((prev) => removeFromCart(prev, productId));
    },

    clear: () => {
      setItems([]);
    },
  };

  return (
    <CartContext value={value}>
      {children}
    </CartContext>
  );
}
