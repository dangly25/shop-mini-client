import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../Core/utils/format";

/**
 * Trang giỏ hàng: bố cục 2 cột gồm danh sách sản phẩm theo bảng rõ ràng
 * và thẻ tóm tắt nổi bật dẫn sang trang thanh toán.
 */
export default function CartPage() {
	const { items, count, total, changeQuantity, remove, clear } = useCart();

	if (items.length === 0) {
		return (
			<div className="container cart-page">
				<div className="cart-empty-card">
					<div className="cart-empty-icon" aria-hidden="true">
						<svg
							width="34"
							height="34"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="1.6"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
							<path d="M3 6h18" />
							<path d="M16 10a4 4 0 0 1-8 0" />
						</svg>
					</div>
					<span className="section-eyebrow">YOUR SHOPPING BAG</span>
					<h2>Giỏ hàng của bạn đang trống</h2>
					<p>
						Hãy khám phá bộ sưu tập và chọn cho mình bộ trang phục
						cosplay ưng ý nhất nhé.
					</p>
					<Link to="/" className="btn cart-empty-btn">
						Khám phá bộ sưu tập →
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="container cart-page">
			<nav className="cart-steps" aria-label="Tiến trình đặt hàng">
				<div className="cart-step is-active">
					<span className="cart-step-num">1</span>
					<span>Giỏ hàng</span>
				</div>
				<span className="cart-step-line" aria-hidden="true" />
				<div className="cart-step">
					<span className="cart-step-num">2</span>
					<span>Giao hàng</span>
				</div>
				<span className="cart-step-line" aria-hidden="true" />
				<div className="cart-step">
					<span className="cart-step-num">3</span>
					<span>Hoàn tất</span>
				</div>
			</nav>

			<div className="cart-page-head">
				<div className="cart-heading-group">
					<span className="section-eyebrow">YOUR SHOPPING BAG</span>
					<div className="cart-title-row">
						<h2 className="section-title">Giỏ hàng của bạn</h2>
						<span className="cart-count-pill">{count} món</span>
					</div>
				</div>

				<button
					type="button"
					className="cart-clear-btn"
					onClick={clear}
				>
					<svg
						width="15"
						height="15"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.9"
						strokeLinecap="round"
						strokeLinejoin="round"
						aria-hidden="true"
					>
						<path d="M3 6h18" />
						<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
						<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
					</svg>
					<span>Xóa tất cả</span>
				</button>
			</div>

			<div className="cart-layout">
				<div className="cart-left-col">
					<div className="cart-benefit-banner">
						<span className="cart-benefit-icon" aria-hidden="true">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.9"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
								<path d="M15 18H9" />
								<path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
								<circle cx="17" cy="18" r="2" />
								<circle cx="7" cy="18" r="2" />
							</svg>
						</span>
						<p>
							Đơn hàng của bạn được{" "}
							<strong>miễn phí vận chuyển</strong> và đóng gói hộp
							chống nhăn giữ form trang phục.
						</p>
					</div>

					<div className="cart-items-card">
						<div className="cart-table-head" aria-hidden="true">
							<span>Sản phẩm</span>
							<span>Số lượng</span>
							<span>Thành tiền</span>
						</div>

						{items.map(({ product, quantity }) => {
							const atMax = quantity >= product.stock;
							const lowStock =
								product.stock > 0 && product.stock <= 5;

							return (
								<div key={product.id} className="cart-row">
									<Link
										to={`/products/${product.id}`}
										className="cart-thumb"
									>
										<img
											src={
												product.image ||
												"https://placehold.co/400x300?text=ShopMini"
											}
											alt={product.name}
										/>
									</Link>

									<div className="cart-row-info">
										<span className="cart-row-category">
											{product.category}
										</span>
										<Link
											to={`/products/${product.id}`}
											className="cart-row-title"
										>
											{product.name}
										</Link>
										<div className="cart-row-meta">
											<span className="cart-row-unit-price">
												{formatPrice(product.price)} /
												bộ
											</span>
											<span
												className={`cart-stock-tag ${
													lowStock
														? "is-low"
														: "is-ok"
												}`}
											>
												{lowStock
													? `Chỉ còn ${product.stock}`
													: `Còn ${product.stock} bộ`}
											</span>
										</div>
									</div>

									<div className="cart-qty-wrap">
										<div className="qty">
											<button
												type="button"
												onClick={() =>
													changeQuantity(
														product.id,
														quantity - 1,
													)
												}
												title={
													quantity <= 1
														? "Xóa khỏi giỏ"
														: "Giảm số lượng"
												}
												aria-label="Giảm số lượng"
											>
												−
											</button>
											<span>{quantity}</span>
											<button
												type="button"
												onClick={() =>
													changeQuantity(
														product.id,
														quantity + 1,
													)
												}
												disabled={atMax}
												aria-label="Tăng số lượng"
											>
												+
											</button>
										</div>
										{atMax && (
											<span className="cart-max-note">
												Tối đa trong kho
											</span>
										)}
									</div>

									<div className="cart-row-subtotal">
										<strong className="cart-subtotal-price">
											{formatPrice(
												product.price * quantity,
											)}
										</strong>
										<button
											type="button"
											className="cart-remove-btn"
											onClick={() => remove(product.id)}
										>
											<svg
												width="13"
												height="13"
												viewBox="0 0 24 24"
												fill="none"
												stroke="currentColor"
												strokeWidth="2"
												strokeLinecap="round"
												strokeLinejoin="round"
												aria-hidden="true"
											>
												<path d="M3 6h18" />
												<path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
												<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
											</svg>
											<span>Xóa</span>
										</button>
									</div>
								</div>
							);
						})}
					</div>
				</div>

				<aside className="cart-summary-card">
					<div className="cart-summary-head">
						<h3>Tóm tắt đơn hàng</h3>
						<span>{count} sản phẩm</span>
					</div>

					<div className="cart-summary-body">
						<div className="summary-line">
							<span>Tạm tính ({count} món)</span>
							<strong>{formatPrice(total)}</strong>
						</div>

						<div className="summary-line">
							<span>Phí vận chuyển</span>
							<span className="summary-free-pill">Miễn phí</span>
						</div>

						<div className="summary-line">
							<span>Đóng gói chống nhăn</span>
							<span className="summary-included">Đi kèm</span>
						</div>

						<div className="summary-total-box">
							<div className="summary-total">
								<span>Tổng thanh toán</span>
								<strong>{formatPrice(total)}</strong>
							</div>
							<small>
								Đã bao gồm chi phí đóng gói bảo vệ form
							</small>
						</div>

						<Link
							to="/checkout"
							className="btn summary-checkout-btn"
						>
							Tiến hành đặt hàng →
						</Link>

						<Link to="/" className="summary-continue-link">
							← Tiếp tục chọn trang phục
						</Link>

						<ul className="summary-perks">
							<li>
								<span>✓</span> Kiểm tra trang phục trước khi
								thanh toán
							</li>
							<li>
								<span>✓</span> Hỗ trợ đổi size trong vòng 3 ngày
							</li>
							<li>
								<span>✓</span> Giữ nguyên form nhờ hộp chuyên
								dụng
							</li>
						</ul>
					</div>
				</aside>
			</div>
		</div>
	);
}
