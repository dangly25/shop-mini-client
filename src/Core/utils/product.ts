import type { Product } from "../interfaces";

/**
 * Kiểu quy định thứ tự sắp xếp giá sản phẩm: tăng dần (asc) hoặc giảm dần (desc).
 */
export type SortOrder = "asc" | "desc";

/**
 * Kiểu dữ liệu chứa các tiêu chí lọc và sắp xếp danh sách sản phẩm.
 */
export type ProductFilter = {
	keyword?: string;
	category?: string;
	maxPrice?: number;
	sort?: SortOrder;
};

/**
 * Trích xuất danh sách các tên danh mục duy nhất (không trùng lặp) từ mảng sản phẩm.
 */
export function getCategories(products: Product[]): string[] {
	return [...new Set(products.map((p) => p.category))];
}

/**
 * Lọc danh sách sản phẩm theo từ khóa, danh mục, giá tối đa và sắp xếp theo giá.
 */
export function filterProducts(
	products: Product[],
	filter: ProductFilter = {},
): Product[] {
	const { keyword = "", category, maxPrice, sort } = filter;
	const kw = keyword.trim().toLowerCase();

	const result = products.filter((p) => {
		const matchKeyword = p.name.toLowerCase().includes(kw);
		const matchCategory = !category || p.category === category;
		const matchPrice = maxPrice === undefined || p.price <= maxPrice;
		return matchKeyword && matchCategory && matchPrice;
	});

	if (sort === "asc") return [...result].sort((a, b) => a.price - b.price);
	if (sort === "desc") return [...result].sort((a, b) => b.price - a.price);
	return result;
}
