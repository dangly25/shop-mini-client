import { products } from "../Core/data/products";
import { KeyValueDropdown } from "../Core/BaseModel";
import GenericList from "./common/GenericList";

/**
 * Component hiển thị danh sách danh mục sản phẩm sử dụng GenericList và KeyValueDropdown.
 */
export default function CategoryList() {
	const uniqueCategories = [...new Set(products.map((p) => p.category))];

	const categoryItems: KeyValueDropdown<string>[] = uniqueCategories.map(
		(category) => new KeyValueDropdown(category, category),
	);

	return (
		<section className="container category-section">
			<h2 className="section-title">Danh mục sản phẩm</h2>

			<GenericList<KeyValueDropdown<string>>
				items={categoryItems}
				getKey={(item) => item.key}
				renderItem={(item) => (
					<button className="category-item">{item.value}</button>
				)}
				emptyMessage="Chưa có danh mục"
				className="category-list"
			/>
		</section>
	);
}
