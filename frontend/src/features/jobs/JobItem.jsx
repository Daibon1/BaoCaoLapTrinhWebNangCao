import SaveJobForm from "../savedJobs/SaveJobForm";
import { formatSalary } from "../../utils/formatSalary";
import { formatDate } from "../../utils/formatDate";

export default function JobItem({ job, saved, showDetails }) {
  const company = job.company_id;
  const logo = company?.logo || job.thumbnail;
  const companyName = company?.name || "Công ty chưa cập nhật";

  return (
    <li className="career-job tw:flex tw:flex-col tw:min-w-0 tw:p-4.5 tw:rounded-[15px]">
      <div className="career-job__top">
        <div className="career-job__company">
          <span className="career-job__mark tw:grid tw:place-items-center tw:w-14 tw:h-14 tw:overflow-hidden tw:rounded-[10px] tw:text-[#304fae]" aria-hidden="true">
            {logo ? (
              <img src={logo} alt="" width="56" height="56" loading="lazy" />
            ) : (
              company?.name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toLocaleUpperCase("vi") || "—"
            )}
          </span>
          <span>{companyName}</span>
        </div>
        <SaveJobForm jobId={job._id}>
          <button
            className="career-job__save tw:grid tw:place-items-center tw:w-11 tw:h-11 tw:rounded-[10px]"
            type="submit"
            aria-pressed={saved}
            aria-label={`${saved ? "Bỏ lưu" : "Lưu"} việc làm ${job.title}`}
            title={saved ? "Bỏ lưu việc làm" : "Lưu việc làm"}
          >
            <i className={`fa-${saved ? "solid" : "regular"} fa-bookmark`} aria-hidden="true" />
          </button>
        </SaveJobForm>
      </div>
      <h3><a href={`/jobs/detail/${job.slug}`}>{job.title}</a></h3>
      {showDetails && (
        <div className="career-job__skills">
          {job.skill?.length ? job.skill.map((skill, index) => <span key={index}>{skill}</span>) : "Không yêu cầu kỹ năng cụ thể"}
        </div>
      )}
      <div className="career-job__meta tw:flex tw:flex-wrap tw:pb-3.5 tw:text-[#34445f] tw:font-semibold tw:flex-1">
        {job.location && <span><i className="fa-solid fa-location-dot" aria-hidden="true" /> {job.location}</span>}
        {job.type && <span><i className="fa-regular fa-clock" aria-hidden="true" /> {job.type}</span>}
        {showDetails && job.createdAt && <span><i className="fa-regular fa-calendar" aria-hidden="true" /> {formatDate(job.createdAt)}</span>}
        {showDetails && String(job.featured) === "1" && <span className="career-job__featured"><i className="fa-solid fa-star" aria-hidden="true" /> Nổi bật</span>}
      </div>
      <div className="career-job__bottom tw:pt-3">
        <span className="career-job__salary salary-value">{formatSalary(job)}</span>
        <a className="detail-action" href={`/jobs/detail/${job.slug}`} aria-label={`Xem chi tiết ${job.title}`}>Chi tiết</a>
      </div>
    </li>
  );
}
