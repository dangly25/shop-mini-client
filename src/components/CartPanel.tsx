
import type { CartItem } from "@/Core/utils/cart";
import { calcTotal } from "@/Core/utils/cart";
import { formatPrice } from "@/Core/utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClose: () => void;
  onClear: () => void;
};

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClose,
  onClear,
}: Props) {
  return (
    <aside className="cart-panel">
      <div className="cart-head">
        <h2>Giỏ hàng</h2>

        <button
          className="icon-btn"
          onClick={onClose}
          aria-label="Đóng giỏ hàng"
        >
          ✕
        </button>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <p>♡</p>
          <p>Giỏ hàng của bạn vẫn đang trống.</p>

          <button onClick={onClose}>
            Tiếp tục mua sắm
          </button>
        </div>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <div>
                  <strong>{product.name}</strong>
                  <p>{formatPrice(product.price)}</p>
                </div>

                <div className="qty">
                  <button
                    onClick={() =>
                      onChangeQuantity(product.id, quantity - 1)
                    }
                    disabled={quantity <= 1}
                    aria-label="Giảm số lượng"
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    onClick={() =>
                      onChangeQuantity(product.id, quantity + 1)
                    }
                    disabled={quantity >= product.stock}
                    aria-label="Tăng số lượng"
                  >
                    +
                  </button>
                </div>

                <button
                  className="link-btn"
                  onClick={() => onRemove(product.id)}
                >
                  Xóa sản phẩm
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-actions">
            <button className="link-btn" onClick={onClear}>
              Xóa toàn bộ giỏ hàng
            </button>
          </div>
        </>
      )}

      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{formatPrice(calcTotal(items))}</strong>
      </div>
    </aside>
  );
}
