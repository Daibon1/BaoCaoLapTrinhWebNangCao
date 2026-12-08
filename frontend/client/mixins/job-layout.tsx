import type { Job } from "../../view-types";
import JobItem from "./job-item";

function JobGrid({ jobs }: { jobs: Job[] }) {
  return (
    <div className="container">
      {jobs.filter(job => job.status === "active" && job.deleted === false).map(job => (
        <JobItem key={job.slug} job={job} />
      ))}
    </div>
  );
}

export default JobGrid;
