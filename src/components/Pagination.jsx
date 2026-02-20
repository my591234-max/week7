function Pagination({ pageInfo, changePage }) {
  // 安全檢查：如果還沒取得分頁資料，先不渲染
  if (!pageInfo || !pageInfo.total_pages) return null;

  return (
    <div className="d-flex justify-content-center mt-4">
      <nav aria-label="Page navigation">
        <ul className="pagination">
          {/* 上一頁 */}
          <li className={`page-item ${!pageInfo.has_pre ? 'disabled' : ''}`}>
            <a
              className="page-link"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (pageInfo.has_pre) changePage(pageInfo.current_page - 1);
              }}
            >
              上一頁
            </a>
          </li>

          {/* 頁碼按鈕 */}
          {Array.from({ length: pageInfo.total_pages }).map((_, index) => {
            const pageNum = index + 1;
            return (
              <li
                key={pageNum}
                className={`page-item ${pageInfo.current_page === pageNum ? 'active' : ''}`}
              >
                <a
                  className="page-link"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    changePage(pageNum);
                  }}
                >
                  {pageNum}
                </a>
              </li>
            );
          })}

          {/* 下一頁 */}
          <li className={`page-item ${!pageInfo.has_next ? 'disabled' : ''}`}>
            <a
              className="page-link"
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (pageInfo.has_next) changePage(pageInfo.current_page + 1);
              }}
            >
              下一頁
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Pagination;
