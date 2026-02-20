import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
import { useNavigate, useOutletContext } from 'react-router-dom'; // 1. 引入 hook
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { createMessage } from '../../slice/messageSlice'; // 引入 Action
// import './Products.css';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch(); // 初始化 dispatch
  const { getCart } = useOutletContext(); // 2. 取得 Layout 傳下來的更新函式

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/${API_PATH}/products`,
        );
        setProducts(response.data.products);
      } catch (error) {
        // API 失敗時，發送 Redux 通知
        dispatch(
          createMessage({
            success: false,
            message: error.response?.data?.message || '取得產品列表失敗',
          }),
        );
      }
    };
    getProducts();
  }, [dispatch]);

  // 點擊查看更多
  const handleSeeMore = (id) => {
    // 此路徑必須與 router.jsx 中的 products/:id 一致
    navigate(`/products/${id}`);
  };

  // 加入購物車功能 (呼叫後顯示通知)
  const addCart = async (id, num = 1) => {
    const data = { product_id: id, qty: num };
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart`;
      await axios.post(url, { data });
      dispatch(createMessage({ success: true, message: '已成功加入購物車' }));
      getCart(); // 執行這行，Navbar 的數字才會立刻增加！
    } catch (error) {
      dispatch(
        createMessage({
          success: false,
          message: error.response?.data?.message || '加入購物車失敗',
        }),
      );
    }
  };

  return (
    <div className="container py-5">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div className="card product-card h-100 shadow-sm">
              <img
                src={product.imageUrl}
                className="card-img-top"
                alt={product.title}
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text text-truncate">{product.description}</p>
                <div className="mt-auto">
                  <p className="card-text h5 text-danger">
                    價格: {product.price}
                  </p>
                  <div className="d-grid gap-2 d-md-block mt-3">
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => handleSeeMore(product.id)}
                    >
                      查看更多
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => addCart(product.id)}
                    >
                      加入購物車
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
