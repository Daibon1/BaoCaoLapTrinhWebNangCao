import JobItem from "./JobItem";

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
          {activeJobs.map(job => <JobItem job={job} key={job.slug} saved={savedIds.has(String(job._id))} />)}
        </ul>
      ) : (
        <p className="career-empty tw:m-0 tw:p-5 tw:rounded-[12px]">Chưa có tin trong mục này. <a href="/jobs">Xem danh sách việc làm</a></p>
      )}
    </section>
  );
}
