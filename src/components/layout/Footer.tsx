
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="about">
      <div className="container">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">Đăng Ly My</div>

            <p>
              Your favorite cosplay destination.
              <br />
              Discover your own character.
            </p>
          </div>

          <div>
            <h3>Thông tin</h3>
            <p><a href="/">Trang chủ</a></p>
            <p><a href="#products">Sản phẩm</a></p>
            <p><a href="#about">Giới thiệu</a></p>
          </div>

          <div>
            <h3>Liên hệ</h3>
            <p>Hotline: 1900 0000</p>
            <p>Email: hotro@shopmini.vn</p>
            <p>Hỗ trợ khách hàng</p>
          </div>
        </div>

        <div className="footer-bottom">
          © {year} Đăng Ly My · Cosplay Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
