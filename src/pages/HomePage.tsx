import { useEffect, useState } from "react";
import Banner from "../components/Banner";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/product/ProductList";
import type { Product } from "../Core/Models/products";
import { ProductService } from "../Core/services/product.service";
import { filterProducts, getCategories } from "../Core/utils/product";
import type { SortOrder } from "../Core/utils/product";

/**
 * Trang chủ của ứng dụng: tải danh sách sản phẩm từ JSON, hiển thị Banner, bộ lọc danh mục và danh sách sản phẩm.
 */
export default function HomePage() {
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [keyword, setKeyword] = useState("");
	const [category, setCategory] = useState("");
	const [sort, setSort] = useState<SortOrder | "">("");

	useEffect(() => {
		ProductService.getProducts()
			.then((data) => setProducts(data))
			.catch((err: Error) => setError(err.message))
			.finally(() => setLoading(false));
	}, []);

	if (loading) {
		return <p className="container status">Đang tải sản phẩm...</p>;
	}

	if (error) {
		return <p className="container status error">{error}</p>;
	}

	const categories = getCategories(products);

	const visibleProducts = filterProducts(products, {
		keyword,
		category: category || undefined,
		sort: sort || undefined,
	});

	return (
		<>
			<Banner />

			<section className="category-section container">
				<div className="section-heading">
					<span className="section-eyebrow">
						EXPLORE OUR COLLECTION
					</span>
					<h2>Khám phá danh mục</h2>
					<p>Tìm kiếm phong cách cosplay yêu thích của bạn.</p>
				</div>

				<div className="category-list">
					<button
						className={`category-item ${category === "" ? "active" : ""}`}
						onClick={() => setCategory("")}
					>
						Tất cả sản phẩm
					</button>

					{categories.map((item) => (
						<button
							key={item}
							className={`category-item ${category === item ? "active" : ""}`}
							onClick={() => setCategory(item)}
						>
							{item}
						</button>
					))}
				</div>
			</section>

			<section className="collection-section" id="products">
				<div className="container">
					<SearchBar
						keyword={keyword}
						category={category}
						sort={sort}
						categories={categories}
						onKeywordChange={setKeyword}
						onCategoryChange={setCategory}
						onSortChange={setSort}
					/>

					<ProductList
						title="Bộ sưu tập sản phẩm"
						items={visibleProducts}
					/>
				</div>
			</section>
		</>
	);
}
