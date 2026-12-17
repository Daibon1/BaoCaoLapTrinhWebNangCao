import JobItem from "./JobItem";

function JobGrid({ jobs, miniSavedJobs }) {
  const savedIds = new Set(miniSavedJobs?.jobIds?.map(String));
  return (
    <ul className="career-jobs tw:grid tw:gap-4 tw:list-none tw:m-0 tw:p-0">
      {jobs.filter(job => job.status === "active" && job.deleted === false).map(job => (
        <JobItem key={job.slug} job={job} saved={savedIds.has(String(job._id))} showDetails />
      ))}
    </ul>
  );
}

export default JobGrid;
