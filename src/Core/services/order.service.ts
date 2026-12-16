import { api } from "./api";
import type { Order, OrderInput } from "../interfaces/api.interface";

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
}
