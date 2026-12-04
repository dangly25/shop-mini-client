import { Link } from "react-router";

/**
 * Trang giới thiệu thương hiệu Đăng Ly My · Cosplay Store.
 */
export default function AboutPage() {
	return (
		<div className="container about-page">
			<div className="about-hero">
				<span className="section-eyebrow">ABOUT OUR STORE</span>
				<h1>More Than Just A Costume</h1>
				<p>
					Tại <strong>Đăng Ly My · Cosplay Store</strong>, cosplay
					không chỉ là trang phục. Đó là cách bạn thể hiện cá tính, sự
					sáng tạo và tình yêu dành cho những nhân vật mà mình yêu
					thích.
				</p>
			</div>

			<div className="about-grid">
				<div className="about-card">
					<span className="about-icon">✦</span>
					<h3>Chuẩn nguyên tác</h3>
					<p>
						Từng chi tiết phụ kiện, họa tiết thêu và form dáng đều
						được tuyển chọn kỹ lưỡng bám sát thiết kế gốc của nhân
						vật.
					</p>
				</div>

				<div className="about-card">
					<span className="about-icon">✿</span>
					<h3>Chất liệu thoải mái</h3>
					<p>
						Ưu tiên chất vải mềm mại, đứng form nhưng vẫn thoáng nhẹ
						để bạn tự tin di chuyển suốt cả ngày dài đi fes hoặc
						chụp shoot.
					</p>
				</div>

				<div className="about-card">
					<span className="about-icon">♡</span>
					<h3>Đồng hành tận tâm</h3>
					<p>
						Tư vấn bảng size chi tiết, hỗ trợ kiểm tra trang phục
						trước khi nhận hàng và bảo quản đóng gói cẩn thận.
					</p>
				</div>
			</div>

			<div className="about-cta">
				<Link to="/" className="btn">
					Khám phá bộ sưu tập ngay →
				</Link>
			</div>
		</div>
	);
}
