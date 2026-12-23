import type { Product } from "../Models/products";

/**
 * Kiểu dữ liệu danh mục sản phẩm trả về từ API /categories.
 */
export interface Category {
	id: number;
	name: string;
	productCount?: number;
}

/**
 * Các giá trị sắp xếp hợp lệ mà API /products hỗ trợ.
 */
export type ProductSort = "newest" | "price_asc" | "price_desc";

/**
 * Kiểu dữ liệu tham số truy vấn (query params) gửi lên API /products.
 */
export type ProductQuery = {
	keyword?: string;
	categoryId?: number;
	sort?: ProductSort;
	page?: number;
	limit?: number;
};

/**
 * Cấu trúc dữ liệu phân trang sản phẩm trả về từ API /products.
 */
export type ProductPage = {
	items: Product[];
	total: number;
	page: number;
	totalPages: number;
};

/**
 * Cấu trúc dữ liệu gửi lên khi tạo đơn hàng mới (POST /orders).
 */
export type OrderInput = {
	customerName: string;
	phone: string;
	address: string;
	items: { productId: number; quantity: number }[];
};

/**
 * Cấu trúc dữ liệu chi tiết một đơn hàng trả về từ API /orders.
 */
export type Order = {
	id: number;
	customerName: string;
	phone: string;
	address: string;
	total: number;
	status: string;
	createdAt: string;
	items: {
		productId: number;
		name: string;
		quantity: number;
		unitPrice: number;
	}[];
};
