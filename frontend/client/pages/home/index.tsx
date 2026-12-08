import type { ClientViewProps, FlashMessages, Job } from "../../../view-types";
import StyleSheet from "../../../styles/StyleSheet";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";
import homeStyles from "./styles";

type HomePageProps = ClientViewProps & {
  messages?: FlashMessages;
  jobsNew: Job[];
  jobsFeatured: Job[];
  miniSavedJobs?: { totalSavedJobs: number; jobIds?: Job["_id"][] };
};

const cities = ["Hà Nội", "TP.HCM", "Đà Nẵng"];
const salaryNumber = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

function salaryLabel({ salaryMin, salaryMax }: Job) {
  const format = (salary: number) => salaryNumber.format(salary / 1_000_000);
  if (salaryMin && salaryMax) {
    return salaryMin === salaryMax
      ? `${format(salaryMin)} triệu`
      : `${format(salaryMin)}–${format(salaryMax)} triệu`;
  }
  if (salaryMin) return `Từ ${format(salaryMin)} triệu`;
  if (salaryMax) return `Đến ${format(salaryMax)} triệu`;
  return "Thỏa thuận";
}

function HomeJobCard({ job, saved }: { job: Job; saved: boolean }) {
  const company = job.company_id;
  const logo = company?.logo || job.thumbnail;
  const companyName = company?.name || "Công ty chưa cập nhật";

  return (
    <li className="career-job">
      <div className="career-job__top">
        <div className="career-job__company">
          <span className="career-job__mark" aria-hidden="true">
            {logo ? (
              <img src={logo} alt="" width="44" height="44" loading="lazy" />
            ) : (
              company?.name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toLocaleUpperCase("vi") || "—"
            )}
          </span>
          <span>{companyName}</span>
        </div>
        <form action={`/saved-jobs/add/${job._id}`} method="POST">
          <button
            className="career-job__save"
            type="submit"
            aria-pressed={saved}
            aria-label={`Lưu việc làm ${job.title}`}
            title={saved ? "Bỏ lưu việc làm" : "Lưu việc làm"}
          >
            <i className={`fa-${saved ? "solid" : "regular"} fa-bookmark`} aria-hidden="true" />
          </button>
        </form>
      </div>
      <h3><a href={`/jobs/detail/${job.slug}`}>{job.title}</a></h3>
      <div className="career-job__meta">
        {job.location && <span><i className="fa-solid fa-location-dot" aria-hidden="true" /> {job.location}</span>}
        {job.type && <span><i className="fa-regular fa-clock" aria-hidden="true" /> {job.type}</span>}
      </div>
      <div className="career-job__bottom">
        <span className="career-job__salary salary-value">{salaryLabel(job)}</span>
        <a className="detail-action" href={`/jobs/detail/${job.slug}`} aria-label={`Xem chi tiết ${job.title}`}>Chi tiết</a>
      </div>
    </li>
  );
}

type JobSectionProps = {
  id: string;
  title: string;
  jobs: Job[];
  href: string;
  savedIds: Set<string>;
};

function JobSection({ id, title, jobs, href, savedIds }: JobSectionProps) {
  const activeJobs = jobs.filter(job => job.status === "active" && job.deleted === false);

  return (
    <section className="career-section" aria-labelledby={id}>
      <div className="career-section__heading">
        <h2 id={id}>{title}</h2>
        <a href={href}>Xem tất cả <i className="fa-solid fa-chevron-right" aria-hidden="true" /></a>
      </div>
      {activeJobs.length ? (
        <ul className="career-jobs">
          {activeJobs.map(job => <HomeJobCard job={job} key={job.slug} saved={savedIds.has(String(job._id))} />)}
        </ul>
      ) : (
        <p className="career-empty">Chưa có tin trong mục này. <a href="/jobs">Xem danh sách việc làm</a></p>
      )}
    </section>
  );
}

function HomePage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, jobsNew, jobsFeatured }: HomePageProps) {
  const savedIds = new Set(miniSavedJobs?.jobIds?.map(String));

  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={homeStyles} />}>
      <AlertSuccess time={2000} messages={messages} />
      <AlertError time={2000} messages={messages} />
      <main className="career-home">
        <section className="career-hero" aria-labelledby="career-title">
          <div className="career-hero__content">
              <h1 id="career-title">Tìm việc <span>phù hợp với bạn</span></h1>
            <p>Khám phá việc làm theo kỹ năng, công ty hoặc thành phố bạn muốn làm việc.</p>
            <form className="career-search" action="/search" method="GET" role="search" aria-label="Tìm kiếm việc làm">
              <label className="career-search__field">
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
            <nav className="career-cities" aria-label="Tìm việc theo thành phố">
              <span>Tìm theo thành phố</span>
              {cities.map(city => <a key={city} href={`/jobs?location=${encodeURIComponent(city)}`}>{city}</a>)}
            </nav>
          </div>
          <div className="career-hero__photo">
            <img src="/images/dds-career-team.webp" alt="" width="900" height="600" fetchPriority="high" />
          </div>
        </section>
        <JobSection id="career-featured" title="Việc làm nổi bật" jobs={jobsFeatured} href="/jobs" savedIds={savedIds} />
        <JobSection id="career-recent" title="Việc làm mới nhất" jobs={jobsNew} href="/jobs" savedIds={savedIds} />
      </main>
    </ClientLayout>
  );
}

export default HomePage;
