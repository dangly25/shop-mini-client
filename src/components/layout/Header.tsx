import { Link, NavLink } from "react-router";
import { useCart } from "../../hooks/useCart";

/**
 * Thanh điều hướng đầu trang, hiển thị logo, menu chuyển trang và nút giỏ hàng từ Context.
 */
export default function Header() {
	const { count } = useCart();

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
				</nav>

				<NavLink to="/cart" className="cart-link">
					♡ Giỏ hàng ({count})
				</NavLink>
			</div>
		</header>
	);
}
