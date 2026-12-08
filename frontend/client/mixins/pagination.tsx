import type { PaginationState } from "../../view-types";
function Pagination({ pagination }: { pagination: PaginationState }) {
  const { page, totalPage } = pagination;
  const pages = Array.from({ length: Math.max(0, Math.min(3, totalPage - page + 1)) }, (_, index) => Number(page) + index);

  return (
    <ul className="pagination">
      <button className="btn-pagination page-link" value="1">Trang đầu</button>
      <li className="page-item">
        {page > 1 && <button className="btn-pagination page-link" value={page - 1}>{"<<"}</button>}
      </li>
      {pages.map(number => (
        <li className="page-item" key={number}>
          <button className={`btn-pagination page-link${Number(page) === number ? " active" : ""}`} value={number}>
            {number}
          </button>
        </li>
      ))}
      <li className="page-item">
        {page < totalPage && <button className="btn-pagination page-link" value={Number(page) + 1}>{">>"}</button>}
      </li>
      <button className="btn-pagination page-link" value={totalPage}>Trang cuối</button>
    </ul>
  );
}

export default Pagination;
