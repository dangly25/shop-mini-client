import { Link } from "react-router";
import type { Product } from "../../Core/Models/products";
import { formatPrice } from "../../Core/utils/format";
import { useCart } from "../../hooks/useCart";

type Props = {
	product: Product;
};

/**
 * Thẻ hiển thị thông tin tóm tắt của một sản phẩm, có ảnh dự phòng nếu API trả về chuỗi rỗng.
 */
export default function ProductCard({ product }: Props) {
	const { add } = useCart();
	const outOfStock = product.stock === 0;

	return (
		<article className="product-card">
			<Link
				to={`/products/${product.id}`}
				className="product-image-wrapper"
			>
				<img
					src={
						product.image ||
						"https://placehold.co/400x300?text=ShopMini"
					}
					alt={product.name}
					loading="lazy"
				/>

				<span className="product-image-label">COSPLAY COLLECTION</span>
			</Link>

			<div className="product-body">
				<span className="product-category">{product.category}</span>

				<Link to={`/products/${product.id}`}>
					<h3>{product.name}</h3>
				</Link>

				<p className="product-price">{formatPrice(product.price)}</p>

				{outOfStock ? (
					<span className="badge-out">Hiện đã hết hàng</span>
				) : (
					<span className="product-stock">● Còn hàng</span>
				)}

				<button
					className="btn"
					disabled={outOfStock}
					onClick={() => add(product)}
				>
					{outOfStock ? "TẠM HẾT HÀNG" : "THÊM VÀO GIỎ HÀNG"}
				</button>
			</div>
		</article>
	);
}
