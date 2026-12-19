import axios from "axios";

export const TOKEN_KEY = "shopmini-token";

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

// Request Interceptor: Tự động đính kèm JWT token vào mọi request
api.interceptors.request.use((config) => {
	const token = localStorage.getItem(TOKEN_KEY);
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

// Response Interceptor: Tự động xóa token và đăng xuất khi gặp lỗi 401
api.interceptors.response.use(
	(response) => response,
	(error) => {
		const status = error.response?.status;
		const requestUrl = error.config?.url ?? "";

		// Bỏ qua lỗi 401 tại API đăng nhập để form vẫn hiện thông báo sai mật khẩu
		if (status === 401 && !requestUrl.includes("/auth/login")) {
			const hadToken = Boolean(localStorage.getItem(TOKEN_KEY));
			localStorage.removeItem(TOKEN_KEY);

			// Với /auth/me khi mở trang công khai thì chỉ xóa token lỗi (ProtectedRoute sẽ tự chuyển hướng trang cần đăng nhập);
			// với các API nghiệp vụ khác khi đang có token thì đẩy thẳng về /login
			if (
				hadToken &&
				!requestUrl.includes("/auth/me") &&
				window.location.pathname !== "/login"
			) {
				window.location.replace("/login");
			}
		}

		return Promise.reject(error);
	},
);
