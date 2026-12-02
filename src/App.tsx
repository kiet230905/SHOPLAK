
import { useState } from "react";

import Header from "./components/Header";
import Banner from "./components/Banner";
import CategoryList from "./components/CategoryList";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "./components/Footer";

import { products } from "./data/products";
import type { Product } from "./data/products";

import {
  filterProducts,
  getCategories,
} from "./utils/product";

import type { SortOrder } from "./utils/product";

import {
  addToCart,
  countItems,
  removeFromCart,
  updateQuantity,
} from "./utils/cart";

import type { CartItem } from "./utils/cart";

import "./App.css";

function App() {
  // 6 State quản lý ứng dụng
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [showCart, setShowCart] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  // Lọc sản phẩm theo tên, danh mục, giá và tồn kho
  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  }).filter((product) => {
    return !inStockOnly || product.stock > 0;
  });

  // Thêm sản phẩm vào giỏ
  const handleAdd = (product: Product) => {
    const existing = cart.find(
      (item) => item.product.id === product.id
    );

    if (
      product.stock <= 0 ||
      (existing && existing.quantity >= product.stock)
    ) {
      alert("Sản phẩm đã đạt số lượng tồn kho!");
      return;
    }

    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };

  // Tăng hoặc giảm số lượng
  const handleChangeQuantity = (
    productId: number,
    quantity: number
  ) => {
    const product = products.find(
      (p) => p.id === productId
    );

    if (!product) return;

    if (quantity > product.stock) {
      alert("Số lượng vượt quá tồn kho!");
      return;
    }

    setCart((prev) =>
      updateQuantity(prev, productId, quantity)
    );
  };

  // Xóa một sản phẩm
  const handleRemove = (productId: number) => {
    setCart((prev) =>
      removeFromCart(prev, productId)
    );
  };

  // Xóa toàn bộ giỏ hàng
  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart((current) => !current)}
      />

      <main>
        <Banner />

        <CategoryList
          products={products}
          selectedCategory={category || "Tất cả"}
          onSelect={(value) =>
            setCategory(value === "Tất cả" ? "" : value)
          }
        />

        <SearchBar
          keyword={keyword}
          category={category}
          sort={sort}
          categories={getCategories(products)}
          inStockOnly={inStockOnly}
          onKeywordChange={setKeyword}
          onCategoryChange={setCategory}
          onSortChange={setSort}
          onInStockOnlyChange={setInStockOnly}
        />

        <ProductList
          title="Sản phẩm"
          items={visibleProducts}
          onAdd={handleAdd}
        />
      </main>

      {showCart && (
        <CartPanel
          items={cart}
          onChangeQuantity={handleChangeQuantity}
          onRemove={handleRemove}
          onClear={handleClearCart}
          onClose={() => setShowCart(false)}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
