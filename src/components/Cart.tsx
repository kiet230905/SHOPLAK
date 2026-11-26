
import type { CartItem } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onUpdate: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
  onClose: () => void;
  total: number;
};

export default function Cart({
  items,
  onUpdate,
  onRemove,
  onClose,
  total,
}: Props) {
  return (
    <section className="container cart-page" id="cart">
      <div className="cart-heading">
        <div>
          <span className="section-subtitle">SHOPLAK SHOPPING</span>
          <h2 className="section-title">Giỏ hàng của bạn</h2>
        </div>

        <button className="cart-close" onClick={onClose}>
          ✕ Đóng
        </button>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h3>Giỏ hàng đang trống</h3>
          <p>Hãy chọn những bộ chén đĩa yêu thích của bạn nhé!</p>
          <button className="btn" onClick={onClose}>
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <>
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <article
                  className="cart-item"
                  key={item.product.id}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                  />

                  <div className="cart-item-info">
                    <span>{item.product.category}</span>
                    <h3>{item.product.name}</h3>
                    <strong>
                      {formatPrice(item.product.price)}
                    </strong>

                    <div className="quantity-control">
                      <button
                        onClick={() =>
                          onUpdate(
                            item.product.id,
                            item.quantity - 1
                          )
                        }
                      >
                        −
                      </button>

                      <b>{item.quantity}</b>

                      <button
                        disabled={
                          item.quantity >= item.product.stock
                        }
                        onClick={() =>
                          onUpdate(
                            item.product.id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() => onRemove(item.product.id)}
                  >
                    Xóa
                  </button>
                </article>
              ))}
            </div>

            <aside className="cart-summary">
              <h3>Thông tin đơn hàng</h3>

              <div className="summary-row">
                <span>Số lượng sản phẩm</span>
                <strong>
                  {items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                  )}
                </strong>
              </div>

              <div className="summary-row">
                <span>Phí vận chuyển</span>
                <strong>Miễn phí</strong>
              </div>

              <div className="summary-total">
                <span>Tổng thanh toán</span>
                <strong>{formatPrice(total)}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={() =>
                  alert("Chức năng đặt hàng sẽ được hoàn thiện ở bước tiếp theo!")
                }
              >
                Tiến hành đặt hàng →
              </button>

              <button className="continue-shopping" onClick={onClose}>
                Tiếp tục mua sắm
              </button>
            </aside>
          </div>
        </>
      )}
    </section>
  );
}
