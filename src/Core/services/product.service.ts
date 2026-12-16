import { api } from "./api";
import type { Product } from "../Models/products";
import type {
	Category,
	ProductPage,
	ProductQuery,
} from "../interfaces/api.interface";

/**
 * Service giao tiếp với các API liên quan đến sản phẩm và danh mục trên Express server.
 */
export class ProductService {
	/**
	 * Gọi API lấy danh sách sản phẩm có hỗ trợ lọc, sắp xếp và phân trang từ server.
	 */
	static async getProducts(query: ProductQuery = {}): Promise<ProductPage> {
		const res = await api.get<ProductPage>("/products", { params: query });
		return res.data;
	}

	/**
	 * Gọi API lấy thông tin chi tiết một sản phẩm theo ID.
	 */
	static async getProductById(id: number): Promise<Product> {
		const res = await api.get<Product>(`/products/${id}`);
		return res.data;
	}

	/**
	 * Gọi API lấy toàn bộ danh sách danh mục từ MySQL.
	 */
	static async getCategories(): Promise<Category[]> {
		const res = await api.get<Category[]>("/categories");
		return res.data;
	}
}
