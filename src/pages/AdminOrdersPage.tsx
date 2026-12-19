import { useEffect, useState } from "react";
import { OrderService } from "../Core/services/order.service";
import type { AdminOrder, OrderStatus } from "../Core/services/order.service";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";

const STATUS_LABELS: Record<OrderStatus, string> = {
	pending: "Chờ xác nhận",
	confirmed: "Đã xác nhận",
	shipping: "Đang giao hàng",
	completed: "Hoàn thành",
	cancelled: "Đã hủy",
};

const STATUS_COLORS: Record<OrderStatus, string> = {
	pending: "#d97706",
	confirmed: "#2563eb",
	shipping: "#7c3aed",
	completed: "#16a34a",
	cancelled: "#dc2626",
};

const STATUS_OPTIONS = Object.keys(STATUS_LABELS) as OrderStatus[];

function formatOrderDate(value: string): string {
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return date.toLocaleDateString("vi-VN");
}

export default function AdminOrdersPage() {
	const [orders, setOrders] = useState<AdminOrder[]>([]);
	const [filterStatus, setFilterStatus] = useState<string>("all");
	const [loading, setLoading] = useState(true);
	const [updatingId, setUpdatingId] = useState<number | null>(null);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");

	const loadOrders = () => {
		setLoading(true);
		setError("");
		OrderService.getAllOrders()
			.then((data) => setOrders(data))
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	};

	useEffect(() => {
		loadOrders();
	}, []);

	const handleStatusChange = async (
		order: AdminOrder,
		newStatus: OrderStatus,
	) => {
		if (order.status === newStatus) return;
		setUpdatingId(order.id);
		setError("");
		setMessage("");

		try {
			await OrderService.updateOrderStatus(order.id, newStatus);
			setMessage(
				`Đã cập nhật đơn #${order.id} sang "${STATUS_LABELS[newStatus]}"`,
			);
			setOrders((prev) =>
				prev.map((o) =>
					o.id === order.id ? { ...o, status: newStatus } : o,
				),
			);
		} catch (err) {
			setError(getErrorMessage(err));
		} finally {
			setUpdatingId(null);
		}
	};

	const filteredOrders =
		filterStatus === "all"
			? orders
			: orders.filter((o) => o.status === filterStatus);

	return (
		<div className="container admin-page">
			<div className="admin-header">
				<h2 className="section-title">Quản trị & Duyệt đơn hàng</h2>
				<span className="admin-count">{orders.length} đơn hàng</span>
			</div>

			<div className="admin-filter-bar">
				<button
					type="button"
					className={`admin-filter-btn ${filterStatus === "all" ? "active" : ""}`}
					onClick={() => setFilterStatus("all")}
				>
					Tất cả ({orders.length})
				</button>
				{STATUS_OPTIONS.map((st) => (
					<button
						key={st}
						type="button"
						className={`admin-filter-btn ${filterStatus === st ? "active" : ""}`}
						onClick={() => setFilterStatus(st)}
					>
						{STATUS_LABELS[st]} (
						{orders.filter((o) => o.status === st).length})
					</button>
				))}
			</div>

			{error && (
				<p className="admin-alert admin-alert--error">{error}</p>
			)}
			{message && (
				<p className="admin-alert admin-alert--success">{message}</p>
			)}

			<div className="admin-card">
				<div className="admin-table-wrap">
					{loading ? (
						<p className="admin-empty">
							Đang tải danh sách đơn hàng...
						</p>
					) : (
						<table className="admin-table">
							<thead>
								<tr>
									<th>Mã đơn</th>
									<th>Khách hàng</th>
									<th>Địa chỉ giao</th>
									<th>Tổng tiền</th>
									<th>Ngày đặt</th>
									<th>Trạng thái</th>
									<th>Duyệt trạng thái</th>
								</tr>
							</thead>
							<tbody>
								{filteredOrders.length === 0 ? (
									<tr>
										<td
											colSpan={7}
											className="admin-empty"
										>
											Không có đơn hàng nào.
										</td>
									</tr>
								) : (
									filteredOrders.map((order) => {
										const isLocked =
											order.status === "cancelled" ||
											order.status === "completed";

										return (
											<tr key={order.id}>
												<td className="admin-id">
													#{order.id}
												</td>
												<td>
													<div>
														{order.customerName}
													</div>
													<span className="admin-subtext">
														{order.phone}
													</span>
												</td>
												<td>{order.address}</td>
												<td className="admin-price">
													{formatPrice(
														Number(order.total),
													)}
												</td>
												<td>
													{formatOrderDate(
														order.createdAt,
													)}
												</td>
												<td>
													<span
														className="admin-status-pill"
														style={{
															backgroundColor:
																STATUS_COLORS[
																	order.status
																] || "#6b7280",
														}}
													>
														{STATUS_LABELS[
															order.status
														] || order.status}
													</span>
												</td>
												<td>
													<select
														className="admin-select"
														value={order.status}
														disabled={
															isLocked ||
															updatingId ===
																order.id
														}
														onChange={(e) =>
															handleStatusChange(
																order,
																e.target
																	.value as OrderStatus,
															)
														}
													>
														{STATUS_OPTIONS.map(
															(st) => (
																<option
																	key={st}
																	value={st}
																>
																	{
																		STATUS_LABELS[
																			st
																		]
																	}
																</option>
															),
														)}
													</select>
												</td>
											</tr>
										);
									})
								)}
							</tbody>
						</table>
					)}
				</div>
			</div>
		</div>
	);
}
