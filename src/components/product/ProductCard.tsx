
import type { Product } from "@/Core/interfaces";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {

    const isOutOfStock = product.stock === 0;

    return (
        <div className="product-card">

            <img
                src={product.image}
                alt={product.name}
            />

            <div className="product-body">

                <span className="product-category">
                    {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="product-price">
                    {product.price.toLocaleString("vi-VN")} đ
                </p>

                {isOutOfStock ? (
                    <span className="stock-out">
                        Hết hàng
                    </span>
                ) : (
                    <span className="stock-available">
                        Còn {product.stock} sản phẩm
                    </span>
                )}

                <button
                    className="btn"
                    disabled={isOutOfStock}
                >
                    {isOutOfStock
                        ? "Hết hàng"
                        : "Thêm vào giỏ"}
                </button>

            </div>

        </div>
    );
}
