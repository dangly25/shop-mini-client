import { api } from "./api";
import type { Product } from "../Models/products";
import type {
	Category,
	ProductPage,
	ProductQuery,
} from "../interfaces/api.interface";

export type ProductInput = {
	name: string;
	price: number;
	stock: number;
	categoryId: number;
	image: string;
	description: string;
};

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

	/**
	 * Gọi API tạo sản phẩm mới (yêu cầu quyền admin).
	 */
	static async createProduct(input: ProductInput): Promise<Product> {
		const res = await api.post<Product>("/products", input);
		return res.data;
	}

	/**
	 * Gọi API cập nhật thông tin sản phẩm theo ID (yêu cầu quyền admin).
	 */
	static async updateProduct(
		id: number,
		input: ProductInput,
	): Promise<Product> {
		const res = await api.put<Product>(`/products/${id}`, input);
		return res.data;
	}

	/**
	 * Gọi API xóa sản phẩm theo ID (yêu cầu quyền admin).
	 */
	static async deleteProduct(id: number): Promise<void> {
		await api.delete(`/products/${id}`);
	}
	/**
	 * hàm upload ảnh
	 * @param file 
	 * @returns 
	 */
	static async uploadImage(file: File): Promise<string> {
		const formData = new FormData();
		formData.append("image", file);
		const { data } = await api.post<{ imageUrl: string }>(
			"/products/upload",
			formData,
			{
				headers: { "Content-Type": "multipart/form-data" },
			},
		);
		return data.imageUrl;
	}

}
