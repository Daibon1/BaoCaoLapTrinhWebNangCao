import { formatSalary } from "../../../utils/formatSalary";
import applicationStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";

function ApplicationAddPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, job }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <style>{applicationStyles}</style>
        <div className="apply-page tw:py-10 tw:px-0">
          <div className="apply-container">
            <div className="apply-job-card">
              <div className="job-left">
                <img className="job-logo" src={job.company_id?.logo || job.thumbnail || "/images/dds_job_logo.svg"} alt="" />
              </div>
              <div className="job-right">
                <h2 className="job-title">{job.title}</h2>
                {job.company_id?.name && <p className="job-company">{job.company_id.name}</p>}
                <p className="job-meta">
                  <span><i className="fa-solid fa-location-dot" aria-hidden="true" /> {job.location}</span>
                  <span className="salary-value">{formatSalary(job)}</span>
                </p>
              </div>
            </div>
            <form className="apply-form" method="POST" action={`/api/applications/add/${job._id}`} encType="multipart/form-data">
              <div className="form-group">
                <label>CV của bạn (PDF)</label>
                <input type="file" name="cvUrl" accept=".pdf" required />
              </div>
              <div className="form-group">
                <label>Thư xin việc</label>
                <textarea name="coverLetter" rows={6} placeholder="Viết vài dòng giới thiệu bản thân..." />
              </div>
              <button className="apply-btn" type="submit">Ứng tuyển ngay</button>
            </form>
          </div>
        </div>
      </>
    </ClientLayout>
  );
}

export default ApplicationAddPage;
