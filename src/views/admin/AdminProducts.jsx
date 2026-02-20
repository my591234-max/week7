// src/views/admin/AdminProducts.jsx
import ProductModals from '../../components/ProductModals';
import Pagination from '../../components/Pagination';
import { useAdminProducts } from './useAdminProducts'; // 引入分離的邏輯

function AdminProducts() {
  // 透過解構賦值，取得所有 Custom Hook 提供的方法與資料
  const {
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
  } = useAdminProducts();

  return (
    <div className="container">
      {/* 頂部操作按鈕 */}
      <div className="d-flex justify-content-between mt-4">
        <button className="btn btn-secondary mt-5" onClick={logout}>
          登出
        </button>
        <button
          className="btn btn-primary mt-5"
          onClick={() => openModal({}, 'new')}
        >
          建立新的產品
        </button>
      </div>

      {/* 產品列表表格 */}
      <table className="table mt-4">
        <thead>
          <tr>
            <th width="120">分類</th>
            <th>產品名稱</th>
            <th width="120">原價</th>
            <th width="120">售價</th>
            <th width="100">是否啟用</th>
            <th width="120">編輯</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.category}</td>
              <td>{p.title}</td>
              <td className="text-end">{p.origin_price}</td>
              <td className="text-end">{p.price}</td>
              <td>
                <span className={p.is_enabled ? 'text-success' : 'text-danger'}>
                  {p.is_enabled ? '啟用' : '未啟用'}
                </span>
              </td>
              <td>
                <div className="btn-group">
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => openModal(p, 'edit')}
                  >
                    編輯
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => openModal(p, 'delete')}
                  >
                    刪除
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 分頁元件 */}
      <Pagination pageInfo={pagination} changePage={getProducts} />

      {/* 產品 Modal 元件 */}
      <ProductModals
        ref={modalRef}
        modalType={modalType}
        tempProduct={tempProduct}
        setTempProduct={setTempProduct}
        onClose={closeModal}
        onInputChange={handleInputChange}
        onFileChange={handleFileChange}
        onImageChange={handleImageChange}
        onAddImage={handleAddImage}
        onRemoveImage={handleRemoveImage}
        onUpdate={updateProduct}
        onDelete={deleteProduct}
      />
    </div>
  );
}

export default AdminProducts;
