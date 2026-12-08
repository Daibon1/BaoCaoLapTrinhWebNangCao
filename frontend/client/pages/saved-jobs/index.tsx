import StyleSheet from "../../../styles/StyleSheet";
import savedJobStyles from "./styles";
import type { ClientViewProps, FlashMessages, Job } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";
import { Fragment } from "react";

type SavedJobsPageProps = ClientViewProps & {
  messages?: FlashMessages;
  savedJobs: Job[];
};

function SavedJobsPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, savedJobs }: SavedJobsPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={savedJobStyles} />}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <div className="saved-page">
          <section className="saved-hero">
            <div className="saved-hero__content">
              <span className="saved-hero__eyebrow">Danh sách yêu thích</span>
              <h1>Việc làm đã lưu</h1>
              <p>Quản lý các công việc bạn quan tâm và quay lại ứng tuyển khi đã sẵn sàng.</p>
            </div>
            <div className="saved-hero__summary">
              <strong>{savedJobs ? savedJobs.length : 0}</strong>
              <span>Việc làm đã lưu</span>
            </div>
          </section>
          <section className="saved-section">
            <div className="saved-section__head">
              <div>
                <span className="saved-section__count">{savedJobs ? savedJobs.length : 0} công việc</span>
                <h2>Danh sách công việc</h2>
              </div>
              <a className="saved-section__browse" href="/jobs">
                <span>Tìm thêm việc</span>
                <i className="fa-solid fa-arrow-right" />
              </a>
            </div>
            {!savedJobs || savedJobs.length === 0 ? (
              <div className="saved-empty">
                <i className="fa-solid fa-heart" />
                <h2>Bạn chưa lưu công việc nào</h2>
                <p>Lưu những công việc phù hợp để theo dõi và ứng tuyển sau.</p>
                <a href="/jobs">Khám phá việc làm</a>
              </div>
            ) : (
              <div className="saved-list">
                {savedJobs.map((job, index) => (
                  <Fragment key={index}>
                    {(() => {
                      const company = job.company_id;
                      return (<article className="saved-card">
                        <a className="saved-card__logo" href={`/jobs/detail/${job.slug}`}>
                          {company?.logo ? (
                            <img src={company.logo || undefined} alt={company.name} />
                          ) : (
                            job.thumbnail ? (
                              <img src={job.thumbnail || undefined} alt={job.title} />
                            ) : (
                              <img src="/images/company-default.png" alt={job.title} />
                            )
                          )}
                        </a>
                        <div className="saved-card__info">
                          <a className="saved-card__title" href={`/jobs/detail/${job.slug}`}>{job.title}</a>
                          <p className="saved-card__company">
                            <i className="fa-solid fa-building" />
                            <span>{company?.name || "Công ty chưa cập nhật"}</span>
                          </p>
                          <div className="saved-card__meta">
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
                        <div className="saved-card__actions">
                          <a className="saved-card__apply" href={`/applications/add/${job._id}`}>
                            <i className="fa-solid fa-paper-plane" />
                            <span>Ứng tuyển</span>
                          </a>
                          <a className="saved-card__remove" href={`/saved-jobs/delete/${job._id}`}>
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
