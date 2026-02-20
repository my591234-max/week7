// src/views/admin/useAdminProducts.js
import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as bootstrap from 'bootstrap';
import { useDispatch } from 'react-redux';
import { createMessage } from '../../slice/messageSlice';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export function useAdminProducts() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const modalRef = useRef(null);
  const modalInstance = useRef(null);

  const [modalType, setModalType] = useState('');
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});

  const [tempProduct, setTempProduct] = useState({
    id: '',
    title: '',
    category: '',
    unit: '',
    origin_price: 0,
    price: 0,
    description: '',
    content: '',
    is_enabled: false,
    imageUrl: '',
    imagesUrl: [],
  });

  // 取得產品列表
  const getProducts = useCallback(
    async (page = 1) => {
      try {
        const res = await axios.get(
          `${API_BASE}/api/${API_PATH}/admin/products?page=${page}`,
        );
        setProducts(res.data.products);
        setPagination(res.data.pagination);
      } catch (err) {
        dispatch(
          createMessage({
            success: false,
            message: err.response?.data?.message || '取得產品失敗',
          }),
        );
      }
    },
    [dispatch],
  );

  // 檢查登入與設定 Axios Header
  useEffect(() => {
    const token = document.cookie.replace(
      /(?:(?:^|.*;\s*)hexToken\s*=\s*([^;]*).*$)|^.*$/,
      '$1',
    );
    if (!token) {
      navigate('/login');
      return;
    }
    axios.defaults.headers.common.Authorization = token;

    const checkAdmin = async () => {
      try {
        await axios.post(`${API_BASE}/api/user/check`);
        getProducts();
      } catch (err) {
        navigate('/login');
      }
    };
    checkAdmin();
  }, [getProducts, navigate]);

  // 初始化 Modal
  useEffect(() => {
    if (modalRef.current) {
      modalInstance.current = new bootstrap.Modal(modalRef.current, {
        keyboard: false,
        backdrop: 'static',
      });
    }
  }, []);

  // Modal 操作
  const openModal = (product = {}, type) => {
    setModalType(type);
    setTempProduct({
      id: product.id || '',
      title: product.title || '',
      category: product.category || '',
      unit: product.unit || '',
      origin_price: product.origin_price || 0,
      price: product.price || 0,
      description: product.description || '',
      content: product.content || '',
      is_enabled: product.is_enabled || false,
      imageUrl: product.imageUrl || '',
      imagesUrl: product.imagesUrl || [],
    });
    modalInstance.current.show();
  };

  const closeModal = () => modalInstance.current.hide();

  // 表單與圖片處理邏輯
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file-to-upload', file);

    try {
      const res = await axios.post(
        `${API_BASE}/api/${API_PATH}/admin/upload`,
        formData,
      );
      setTempProduct((prev) => ({
        ...prev,
        imageUrl: res.data.imageUrl,
      }));
      dispatch(createMessage({ success: true, message: '圖片上傳成功' }));
    } catch (err) {
      dispatch(createMessage({ success: false, message: '圖片上傳失敗' }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setTempProduct((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleImageChange = (e, index) => {
    const value = e.target.value;
    setTempProduct((prev) => {
      const images = [...prev.imagesUrl];
      images[index] = value;
      return { ...prev, imagesUrl: images };
    });
  };

  const handleAddImage = () => {
    setTempProduct((prev) => ({
      ...prev,
      imagesUrl: [...prev.imagesUrl, ''],
    }));
  };

  const handleRemoveImage = () => {
    setTempProduct((prev) => ({
      ...prev,
      imagesUrl: prev.imagesUrl.slice(0, -1),
    }));
  };

  // API 更新/新增/刪除產品
  const updateProduct = async () => {
    const isEdit = modalType === 'edit';
    const url = `${API_BASE}/api/${API_PATH}/admin/product${isEdit ? `/${tempProduct.id}` : ''}`;
    const payload = {
      data: {
        ...tempProduct,
        origin_price: Number(tempProduct.origin_price),
        price: Number(tempProduct.price),
        is_enabled: tempProduct.is_enabled ? 1 : 0,
      },
    };

    try {
      const res = isEdit
        ? await axios.put(url, payload)
        : await axios.post(url, payload);
      dispatch(createMessage({ success: true, message: res.data.message }));
      closeModal();
      getProducts();
    } catch (err) {
      dispatch(
        createMessage({
          success: false,
          message: err.response?.data?.message || '操作失敗',
        }),
      );
    }
  };

  const deleteProduct = async () => {
    try {
      const res = await axios.delete(
        `${API_BASE}/api/${API_PATH}/admin/product/${tempProduct.id}`,
      );
      dispatch(createMessage({ success: true, message: res.data.message }));
      closeModal();
      getProducts();
    } catch (err) {
      dispatch(
        createMessage({
          success: false,
          message: err.response?.data?.message || '刪除失敗',
        }),
      );
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${API_BASE}/logout`);
      document.cookie = 'hexToken=; expires=;';
      axios.defaults.headers.common.Authorization = '';
      dispatch(createMessage({ success: true, message: '已登出' }));
      navigate('/login');
    } catch (err) {
      dispatch(createMessage({ success: false, message: '登出失敗' }));
    }
  };

  // 匯出所有畫面層需要的狀態與函式
  return {
    modalRef,
    modalType,
    products,
    pagination,
    tempProduct,
    setTempProduct,
    getProducts,
    openModal,
    closeModal,
    handleFileChange,
    handleInputChange,
    handleImageChange,
    handleAddImage,
    handleRemoveImage,
    updateProduct,
    deleteProduct,
    logout,
  };
}
