import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { CartProvider } from "./context/CartContext";
import "./index.css";
import App from "./App";

/**
 * Điểm khởi chạy của ứng dụng React, tích hợp BrowserRouter và CartProvider toàn cục.
 */
createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<CartProvider>
				<App />
			</CartProvider>
		</BrowserRouter>
	</StrictMode>,
);
