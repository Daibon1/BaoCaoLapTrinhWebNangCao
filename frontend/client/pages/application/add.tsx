import StyleSheet from "../../../styles/StyleSheet";
import applicationStyles from "./styles";
import type { ClientViewProps, Job } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";

type ApplicationAddPageProps = ClientViewProps & {
  job: Job;
};

function ApplicationAddPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, job }: ApplicationAddPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <StyleSheet styles={applicationStyles} />
        <div className="apply-page">
          <div className="apply-container">
            <div className="apply-job-card">
              <div className="job-left">
                <img className="job-logo" src={job.thumbnail || "/images/default-company.png" || undefined} alt="company logo" />
              </div>
              <div className="job-right">
                <h2 className="job-title">{job.title}</h2>
                <p className="job-company"> </p>
                <p className="job-meta">
                  <span>📍 {job.location}</span>
                  <span className="salary-value">💰 {job.salaryMin/1000000} - {job.salaryMax/1000000} triệu</span>
                </p>
              </div>
            </div>
            <form className="apply-form" method="POST" action={`/applications/add/${job._id}`} encType="multipart/form-data">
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
