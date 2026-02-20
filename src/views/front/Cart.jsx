// src/views/front/Cart.jsx
import { useCart } from './useCart'; // 引入我們分離出來的邏輯

function Cart() {
  // 從 Custom Hook 提取所有需要的狀態與功能
  const { cart, deleteCartItem, clearCart, updateCart } = useCart();

  return (
    <div className="container py-5">
      <h2>購物車列表</h2>

      <div className="text-end mt-4">
        <button
          type="button"
          className="btn btn-outline-danger"
          onClick={clearCart}
          disabled={cart.carts?.length === 0}
        >
          清空購物車
        </button>
      </div>

      <table className="table mt-3">
        <thead>
          <tr>
            <th></th>
            <th>品名</th>
            <th>數量/單位</th>
            <th className="text-end">小計</th>
          </tr>
        </thead>

        <tbody>
          {cart.carts?.map((cartItem) => (
            <tr key={cartItem.id}>
              <td>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => deleteCartItem(cartItem.id)}
                >
                  刪除
                </button>
              </td>

              <th scope="row">{cartItem.product.title}</th>

              <td>
                <div
                  className="input-group input-group-sm"
                  style={{ width: '150px' }}
                >
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={cartItem.qty} // 關鍵修正：將 defaultValue 改為 value 才能即時連動
                    onChange={(e) =>
                      updateCart(
                        cartItem.id,
                        cartItem.product_id,
                        Number(e.target.value),
                      )
                    }
                  />
                  <span className="input-group-text">
                    {cartItem.product.unit}
                  </span>
                </div>
              </td>

              <td className="text-end">{cartItem.final_total}</td>
            </tr>
          ))}
        </tbody>

        <tfoot>
          <tr>
            <td colSpan="3" className="text-end">
              總計
            </td>
            <td className="text-end">{cart.final_total}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Cart;
