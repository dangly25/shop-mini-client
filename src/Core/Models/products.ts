/**
 * Định nghĩa kiểu dữ liệu cho một sản phẩm trả về từ API MySQL.
 */
export type Product = {
	id: number;
	name: string;
	price: number;
	image: string;
	category: string;
	categoryId?: number;
	stock: number;
	description?: string;
};
