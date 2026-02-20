import { Link, Outlet, useLocation } from 'react-router-dom'; // 補上 useLocation
import './FrontendLayout.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function FrontendLayout() {
  const [cart, setCart] = useState({ carts: [] });
  const location = useLocation(); // 取得當前路徑

  // 取得購物車資料的功能
  const getCart = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(res.data.data); // 更新本層狀態
      // console.log('Layout 數量已更新:', res.data.data.carts.length);
    } catch (error) {
      // console.error('無法取得購物車:', error);
    }
  };

  // 當初始進入或路由切換時，自動重新獲取購物車資訊
  useEffect(() => {
    getCart();
  }, [location.pathname]);
  const totalCartQuantity =
    cart.carts?.reduce((total, item) => total + item.qty, 0) || 0;
  return (
    <div className="layout-container">
      <header>
        {/* 1. 使用具備購物車圖示與數字累加功能的 Navbar */}
        {/* 2. 傳入 cart.carts.length 作為計數 */}
        {/* <Navbar cartCount={cart.carts?.length || 0} /> */}
        <Navbar cartCount={totalCartQuantity} />
      </header>

      {/* 增加 style 以免固定在頂端的 Navbar 遮住內容 */}
      <main className="content" style={{ marginTop: '70px' }}>
        {/* 透過 context 傳遞 getCart，子頁面即可更新 Navbar 數字 */}
        <Outlet context={{ getCart }} />
      </main>

      <footer className="py-3 text-center border-top">@2026 我的網站</footer>
    </div>
  );
}

export default FrontendLayout;
