import type { Product } from "../Models/products";

/**
 * Đường dẫn tới file JSON tĩnh trong thư mục public (đóng vai trò API giả ở Lab 4).
 */
const DATA_URL = "/public/data/products.json";

/**
 * Service chịu trách nhiệm giao tiếp và lấy dữ liệu sản phẩm từ nguồn dữ liệu.
 */
export class ProductService {
	/**
	 * Gọi fetch để lấy toàn bộ danh sách sản phẩm từ file JSON.
	 * fetch là hàm bất đồng bộ, kiểu trả về là Promise, cần async,await
	 */
	static async getProducts(): Promise<Product[]> {
		const res = await fetch(DATA_URL);
		if (!res.ok) {
			throw new Error(
				`không tải được danh sách sản phẩm (mã lỗi ${res.status})`,
			);
		}
		return res.json() as Promise<Product[]>;
	}

	/**
	 * Tìm và trả về thông tin chi tiết một sản phẩm theo ID.
	 */
	static async getProductById(id: number): Promise<Product | undefined> {
		const products = await this.getProducts();
		return products.find((item) => item.id === id);
	}
}
