
type Props = {
  cartCount: number;
  onSearch: (value: string) => void;
  onCartClick: () => void;
};

export default function Header({
  cartCount,
  onSearch,
  onCartClick,
}: Props) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" className="logo">
          Shop<span>LAK</span>
        </a>

        <nav className="nav">
          <a href="/">Trang chủ</a>
          <a href="#categories">Danh mục</a>
          <a href="#products">Sản phẩm</a>
          <a href="#about">Giới thiệu</a>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Tìm chén, đĩa..."
              onChange={(e) => onSearch(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="cart-link"
            onClick={onCartClick}
          >
            🛒 <span>Giỏ hàng</span>
            <b>{cartCount}</b>
          </button>
        </div>
      </div>
    </header>
  );
}
