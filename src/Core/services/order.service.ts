import { api } from "./api";
import type { Order, OrderInput } from "../interfaces/api.interface";

export type OrderStatus =
	| "pending"
	| "confirmed"
	| "shipping"
	| "completed"
	| "cancelled";

export type OrderSummary = {
	id: number;
	total: number;
	status: string;
	createdAt: string;
};

export type AdminOrderItem = {
	productId: number;
	productName?: string;
	quantity: number;
	price: number;
};

export type AdminOrder = {
	id: number;
	customerName: string;
	phone: string;
	address: string;
	total: number;
	status: OrderStatus;
	createdAt: string;
	items?: AdminOrderItem[];
};

/**
 * Service giao tiếp với các API đặt hàng và tra cứu đơn hàng trên Express server.
 */
export class OrderService {
	/**
	 * Gửi thông tin khách hàng và giỏ hàng lên server để tạo đơn hàng mới (POST /orders).
	 */
	static async createOrder(input: OrderInput): Promise<Order> {
		const res = await api.post<Order>("/orders", input);
		return res.data;
	}

	/**
	 * Lấy thông tin chi tiết một đơn hàng theo mã đơn (GET /orders/:id).
	 */
	static async getOrderById(id: number): Promise<Order> {
		const res = await api.get<Order>(`/orders/${id}`);
		return res.data;
	}

	/**
	 * Lấy toàn bộ danh sách đơn hàng cho trang quản trị (GET /orders - quyền admin).
	 */
	static async getAllOrders(): Promise<AdminOrder[]> {
		const res = await api.get<AdminOrder[]>("/orders");
		return res.data;
	}

	/**
	 * Cập nhật trạng thái đơn hàng (PATCH /orders/:id/status - quyền admin).
	 */
	static async updateOrderStatus(
		id: number,
		status: OrderStatus,
	): Promise<AdminOrder> {
		const res = await api.patch<AdminOrder>(`/orders/${id}/status`, {
			status,
		});
		return res.data;
	}
}

/**
 * Lấy danh sách đơn hàng của tài khoản đang đăng nhập (GET /orders/my).
 */
export async function getMyOrders(): Promise<OrderSummary[]> {
	const res = await api.get<OrderSummary[]>("/orders/my");
	return res.data;
}
