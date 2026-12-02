
type Props = {
  cartCount: number;
  onCartClick: () => void;
};

export default function Header({ cartCount, onCartClick }: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">
          Đăng Ly My
          <span>COSPLAY STORE</span>
        </a>

        <nav className="nav">
          <a href="/">Trang chủ</a>
          <a href="#products">Bộ sưu tập</a>
          <a href="#products">Sản phẩm</a>
          <a href="#about">Về chúng tôi</a>
        </nav>

        <button
          type="button"
          className="cart-link"
          onClick={onCartClick}
        >
          ♡ Giỏ hàng ({cartCount})
        </button>
      </div>
    </header>
  );
}
