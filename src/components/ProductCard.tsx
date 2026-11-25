import { useState } from "react";
import type { Product } from "../data/products";

type Props = {
  product: Product;
  onAdd: (id: number) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const isOutOfStock = product.stock === 0;
  const [liked, setLiked] = useState(false);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) *
          100
      )
    : 0;

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {discount > 0 && <span className="discount-tag">-{discount}%</span>}

        <button
          className={`favorite-btn ${liked ? "liked" : ""}`}
          onClick={() => setLiked(!liked)}
          aria-label="Yêu thích"
        >
          {liked ? "♥" : "♡"}
        </button>
      </div>

      <div className="product-body">
        <span className="product-category">{product.category}</span>

        <h3>{product.name}</h3>

        <div className="product-rating">
          ⭐ {product.rating || 5} <span>Đánh giá</span>
        </div>

        <div className="price-row">
          <p className="product-price">
            {product.price.toLocaleString("vi-VN")}đ
          </p>

          {product.originalPrice && (
            <del>{product.originalPrice.toLocaleString("vi-VN")}đ</del>
          )}
        </div>

        {isOutOfStock ? (
          <span className="stock-label out">Hết hàng</span>
        ) : (
          <span className="stock-label">✓ Còn {product.stock} sản phẩm</span>
        )}

        <button
          className="btn"
          disabled={isOutOfStock}
          onClick={() => onAdd(product.id)}
        >
          {isOutOfStock ? "Tạm hết hàng" : "＋ Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}