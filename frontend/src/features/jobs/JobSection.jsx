import SaveJobForm from "../savedJobs/SaveJobForm";
import { formatSalary } from "../../utils/formatSalary";

function HomeJobCard({ job, saved }) {
  const company = job.company_id;
  const logo = company?.logo || job.thumbnail;
  const companyName = company?.name || "Công ty chưa cập nhật";

  return (
    <li className="career-job tw:flex tw:flex-col tw:min-w-0 tw:p-4.5 tw:rounded-[15px]">
      <div className="career-job__top">
        <div className="career-job__company">
          <span className="career-job__mark tw:grid tw:place-items-center tw:w-11 tw:h-11 tw:overflow-hidden tw:rounded-[10px] tw:text-[#304fae]" aria-hidden="true">
            {logo ? (
              <img src={logo} alt="" width="44" height="44" loading="lazy" />
            ) : (
              company?.name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toLocaleUpperCase("vi") || "—"
            )}
          </span>
          <span>{companyName}</span>
        </div>
        <SaveJobForm jobId={job._id}>
          <button
            className="career-job__save tw:grid tw:place-items-center tw:w-10 tw:h-10 tw:rounded-[10px]"
            type="submit"
            aria-pressed={saved}
            aria-label={`Lưu việc làm ${job.title}`}
            title={saved ? "Bỏ lưu việc làm" : "Lưu việc làm"}
          >
            <i className={`fa-${saved ? "solid" : "regular"} fa-bookmark`} aria-hidden="true" />
          </button>
        </SaveJobForm>
      </div>
      <h3><a href={`/jobs/detail/${job.slug}`}>{job.title}</a></h3>
      <div className="career-job__meta tw:flex tw:flex-wrap tw:pb-3.5 tw:text-[#34445f] tw:font-semibold tw:flex-1">
        {job.location && <span><i className="fa-solid fa-location-dot" aria-hidden="true" /> {job.location}</span>}
        {job.type && <span><i className="fa-regular fa-clock" aria-hidden="true" /> {job.type}</span>}
      </div>
      <div className="career-job__bottom tw:pt-3">
        <span className="career-job__salary salary-value">{formatSalary(job)}</span>
        <a className="detail-action" href={`/jobs/detail/${job.slug}`} aria-label={`Xem chi tiết ${job.title}`}>Chi tiết</a>
      </div>
    </li>
  );
}

export default function JobSection({ id, title, jobs, href, savedIds }) {
  const activeJobs = jobs.filter(job => job.status === "active" && job.deleted === false);

  return (
    <section className="career-section tw:pt-10" aria-labelledby={id}>
      <div className="career-section__heading tw:flex tw:justify-between tw:items-baseline tw:flex-wrap tw:pb-3.5 tw:mb-4.5">
        <h2 id={id}>{title}</h2>
        <a href={href}>Xem tất cả <i className="fa-solid fa-chevron-right" aria-hidden="true" /></a>
      </div>
      {activeJobs.length ? (
        <ul className="career-jobs tw:grid tw:gap-3.5 tw:list-none tw:m-0 tw:p-0">
          {activeJobs.map(job => <HomeJobCard job={job} key={job.slug} saved={savedIds.has(String(job._id))} />)}
        </ul>
      ) : (
        <p className="career-empty tw:m-0 tw:p-5 tw:rounded-[12px]">Chưa có tin trong mục này. <a href="/jobs">Xem danh sách việc làm</a></p>
      )}
    </section>
  );
}
