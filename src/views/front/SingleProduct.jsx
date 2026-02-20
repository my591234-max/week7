import { useEffect, useState } from 'react';
import { useParams, useOutletContext } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { createMessage } from '../../slice/messageSlice';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function SingleProduct() {
  const { id } = useParams(); // 從網址獲取 ID
  const [product, setProduct] = useState(null);
  const { getCart } = useOutletContext(); // 獲取更新 Navbar 的函式
  const dispatch = useDispatch();

  // 取得單一產品資料
  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await axios.get(
          `${API_BASE}/api/${API_PATH}/product/${id}`,
        );
        setProduct(res.data.product);
      } catch (error) {
        dispatch(
          createMessage({ success: false, message: '取得產品資訊失敗' }),
        );
      }
    };
    if (id) getProduct();
  }, [id, dispatch]);

  const handleAddCart = async (productId, qty = 1) => {
    try {
      const data = { product_id: productId, qty };
      await axios.post(`${API_BASE}/api/${API_PATH}/cart`, { data });
      dispatch(createMessage({ success: true, message: '已加入購物車' }));
      getCart(); // 更新 Navbar 數量
    } catch (error) {
      dispatch(createMessage({ success: false, message: '加入購物車失敗' }));
    }
  };

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" role="status"></div>
        <p>產品資料載入中...</p>
      </div>
    );
  }

  // 這裡使用的是一般的 HTML 結構，而非 Modal
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-6">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-md-6">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">產品列表</li>
              <li className="breadcrumb-item active">{product.category}</li>
            </ol>
          </nav>
          <h1 className="fw-bold">{product.title}</h1>
          <span className="badge bg-secondary mb-3">{product.category}</span>
          <p className="text-muted fs-5">{product.description}</p>
          <p className="mb-4">{product.content}</p>
          <h3 className="text-danger fw-bold mb-4">
            價格：${product.price} / {product.unit}
          </h3>

          <div className="d-grid gap-2">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => handleAddCart(product.id)}
            >
              加入購物車
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
