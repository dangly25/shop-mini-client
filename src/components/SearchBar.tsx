import type { Category, ProductSort } from "../Core/interfaces/api.interface";

type Props = {
	keyword: string;
	categoryId: string;
	sort: ProductSort;
	categories: Category[];
	onKeywordChange: (value: string) => void;
	onCategoryChange: (value: string) => void;
	onSortChange: (value: ProductSort) => void;
};

/**
 * Thanh công cụ tìm kiếm theo từ khóa, chọn danh mục (theo ID) và sắp xếp theo chuẩn API.
 */
export default function SearchBar(props: Props) {
	return (
		<div className="search-bar">
			<div className="search-input-wrapper">
				<span className="search-icon">⌕</span>

				<input
					type="text"
					placeholder="Tìm kiếm trang phục cosplay..."
					value={props.keyword}
					onChange={(e) => props.onKeywordChange(e.target.value)}
				/>
			</div>

			<select
				value={props.categoryId}
				onChange={(e) => props.onCategoryChange(e.target.value)}
			>
				<option value="">Tất cả danh mục</option>

				{props.categories.map((c) => (
					<option key={c.id} value={c.id}>
						{c.name}
					</option>
				))}
			</select>

			<select
				value={props.sort}
				onChange={(e) =>
					props.onSortChange(e.target.value as ProductSort)
				}
			>
				<option value="newest">Mới nhất</option>
				<option value="price_asc">Giá: thấp đến cao</option>
				<option value="price_desc">Giá: cao đến thấp</option>
			</select>
		</div>
	);
}
