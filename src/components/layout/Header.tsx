import { Link, NavLink, useNavigate } from "react-router";
import { useCart } from "../../hooks/useCart";
import { useAuth } from "../../hooks/useAuth";

/**
 * Thanh điều hướng đầu trang, hiển thị logo, menu chuyển trang,
 * liên kết quản trị (chỉ admin), giỏ hàng và thông tin tài khoản.
 */
export default function Header() {
	const { count } = useCart();
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/");
	};

	return (
		<header className="header">
			<div className="container header-inner">
				<Link to="/" className="logo">
					Đăng Ly My
					<span>COSPLAY STORE</span>
				</Link>

				<nav className="nav">
					<NavLink to="/" end>
						Trang chủ
					</NavLink>
					<NavLink to="/about">Giới thiệu</NavLink>
					{user && <NavLink to="/my-orders">Đơn của tôi</NavLink>}
					{user?.role === "admin" && (
						<>
							<NavLink to="/admin/products">Quản lý sản phẩm</NavLink>
							<NavLink to="/admin/categories">Quản lý danh mục</NavLink>
							<NavLink to="/admin/orders">Quản lý đơn</NavLink>
						</>
					)}
				</nav>

				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "1rem",
					}}
				>
					<NavLink to="/cart" className="cart-link">
						♡ Giỏ hàng ({count})
					</NavLink>

					{user ? (
						<>
							<span className="hello">Chào, {user.fullName}</span>
							<button
								type="button"
								className="logout-btn"
								onClick={handleLogout}
							>
								Đăng xuất
							</button>
						</>
					) : (
						<Link to="/login">Đăng nhập</Link>
					)}
				</div>
			</div>
		</header>
	);
}
