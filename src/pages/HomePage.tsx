
import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";

import type { Product } from "../data/products";

import { getProducts } from "../services/productService";

import {
  filterProducts,
  getCategories,
} from "../utils/product";

import type { SortOrder } from "../utils/product";

export default function HomePage() {
  // Dữ liệu sản phẩm
  const [products, setProducts] = useState<Product[]>([]);

  // Trạng thái tải dữ liệu
  const [loading, setLoading] = useState(true);

  // Trạng thái lỗi
  const [error, setError] = useState("");

  // Các State tìm kiếm và lọc
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Tải dữ liệu từ JSON khi trang chủ được mở
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // Trạng thái đang tải
  if (loading) {
    return (
      <p className="container status">
        Đang tải sản phẩm...
      </p>
    );
  }

  // Trạng thái lỗi
  if (error) {
    return (
      <p className="container status error">
        {error}
      </p>
    );
  }

  // Lọc sản phẩm
  const filteredProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  // Lọc sản phẩm còn hàng
  const visibleProducts = inStockOnly
    ? filteredProducts.filter((product) => product.stock > 0)
    : filteredProducts;

  return (
    <>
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
/>
    </>
  );
}
