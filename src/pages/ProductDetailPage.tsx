import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/product/ProductList";
import type { Product } from "../Core/Models/products";
import { ProductService } from "../Core/services/product.service";
import { getErrorMessage } from "../Core/services/api";
import { formatPrice } from "../Core/utils/format";
import { useCart } from "../hooks/useCart";

/**
 * Trang chi tiết sản phẩm: lấy dữ liệu sản phẩm theo ID từ API,
 * bắt lỗi 404 từ server và tải thêm tối đa 3 sản phẩm cùng danh mục.
 */
export default function ProductDetailPage() {
	const { id } = useParams();
	const navigate = useNavigate();
	const { add } = useCart();

	const [product, setProduct] = useState<Product | null>(null);
	const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [quantity, setQuantity] = useState(1);
	const [addedNotice, setAddedNotice] = useState(false);

	useEffect(() => {
		setLoading(true);
		setQuantity(1);
		setAddedNotice(false);
		setRelatedProducts([]);

		ProductService.getProductById(Number(id))
			.then((p) => {
				setProduct(p);
				setError("");

				if (p.categoryId) {
					ProductService.getProducts({
						categoryId: p.categoryId,
						limit: 4,
					})
						.then((res) => {
							const filtered = res.items
								.filter((item) => item.id !== p.id)
								.slice(0, 3);
							setRelatedProducts(filtered);
						})
						.catch(() => setRelatedProducts([]));
				}
			})
			.catch((err) => {
				setProduct(null);
				setError(getErrorMessage(err));
			})
			.finally(() => setLoading(false));
	}, [id]);

	if (loading) {
		return (
			<div className="container status-box">
				<p>Đang tải thông tin trang phục...</p>
			</div>
		);
	}

	if (error || !product) {
		return (
			<div className="container status-box">
				<span className="status-icon">✿</span>
				<h2>Không tìm thấy sản phẩm</h2>
				<p className="error-text">
					{error || "Không tìm thấy sản phẩm"}
				</p>
				<Link
					to="/"
					className="btn"
					style={{ display: "inline-block", marginTop: "1rem" }}
				>
					← Quay về trang chủ
				</Link>
			</div>
		);
	}

	const categoryUrl = product.categoryId
		? `/?categoryId=${product.categoryId}`
		: "/";

	/**
	 * Thêm sản phẩm vào giỏ hàng và hiển thị thông báo xác nhận nhanh.
	 */
	const handleAddToCart = () => {
		add(product, quantity);
		setAddedNotice(true);
		setTimeout(() => setAddedNotice(false), 2500);
	};

	/**
	 * Thêm sản phẩm vào giỏ hàng và chuyển ngay sang trang giỏ hàng.
	 */
	const handleBuyNow = () => {
		add(product, quantity);
		navigate("/cart");
	};

	return (
		<div className="container detail-page">
			<nav className="breadcrumb">
				<Link to="/">Trang chủ</Link>
				<span>/</span>
				<Link to={categoryUrl}>{product.category}</Link>
				<span>/</span>
				<strong>{product.name}</strong>
			</nav>

			<div className="detail-card">
				<div className="detail-media">
					<img
						src={
							product.image ||
							"https://placehold.co/400x300?text=ShopMini"
						}
						alt={product.name}
					/>
					<span className="detail-badge">COSPLAY COLLECTION</span>
				</div>

				<div className="detail-info">
					<Link
						to={categoryUrl}
						className="product-category category-link"
					>
						{product.category}
					</Link>

					<h1 className="detail-title">{product.name}</h1>

					<div className="detail-price-row">
						<span className="product-price detail-price">
							{formatPrice(product.price)}
						</span>
						{product.stock > 0 ? (
							<span className="detail-stock in-stock">
								● Còn {product.stock} bộ sẵn sàng
							</span>
						) : (
							<span className="badge-out">Hiện đã hết hàng</span>
						)}
					</div>

					<p className="detail-description">
						{product.description ||
							"Trang phục cosplay thiết kế chuẩn nguyên tác, đường may tỉ mỉ, chất vải thoáng nhẹ giúp bạn tự tin tỏa sáng tại lễ hội và buổi chụp hình."}
					</p>

					{product.stock > 0 && (
						<div className="detail-purchase-box">
							<div className="detail-qty-row">
								<span className="detail-label">Số lượng:</span>
								<div className="qty">
									<button
										type="button"
										onClick={() =>
											setQuantity((q) =>
												Math.max(1, q - 1),
											)
										}
										disabled={quantity <= 1}
										aria-label="Giảm số lượng"
									>
										−
									</button>
									<span>{quantity}</span>
									<button
										type="button"
										onClick={() =>
											setQuantity((q) =>
												Math.min(product.stock, q + 1),
											)
										}
										disabled={quantity >= product.stock}
										aria-label="Tăng số lượng"
									>
										+
									</button>
								</div>
							</div>

							<div className="detail-actions">
								<button
									type="button"
									className="btn btn-outline"
									onClick={handleAddToCart}
								>
									♡ Thêm vào giỏ
								</button>
								<button
									type="button"
									className="btn"
									onClick={handleBuyNow}
								>
									Mua ngay
								</button>
							</div>

							{addedNotice && (
								<p className="added-toast">
									✓ Đã thêm {quantity} sản phẩm vào giỏ hàng!
								</p>
							)}
						</div>
					)}

					<ul className="detail-perks">
						<li>
							✦ Kiểm tra trang phục và phụ kiện trước khi thanh
							toán
						</li>
						<li>
							✦ Hỗ trợ đổi size trong vòng 3 ngày nếu chưa qua sử
							dụng
						</li>
						<li>
							✦ Đóng gói hộp chống nhăn, bảo vệ form dáng trang
							phục
						</li>
					</ul>
				</div>
			</div>

			{relatedProducts.length > 0 && (
				<div className="related-section">
					<ProductList
						title="Sản phẩm cùng danh mục"
						items={relatedProducts}
					/>
				</div>
			)}
		</div>
	);
}
