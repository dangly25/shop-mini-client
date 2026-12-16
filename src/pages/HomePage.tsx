import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Banner from "../components/Banner";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/product/ProductList";
import Pagination from "../components/common/Pagination";
import type {
	Category,
	ProductPage,
	ProductSort,
} from "../Core/interfaces/api.interface";
import { ProductService } from "../Core/services/product.service";
import { getErrorMessage } from "../Core/services/api";

/**
 * Trang chủ của ứng dụng: tải danh mục và danh sách sản phẩm phân trang từ API,
 * đồng bộ trạng thái bộ lọc lên URL thông qua useSearchParams.
 */
export default function HomePage() {
	const [searchParams, setSearchParams] = useSearchParams();

	const categoryId = searchParams.get("categoryId") || "";
	const sort = (searchParams.get("sort") as ProductSort) || "newest";
	const page = Math.max(1, Number(searchParams.get("page") || "1"));

	const [keyword, setKeyword] = useState(
		() => searchParams.get("keyword") || "",
	);
	const [debouncedKeyword, setDebouncedKeyword] = useState(() =>
		(searchParams.get("keyword") || "").trim(),
	);

	const [data, setData] = useState<ProductPage | null>(null);
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	// Tải danh sách danh mục từ API một lần khi mở trang
	useEffect(() => {
		ProductService.getCategories()
			.then(setCategories)
			.catch(() => setCategories([]));
	}, []);

	// Trì hoãn 400ms sau khi người dùng ngừng gõ từ khóa mới cập nhật URL và gọi API (debounce)
	useEffect(() => {
		const timer = setTimeout(() => {
			const trimmed = keyword.trim();
			setDebouncedKeyword(trimmed);

			setSearchParams(
				(prev) => {
					const next = new URLSearchParams(prev);
					if (trimmed) {
						if (next.get("keyword") !== trimmed) {
							next.set("keyword", trimmed);
							next.delete("page");
						}
					} else if (next.has("keyword")) {
						next.delete("keyword");
						next.delete("page");
					}
					return next;
				},
				{ replace: true },
			);
		}, 400);

		return () => clearTimeout(timer);
	}, [keyword, setSearchParams]);

	// Gọi API lấy danh sách sản phẩm mỗi khi điều kiện lọc, sắp xếp hoặc số trang thay đổi
	useEffect(() => {
		setLoading(true);
		ProductService.getProducts({
			keyword: debouncedKeyword || undefined,
			categoryId: categoryId ? Number(categoryId) : undefined,
			sort,
			page,
			limit: 8,
		})
			.then((res) => {
				setData(res);
				setError("");
			})
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	}, [debouncedKeyword, categoryId, sort, page]);

	/**
	 * Cập nhật tham số danh mục trên URL và đặt lại số trang về 1.
	 */
	const handleCategoryChange = (newCategoryId: string) => {
		setSearchParams((prev) => {
			const next = new URLSearchParams(prev);
			if (newCategoryId) {
				next.set("categoryId", newCategoryId);
			} else {
				next.delete("categoryId");
			}
			next.delete("page");
			return next;
		});
	};

	/**
	 * Cập nhật tham số sắp xếp trên URL và đặt lại số trang về 1.
	 */
	const handleSortChange = (newSort: ProductSort) => {
		setSearchParams((prev) => {
			const next = new URLSearchParams(prev);
			if (newSort && newSort !== "newest") {
				next.set("sort", newSort);
			} else {
				next.delete("sort");
			}
			next.delete("page");
			return next;
		});
	};

	/**
	 * Cập nhật số trang hiện tại lên tham số URL (?page=...).
	 */
	const handlePageChange = (newPage: number) => {
		setSearchParams((prev) => {
			const next = new URLSearchParams(prev);
			if (newPage > 1) {
				next.set("page", String(newPage));
			} else {
				next.delete("page");
			}
			return next;
		});
	};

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
						className={`category-item ${categoryId === "" ? "active" : ""}`}
						onClick={() => handleCategoryChange("")}
					>
						Tất cả sản phẩm
					</button>

					{categories.map((item) => (
						<button
							key={item.id}
							className={`category-item ${
								categoryId === String(item.id) ? "active" : ""
							}`}
							onClick={() =>
								handleCategoryChange(String(item.id))
							}
						>
							{item.name}
						</button>
					))}
				</div>
			</section>

			<section className="collection-section" id="products">
				<div className="container">
					<SearchBar
						keyword={keyword}
						categoryId={categoryId}
						sort={sort}
						categories={categories}
						onKeywordChange={setKeyword}
						onCategoryChange={handleCategoryChange}
						onSortChange={handleSortChange}
					/>

					{error && <p className="status error">{error}</p>}

					{loading && !data && (
						<div className="status-box">
							<p>Đang tải sản phẩm từ máy chủ...</p>
						</div>
					)}

					{data && (
						<div className={loading ? "loading-fade" : ""}>
							<ProductList
								title="Bộ sưu tập sản phẩm"
								items={data.items}
							/>
							<Pagination
								page={data.page}
								totalPages={data.totalPages}
								onChange={handlePageChange}
							/>
						</div>
					)}
				</div>
			</section>
		</>
	);
}
