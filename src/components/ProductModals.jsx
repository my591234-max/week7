// src/components/ProductModal.jsx
function ProductModal({ product, addCart, closeModal }) {
  return (
    <div
      className="modal fade"
      id="productModal"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          {product?.id ? (
            <>
              <div className="modal-header bg-dark text-white">
                <h5 className="modal-title">{product.title}</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={closeModal}
                ></button>
              </div>
              <div className="modal-body">
                <img
                  src={product.imageUrl}
                  className="img-fluid rounded mb-3"
                  alt={product.title}
                />
                <p>{product.description}</p>
                <div className="h5 text-danger">特價：${product.price}</div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  關閉
                </button>
                {/* 點擊時呼叫 addCart 並傳入 id */}
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => addCart(product.id)}
                >
                  加入購物車
                </button>
              </div>
            </>
          ) : (
            <div className="modal-body text-center p-5">載入中...</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
