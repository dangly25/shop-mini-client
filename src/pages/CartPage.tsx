import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../Core/utils/format";

/**
 * Trang giỏ hàng: bố cục 2 cột gồm danh sách sản phẩm đã chọn và thẻ tóm tắt thanh toán.
 */
export default function CartPage() {
	const { items, count, total, changeQuantity, remove, clear } = useCart();

	if (items.length === 0) {
		return (
			<div className="container status-box">
				<span className="status-icon">♡</span>
				<h2>Giỏ hàng của bạn đang trống</h2>
				<p>
					Hãy khám phá bộ sưu tập và chọn cho mình bộ trang phục
					cosplay ưng ý nhé.
				</p>
				<Link
					to="/"
					className="btn"
					style={{ display: "inline-block", marginTop: "1rem" }}
				>
					Khám phá bộ sưu tập
				</Link>
			</div>
		);
	}

	return (
		<div className="container cart-page">
			<div className="cart-page-head">
				<div>
					<span className="section-eyebrow">YOUR SHOPPING BAG</span>
					<h2 className="section-title">
						Giỏ hàng của bạn ({count} sản phẩm)
					</h2>
				</div>

				<button type="button" className="link-btn" onClick={clear}>
					Xóa tất cả
				</button>
			</div>

			<div className="cart-layout">
				{/* Cột trái: Danh sách sản phẩm */}
				<div className="cart-items-card">
					{items.map(({ product, quantity }) => (
						<div key={product.id} className="cart-row">
							<Link
								to={`/products/${product.id}`}
								className="cart-thumb"
							>
								<img src={product.image} alt={product.name} />
							</Link>

							<div className="cart-row-info">
								<span className="product-category">
									{product.category}
								</span>
								<Link
									to={`/products/${product.id}`}
									className="cart-row-title"
								>
									{product.name}
								</Link>
								<p className="cart-row-unit-price">
									Đơn giá: {formatPrice(product.price)}
								</p>
							</div>

							<div className="qty">
								<button
									type="button"
									onClick={() =>
										changeQuantity(product.id, quantity - 1)
									}
									aria-label="Giảm số lượng"
								>
									−
								</button>
								<span>{quantity}</span>
								<button
									type="button"
									onClick={() =>
										changeQuantity(product.id, quantity + 1)
									}
									disabled={quantity >= product.stock}
									aria-label="Tăng số lượng"
								>
									+
								</button>
							</div>

							<div className="cart-row-subtotal">
								<strong>
									{formatPrice(product.price * quantity)}
								</strong>
								<button
									type="button"
									className="link-btn"
									onClick={() => remove(product.id)}
								>
									Xóa
								</button>
							</div>
						</div>
					))}
				</div>

				{/* Cột phải: Tóm tắt đơn hàng */}
				<aside className="cart-summary-card">
					<h3>Tóm tắt đơn hàng</h3>

					<div className="summary-line">
						<span>Tạm tính ({count} món)</span>
						<span>{formatPrice(total)}</span>
					</div>

					<div className="summary-line">
						<span>Phí vận chuyển</span>
						<span>Miễn phí</span>
					</div>

					<div className="summary-divider" />

					<div className="summary-total">
						<span>Tổng cộng</span>
						<strong>{formatPrice(total)}</strong>
					</div>

					<button
						type="button"
						className="btn summary-checkout-btn"
						disabled
					>
						Đặt hàng (Mở ở buổi 7)
					</button>

					<Link to="/" className="summary-continue-link">
						← Tiếp tục chọn trang phục
					</Link>
				</aside>
			</div>
		</div>
	);
}
