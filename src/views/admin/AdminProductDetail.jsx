import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export default function AdminProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(
          `${API_BASE}/api/${API_PATH}/admin/product/${id}`,
        );
        setProduct(res.data.product);
      } catch (err) {
        console.error(err);
      }
    }
    fetchProduct();
  }, [id]);

  if (!product) return <h2 className="mt-3">載入中...</h2>;

  return (
    <div className="container mt-4">
      <h2>產品詳細資料（後台）</h2>
      <hr />

      <h4>{product.title}</h4>
      <img src={product.imageUrl} alt="" className="img-fluid mb-3" />

      <p>分類：{product.category}</p>
      <p>單位：{product.unit}</p>
      <p>原價：{product.origin_price}</p>
      <p>售價：{product.price}</p>
      <p>描述：{product.description}</p>
      <p>內容：{product.content}</p>

      <button className="btn btn-secondary mt-3" onClick={() => history.back()}>
        返回
      </button>
    </div>
  );
}
