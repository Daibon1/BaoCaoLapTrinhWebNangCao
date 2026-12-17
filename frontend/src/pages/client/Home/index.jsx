import JobSection from "../../../features/jobs/JobSection";
import teamPhoto from "../../../assets/images/dds-career-team.webp";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import homeStyles from "./styles.css?inline";

const cities = ["Hà Nội", "TP.HCM", "Đà Nẵng"];

function HomePage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, jobsNew, jobsFeatured }) {
  const savedIds = new Set(miniSavedJobs?.jobIds?.map(String));

  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{homeStyles}</style>}>
      <AlertSuccess time={2000} messages={messages} />
      <AlertError time={2000} messages={messages} />
      <main className="career-home">
        <section className="career-hero" aria-labelledby="career-title">
          <div className="career-hero__content">
            <a className="career-jump" href="#career-recent">Việc làm mới nhất <i className="fa-solid fa-arrow-down" aria-hidden="true" /></a>
            <h1 id="career-title">Tìm việc theo <span>kỹ năng của bạn</span></h1>
            <label className="career-search-label" htmlFor="career-keyword">Vị trí, kỹ năng hoặc công ty</label>
            <form className="career-search tw:flex tw:items-center tw:gap-2 tw:w-full tw:max-w-127.5 tw:rounded-[14px] tw:p-1.5" action="/search" method="GET" role="search" aria-label="Tìm kiếm việc làm">
              <div className="career-search__field tw:flex tw:items-center tw:flex-1 tw:min-w-0 tw:gap-2.5 tw:pl-3">
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                <input
                  name="keyword"
                  type="search"
                  id="career-keyword"
                  placeholder="Ví dụ: React, kế toán, VNPT"
                  defaultValue={keyword}
                  required
                />
              </div>
              <button type="submit">Tìm việc</button>
            </form>
            <nav className="career-cities tw:flex tw:items-center tw:flex-wrap tw:gap-2 tw:mt-[19px]" aria-label="Tìm việc theo thành phố">
              <span>Thành phố</span>
              {cities.map(city => <a key={city} href={`/jobs?location=${encodeURIComponent(city)}`}>{city}</a>)}
            </nav>
          </div>
          <div className="career-hero__photo">
            <img src={teamPhoto} alt="" width="900" height="600" fetchPriority="high" />
          </div>
        </section>
        <JobSection id="career-featured" title="Việc làm nổi bật" jobs={jobsFeatured} href="/jobs" savedIds={savedIds} />
        <JobSection id="career-recent" title="Việc làm mới nhất" jobs={jobsNew} href="/jobs" savedIds={savedIds} />
      </main>
    </ClientLayout>
  );
}

export default HomePage;
