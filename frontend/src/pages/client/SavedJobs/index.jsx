import { removeSavedJobAction } from "../../../services/jobService";
import savedJobStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";

function SavedJobsPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, savedJobs }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{savedJobStyles}</style>}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <div className="saved-page tw:max-w-306 tw:my-0 tw:mx-auto">
          <section className="saved-hero tw:grid tw:gap-6 tw:items-center tw:p-8 tw:rounded-[8px]">
            <div className="saved-hero__content">
              <span className="saved-hero__eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#be123c] tw:text-[12px] tw:font-semibold">Danh sách yêu thích</span>
              <h1>Việc làm đã lưu</h1>
              <p>Quản lý các công việc bạn quan tâm và quay lại ứng tuyển khi đã sẵn sàng.</p>
            </div>
            <div className="saved-hero__summary tw:flex tw:min-h-30 tw:flex-col tw:items-center tw:justify-center tw:rounded-[8px]">
              <strong>{savedJobs ? savedJobs.length : 0}</strong>
              <span>Việc làm đã lưu</span>
            </div>
          </section>
          <section className="saved-section tw:mt-7">
            <div className="saved-section__head tw:flex tw:items-end tw:justify-between tw:gap-4 tw:mb-4">
              <div>
                <span className="saved-section__count tw:text-[#047857] tw:text-[13px] tw:font-semibold">{savedJobs ? savedJobs.length : 0} công việc</span>
                <h2>Danh sách công việc</h2>
              </div>
              <a className="saved-section__browse" href="/jobs">
                <span>Tìm thêm việc</span>
                <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
            {!savedJobs || savedJobs.length === 0 ? (
              <div className="saved-empty tw:flex tw:min-h-70 tw:flex-col tw:items-center tw:justify-center tw:py-8.5 tw:px-4.5 tw:rounded-[8px] tw:text-center">
                <i className="fa-solid fa-heart" />
                <h2>Bạn chưa lưu công việc nào</h2>
                <p>Lưu những công việc phù hợp để theo dõi và ứng tuyển sau.</p>
                <a href="/jobs">Khám phá việc làm</a>
              </div>
            ) : (
              <div className="saved-list tw:grid tw:gap-3.5">
                {savedJobs.map((job, index) => (
                  <Fragment key={index}>
                    {(() => {
                      const company = job.company_id;
                      return (<article className="saved-card tw:grid tw:gap-4 tw:items-center tw:p-4.5 tw:rounded-[8px]">
                        <a className="saved-card__logo tw:w-18 tw:h-18 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px]" href={`/jobs/detail/${job.slug}`}>
                          {company?.logo ? (
                            <img src={company.logo || undefined} alt={company.name} />
                          ) : (
                            job.thumbnail ? (
                              <img src={job.thumbnail || undefined} alt={job.title} />
                            ) : (
                              <img src="/images/dds_job_logo.svg" alt={job.title} />
                            )
                          )}
                        </a>
                        <div className="saved-card__info tw:min-w-0">
                          <a className="saved-card__title tw:text-ink tw:text-[17px] tw:leading-[1.35] tw:font-bold tw:no-underline" href={`/jobs/detail/${job.slug}`}>{job.title}</a>
                          <p className="saved-card__company tw:flex tw:items-center tw:gap-[7px] tw:text-muted tw:text-[14px]">
                            <i className="fa-solid fa-building" />
                            <span>{company?.name || "Công ty chưa cập nhật"}</span>
                          </p>
                          <div className="saved-card__meta tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-3 tw:text-muted">
                            <span>
                              <i className="fa-solid fa-location-dot" />
                              {" "}
                              {job.location || "Chưa cập nhật"}
                            </span>
                            <span>
                              <i className="fa-solid fa-briefcase" />
                              {" "}
                              {job.type || "Chưa cập nhật"}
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
                        <div className="saved-card__actions tw:flex tw:flex-col tw:items-stretch tw:gap-2.5">
                          <a className="saved-card__apply" href={`/applications/add/${job._id}`}>
                            <i className="fa-solid fa-paper-plane" />
                            <span>Ứng tuyển</span>
                          </a>
                          <a className="saved-card__remove tw:text-[#dc2626]" href={removeSavedJobAction(job._id)}>
                            <i className="fa-solid fa-trash-can" />
                            <span>Xóa</span>
                          </a>
                        </div>
                      </article>);
                    })()}
                  </Fragment>
                ))}
              </div>
            )}
          </section>
        </div>
      </>
    </ClientLayout>
  );
}

export default SavedJobsPage;
