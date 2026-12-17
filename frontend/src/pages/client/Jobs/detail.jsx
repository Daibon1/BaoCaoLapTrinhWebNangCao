import SaveJobForm from "../../../features/savedJobs/SaveJobForm";
import jobStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";

function JobsDetailPage({
  pageTitle,
  user,
  keyword,
  layoutProductsCategory,
  miniSavedJobs,
  messages,
  company,
  job,
  category,
  jobCategory,
}) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{jobStyles}</style>}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <main className="client-job-detail tw:max-w-306 tw:my-0 tw:mx-auto">
          <section className="job-detail-hero tw:grid tw:gap-5.5 tw:items-center tw:p-8 tw:rounded-[8px]">
            <div className="job-detail-hero__logo tw:w-24 tw:h-24 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px]">
              {company && company.logo ? (
                <img src={company.logo || undefined} alt={company.name} />
              ) : (
                job.thumbnail ? (
                  <img src={job.thumbnail || undefined} alt={job.title} />
                ) : (
                  <img src="/images/dds_job_logo.svg" alt={job.title} />
                )
              )}
            </div>
            <div className="job-detail-hero__content">
              <a className="job-detail-hero__back" href="/jobs">
                <i className="fa-solid fa-arrow-left" />
                <span>Danh sách việc làm</span>
              </a>
              <h1>{job.title}</h1>
              <div className="job-detail-company tw:mt-2">
                {company ? (
                  <a href={`/company/detail/${company.slug}`}>{company.name}</a>
                ) : (
                  <span>Công ty chưa cập nhật</span>
                )}
              </div>
              <div className="job-detail-meta tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-4 tw:text-brand">
                <span>
                  <i className="fa-solid fa-location-dot" />
                  {" "}
                  {job.location || "Chưa cập nhật địa điểm"}
                </span>
                <span>
                  <i className="fa-solid fa-briefcase" />
                  {" "}
                  {job.type || "Chưa cập nhật hình thức"}
                </span>
                <span className="salary-value">
                  <i className="fa-solid fa-sack-dollar" />
                  {job.salaryMin && job.salaryMax ? (
                    <>
                      {" "}
                      {(job.salaryMin / 1000000).toLocaleString()}
                      {" "}-{" "}
                      {(job.salaryMax / 1000000).toLocaleString()}
                      {" "}triệu
                    </>
                  ) : (
                    <>
                      {" "}Thỏa thuận
                    </>
                  )}
                </span>
              </div>
            </div>
            <div className="job-detail-hero__actions tw:flex tw:items-center tw:gap-2.5">
              <a className="job-detail-apply" href={`/applications/add/${job._id}`}>
                <i className="fa-solid fa-paper-plane" />
                <span>Ứng tuyển ngay</span>
              </a>
              <SaveJobForm jobId={job._id}>
                {job.savedJob ? (
                  <button className="job-detail-save job-detail-save--active" type="submit">
                    <i className="fa-solid fa-heart" />
                    <span>Đã lưu</span>
                  </button>
                ) : (
                  <button className="job-detail-save" type="submit">
                    <i className="fa-regular fa-heart" />
                    <span>Lưu việc</span>
                  </button>
                )}
              </SaveJobForm>
            </div>
          </section>
          <div className="job-detail-layout">
            <div className="job-detail-main">
              <section className="job-detail-box">
                <div className="job-detail-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                  <i className="fa-solid fa-file-lines" />
                  <h2>Mô tả công việc</h2>
                </div>
                <div className="job-detail-description" dangerouslySetInnerHTML={{ __html: job.description || "<p>Chưa cập nhật mô tả công việc.</p>" }} />
              </section>
              <section className="job-detail-box">
                <div className="job-detail-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                  <i className="fa-solid fa-list-check" />
                  <h2>Yêu cầu kỹ năng</h2>
                </div>
                {job.skill && job.skill.length ? (
                  <div className="job-detail-skills">
                    {job.skill.map((item, index) => (
                      <Fragment key={index}>
                        <span>{item}</span>
                      </Fragment>
                    ))}
                  </div>
                ) : (
                  <p className="job-detail-empty">Không có yêu cầu kỹ năng cụ thể.</p>
                )}
              </section>
              <section className="job-detail-box">
                <div className="job-detail-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                  <i className="fa-solid fa-building" />
                  <h2>Giới thiệu công ty</h2>
                </div>
                {company && company.description ? (
                  <p className="job-detail-text">{company.description}</p>
                ) : (
                  <p className="job-detail-empty">Công ty chưa cập nhật mô tả.</p>
                )}
                {company && (
                  <a className="job-detail-link tw:mt-4" href={`/company/detail/${company.slug}`}>
                    <span>Xem công ty</span>
                    <i className="fa-solid fa-arrow-right" />
                  </a>
                )}
              </section>
            </div>
            <aside className="job-detail-aside">
              <section className="job-detail-box job-detail-box--sticky">
                <div className="job-detail-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                  <i className="fa-solid fa-circle-info" />
                  <h2>Thông tin chung</h2>
                </div>
                <ul className="job-detail-info tw:list-none tw:flex tw:flex-col tw:gap-3.5 tw:p-0">
                  <li>
                    <span>Mức lương</span>
                    <strong className="salary-value">
                      {job.salaryMin && job.salaryMax ? (
                        <>
                          {(job.salaryMin / 1000000).toLocaleString()}
                          {" "}-{" "}
                          {(job.salaryMax / 1000000).toLocaleString()}
                          {" "}triệu
                        </>
                      ) : (
                        <>
                          Thỏa thuận
                        </>
                      )}
                    </strong>
                  </li>
                  <li>
                    <span>Kinh nghiệm</span>
                    <strong>{job.experience || "Chưa cập nhật"}</strong>
                  </li>
                  <li>
                    <span>Hình thức</span>
                    <strong>{job.type || "Chưa cập nhật"}</strong>
                  </li>
                  <li>
                    <span>Địa điểm</span>
                    <strong>{job.location || "Chưa cập nhật"}</strong>
                  </li>
                  {category && (
                    <li>
                      <span>Danh mục</span>
                      <a href={`/jobs/${category.slug}`}>{category.title}</a>
                    </li>
                  )}
                </ul>
                <a className="job-detail-apply job-detail-apply--full" href={`/applications/add/${job._id}`}>
                  <i className="fa-solid fa-paper-plane" />
                  <span>Ứng tuyển ngay</span>
                </a>
              </section>
              <section className="job-detail-box">
                <div className="job-detail-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                  <i className="fa-solid fa-briefcase" />
                  <h2>Việc làm liên quan</h2>
                </div>
                {jobCategory && jobCategory.length ? (
                  <div className="job-related-list tw:grid tw:gap-2.5">
                    {jobCategory.map((item, index) => (
                      <Fragment key={index}>
                        <a className="job-related-item tw:block tw:p-3.5 tw:rounded-[8px] tw:text-ink tw:no-underline" href={`/jobs/detail/${item.slug}`}>
                          <strong>{item.title}</strong>
                          <span>
                            <i className="fa-solid fa-location-dot" />
                            {" "}
                            {item.location || "Chưa cập nhật"}
                          </span>
                        </a>
                      </Fragment>
                    ))}
                  </div>
                ) : (
                  <p className="job-detail-empty">Không có công việc liên quan.</p>
                )}
              </section>
            </aside>
          </div>
        </main>
      </>
    </ClientLayout>
  );
}

export default JobsDetailPage;
