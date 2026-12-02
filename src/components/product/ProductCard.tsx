
import type { Product } from "@/Core/interfaces";
import { formatPrice } from "@/Core/interfaces";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const outOfStock = product.stock === 0;

  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span className="product-image-label">
          COSPLAY COLLECTION
        </span>
      </div>

      <div className="product-body">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-price">
          {formatPrice(product.price)}
        </p>

        {outOfStock ? (
          <span className="badge-out">Hiện đã hết hàng</span>
        ) : (
          <span className="product-stock">
            ● Còn hàng
          </span>
        )}

        <button
          className="btn"
          disabled={outOfStock}
          onClick={() => onAdd(product)}
        >
          {outOfStock ? "TẠM HẾT HÀNG" : "THÊM VÀO GIỎ HÀNG"}
        </button>
      </div>
    </article>
  );
}
