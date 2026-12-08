import type { ClientViewProps, FlashMessages, Job } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";
import JobGrid from "../../mixins/job-layout";

type HomePageProps = ClientViewProps & {
  messages?: FlashMessages;
  jobsNew: Job[];
  jobsFeatured: Job[];
};

function HomePage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, jobsNew, jobsFeatured }: HomePageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="home-page">
          <section className="home-hero">
            <div className="home-hero__content">
              <span className="home-hero__eyebrow">Tuyển dụng nhanh hơn, đúng người hơn</span>
              <h1>Tìm công việc phù hợp với kỹ năng của bạn</h1>
              <p>Khám phá các cơ hội việc làm mới nhất, lưu tin yêu thích và ứng tuyển trực tiếp trên DDS Jobs.</p>
              <form className="home-search" action="/search" method="GET">
                <div className="home-search__field">
                  <i className="fa-solid fa-magnifying-glass" />
                  <input type="text" name="keyword" placeholder="Nhập vị trí, kỹ năng hoặc công ty..." defaultValue={keyword} />
                </div>
                <button type="submit">
                  <i className="fa-solid fa-arrow-right" />
                  <span>Tìm việc</span>
                </button>
              </form>
              <div className="home-hero__stats">
                <div className="home-stat">
                  <strong>{jobsNew ? jobsNew.length : 0}+</strong>
                  <span>Việc làm mới</span>
                </div>
                <div className="home-stat">
                  <strong>{jobsFeatured ? jobsFeatured.length : 0}+</strong>
                  <span>Việc làm nổi bật</span>
                </div>
                <div className="home-stat">
                  <strong>3</strong>
                  <span>Thành phố phổ biến</span>
                </div>
              </div>
            </div>
            <div className="home-hero__visual">
              <div className="home-visual-card home-visual-card--main">
                <img src="/images/dds_job_logo.svg" alt="DDS Jobs" />
                <div>
                  <strong>Cơ hội nổi bật</strong>
                  <span>Công việc đang tuyển hôm nay</span>
                </div>
              </div>
              <div className="home-visual-card">
                <i className="fa-solid fa-location-dot" />
                <div>
                  <strong>Hà Nội, TP.HCM, Đà Nẵng</strong>
                  <span>Lọc nhanh theo địa điểm</span>
                </div>
              </div>
              <div className="home-visual-card">
                <i className="fa-solid fa-heart" />
                <div>
                  <strong>Lưu việc yêu thích</strong>
                  <span>Theo dõi các vị trí quan tâm</span>
                </div>
              </div>
            </div>
          </section>
          <section className="home-section">
            <div className="home-section__head">
              <div>
                <span className="home-section__eyebrow">Nổi bật</span>
                <h2>Công việc nổi bật</h2>
              </div>
              <a className="home-section__link" href="/jobs">
                <span>Xem tất cả</span>
                <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
            <JobGrid jobs={jobsFeatured} />
          </section>
          <section className="home-section">
            <div className="home-section__head">
              <div>
                <span className="home-section__eyebrow">Mới nhất</span>
                <h2>Công việc mới nhất</h2>
              </div>
              <a className="home-section__link" href="/jobs">
                <span>Khám phá thêm</span>
                <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
            <JobGrid jobs={jobsNew} />
          </section>
        </div>
      </>
    </ClientLayout>
  );
}

export default HomePage;
