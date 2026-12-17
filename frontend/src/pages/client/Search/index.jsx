import searchStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import JobGrid from "../../../features/jobs/JobLayout";

function SearchPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, jobs }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{searchStyles}</style>}>
      <div className="client-search-page">
        <section className="jobpro-hero">
          <div className="jobpro-hero__content">
            <h1>Kết quả cho "{keyword}"</h1>
            <p>Tìm theo tên việc làm, kỹ năng, mô tả, địa điểm, hình thức làm việc và tên công ty.</p>
          </div>
          <form className="jobpro-search" action="/search" method="GET">
            <div className="jobpro-search__field">
              <i className="fa-solid fa-magnifying-glass" />
              <input type="text" name="keyword" aria-label="Vị trí, kỹ năng hoặc công ty" placeholder="Vị trí, kỹ năng hoặc công ty" defaultValue={keyword} />
            </div>
            <button type="submit">
              <span>Tìm kiếm</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        </section>
        <section className="client-search-results tw:mt-7">
          <div className="client-search-results__head tw:flex tw:justify-between tw:items-end tw:gap-4 tw:mb-4">
            <div>
              <span className="client-search-results__count tw:text-[#047857] tw:text-[13px] tw:font-semibold">{jobs ? jobs.length : 0} kết quả phù hợp</span>
              <h2>Danh sách công việc</h2>
            </div>
            <a className="client-search-results__link tw:inline-flex tw:items-center tw:gap-[7px] tw:text-brand tw:text-[14px] tw:font-semibold tw:no-underline" href="/jobs">
              <span>Xem tất cả việc làm</span>
              <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
          {jobs && jobs.length ? (
            <JobGrid miniSavedJobs={miniSavedJobs} jobs={jobs} />
          ) : (
            <div className="client-search-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-65 tw:py-8.5 tw:px-4.5 tw:rounded-[8px] tw:text-center">
              <i className="fa-solid fa-magnifying-glass" />
              <h2>Không tìm thấy kết quả</h2>
              <p>Thử tìm bằng tên công ty, kỹ năng, vị trí hoặc địa điểm khác.</p>
              <a href="/jobs">Khám phá việc làm</a>
            </div>
          )}
        </section>
      </div>
    </ClientLayout>
  );
}

export default SearchPage;
