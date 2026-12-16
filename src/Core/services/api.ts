import axios from "axios";

/**
 * Khởi tạo instance axios dùng chung cho toàn ứng dụng,
 * tự động đọc địa chỉ máy chủ API từ biến môi trường VITE_API_URL.
 */
export const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
	timeout: 10000,
});

/**
 * Trích xuất thông báo lỗi thân thiện từ đối tượng lỗi của axios hoặc lỗi hệ thống.
 */
export function getErrorMessage(err: unknown): string {
	if (axios.isAxiosError(err)) {
		const data = err.response?.data;
		if (data?.errors?.length) {
			return data.errors
				.map((e: { message: string }) => e.message)
				.join("; ");
		}
		if (data?.message) return data.message;
		if (err.code === "ERR_NETWORK") {
			return "Không kết nối được máy chủ. Back-end đã chạy chưa?";
		}
		return err.message;
	}
	return "Đã có lỗi xảy ra";
}
