import StyleSheet from "../../../styles/StyleSheet";
import searchStyles from "./styles";
import type { ClientViewProps, Job } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import JobGrid from "../../mixins/job-layout";

type SearchPageProps = ClientViewProps & {
  jobs: Job[];
};

function SearchPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, jobs }: SearchPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={searchStyles} />}>
      <div className="client-search-page">
        <section className="client-search-hero">
          <div className="client-search-hero__content">
            <span className="client-search-hero__eyebrow">Tìm kiếm việc làm</span>
            <h1>Kết quả cho "{keyword}"</h1>
            <p>Tìm theo tên việc làm, kỹ năng, mô tả, địa điểm, hình thức làm việc và tên công ty.</p>
          </div>
          <form className="client-search-form" action="/search" method="GET">
            <div className="client-search-form__field">
              <i className="fa-solid fa-magnifying-glass" />
              <input type="text" name="keyword" placeholder="Nhập vị trí, kỹ năng, công ty..." defaultValue={keyword} />
            </div>
            <button type="submit">
              <span>Tìm kiếm</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        </section>
        <section className="client-search-results">
          <div className="client-search-results__head">
            <div>
              <span className="client-search-results__count">{jobs ? jobs.length : 0} kết quả phù hợp</span>
              <h2>Danh sách công việc</h2>
            </div>
            <a className="client-search-results__link" href="/jobs">
              <span>Xem tất cả việc làm</span>
              <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
          {jobs && jobs.length ? (
            <JobGrid jobs={jobs} />
          ) : (
            <div className="client-search-empty">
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
