import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/product/ProductList";
import type { Product } from "../Core/Models/products";
import { ProductService } from "../Core/services/product.service";
import { getErrorMessage } from "../Core/services/api";
import { filterProducts } from "../Core/utils/product";

/**
 * Trang hiển thị danh sách sản phẩm theo tên danh mục từ tham số URL (/category/:name).
 */
export default function CategoryPage() {
	const { name } = useParams();
	const categoryName = name ? decodeURIComponent(name) : "";

	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		setLoading(true);
		ProductService.getProducts({ limit: 50 })
			.then((res) => {
				setProducts(res.items);
				setError("");
			})
			.catch((err) => setError(getErrorMessage(err)))
			.finally(() => setLoading(false));
	}, [categoryName]);

	if (loading) {
		return (
			<div className="container status-box">
				<p>Đang tải danh mục...</p>
			</div>
		);
	}

	if (error) {
		return <p className="container status error">{error}</p>;
	}

	const categoryProducts = filterProducts(products, {
		category: categoryName,
	});

	return (
		<div className="container category-page">
			<nav className="breadcrumb">
				<Link to="/">Trang chủ</Link>
				<span>/</span>
				<span>Danh mục</span>
				<span>/</span>
				<strong>{categoryName}</strong>
			</nav>

			<ProductList
				title={`Danh mục: ${categoryName}`}
				items={categoryProducts}
			/>

			<div style={{ marginTop: "2rem", textAlign: "center" }}>
				<Link to="/" className="summary-continue-link">
					← Quay về trang chủ xem tất cả sản phẩm
				</Link>
			</div>
		</div>
	);
}
