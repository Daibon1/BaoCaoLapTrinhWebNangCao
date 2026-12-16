function Pagination({ pagination, onPageChange }) {
  const selectPage = event => onPageChange(event.currentTarget.value);
  const { page, totalPage } = pagination;
  const pages = Array.from({ length: Math.max(0, Math.min(3, totalPage - page + 1)) }, (_, index) => Number(page) + index);

  return (
    <ul className="pagination">
      <button type="button" onClick={selectPage} className="btn-pagination page-link" value="1">Trang đầu</button>
      <li className="page-item">
        {page > 1 && <button type="button" onClick={selectPage} className="btn-pagination page-link" value={page - 1}>{"<<"}</button>}
      </li>
      {pages.map(number => (
        <li className="page-item" key={number}>
          <button type="button" onClick={selectPage} className={`btn-pagination page-link${Number(page) === number ? " active" : ""}`} value={number}>
            {number}
          </button>
        </li>
      ))}
      <li className="page-item">
        {page < totalPage && <button type="button" onClick={selectPage} className="btn-pagination page-link" value={Number(page) + 1}>{">>"}</button>}
      </li>
      <button type="button" onClick={selectPage} className="btn-pagination page-link" value={totalPage}>Trang cuối</button>
    </ul>
  );
}

export default Pagination;
