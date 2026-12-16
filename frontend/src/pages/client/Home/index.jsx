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
      <main className="career-home tw:max-w-306 tw:my-0 tw:mx-auto">
        <section className="career-hero tw:grid tw:items-center tw:rounded-[26px]" aria-labelledby="career-title">
          <div className="career-hero__content">
              <h1 id="career-title">Tìm việc <span>phù hợp với bạn</span></h1>
            <p>Khám phá việc làm theo kỹ năng, công ty hoặc thành phố bạn muốn làm việc.</p>
            <form className="career-search tw:flex tw:items-center tw:gap-2 tw:w-full tw:max-w-127.5 tw:rounded-[14px] tw:p-1.5" action="/search" method="GET" role="search" aria-label="Tìm kiếm việc làm">
              <label className="career-search__field tw:flex tw:items-center tw:flex-1 tw:min-w-0 tw:gap-2.5 tw:pl-3">
                <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                <input
                  name="keyword"
                  type="search"
                  aria-label="Vị trí, kỹ năng hoặc công ty"
                  placeholder="Nhập từ khóa"
                  defaultValue={keyword}
                  required
                />
              </label>
              <button type="submit">Tìm việc</button>
            </form>
            <nav className="career-cities tw:flex tw:items-center tw:flex-wrap tw:gap-2 tw:mt-[19px]" aria-label="Tìm việc theo thành phố">
              <span>Tìm theo thành phố</span>
              {cities.map(city => <a key={city} href={`/jobs?location=${encodeURIComponent(city)}`}>{city}</a>)}
            </nav>
          </div>
          <div className="career-hero__photo tw:overflow-hidden tw:rounded-[18px] tw:bg-[#c6d2ed]">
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
