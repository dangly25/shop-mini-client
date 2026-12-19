import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { OrderService } from "../Core/services/order.service";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

type FormData = {
	customerName: string;
	phone: string;
	address: string;
};

/**
 * Trang thanh toán & đặt hàng: kiểm tra thông tin người nhận, gửi đơn lên API,
 * xóa giỏ hàng và chuyển hướng sang trang xác nhận đơn hàng.
 */
export default function CheckoutPage() {
	const { items, count, total, clear } = useCart();
	const { user } = useAuth();
	const navigate = useNavigate();

	const [form, setForm] = useState<FormData>({
		customerName: user?.fullName ?? "",
		phone: "",
		address: "",
	});
	const [errors, setErrors] = useState<Partial<FormData>>({});
	const [submitting, setSubmitting] = useState(false);
	const [serverError, setServerError] = useState("");

	if (items.length === 0) {
		return (
			<div className="container checkout-page">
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
					<span className="section-eyebrow">CHECKOUT</span>
					<h2>Giỏ hàng đang trống</h2>
					<p>
						Vui lòng chọn ít nhất một trang phục trước khi tiến hành
						đặt hàng.
					</p>
					<Link to="/" className="btn cart-empty-btn">
						← Tiếp tục mua sắm
					</Link>
				</div>
			</div>
		);
	}

	const handleChange = (name: keyof FormData, value: string) => {
		setForm((prev) => ({ ...prev, [name]: value }));
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: undefined }));
		}
	};

	const validate = (): boolean => {
		const e: Partial<FormData> = {};
		if (form.customerName.trim().length < 2) {
			e.customerName = "Vui lòng nhập họ tên (tối thiểu 2 ký tự)";
		}
		if (!/^0\d{9}$/.test(form.phone.trim())) {
			e.phone =
				"Số điện thoại phải gồm đúng 10 chữ số, bắt đầu bằng số 0";
		}
		if (form.address.trim().length < 5) {
			e.address =
				"Vui lòng nhập địa chỉ giao hàng chi tiết (tối thiểu 5 ký tự)";
		}
		setErrors(e);
		return Object.keys(e).length === 0;
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		if (!validate()) return;

		setSubmitting(true);
		setServerError("");

		try {
			const order = await OrderService.createOrder({
				customerName: form.customerName.trim(),
				phone: form.phone.trim(),
				address: form.address.trim(),
				items: items.map((i) => ({
					productId: i.product.id,
					quantity: i.quantity,
				})),
			});

			clear();
			navigate(`/orders/${order.id}`, { replace: true });
		} catch (err) {
			setServerError(getErrorMessage(err));
		} finally {
			setSubmitting(false);
		}
	};

	return (
		<div className="container checkout-page">
			<nav className="cart-steps" aria-label="Tiến trình đặt hàng">
				<Link to="/cart" className="cart-step is-done">
					<span className="cart-step-num" aria-hidden="true">
						✓
					</span>
					<span>Giỏ hàng</span>
				</Link>
				<span className="cart-step-line is-done" aria-hidden="true" />
				<div className="cart-step is-active">
					<span className="cart-step-num">2</span>
					<span>Giao hàng</span>
				</div>
				<span className="cart-step-line" aria-hidden="true" />
				<div className="cart-step">
					<span className="cart-step-num">3</span>
					<span>Hoàn tất</span>
				</div>
			</nav>

			<div className="checkout-page-head">
				<span className="section-eyebrow">SECURE CHECKOUT</span>
				<h2 className="section-title">Xác nhận đặt hàng</h2>
			</div>

			<div className="checkout-layout">
				<form
					className="checkout-form-card"
					onSubmit={handleSubmit}
					noValidate
				>
					<div className="checkout-card-head">
						<div>
							<h3>Thông tin giao hàng</h3>
							<p>
								{user?.fullName
									? `Đã điền sẵn tên từ tài khoản ${user.fullName}.`
									: "Điền thông tin người nhận để shop liên hệ xác nhận đơn."}
							</p>
						</div>
						<span className="checkout-head-icon" aria-hidden="true">
							<svg
								width="19"
								height="19"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.9"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
								<circle cx="12" cy="10" r="3" />
							</svg>
						</span>
					</div>

					<div className="checkout-card-body">
						<div className="form-row-2">
							<div className="form-group">
								<label htmlFor="customerName">
									Họ và tên người nhận{" "}
									<span className="req-mark">*</span>
								</label>
								<input
									id="customerName"
									type="text"
									autoComplete="name"
									placeholder="Ví dụ: Lê Minh Đăng"
									value={form.customerName}
									className={
										errors.customerName ? "is-invalid" : ""
									}
									aria-invalid={Boolean(errors.customerName)}
									onChange={(e) =>
										handleChange(
											"customerName",
											e.target.value,
										)
									}
								/>
								{errors.customerName && (
									<small className="field-error">
										{errors.customerName}
									</small>
								)}
							</div>

							<div className="form-group">
								<label htmlFor="phone">
									Số điện thoại{" "}
									<span className="req-mark">*</span>
								</label>
								<input
									id="phone"
									type="tel"
									inputMode="numeric"
									autoComplete="tel"
									placeholder="Ví dụ: 0912345678"
									value={form.phone}
									className={errors.phone ? "is-invalid" : ""}
									aria-invalid={Boolean(errors.phone)}
									onChange={(e) =>
										handleChange("phone", e.target.value)
									}
								/>
								{errors.phone && (
									<small className="field-error">
										{errors.phone}
									</small>
								)}
							</div>
						</div>

						<div className="form-group">
							<label htmlFor="address">
								Địa chỉ nhận hàng{" "}
								<span className="req-mark">*</span>
							</label>
							<textarea
								id="address"
								rows={3}
								autoComplete="street-address"
								placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố..."
								value={form.address}
								className={errors.address ? "is-invalid" : ""}
								aria-invalid={Boolean(errors.address)}
								onChange={(e) =>
									handleChange("address", e.target.value)
								}
							/>
							{errors.address && (
								<small className="field-error">
									{errors.address}
								</small>
							)}
						</div>

						<div className="checkout-payment-box">
							<div className="payment-box-title">
								<span
									className="payment-radio-dot"
									aria-hidden="true"
								/>
								<div>
									<strong>
										Thanh toán khi nhận hàng (COD)
									</strong>
									<p>
										Bạn được kiểm tra trang phục & phụ kiện
										trước khi thanh toán cho shipper.
									</p>
								</div>
							</div>
							<span className="payment-tag">Mặc định</span>
						</div>

						{serverError && (
							<div className="server-error-box" role="alert">
								<span aria-hidden="true">⚠</span>
								<span>{serverError}</span>
							</div>
						)}

						<button
							className="btn summary-checkout-btn"
							type="submit"
							disabled={submitting}
						>
							{submitting
								? "Đang xử lý đơn hàng..."
								: `Xác nhận đặt hàng · ${formatPrice(total)}`}
						</button>

						<p className="checkout-submit-note">
							Bằng việc đặt hàng, shop sẽ giữ sản phẩm và liên hệ
							xác nhận trong giờ làm việc.
						</p>
					</div>
				</form>

				<aside className="cart-summary-card">
					<div className="cart-summary-head">
						<h3>Đơn hàng của bạn</h3>
						<span>{count} món</span>
					</div>

					<div className="cart-summary-body">
						<div className="checkout-items-list">
							{items.map(({ product, quantity }) => (
								<div
									key={product.id}
									className="checkout-item-line"
								>
									<div className="checkout-item-thumb">
										<img
											src={
												product.image ||
												"https://placehold.co/400x300?text=ShopMini"
											}
											alt={product.name}
										/>
										<span className="checkout-item-badge">
											{quantity}
										</span>
									</div>

									<div className="checkout-item-info">
										<strong>{product.name}</strong>
										<span className="checkout-item-qty">
											{formatPrice(product.price)} ×{" "}
											{quantity}
										</span>
									</div>

									<span className="checkout-item-price">
										{formatPrice(product.price * quantity)}
									</span>
								</div>
							))}
						</div>

						<div className="checkout-summary-divider" />

						<div className="summary-line">
							<span>Tạm tính ({count} món)</span>
							<strong>{formatPrice(total)}</strong>
						</div>

						<div className="summary-line">
							<span>Phí giao hàng</span>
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
							<small>Thanh toán trực tiếp khi nhận hàng</small>
						</div>

						<Link to="/cart" className="summary-continue-link">
							← Quay lại chỉnh sửa giỏ hàng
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
								<span>✓</span> Đóng gói hộp chống nhăn giữ form
							</li>
						</ul>
					</div>
				</aside>
			</div>
		</div>
	);
}
