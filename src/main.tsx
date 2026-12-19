import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { CartProvider } from "./context/CartContext";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";

/**
 * Điểm khởi chạy của ứng dụng React, tích hợp BrowserRouter và CartProvider toàn cục.
 */
createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<AuthProvider>
				<CartProvider>
					<App />
				</CartProvider>
			</AuthProvider>
		</BrowserRouter>
	</StrictMode>,
);
