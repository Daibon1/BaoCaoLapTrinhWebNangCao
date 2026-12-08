import type { PaginationState } from "../../view-types";
type PaginationProps = {
  pagination?: PaginationState;
  currentUrl?: string;
};

function Pagination({ pagination, currentUrl }: PaginationProps) {
  if (!pagination || pagination.totalPage <= 0) return null;

  const { page, totalPage } = pagination;
  const startPage = Math.max(1, page - 1);
  const endPage = Math.min(totalPage, startPage + 2);
  const pages = Array.from({ length: endPage - startPage + 1 }, (_, index) => startPage + index);

  const getPageUrl = (number: number) => {
    const url = new URL(currentUrl || "/", "http://localhost");
    url.searchParams.set("page", String(number));
    return url.pathname + url.search;
  };

  return (
    <nav aria-label="Pagination">
      <ul className="pagination">
        <li className={Number(page) === 1 ? "page-item disabled" : "page-item"}>
          <a className="page-link btn-pagination" href={getPageUrl(1)} data-page="1">Trang đầu</a>
        </li>
        {page > 1 && (
          <li className="page-item">
            <a className="page-link btn-pagination" href={getPageUrl(page - 1)} data-page={page - 1}>{"<<"}</a>
          </li>
        )}
        {pages.map(number => (
          <li className={Number(page) === number ? "page-item active" : "page-item"} key={number}>
            <a className="page-link btn-pagination" href={getPageUrl(number)} data-page={number}>{number}</a>
          </li>
        ))}
        {page < totalPage && (
          <li className="page-item">
            <a className="page-link btn-pagination" href={getPageUrl(Number(page) + 1)} data-page={Number(page) + 1}>{">>"}</a>
          </li>
        )}
        <li className={Number(page) === Number(totalPage) ? "page-item disabled" : "page-item"}>
          <a className="page-link btn-pagination" href={getPageUrl(totalPage)} data-page={totalPage}>Trang cuối</a>
        </li>
      </ul>
    </nav>
  );
}

export default Pagination;
