
import { useState } from "react";

import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import { products } from "./data/products";

import {
  addToCart,
  removeFromCart,
  updateQuantity,
  countItems,
  calcTotal,
} from "./utils/cart";

import type { CartItem } from "./utils/cart";

import { filterProducts } from "./utils/product";

import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [search, setSearch] = useState("");

  // Thông tin giỏ hàng
  const cartCount = countItems(cart);
  const cartTotal = calcTotal(cart);

  // Lọc sản phẩm theo tìm kiếm và danh mục
  const filteredProducts = filterProducts(products, {
    keyword: search,
    category:
      selectedCategory === "Tất cả"
        ? undefined
        : selectedCategory,
  });

  // Sản phẩm giá dưới 300.000 đồng
  const cheapProducts = filterProducts(products, {
    maxPrice: 300000,
    sort: "asc",
  });

  // Sản phẩm thuộc danh mục bộ chén đĩa
  const dishSets = filterProducts(products, {
    category: "Bộ chén đĩa",
  });

  // Sản phẩm sắp hết hàng: tồn kho từ 1 đến 5
  const lowStockProducts = products.filter(
    (product) => product.stock >= 1 && product.stock <= 5
  );

  // Thêm sản phẩm vào giỏ
  const handleAddToCart = (id: number) => {
    const product = products.find((p) => p.id === id);

    if (!product) return;

    const existing = cart.find(
      (item) => item.product.id === id
    );

    if (existing && existing.quantity >= product.stock) {
      alert("Sản phẩm đã đạt số lượng tồn kho!");
      return;
    }

    setCart((current) => addToCart(current, product));

    alert("Đã thêm sản phẩm vào giỏ hàng!");
  };

  // Cập nhật số lượng
  const handleUpdateQuantity = (
    id: number,
    quantity: number
  ) => {
    const product = products.find((p) => p.id === id);

    if (!product) return;

    if (quantity > product.stock) {
      alert("Số lượng vượt quá tồn kho!");
      return;
    }

    setCart((current) =>
      updateQuantity(current, id, quantity)
    );
  };

  // Xóa sản phẩm khỏi giỏ
  const handleRemove = (id: number) => {
    setCart((current) => removeFromCart(current, id));
  };

  return (
    <>
      <Header
        cartCount={cartCount}
        onSearch={setSearch}
        onCartClick={() => setCartOpen(true)}
      />

      <main>
        {cartOpen ? (
          <Cart
            items={cart}
            onUpdate={handleUpdateQuantity}
            onRemove={handleRemove}
            onClose={() => setCartOpen(false)}
            total={cartTotal}
          />
        ) : (
          <>
            <Banner />

            <CategoryList
              products={products}
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />

            <ProductList
              title="Sản phẩm nổi bật"
              items={filteredProducts}
              onAdd={handleAddToCart}
            />

            <ProductList
              title="Giá dưới 300.000 đ"
              items={cheapProducts}
              onAdd={handleAddToCart}
            />

            <ProductList
              title="Bộ chén đĩa"
              items={dishSets}
              onAdd={handleAddToCart}
            />

            <ProductList
              title="Sản phẩm sắp hết hàng"
              items={lowStockProducts}
              onAdd={handleAddToCart}
            />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
