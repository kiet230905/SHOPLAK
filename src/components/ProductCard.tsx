
import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();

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
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        </Link>

        {discount > 0 && (
          <span className="discount-tag">-{discount}%</span>
        )}
      </div>

      <div className="product-body">
        <span className="product-category">
          {product.category}
        </span>

        <Link to={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>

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
          onClick={() => add(product)}
        >
          {outOfStock ? "Tạm hết hàng" : "＋ Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
