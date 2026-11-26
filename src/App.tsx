import Header from "@components/layout/Header";
import ProductList from "@components/product/ProductList";
import Footer from "@components/layout/Footer";
import { products } from "@core/data/products";
import { filterProducts } from "@core/interfaces";
import "./App.css";

function App() {
  const cheapProducts = filterProducts(products, { maxPrice: 300000, sort: "asc" });
  const electronics = filterProducts(products, { category: "Điện tử" });

  return (
    <>
      <Header />
      <main>
        <ProductList title="Sản phẩm nổi bật" items={products} />
        <ProductList title="Giá dưới 300.000 đ" items={cheapProducts} />
        <ProductList title="Đồ điện tử" items={electronics} />
      </main>
      <Footer />
    </>
  );
}

export default App;
