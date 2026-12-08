import type { FilterOption, Job, PaginationState } from "../../view-types";
import JobGrid from "./job-layout";
import Pagination from "./pagination";

type FormSearchProps = {
  keyword?: string;
  jobs?: Job[];
  filterLocation: FilterOption[];
  filterType: FilterOption[];
  pagination: PaginationState;
};

function FormSearch({ keyword, jobs, filterLocation, filterType, pagination }: FormSearchProps) {
  return (
    <div className="jobpro-page">
      <section className="jobpro-hero">
        <div className="jobpro-hero__content">
          <span className="jobpro-hero__eyebrow">Cơ hội việc làm</span>
          <h1>Tìm việc làm phù hợp với bạn</h1>
          <p>Lọc nhanh theo từ khóa, địa điểm, hình thức làm việc và sắp xếp danh sách theo nhu cầu.</p>
        </div>
        <form className="jobpro-search" method="GET" id="form-search-jobs">
          <div className="jobpro-search__field">
            <i className="fa-solid fa-magnifying-glass" />
            <input type="text" name="keyword" placeholder="Nhập vị trí, kỹ năng hoặc công ty..." defaultValue={keyword} />
          </div>
          <button type="submit"><span>Tìm kiếm</span><i className="fa-solid fa-arrow-right" /></button>
        </form>
      </section>
      <div className="jobpro-wrapper">
        <aside className="jobpro-filter">
          <div className="jobpro-filter__head">
            <i className="fa-solid fa-filter" />
            <h2>Bộ lọc</h2>
          </div>
          <form method="GET" id="form-filter-jobs">
            <label htmlFor="job-location">Địa điểm</label>
            <select name="location" id="job-location" defaultValue={filterLocation.find(item => item.selected)?.name}>
              {filterLocation.map(item => <option key={item.name} value={item.name}>{item.name || "-- Tất cả địa điểm --"}</option>)}
            </select>
            <label htmlFor="job-type">Hình thức</label>
            <select name="type" id="job-type" defaultValue={filterType.find(item => item.selected)?.name}>
              {filterType.map(item => <option key={item.name} value={item.name}>{item.name || "-- Tất cả hình thức --"}</option>)}
            </select>
            <div className="jobpro-filter__actions">
              <button type="submit"><i className="fa-solid fa-check" /><span>Lọc</span></button>
              <button type="reset"><i className="fa-solid fa-rotate-left" /><span>Xóa lọc</span></button>
            </div>
          </form>
        </aside>
        <section className="jobpro-content">
          <div className="jobpro-toolbar">
            <div>
              <span className="jobpro-result-count">{jobs?.length || 0} việc làm đang hiển thị</span>
              <h2>Danh sách việc làm</h2>
            </div>
            <div className="jobpro-sort" {...{ sort: "" }}>
              <select name="sort" sort-select="">
                <option value="">Sắp xếp</option>
                <option value="position-desc">Mới nhất</option>
                <option value="salaryMin-desc">Lương cao</option>
                <option value="title-desc">Tiêu đề Z-A</option>
                <option value="title-asc">Tiêu đề A-Z</option>
              </select>
              <button type="button" sort-clear="" title="Xóa sắp xếp"><i className="fa-solid fa-xmark" /></button>
            </div>
          </div>
          {jobs?.length ? (
            <><JobGrid jobs={jobs} /><Pagination pagination={pagination} /></>
          ) : (
            <div className="jobpro-empty">
              <i className="fa-solid fa-briefcase" />
              <h2>Không có công việc phù hợp</h2>
              <p>Thử đổi từ khóa, địa điểm hoặc hình thức làm việc để xem thêm kết quả.</p>
              <a href="/jobs">Xem tất cả việc làm</a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default FormSearch;
