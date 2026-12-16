import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../Core/interfaces/api.interface";
import { OrderService } from "../Core/services/order.service";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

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
			<div className="container status-box">
				<p>Đang tải thông tin đơn hàng...</p>
			</div>
		);
	}

	if (error || !order) {
		return (
			<div className="container status-box">
				<span className="status-icon">✿</span>
				<h2>Không tìm thấy đơn hàng</h2>
				<p className="error-text">
					{error || "Đơn hàng không tồn tại."}
				</p>
				<Link
					to="/"
					className="btn"
					style={{ display: "inline-block", marginTop: "1rem" }}
				>
					← Quay về trang chủ
				</Link>
			</div>
		);
	}

	return (
		<div className="container order-success-page">
			<div className="order-success-card">
				<div className="order-success-header">
					<div className="success-checkmark">✓</div>
					<span className="section-eyebrow">ORDER CONFIRMED</span>
					<h1>Đặt hàng thành công!</h1>
					<p>
						Cảm ơn bạn đã tin tưởng{" "}
						<strong>Đăng Ly My · Cosplay Store</strong>. Đơn hàng{" "}
						<strong>#{order.id}</strong> của bạn đã được ghi nhận
						vào hệ thống.
					</p>
				</div>

				<div className="order-info-grid">
					<div className="order-info-box">
						<h3>Thông tin người nhận</h3>
						<p>
							<strong>Họ tên:</strong> {order.customerName}
						</p>
						<p>
							<strong>Số điện thoại:</strong> {order.phone}
						</p>
						<p>
							<strong>Địa chỉ:</strong> {order.address}
						</p>
					</div>

					<div className="order-info-box">
						<h3>Thông tin đơn hàng</h3>
						<p>
							<strong>Mã đơn hàng:</strong> #{order.id}
						</p>
						<p>
							<strong>Trạng thái:</strong>{" "}
							<span className="order-status-pill">
								{order.status}
							</span>
						</p>
						<p>
							<strong>Ngày đặt:</strong>{" "}
							{new Date(order.createdAt).toLocaleString("vi-VN")}
						</p>
					</div>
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
									<td>{formatPrice(item.unitPrice)}</td>
									<td>{item.quantity}</td>
									<td>
										<strong>
											{formatPrice(
												item.unitPrice * item.quantity,
											)}
										</strong>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="order-success-footer">
					<div className="order-grand-total">
						<span>Tổng thanh toán:</span>
						<strong>{formatPrice(order.total)}</strong>
					</div>

					<Link to="/" className="btn">
						← Tiếp tục khám phá trang phục
					</Link>
				</div>
			</div>
		</div>
	);
}
