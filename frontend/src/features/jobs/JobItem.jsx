import { formatDate } from "../../utils/formatDate";

function JobItem({ job }) {
  return (
    <div className="job-card tw:rounded-[16px] tw:p-5 tw:w-90 tw:relative">
      <div className="job-header tw:flex tw:gap-3.5">
        <img className="logo" src={job.thumbnail || undefined} title={job.title} />
        <div className="job-info">
          <a href={`/jobs/detail/${job.slug}`} className="title text-primary text-decoration-none">{job.title}</a>
          <div className="company">{job.company_id ? job.company_id.name : "Không có công ty"}</div>
          <div className="tags">
            {job.skill.length > 0
              ? job.skill.map((skill, index) => <span className="tag" key={index}>{skill}</span>)
              : <span className="tag">Không yêu cầu kỹ năng cụ thể</span>}
          </div>
        </div>
      </div>
      <hr className="divider" />
      <div className="job-footer tw:flex tw:justify-between tw:items-center">
        <div className="meta">
          <span className="location">
            <i className="fa-solid fa-location-dot" style={{ color: "#046CE9" }} /> {job.location}
          </span>
          <span className="salary salary-value">
            <i className="fa-solid fa-sack-dollar" style={{ color: "#F7B300" }} />{" "}
            {(job.salaryMin / 1000000).toLocaleString()} - {(job.salaryMax / 1000000).toLocaleString()} triệu
          </span>
          <span className="type">{job.type}</span>
        </div>
        <div className="date"><span>{formatDate(job.createdAt)}</span></div>
      </div>
      {String(job.featured) === "1" && <button className="featured"><i className="fa-solid fa-star" /></button>}
      <button className="save-btn"><i className="fa-solid fa-heart" /></button>
    </div>
  );
}

export default JobItem;
