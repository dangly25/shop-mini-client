import { useContext } from "react";
import { CartContext } from "@/context/CartContext";

/**
 * Custom hook giúp các component truy cập nhanh dữ liệu và hàm xử lý giỏ hàng từ CartContext.
 */
export function useCart() {
	const ctx = useContext(CartContext);
	if (!ctx) {
		throw new Error("useCart phải được dùng bên trong <CartProvider>");
	}
	return ctx;
}
