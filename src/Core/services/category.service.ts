import { api } from "./api";
import type { Category } from "../interfaces/api.interface";

export interface CategoryInput {
	name: string;
}

export class CategoryService {
	static async getCategories(): Promise<Category[]> {
		const { data } = await api.get<Category[]>("/categories");
		return data;
	}

	static async createCategory(payload: CategoryInput): Promise<Category> {
		const { data } = await api.post<Category>("/categories", payload);
		return data;
	}

	static async updateCategory(
		id: number,
		payload: CategoryInput,
	): Promise<Category> {
		const { data } = await api.put<Category>(`/categories/${id}`, payload);
		return data;
	}

	static async deleteCategory(id: number): Promise<void> {
		await api.delete(`/categories/${id}`);
	}
}
