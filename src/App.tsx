
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Banner from "./components/layout/Banner";
import CategoryList from "./components/layout/CategoryList";
import ProductList from "./components/product/ProductList";

import { ProductService } from "./Core/services/product.service";

import "./App.css";

function App() {

    const response = ProductService.getAll();

    const productItems = response.success
        ? response.result ?? []
        : [];

    return (
        <>
            <Header />

            <main>

                <Banner />

                <CategoryList />

                <div id="products">
                    <ProductList
                        title="Sản phẩm nổi bật"
                        items={productItems}
                    />
                </div>

            </main>

            <Footer />
        </>
    );
}

export default App;
