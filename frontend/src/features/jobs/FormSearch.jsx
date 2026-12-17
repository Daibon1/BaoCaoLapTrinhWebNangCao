import { useJobFilters } from "../../hooks/useJobFilters";
import JobGrid from "./JobLayout";
import Pagination from "../../components/client/Pagination";

function FormSearch({ miniSavedJobs, keyword, jobs, filterLocation, filterType, pagination }) {
  const { query, submit, clearFilters, removeFilter, sort, sortBy, goToPage } = useJobFilters();
  const activeFilters = [
    ["keyword", keyword],
    ["location", filterLocation.find(item => item.selected)?.name],
    ["type", filterType.find(item => item.selected)?.name],
  ].filter(([, value]) => value);

  return (
    <div key={query} className="jobpro-page">
      <section className="jobpro-hero">
        <div className="jobpro-hero__content">
          <h1>Tìm việc làm</h1>
          <p>Chọn địa điểm và hình thức làm việc phù hợp với bạn.</p>
        </div>
        <form className="jobpro-search" method="GET" id="form-search-jobs" onSubmit={submit}>
          <div className="jobpro-search__field">
            <i className="fa-solid fa-magnifying-glass" />
            <input type="text" name="keyword" aria-label="Vị trí, kỹ năng hoặc công ty" placeholder="Vị trí, kỹ năng hoặc công ty" defaultValue={keyword} />
          </div>
          <button type="submit"><span>Tìm kiếm</span><i className="fa-solid fa-arrow-right" /></button>
        </form>
      </section>
      <div className="jobpro-wrapper tw:grid tw:gap-5.5 tw:mt-6">
        <aside className="jobpro-filter tw:sticky tw:top-22 tw:p-5 tw:rounded-[8px]">
          <div className="jobpro-filter__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
            <i className="fa-solid fa-filter" />
            <h2>Bộ lọc</h2>
          </div>
          <form method="GET" id="form-filter-jobs" onSubmit={submit} onReset={clearFilters}>
            <label htmlFor="job-location">Địa điểm</label>
            <select name="location" id="job-location" defaultValue={filterLocation.find(item => item.selected)?.name}>
              {filterLocation.map(item => <option key={item.name} value={item.name}>{item.name || "Mọi địa điểm"}</option>)}
            </select>
            <label htmlFor="job-type">Hình thức</label>
            <select name="type" id="job-type" defaultValue={filterType.find(item => item.selected)?.name}>
              {filterType.map(item => <option key={item.name} value={item.name}>{item.name || "Mọi hình thức"}</option>)}
            </select>
            <div className="jobpro-filter__actions tw:grid tw:gap-2.5 tw:mt-4.5">
              <button type="submit"><i className="fa-solid fa-check" /><span>Lọc</span></button>
              <button type="reset"><i className="fa-solid fa-rotate-left" /><span>Xóa lọc</span></button>
            </div>
          </form>
        </aside>
        <section className="jobpro-content tw:min-w-0">
          <div className="jobpro-toolbar tw:flex tw:items-end tw:justify-between tw:gap-4 tw:mb-4">
            <div>
              <span className="jobpro-result-count tw:text-[#047857] tw:text-[13px] tw:font-semibold">{jobs?.length || 0} việc làm đang hiển thị</span>
              <h2>Danh sách việc làm</h2>
            </div>
            <div className="jobpro-sort tw:flex tw:items-center tw:gap-2" {...{ sort: "" }}>
              <select aria-label="Sắp xếp việc làm" name="sort" value={sort} onChange={event => sortBy(event.target.value)}>
                <option value="">Sắp xếp</option>
                <option value="position-desc">Mới nhất</option>
                <option value="salaryMin-desc">Lương cao</option>
                <option value="title-desc">Tiêu đề Z-A</option>
                <option value="title-asc">Tiêu đề A-Z</option>
              </select>
              <button type="button" onClick={() => sortBy("")} title="Xóa sắp xếp"><i className="fa-solid fa-xmark" /></button>
            </div>
          </div>
          {activeFilters.length > 0 && (
            <div className="jobpro-chips" aria-label="Điều kiện tìm kiếm">
              {activeFilters.map(([key, label]) => (
                <button type="button" key={key} onClick={() => removeFilter(key)} aria-label={`Bỏ lọc ${label}`}>
                  {label} <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
          {jobs?.length ? (
            <><JobGrid miniSavedJobs={miniSavedJobs} jobs={jobs} /><Pagination onPageChange={goToPage} pagination={pagination} /></>
          ) : (
            <div className="jobpro-empty tw:flex tw:min-h-65 tw:flex-col tw:items-center tw:justify-center tw:py-8.5 tw:px-4.5 tw:rounded-[8px] tw:text-center">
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
