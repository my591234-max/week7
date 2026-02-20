import { Link, NavLink } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm fixed-top">
      <div className="container">
        {/* 品牌名稱 */}
        <Link className="navbar-brand fw-bold" to="/home">
          甜點工坊
        </Link>

        {/* 手機版選單按鈕 (當螢幕變小時會出現的三條線按鈕) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* 左側選單 */}
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/home">
                首頁
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/products">
                產品列表
              </NavLink>
            </li>
            {/* 剛剛漏掉的結帳按鈕補在這裡 */}
            <li className="nav-item">
              <NavLink className="nav-link" to="/checkout">
                結帳
              </NavLink>
            </li>
          </ul>

          {/* 右側功能區 (登入與購物車) */}
          <div className="d-flex align-items-center">
            <NavLink className="nav-link me-3" to="/login">
              登入
            </NavLink>

            {/* 購物車圖示與數字紅點 */}
            <Link to="/cart" className="btn btn-outline-dark position-relative">
              🛒 購物車
              {/* 只有當購物車內有商品 (cartCount > 0) 時，才顯示紅點 */}
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                  <span className="visually-hidden">商品數量</span>
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
