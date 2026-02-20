// src/views/front/Checkout.jsx
import { RotatingLines } from 'react-loader-spinner';
import ProductModals from '../../components/ProductModals';
import { useCheckout } from './useCheckout'; // 引入分離出來的邏輯層

function Checkout() {
  // 從 Custom Hook 解構出所有需要的狀態與功能
  const {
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
  } = useCheckout();

  return (
    <div className="container py-5">
      {/* 產品列表 */}
      <table className="table align-middle">
        <thead>
          <tr>
            <th>圖片</th>
            <th>商品名稱</th>
            <th>價格</th>
            <th>功能</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td style={{ width: '200px' }}>
                <div
                  style={{
                    height: '100px',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundImage: `url(${item.imageUrl})`,
                  }}
                ></div>
              </td>
              <td>{item.title}</td>
              <td>
                <del className="h6 text-secondary">
                  原價：{item.origin_price}
                </del>
                <div className="h5 text-danger">特價：{item.price}</div>
              </td>
              <td>
                <div className="btn-group btn-group-sm">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => handleView(item.id)}
                    disabled={loadingProductId === item.id}
                  >
                    {loadingProductId === item.id ? (
                      <RotatingLines
                        strokeColor="grey"
                        strokeWidth="5"
                        animationDuration="0.75"
                        width="20"
                        visible={true}
                      />
                    ) : (
                      '查看更多'
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => addCart(item.id)}
                    disabled={loadingCartId === item.id}
                  >
                    {loadingCartId === item.id ? (
                      <RotatingLines
                        strokeColor="grey"
                        strokeWidth="5"
                        animationDuration="0.75"
                        width="20"
                        visible={true}
                      />
                    ) : (
                      '加到購物車'
                    )}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr className="my-5" />

      {/* 購物車列表 */}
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
                    value={cartItem.qty}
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

      {/* 結帳表單 */}
      <div className="my-5 row justify-content-center">
        {/* 使用 handleSubmit 包裝送出動作 */}
        <form className="col-md-6" onSubmit={handleSubmit(submitOrder)}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="請輸入 Email"
              defaultValue="test@gmail.com"
              {...register('email', {
                required: '請輸入 Email',
                pattern: { value: /^\S+@\S+$/i, message: 'Email 格式不正確' },
              })}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email.message}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              收件人姓名
            </label>
            <input
              id="name"
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              placeholder="請輸入姓名"
              defaultValue="小明"
              {...register('name', {
                required: '請輸入姓名',
                minLength: { value: 2, message: '姓名最少二個字' },
              })}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name.message}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="tel" className="form-label">
              收件人電話
            </label>
            <input
              id="tel"
              type="tel"
              className={`form-control ${errors.tel ? 'is-invalid' : ''}`}
              placeholder="請輸入電話"
              defaultValue="0912345678"
              {...register('tel', {
                required: '請輸入電話',
                pattern: { value: /^\d+$/, message: '電話僅能輸入數字' },
                minLength: { value: 8, message: '電話最少八碼' },
              })}
            />
            {errors.tel && (
              <div className="invalid-feedback">{errors.tel.message}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              收件人地址
            </label>
            <input
              id="address"
              type="text"
              className={`form-control ${errors.address ? 'is-invalid' : ''}`}
              placeholder="請輸入地址"
              defaultValue="臺北市信義區信義路5段7號"
              {...register('address', { required: '輸入地址' })}
            />
            {errors.address && (
              <div className="invalid-feedback">{errors.address.message}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="message" className="form-label">
              留言
            </label>
            <textarea
              id="message"
              className="form-control"
              rows="3"
              {...register('message')}
            ></textarea>
          </div>
          <div className="text-end">
            <button
              type="submit"
              className="btn btn-danger"
              disabled={cart.carts?.length === 0}
            >
              送出訂單
            </button>
          </div>
        </form>
      </div>

      <ProductModals
        product={product}
        addCart={addCart}
        closeModal={closeModal}
      />
    </div>
  );
}

export default Checkout;
