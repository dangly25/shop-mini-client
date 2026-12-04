// import type { BaseIdentity } from "../BaseModel";
/**
 * Định nghĩa kiểu dữ liệu cho một sản phẩm trong hệ thống.
 */
export type Product = {
	id: number;
	name: string;
	price: number;
	image: string;
	category: string;
	stock: number;
	description?: string;
};
