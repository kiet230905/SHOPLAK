
import { Link } from "react-router";

import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const {
    items,
    total,
    changeQuantity,
    remove,
    clear,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="container status cart-empty-page">
        <h2>Giỏ hàng đang trống</h2>
        <p>Bạn chưa có sản phẩm nào trong giỏ hàng.</p>

        <Link to="/" className="continue-shopping">
          ← Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-heading">
        <h2 className="section-title">Giỏ hàng của bạn</h2>

        <button className="clear-cart-btn" onClick={clear}>
          Xóa hết
        </button>
      </div>

      <table className="cart-table">
        <thead>
          <tr>
            <th>Sản phẩm</th>
            <th>Đơn giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {items.map(({ product, quantity }) => (
            <tr key={product.id}>
              <td>
                <div className="cart-product-cell">
                  <Link to={`/products/${product.id}`}>
                    <img
                      className="cart-product-image"
                      src={product.image}
                      alt={product.name}
                    />
                  </Link>

                  <Link
                    to={`/products/${product.id}`}
                    className="cart-product-name"
                  >
                    {product.name}
                  </Link>
                </div>
              </td>

              <td>{formatPrice(product.price)}</td>

              <td>
                <div className="qty">
                  <button
                    onClick={() =>
                      changeQuantity(product.id, quantity - 1)
                    }
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    onClick={() =>
                      changeQuantity(product.id, quantity + 1)
                    }
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
              </td>

              <td>
                {formatPrice(product.price * quantity)}
              </td>

              <td>
                <button
                  className="link-btn"
                  onClick={() => remove(product.id)}
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <span>
          Tổng cộng: <strong>{formatPrice(total)}</strong>
        </span>

        <button className="btn" disabled>
          Đặt hàng (buổi 7)
        </button>
      </div>
    </div>
  );
}
