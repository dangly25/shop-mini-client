import { useState } from "react";
import Header from "@components/layout/Header";
import Banner from "./components/Banner";
import SearchBar from "./components/SearchBar";
import ProductList from "@components/product/ProductList";
import CartPanel from "./components/CartPanel";
import Footer from "@components/layout/Footer";
import { products } from "@/Core/data/products";
import type { Product } from "@core/Models/products";
import { filterProducts, getCategories } from "@/Core/utils/product";
import type { SortOrder, CartItem } from "./Core/interfaces";
import {
  addToCart,
  countItems,
  removeFromCart,
  updateQuantity,
} from "@core/utils/cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<SortOrder | "">("");
  const [showCart, setShowCart] = useState(false);

  const categories = getCategories(products);

  const visibleProducts = filterProducts(products, {
    keyword,
    category: category || undefined,
    sort: sort || undefined,
  });

  const handleAdd = (product: Product) => {
    setCart((prev) => addToCart(prev, product));
    setShowCart(true);
  };

  const handleChangeQuantity = (productId: number, quantity: number) => {
    setCart((prev) => updateQuantity(prev, productId, quantity));
  };

  const handleRemove = (productId: number) => {
    setCart((prev) => removeFromCart(prev, productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <>
      <div className="announcement-bar">
        <span>✦</span>
        Chào mừng đến với Đăng Ly My Cosplay Store
        <span>✦</span>
        <span className="announcement-highlight">
          Khám phá thế giới cosplay của riêng bạn
        </span>
      </div>

      <Header
        cartCount={countItems(cart)}
        onCartClick={() => setShowCart((prev) => !prev)}
      />

      <main className="main-content">
        <Banner />

        <section className="category-section container">
          <div className="section-heading">
            <span className="section-eyebrow">EXPLORE OUR COLLECTION</span>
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
                className={`category-item ${
                  category === item ? "active" : ""
                }`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="collection-section" id="products">
          <div className="container">
            <div className="collection-intro">
            </div>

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
              onAdd={handleAdd}
            />
          </div>
        </section>

        <section className="brand-story container">
          <div className="brand-story-decoration">✧</div>

          <div className="brand-story-content">
            <span className="section-eyebrow">ABOUT OUR STORE</span>
            <h2>More Than Just A Costume</h2>
            <p>
              Cosplay không chỉ là trang phục. Đó là cách bạn thể hiện
              cá tính, sự sáng tạo và tình yêu dành cho những nhân vật
              mà mình yêu thích.
            </p>
            <a href="#products" className="story-link">
              Khám phá bộ sưu tập <span>→</span>
            </a>
          </div>
        </section>
      </main>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div onClick={(event) => event.stopPropagation()}>
            <CartPanel
              items={cart}
              onChangeQuantity={handleChangeQuantity}
              onRemove={handleRemove}
              onClose={() => setShowCart(false)}
              onClear={handleClearCart}
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default App;