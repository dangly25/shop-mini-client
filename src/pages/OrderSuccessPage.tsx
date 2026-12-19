import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../Core/interfaces/api.interface";
import { OrderService } from "../Core/services/order.service";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

const ORDER_STATUS_LABELS: Record<string, string> = {
	pending: "Chờ xác nhận",
	confirmed: "Đã xác nhận",
	shipping: "Đang giao hàng",
	done: "Hoàn thành",
	cancelled: "Đã hủy",
};

/**
 * Trang xác nhận đặt hàng thành công: tải thông tin đơn hàng từ API theo ID trên URL
 * và hiển thị mã đơn, thông tin người nhận cùng bảng chi tiết từng sản phẩm.
 */
export default function OrderSuccessPage() {
	const { id } = useParams();
	const [order, setOrder] = useState<Order | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		setLoading(true);
		OrderService.getOrderById(Number(id))
			.then((data) => {
				setOrder(data);
				setError("");
			})
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	}, [id]);

	if (loading) {
		return (
			<div className="container order-success-page">
				<div className="order-loading-card">
					<span className="order-spinner" aria-hidden="true" />
					<p>Đang tải thông tin đơn hàng...</p>
				</div>
			</div>
		);
	}

	if (error || !order) {
		return (
			<div className="container order-success-page">
				<div className="cart-empty-card">
					<div className="cart-empty-icon" aria-hidden="true">
						✿
					</div>
					<span className="section-eyebrow">ORDER NOT FOUND</span>
					<h2>Không tìm thấy đơn hàng</h2>
					<p className="order-error-msg">
						{error || "Đơn hàng không tồn tại hoặc đã bị xóa."}
					</p>
					<Link to="/" className="btn cart-empty-btn">
						← Quay về trang chủ
					</Link>
				</div>
			</div>
		);
	}

	const totalItems = order.items.reduce(
		(sum, item) => sum + item.quantity,
		0,
	);
	const statusLabel = ORDER_STATUS_LABELS[order.status] ?? order.status;

	return (
		<div className="container order-success-page">
			<nav className="cart-steps" aria-label="Tiến trình đặt hàng">
				<Link to="/cart" className="cart-step is-done">
					<span className="cart-step-num" aria-hidden="true">
						✓
					</span>
					<span>Giỏ hàng</span>
				</Link>
				<span className="cart-step-line is-done" aria-hidden="true" />
				<div className="cart-step is-done">
					<span className="cart-step-num" aria-hidden="true">
						✓
					</span>
					<span>Giao hàng</span>
				</div>
				<span className="cart-step-line is-done" aria-hidden="true" />
				<div className="cart-step is-done is-final">
					<span className="cart-step-num" aria-hidden="true">
						✓
					</span>
					<span>Hoàn tất</span>
				</div>
			</nav>

			<div className="order-success-card">
				<div className="order-success-header">
					<div className="success-checkmark" aria-hidden="true">
						<svg
							width="28"
							height="28"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.8"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M20 6 9 17l-5-5" />
						</svg>
					</div>
					<span className="section-eyebrow">ORDER CONFIRMED</span>
					<h1>Đặt hàng thành công!</h1>
					<p>
						Cảm ơn bạn đã tin tưởng{" "}
						<strong>Đăng Ly My · Cosplay Store</strong>. Đơn hàng
						của bạn đã được ghi nhận vào hệ thống.
					</p>
					<div className="order-code-chip">
						<span>Mã đơn hàng:</span>
						<strong>#{order.id}</strong>
					</div>
				</div>

				<div className="order-success-body">
					<div className="order-info-grid">
						<div className="order-info-box">
							<div className="order-info-head">
								<span
									className="order-info-icon"
									aria-hidden="true"
								>
									<svg
										width="16"
										height="16"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
										<circle cx="12" cy="10" r="3" />
									</svg>
								</span>
								<h3>Thông tin người nhận</h3>
							</div>

							<div className="order-info-list">
								<div className="order-info-row">
									<span className="order-info-label">
										Họ tên
									</span>
									<strong>{order.customerName}</strong>
								</div>
								<div className="order-info-row">
									<span className="order-info-label">
										Số điện thoại
									</span>
									<strong>{order.phone}</strong>
								</div>
								<div className="order-info-row">
									<span className="order-info-label">
										Địa chỉ
									</span>
									<strong>{order.address}</strong>
								</div>
							</div>
						</div>

						<div className="order-info-box">
							<div className="order-info-head">
								<span
									className="order-info-icon"
									aria-hidden="true"
								>
									<svg
										width="16"
										height="16"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									>
										<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
										<path d="M14 2v6h6" />
										<path d="M8 13h8" />
										<path d="M8 17h5" />
									</svg>
								</span>
								<h3>Thông tin đơn hàng</h3>
							</div>

							<div className="order-info-list">
								<div className="order-info-row">
									<span className="order-info-label">
										Mã đơn
									</span>
									<strong className="order-id-text">
										#{order.id}
									</strong>
								</div>
								<div className="order-info-row">
									<span className="order-info-label">
										Trạng thái
									</span>
									<span>
										<span
											className={`order-status-pill order-status-pill--${order.status}`}
										>
											{statusLabel}
										</span>
									</span>
								</div>
								<div className="order-info-row">
									<span className="order-info-label">
										Ngày đặt
									</span>
									<strong>
										{new Date(
											order.createdAt,
										).toLocaleString("vi-VN")}
									</strong>
								</div>
								<div className="order-info-row">
									<span className="order-info-label">
										Thanh toán
									</span>
									<strong>COD (khi nhận hàng)</strong>
								</div>
							</div>
						</div>
					</div>

					<div className="order-items-section">
						<div className="order-items-head">
							<h3>Chi tiết sản phẩm</h3>
							<span className="cart-count-pill">
								{totalItems} món
							</span>
						</div>

						<div className="order-items-table-wrapper">
							<table className="order-table">
								<thead>
									<tr>
										<th>Sản phẩm</th>
										<th>Đơn giá</th>
										<th>Số lượng</th>
										<th>Thành tiền</th>
									</tr>
								</thead>
								<tbody>
									{order.items.map((item) => (
										<tr key={item.productId}>
											<td>
												<Link
													to={`/products/${item.productId}`}
												>
													{item.name}
												</Link>
											</td>
											<td>
												{formatPrice(item.unitPrice)}
											</td>
											<td>
												<span className="order-qty-badge">
													× {item.quantity}
												</span>
											</td>
											<td>
												<strong>
													{formatPrice(
														item.unitPrice *
															item.quantity,
													)}
												</strong>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>

					<div className="order-total-panel">
						<div className="summary-line">
							<span>Tạm tính ({totalItems} món)</span>
							<strong>{formatPrice(order.total)}</strong>
						</div>
						<div className="summary-line">
							<span>Phí giao hàng</span>
							<span className="summary-free-pill">Miễn phí</span>
						</div>
						<div className="summary-line">
							<span>Đóng gói chống nhăn</span>
							<span className="summary-included">Đi kèm</span>
						</div>
						<div className="order-grand-total">
							<span>Tổng thanh toán</span>
							<strong>{formatPrice(order.total)}</strong>
						</div>
					</div>

					<div className="order-success-footer">
						<Link
							to="/my-orders"
							className="btn btn-outline order-action-btn"
						>
							Xem đơn hàng của tôi
						</Link>

						<Link
							to="/"
							className="btn order-action-btn order-action-primary"
						>
							Tiếp tục khám phá trang phục →
						</Link>
					</div>

					<p className="order-success-note">
						Shop sẽ liên hệ qua số điện thoại người nhận để xác nhận
						lại đơn hàng trước khi gửi đi.
					</p>
				</div>
			</div>
		</div>
	);
}
