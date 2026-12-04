import { Link } from "react-router";

/**
 * Trang báo lỗi 404 khi người dùng truy cập đường dẫn không hợp lệ.
 */
export default function NotFoundPage() {
	return (
		<div className="container status-box">
			<div className="not-found-code">404</div>
			<h2>Không tìm thấy trang</h2>
			<p>
				Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển sang
				địa chỉ khác.
			</p>
			<Link
				to="/"
				className="btn"
				style={{ display: "inline-block", marginTop: "1rem" }}
			>
				← Quay về trang chủ
			</Link>
		</div>
	);
}
