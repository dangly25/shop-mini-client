import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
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
	const navigate = useNavigate();

	const [form, setForm] = useState<FormData>({
		customerName: "",
		phone: "",
		address: "",
	});
	const [errors, setErrors] = useState<Partial<FormData>>({});
	const [submitting, setSubmitting] = useState(false);
	const [serverError, setServerError] = useState("");

	if (items.length === 0) {
		return (
			<div className="container status-box">
				<span className="status-icon">♡</span>
				<h2>Giỏ hàng đang trống</h2>
				<p>
					Vui lòng chọn ít nhất một trang phục trước khi tiến hành đặt
					hàng.
				</p>
				<Link
					to="/"
					className="btn"
					style={{ display: "inline-block", marginTop: "1rem" }}
				>
					← Tiếp tục mua sắm
				</Link>
			</div>
		);
	}

	/**
	 * Cập nhật giá trị từng trường nhập liệu trong form.
	 */
	const handleChange = (name: keyof FormData, value: string) => {
		setForm((prev) => ({ ...prev, [name]: value }));
		if (errors[name]) {
			setErrors((prev) => ({ ...prev, [name]: undefined }));
		}
	};

	/**
	 * Kiểm tra dữ liệu hợp lệ ở phía client trước khi gửi request lên server.
	 */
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

	/**
	 * Xử lý sự kiện gửi form đặt hàng lên API POST /orders.
	 */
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
			<nav className="breadcrumb">
				<Link to="/">Trang chủ</Link>
				<span>/</span>
				<Link to="/cart">Giỏ hàng</Link>
				<span>/</span>
				<strong>Đặt hàng</strong>
			</nav>

			<div className="checkout-layout">
				<form
					className="checkout-form-card"
					onSubmit={handleSubmit}
					noValidate
				>
					<span className="section-eyebrow">SHIPPING DETAILS</span>
					<h2>Thông tin giao hàng</h2>

					<div className="form-group">
						<label htmlFor="customerName">
							Họ và tên người nhận *
						</label>
						<input
							id="customerName"
							type="text"
							placeholder="Ví dụ: Lê Minh Đăng"
							value={form.customerName}
							onChange={(e) =>
								handleChange("customerName", e.target.value)
							}
						/>
						{errors.customerName && (
							<small className="field-error">
								{errors.customerName}
							</small>
						)}
					</div>

					<div className="form-group">
						<label htmlFor="phone">Số điện thoại *</label>
						<input
							id="phone"
							type="tel"
							placeholder="Ví dụ: 0912345678"
							value={form.phone}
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

					<div className="form-group">
						<label htmlFor="address">Địa chỉ nhận hàng *</label>
						<textarea
							id="address"
							rows={3}
							placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố..."
							value={form.address}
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

					{serverError && (
						<div className="server-error-box">{serverError}</div>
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
				</form>

				<aside className="cart-summary-card">
					<h3>Đơn hàng của bạn ({count} món)</h3>

					<div className="checkout-items-list">
						{items.map(({ product, quantity }) => (
							<div
								key={product.id}
								className="checkout-item-line"
							>
								<div>
									<strong>{product.name}</strong>
									<span className="checkout-item-qty">
										{" "}
										× {quantity}
									</span>
								</div>
								<span>
									{formatPrice(product.price * quantity)}
								</span>
							</div>
						))}
					</div>

					<div className="summary-divider" />

					<div className="summary-line">
						<span>Phí giao hàng</span>
						<span>Miễn phí</span>
					</div>

					<div className="summary-total">
						<span>Tổng thanh toán</span>
						<strong>{formatPrice(total)}</strong>
					</div>

					<Link to="/cart" className="summary-continue-link">
						← Quay lại chỉnh sửa giỏ hàng
					</Link>
				</aside>
			</div>
		</div>
	);
}
