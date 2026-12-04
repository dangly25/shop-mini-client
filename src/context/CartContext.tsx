import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Product } from "../Core/Models/products";
import type { CartItem } from "../Core/utils/cart";
import {
	addToCart,
	calcTotal,
	countItems,
	removeFromCart,
	updateQuantity,
} from "../Core/utils/cart";

/**
 * Định nghĩa cấu trúc dữ liệu và các phương thức mà CartContext cung cấp.
 */
export type CartContextValue = {
	items: CartItem[];
	count: number;
	total: number;
	add: (product: Product, quantity?: number) => void;
	changeQuantity: (productId: number, quantity: number) => void;
	remove: (productId: number) => void;
	clear: () => void;
};

/**
 * Khởi tạo Context lưu trữ trạng thái giỏ hàng dùng chung cho toàn ứng dụng.
 */
export const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "shopmini-cart";

/**
 * Đọc dữ liệu giỏ hàng đã lưu từ localStorage khi khởi tạo ứng dụng.
 */
function loadCart(): CartItem[] {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		return saved ? JSON.parse(saved) : [];
	} catch {
		return [];
	}
}

/**
 * Component Provider bao bọc ứng dụng, quản lý state giỏ hàng và đồng bộ xuống localStorage.
 */
export function CartProvider({ children }: { children: ReactNode }) {
	const [items, setItems] = useState<CartItem[]>(loadCart);

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
	}, [items]);

	const value: CartContextValue = {
		items,
		count: countItems(items),
		total: calcTotal(items),
		add: (product, quantity = 1) =>
			setItems((prev) => addToCart(prev, product, quantity)),
		changeQuantity: (id, quantity) =>
			setItems((prev) => updateQuantity(prev, id, quantity)),
		remove: (id) => setItems((prev) => removeFromCart(prev, id)),
		clear: () => setItems([]),
	};

	return <CartContext value={value}>{children}</CartContext>;
}
