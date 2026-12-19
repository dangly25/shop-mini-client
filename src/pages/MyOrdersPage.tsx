import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyOrders } from "../Core/services/order.service";
import type { OrderSummary } from "../Core/services/order.service";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

export default function MyOrdersPage() {
	const [orders, setOrders] = useState<OrderSummary[] | null>(null);
	const [error, setError] = useState("");

	useEffect(() => {
		getMyOrders()
			.then(setOrders)
			.catch((err) => setError(getErrorMessage(err)));
	}, []);

	if (error) return <p className="container status error">{error}</p>;
	if (!orders) return <p className="container status">Đang tải...</p>;

	return (
		<div className="container">
			<h2 className="section-title">Đơn hàng của tôi</h2>
			{orders.length === 0 ? (
				<p className="empty">Bạn chưa có đơn hàng nào.</p>
			) : (
				<table className="cart-table">
					<thead>
						<tr>
							<th>Mã đơn</th>
							<th>Ngày đặt</th>
							<th>Tổng tiền</th>
							<th>Trạng thái</th>
						</tr>
					</thead>
					<tbody>
						{orders.map((o) => (
							<tr key={o.id}>
								<td>
									<Link to={`/orders/${o.id}`}>#{o.id}</Link>
								</td>
								<td>
									{new Date(o.createdAt).toLocaleString(
										"vi-VN",
									)}
								</td>
								<td>{formatPrice(o.total)}</td>
								<td>
									<span
										className={`order-status-pill order-status-pill--${o.status}`}
									>
										{o.status}
									</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			)}
		</div>
	);
}
