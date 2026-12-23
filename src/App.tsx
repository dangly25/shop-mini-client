import { Route, Routes } from "react-router";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import HomePage from "./pages/HomePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CategoryPage from "./pages/CategoryPage";
import AdminCategoriesPage from "./pages/AdminCategoriesPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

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
				<Route path="login" element={<LoginPage />} />
				<Route path="register" element={<RegisterPage />} />

				{/* Cần đăng nhập */}
				<Route
					path="checkout"
					element={
						<ProtectedRoute>
							<CheckoutPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="orders/:id"
					element={
						<ProtectedRoute>
							<OrderSuccessPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="my-orders"
					element={
						<ProtectedRoute>
							<MyOrdersPage />
						</ProtectedRoute>
					}
				/>

				{/* Chỉ admin */}
				<Route
					path="admin/products"
					element={
						<ProtectedRoute role="admin">
							<AdminProductsPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="admin/orders"
					element={
						<ProtectedRoute role="admin">
							<AdminOrdersPage />
						</ProtectedRoute>
					}
				/>
				<Route
					path="admin/categories"
					element={
						<ProtectedRoute role="admin">
							<AdminCategoriesPage />
						</ProtectedRoute>
					}
				/>
				<Route path="*" element={<NotFoundPage />} />
			</Route>
		</Routes>
	);
}

export default App;
