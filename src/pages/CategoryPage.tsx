
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import ProductList from "../components/ProductList";

export default function CategoryPage() {
  const { name } = useParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <p className="container status">
        Đang tải danh mục...
      </p>
    );
  }

  if (error) {
    return (
      <p className="container status error">
        {error}
      </p>
    );
  }

  const categoryProducts = products.filter(
    (product) => product.category === name
  );

  return (
    <>
      <div className="container category-page">
        <Link to="/">← Về trang chủ</Link>

        <h1>Danh mục: {name}</h1>

        <p>
          Có {categoryProducts.length} sản phẩm trong danh mục này.
        </p>
      </div>

      <ProductList
        title={`Sản phẩm ${name}`}
        items={categoryProducts}
      />
    </>
  );
}
