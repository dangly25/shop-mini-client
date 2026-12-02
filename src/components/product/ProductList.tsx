
import ProductCard from "./ProductCard";
import type { Product } from "@/Core/Models/products";

type Props = {
  title: string;
  items: Product[];
  onAdd: (product: Product) => void;
};

export default function ProductList({ title, items, onAdd }: Props) {
  return (
    <section id="products" className="product-section">
      <h2 className="section-title">
        {title} <small>({items.length} sản phẩm)</small>
      </h2>

      {items.length > 0 ? (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAdd}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          <span>✿</span>
          <h3>Không tìm thấy sản phẩm</h3>
          <p>Hãy thử thay đổi từ khóa hoặc bộ lọc của bạn nhé.</p>
        </div>
      )}
    </section>
  );
}
