// src/views/front/useCart.js
import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { createMessage } from '../../slice/messageSlice';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export function useCart() {
  const [cart, setCart] = useState({ carts: [], final_total: 0 });

  // 取得父層傳下來的 Navbar 更新函式
  const { getCart: refreshNavbarCount } = useOutletContext() || {};
  const dispatch = useDispatch();

  // 取得購物車資料
  const getCart = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(response.data.data);
    } catch (error) {
      console.error('取得購物車失敗', error.response);
    }
  };

  useEffect(() => {
    getCart();
  }, []);

  // 刪除單一品項
  const deleteCartItem = async (id) => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart/${id}`;
      await axios.delete(url);

      await getCart(); // 更新本地狀態
      if (refreshNavbarCount) refreshNavbarCount(); // 通知 Navbar 同步

      dispatch(createMessage({ success: true, message: '已刪除品項' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '刪除失敗' }));
      console.error(error.response);
    }
  };

  // 清空購物車
  const clearCart = async () => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/carts`;
      await axios.delete(url);

      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();

      dispatch(createMessage({ success: true, message: '已清空購物車' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '清空購物車失敗' }));
      console.error(error.response);
    }
  };

  // 更新購物車數量
  const updateCart = async (cartItemId, productId, qty) => {
    const data = {
      product_id: productId,
      qty,
    };

    try {
      const url = `${API_BASE}/api/${API_PATH}/cart/${cartItemId}`;
      await axios.put(url, { data });

      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();

      dispatch(createMessage({ success: true, message: '已更新數量' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '更新失敗' }));
      console.error(error.response);
    }
  };

  return {
    cart,
    deleteCartItem,
    clearCart,
    updateCart,
  };
}
