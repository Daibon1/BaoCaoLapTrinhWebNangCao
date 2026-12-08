import StyleSheet from "../../../styles/StyleSheet";
import applicationStyles from "./styles";
import type { Application, ClientViewProps, Company, Job } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { Fragment } from "react";
import moment from "moment";

type ApplicationPageProps = ClientViewProps & {
  applications: Application[];
};

function ApplicationPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, applications }: ApplicationPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={applicationStyles} />} scripts={<script>{"document.querySelectorAll(\".applied__remove[data-confirm]\").forEach(link => {\n  link.addEventListener(\"click\", event => {\n    if (!window.confirm(link.dataset.confirm)) event.preventDefault();\n  });\n});"}</script>}>
      <div className="applied">
        <section className="applied__hero">
          <div className="applied__heroContent">
            <span className="applied__eyebrow">Hồ sơ ứng tuyển</span>
            <h1>Công việc đã ứng tuyển</h1>
            <p>Theo dõi các vị trí bạn đã gửi hồ sơ và trạng thái xử lý từ nhà tuyển dụng.</p>
          </div>
          <div className="applied__summary">
            <strong>{applications ? applications.length : 0}</strong>
            <span>Hồ sơ đã gửi</span>
          </div>
        </section>
        <section className="applied__section">
          <div className="applied__head">
            <div>
              <span className="applied__count">{applications ? applications.length : 0} công việc</span>
              <h2>Danh sách ứng tuyển</h2>
            </div>
            <a className="applied__browse" href="/jobs">
              <span>Tìm việc khác</span>
              <i className="fa-solid fa-arrow-right" />
            </a>
          </div>
          {!applications || applications.length === 0 ? (
            <div className="applied__empty">
              <i className="fa-solid fa-briefcase" />
              <h2>Bạn chưa ứng tuyển công việc nào</h2>
              <p>Khám phá các công việc phù hợp và gửi hồ sơ ngay khi tìm thấy vị trí tốt.</p>
              <a href="/jobs">Xem việc làm</a>
            </div>
          ) : (
            <div className="applied__list">
              {applications.map((app, index) => (
                <Fragment key={index}>
                  {(() => {
                    const job: Partial<Job> = app.jobId || {};
                    const company: Partial<Company> = job.company_id || {};
                    const applicationStatus: Record<string, string> = { pending: "Chờ duyệt", reviewing: "Đang xem xét", interview: "Phỏng vấn", accepted: "Đã nhận", rejected: "Từ chối" };
                    const statusText = applicationStatus[app.status] || app.status;
                    return (<article className="applied__job">
                      <div className="applied__logo">
                        {company.logo ? (
                          <img src={company.logo || undefined} alt={company.name} />
                        ) : (
                          job.thumbnail ? (
                            <img src={job.thumbnail || undefined} alt={job.title} />
                          ) : (
                            <img src="/images/company-default.png" alt={job.title || "Công việc"} />
                          )
                        )}
                      </div>
                      <div className="applied__info">
                        {job.slug ? (
                          <a className="applied__jobTitle" href={`/jobs/detail/${job.slug}`}>{job.title}</a>
                        ) : (
                          <h3 className="applied__jobTitle">{job.title || "Công việc không còn tồn tại"}</h3>
                        )}
                        <p className="applied__company">
                          <i className="fa-solid fa-building" />
                          <span>{company.name || "Công ty chưa cập nhật"}</span>
                        </p>
                        <div className="applied__meta">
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
                          <span>
                            <i className="fa-solid fa-location-dot" />
                            {" "}
                            {job.location || "Chưa cập nhật"}
                          </span>
                          <span>
                            <i className="fa-solid fa-calendar-days" />
                            {" "}
                            {moment(app.createdAt).format("DD/MM/YYYY")}
                          </span>
                        </div>
                      </div>
                      <div className="applied__right">
                        <span className={`applied__status applied__status--${app.status}`}>{statusText}</span>
                        {!!(job.slug) && (
                          <a className="applied__view detail-action" href={`/jobs/detail/${job.slug}`}>
                            <span>Xem chi tiết</span>
                            <i className="fa-solid fa-arrow-right" />
                          </a>
                        )}
                        <a className="applied__remove" href={`/applications/delete/${app._id}`} data-confirm="Xoa ho so nay khoi danh sach da ung tuyen?">
                          <i className="fa-solid fa-trash" />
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
    </ClientLayout>
  );
}

export default ApplicationPage;
