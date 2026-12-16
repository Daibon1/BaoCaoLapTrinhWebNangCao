import JobItem from "./JobItem";

function JobGrid({ jobs }) {
  return (
    <div className="container">
      {jobs.filter(job => job.status === "active" && job.deleted === false).map(job => (
        <JobItem key={job.slug} job={job} />
      ))}
    </div>
  );
}

export default JobGrid;
