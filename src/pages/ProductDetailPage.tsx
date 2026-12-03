
import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router";

import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";
import ProductList from "../components/ProductList";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Tải danh sách sản phẩm
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");
    setProducts([]);
    setQuantity(1);

    getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  // Tìm sản phẩm đang xem
  const product = products.find(
    (p) => p.id === Number(id)
  );

  // Trạng thái tải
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
      <div className="container status error">
        {error}
      </div>
    );
  }

  // Không tìm thấy sản phẩm
  if (!product) {
    return (
      <div className="container status">
        <h2>Không tìm thấy sản phẩm.</h2>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  // Lấy tối đa 3 sản phẩm cùng danh mục,
  // không bao gồm sản phẩm đang xem
  const similarProducts = products
    .filter(
      (p) =>
        p.category === product.category &&
        p.id !== product.id
    )
    .slice(0, 3);

  // Mua sản phẩm
  const handleBuy = () => {
    if (quantity < 1 || quantity > product.stock) {
      alert("Số lượng mua không hợp lệ!");
      return;
    }

    add(product, quantity);
    navigate("/cart");
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : 0;

  return (
    <>
      <div className="container detail">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />

          {discount > 0 && (
            <span className="discount-tag">
              -{discount}%
            </span>
          )}
        </div>

        <div className="detail-info">
          <Link to="/" className="detail-back">
            ← Tiếp tục xem sản phẩm
          </Link>

          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category"
          >
            {product.category}
          </Link>

          <h1>{product.name}</h1>

          <div className="product-rating">
            ⭐ {product.rating || 5}
          </div>

          <div className="price-row">
            <p className="product-price detail-price">
              {formatPrice(product.price)}
            </p>

            {product.originalPrice && (
              <del>
                {formatPrice(product.originalPrice)}
              </del>
            )}
          </div>

          <p className="detail-description">
            {product.description}
          </p>

          <p className="detail-stock">
            {product.stock > 0
              ? `✓ Còn lại: ${product.stock} sản phẩm`
              : "Sản phẩm hiện đã hết hàng"}
          </p>

          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => {
                  const value = Number(e.target.value);

                  if (
                    Number.isInteger(value) &&
                    value >= 1 &&
                    value <= product.stock
                  ) {
                    setQuantity(value);
                  }
                }}
              />

              <button className="btn" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">
              Hết hàng
            </span>
          )}
        </div>
      </div>

      {/* Sản phẩm tương tự */}
      {similarProducts.length > 0 && (
        <ProductList
          title="Sản phẩm tương tự"
          items={similarProducts}
        />
      )}
    </>
  );
}
