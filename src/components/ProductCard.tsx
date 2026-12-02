
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const outOfStock = product.stock === 0;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : 0;

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />

        {discount > 0 && (
          <span className="discount-tag">-{discount}%</span>
        )}
      </div>

      <div className="product-body">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="product-rating">
          ⭐ {product.rating || 5}
        </div>

        <div className="price-row">
          <p className="product-price">
            {formatPrice(product.price)}
          </p>

          {product.originalPrice && (
            <del>{formatPrice(product.originalPrice)}</del>
          )}
        </div>

        {outOfStock ? (
          <span className="badge-out">Hết hàng</span>
        ) : (
          <span className="stock-label">
            ✓ Còn {product.stock} sản phẩm
          </span>
        )}

        <button
          className="btn"
          disabled={outOfStock}
          onClick={() => {
            console.log("Đã nhấn thêm giỏ hàng:", product.name);
            onAdd(product);
          }}
        >
          {outOfStock ? "Tạm hết hàng" : "＋ Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
