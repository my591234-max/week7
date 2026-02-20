// src/views/front/useCheckout.js
import { useState, useEffect, useRef } from 'react';
import { useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { useForm } from 'react-hook-form';
import * as bootstrap from 'bootstrap';
import { useDispatch } from 'react-redux';
import { createMessage } from '../../slice/messageSlice';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export function useCheckout() {
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState({});
  const [cart, setCart] = useState({ carts: [], final_total: 0 });
  const [loadingCartId, setLoadingCartId] = useState(null);
  const [loadingProductId, setLoadingProductId] = useState(null);

  const productModalRef = useRef(null);
  const dispatch = useDispatch();
  const { getCart: refreshNavbarCount } = useOutletContext() || {};

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: 'onChange' });

  // 取得購物車資料
  const getCart = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/${API_PATH}/cart`);
      setCart(response.data.data);
    } catch (error) {
      console.error('取得購物車失敗:', error.response);
    }
  };

  // 初始載入產品與購物車，並綁定 Modal
  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/${API_PATH}/products`,
        );
        setProducts(response.data.products);
      } catch (error) {
        console.error('取得產品失敗:', error.response);
      }
    };

    getProducts();
    getCart();

    // 初始化 Bootstrap Modal
    const modalElement = document.querySelector('#productModal');
    if (modalElement) {
      productModalRef.current = new bootstrap.Modal(modalElement, {
        keyboard: false,
      });
      const hideHandler = () => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      };
      modalElement.addEventListener('hide.bs.modal', hideHandler);
      return () =>
        modalElement.removeEventListener('hide.bs.modal', hideHandler);
    }
  }, []);

  // --- API 動作 ---

  const deleteCartItem = async (id) => {
    try {
      await axios.delete(`${API_BASE}/api/${API_PATH}/cart/${id}`);
      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();
      dispatch(createMessage({ success: true, message: '已刪除品項' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '刪除失敗' }));
    }
  };

  const clearCart = async () => {
    try {
      await axios.delete(`${API_BASE}/api/${API_PATH}/carts`);
      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();
      dispatch(createMessage({ success: true, message: '已清空購物車' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '清空購物車失敗' }));
    }
  };

  const addCart = async (id, num = 1) => {
    setLoadingCartId(id);
    try {
      await axios.post(`${API_BASE}/api/${API_PATH}/cart`, {
        data: { product_id: id, qty: num },
      });
      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();
      dispatch(createMessage({ success: true, message: '已加入購物車' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '加入購物車失敗' }));
    } finally {
      setLoadingCartId(null);
    }
  };

  const updateCart = async (cartItemId, productId, qty) => {
    try {
      await axios.put(`${API_BASE}/api/${API_PATH}/cart/${cartItemId}`, {
        data: { product_id: productId, qty },
      });
      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();
      dispatch(createMessage({ success: true, message: '已更新數量' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '更新失敗' }));
    }
  };

  const submitOrder = async (formData) => {
    try {
      const data = { user: formData, message: formData.message };
      await axios.post(`${API_BASE}/api/${API_PATH}/order`, { data });
      reset();
      await getCart();
      if (refreshNavbarCount) refreshNavbarCount();
      dispatch(createMessage({ success: true, message: '訂單已送出' }));
    } catch (error) {
      dispatch(createMessage({ success: false, message: '送出訂單失敗' }));
    }
  };

  const handleView = async (id) => {
    setLoadingProductId(id);
    try {
      const response = await axios.get(
        `${API_BASE}/api/${API_PATH}/product/${id}`,
      );
      setProduct(response.data.product);

      // 延遲以確保 React 渲染完成 DOM 後再抓取 Modal
      setTimeout(() => {
        let modalElement = document.querySelector('#productModal');
        if (modalElement) {
          if (!productModalRef.current) {
            productModalRef.current = new bootstrap.Modal(modalElement);
          }
          productModalRef.current.show();
        } else {
          dispatch(
            createMessage({
              success: false,
              message: '無法開啟彈窗，找不到元件',
            }),
          );
        }
      }, 100);
    } catch (error) {
      dispatch(createMessage({ success: false, message: '取得產品資訊失敗' }));
    } finally {
      setLoadingProductId(null);
    }
  };

  const closeModal = () => {
    if (productModalRef.current) {
      productModalRef.current.hide();
    }
  };

  // 將 UI 需要的所有狀態與函式回傳出去
  return {
    products,
    product,
    cart,
    loadingCartId,
    loadingProductId,
    register,
    handleSubmit,
    errors,
    deleteCartItem,
    clearCart,
    addCart,
    updateCart,
    submitOrder,
    handleView,
    closeModal,
  };
}
