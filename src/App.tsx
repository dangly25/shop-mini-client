import { Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";
import CategoryPage from "./pages/CategoryPage";

/**
 * Component gốc khai báo toàn bộ bảng định tuyến (Routes) cho ứng dụng.
 */
function App() {
	return (
		<Routes>
			<Route element={<Layout />}>
				<Route index element={<HomePage />} />
				<Route path="products/:id" element={<ProductDetailPage />} />
				<Route path="category/:name" element={<CategoryPage />} />
				<Route path="cart" element={<CartPage />} />
				<Route path="about" element={<AboutPage />} />
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}

export default App;
