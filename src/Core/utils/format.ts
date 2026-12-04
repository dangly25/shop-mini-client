/**
 * Định dạng số tiền sang chuỗi tiền tệ Việt Nam (ví dụ: 150.000 đ).
 */
export function formatPrice(value: number): string {
	return value.toLocaleString("vi-VN") + " đ";
}
