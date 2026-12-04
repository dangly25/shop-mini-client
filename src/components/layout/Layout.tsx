import { Outlet } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

/**
 * Khung giao diện chung cho tất cả các trang, gồm thanh thông báo, Header, nội dung trang (<Outlet />) và Footer.
 */
export default function Layout() {
	return (
		<>
			<div className="announcement-bar">
				<span>✦</span>
				Chào mừng đến với Đăng Ly My Cosplay Store
				<span>✦</span>
				<span className="anouncement-hightlight">
					khám phá thế giới Cosplay của bạn
				</span>
			</div>

			<Header />

			<main className="main-context">
				<Outlet />
			</main>

			<Footer />
		</>
	);
}
