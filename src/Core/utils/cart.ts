import type { Product } from "../interfaces";

/**
 * Kiểu dữ liệu đại diện cho một mục sản phẩm bên trong giỏ hàng.
 */
export type CartItem = {
  product: Product;
  quantity: number;
};

/**
 * Thêm sản phẩm vào giỏ hàng; nếu đã tồn tại thì cộng dồn số lượng.
 */
export function addToCart(cart: CartItem[], product: Product, quantity = 1): CartItem[] {
  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  }
  return [...cart, { product, quantity }];
}

/**
 * Xóa hoàn toàn một sản phẩm khỏi giỏ hàng theo mã sản phẩm (productId).
 */
export function removeFromCart(cart: CartItem[], productId: number): CartItem[] {
  return cart.filter((item) => item.product.id !== productId);
}

/**
 * Cập nhật số lượng của một sản phẩm trong giỏ; tự động xóa nếu số lượng <= 0.
 */
export function updateQuantity(cart: CartItem[], productId: number, quantity: number): CartItem[] {
  if (quantity <= 0) return removeFromCart(cart, productId);
  return cart.map((item) =>
    item.product.id === productId ? { ...item, quantity } : item
  );
}

/**
 * Tính tổng số lượng tất cả sản phẩm hiện có trong giỏ hàng.
 */
export function countItems(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

/**
 * Tính tổng thành tiền (VNĐ) của toàn bộ giỏ hàng.
 */
export function calcTotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}