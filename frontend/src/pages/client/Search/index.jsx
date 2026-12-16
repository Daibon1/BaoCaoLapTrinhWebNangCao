import searchStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import JobGrid from "../../../features/jobs/JobLayout";

function SearchPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, jobs }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{searchStyles}</style>}>
      <div className="client-search-page tw:max-w-295 tw:my-0 tw:mx-auto">
        <section className="client-search-hero tw:grid tw:gap-6 tw:items-center tw:p-8 tw:rounded-[8px]">
          <div className="client-search-hero__content">
            <span className="client-search-hero__eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold">Tìm kiếm việc làm</span>
            <h1>Kết quả cho "{keyword}"</h1>
            <p>Tìm theo tên việc làm, kỹ năng, mô tả, địa điểm, hình thức làm việc và tên công ty.</p>
          </div>
          <form className="client-search-form tw:flex tw:items-center tw:gap-2.5 tw:p-2 tw:rounded-[8px]" action="/search" method="GET">
            <div className="client-search-form__field tw:relative tw:flex-1 tw:min-w-0">
              <i className="fa-solid fa-magnifying-glass" />
              <input type="text" name="keyword" placeholder="Nhập vị trí, kỹ năng, công ty..." defaultValue={keyword} />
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
            <JobGrid jobs={jobs} />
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
