import Script from "../../../components/common/Script";
import jobStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";

function JobDetailPage({ title, user, role, prefixAdmin, currentUrl, messages, job, category }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{jobStyles}</style>}>
      {() => (
        (role.permissions.includes("jobs-view")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-detail-page tw:p-4 tw:text-ink">
              <div className="job-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="job-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="job-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#059669]">
                    <i className="fa-solid fa-briefcase" />
                  </span>
                  <div>
                    <h1>Chi tiết việc làm</h1>
                    <p className="job-detail-page__subtitle tw:text-muted tw:text-[13px] tw:font-medium">Xem thông tin tuyển dụng đã đăng</p>
                  </div>
                </div>
                <div className="job-detail-page__actions tw:flex tw:flex-wrap tw:gap-2">
                  {!!((role.permissions.includes("jobs-edit"))) && (
                    <a className="btn btn-primary job-detail-page__button" href={`/${prefixAdmin}/job/edit/${job.id}`}>
                      <i className="fa-solid fa-pen" />
                      <span>Chỉnh sửa</span>
                    </a>
                  )}
                  <a className="btn btn-outline-secondary job-detail-page__button" href={`/${prefixAdmin}/job`}>
                    <i className="fa-solid fa-arrow-left" />
                    <span>Quay lại</span>
                  </a>
                </div>
              </div>
              <div className="job-detail-layout">
                <div className="job-detail-main">
                  <section className="job-detail-panel">
                    <div className="job-detail-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="job-detail-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#059669]">
                        <i className="fa-solid fa-file-lines" />
                      </span>
                      <div>
                        <h2>Thông tin chính</h2>
                        <p>Nội dung tổng quan của việc làm</p>
                      </div>
                    </div>
                    <div className="job-detail-title">
                      <span className="job-detail-title__label">Tiêu đề công việc</span>
                      <h3>{job.title || "Chưa cập nhật"}</h3>
                    </div>
                    <div className="job-detail-grid tw:grid tw:gap-3">
                      <div className="job-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px] tw:text-ink">
                        <span className="job-detail-item__label">Danh mục</span>
                        <strong>{category && category.title ? category.title : "Chưa cập nhật"}</strong>
                      </div>
                      <div className="job-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px] tw:text-ink">
                        <span className="job-detail-item__label">Địa điểm</span>
                        <strong>{job.location || "Chưa cập nhật"}</strong>
                      </div>
                      <div className="job-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px] tw:text-ink">
                        <span className="job-detail-item__label">Thời gian làm việc</span>
                        <strong>{job.type || "Chưa cập nhật"}</strong>
                      </div>
                      <div className="job-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px] tw:text-ink">
                        <span className="job-detail-item__label">Kinh nghiệm</span>
                        <strong>{job.experience || "Chưa cập nhật"}</strong>
                      </div>
                      <div className="job-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px] tw:text-ink">
                        <span className="job-detail-item__label">Mức lương</span>
                        <strong className="salary-value">
                          {job.salaryMin && job.salaryMax ? (
                            <>
                              {job.salaryMin.toLocaleString()}
                              {" "}-{" "}
                              {job.salaryMax.toLocaleString()}
                              {" "}VNĐ
                            </>
                          ) : (
                            job.salaryMin ? (
                              <>
                                Tối thiểu{" "}
                                {job.salaryMin.toLocaleString()}
                                {" "}VNĐ
                              </>
                            ) : (
                              job.salaryMax ? (
                                <>
                                  Tối đa{" "}
                                  {job.salaryMax.toLocaleString()}
                                  {" "}VNĐ
                                </>
                              ) : (
                                <>
                                  Chưa cập nhật
                                </>
                              )
                            )
                          )}
                        </strong>
                      </div>
                      <div className="job-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px] tw:text-ink">
                        <span className="job-detail-item__label">Vị trí</span>
                        <strong>{job.position || "Tự động"}</strong>
                      </div>
                    </div>
                  </section>
                  <section className="job-detail-panel">
                    <div className="job-detail-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="job-detail-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#059669]">
                        <i className="fa-solid fa-list-check" />
                      </span>
                      <div>
                        <h2>Kỹ năng</h2>
                        <p>Các kỹ năng yêu cầu cho vị trí này</p>
                      </div>
                    </div>
                    {job.skill && job.skill.length > 0 ? (
                      <div className="job-detail-skills">
                        {job.skill.map((skill, index) => (
                          <Fragment key={index}>
                            <span className="job-detail-skill tw:inline-flex tw:items-center tw:min-h-7.5 tw:py-1.5 tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[13px] tw:font-bold">{skill}</span>
                          </Fragment>
                        ))}
                      </div>
                    ) : (
                      <div className="job-detail-empty">Chưa cập nhật kỹ năng</div>
                    )}
                  </section>
                  <section className="job-detail-panel">
                    <div className="job-detail-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="job-detail-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#059669]">
                        <i className="fa-solid fa-align-left" />
                      </span>
                      <div>
                        <h2>Mô tả công việc</h2>
                        <p>Chi tiết nội dung tuyển dụng</p>
                      </div>
                    </div>
                    {job.description ? (
                      <div className="job-detail-description" dangerouslySetInnerHTML={{ __html: job.description }} />
                    ) : (
                      <div className="job-detail-empty">Chưa cập nhật mô tả công việc</div>
                    )}
                  </section>
                </div>
                <aside className="job-detail-side tw:min-w-0">
                  <section className="job-detail-panel job-detail-panel--sticky">
                    <div className="job-detail-cover tw:overflow-hidden">
                      {job.thumbnail ? (
                        <img src={job.thumbnail || undefined} alt={job.title} />
                      ) : (
                        <img src="/images/dds_job_logo.svg" alt="No Image" />
                      )}
                    </div>
                    <div className="job-detail-side__body tw:flex tw:flex-col tw:gap-3.5 tw:p-4">
                      {job.status == "active" ? (
                        <span className="job-status job-status--active">
                          <i className="fa-solid fa-circle-check" />
                          <span>Hoạt động</span>
                        </span>
                      ) : (
                        job.status == "pending" ? (
                          <span className="job-status job-status--pending">
                            <i className="fa-solid fa-clock" />
                            <span>Chờ duyệt</span>
                          </span>
                        ) : (
                          job.status == "inactive" ? (
                            <span className="job-status job-status--inactive">
                              <i className="fa-solid fa-circle-pause" />
                              <span>Ngừng hoạt động</span>
                            </span>
                          ) : (
                            <span className="job-status job-status--inactive">
                              <i className="fa-solid fa-circle-question" />
                              <span>{job.status || "Chưa cập nhật"}</span>
                            </span>
                          )
                        )
                      )}
                      <div className="job-detail-side__summary tw:flex tw:flex-col tw:gap-2.5">
                        <div className="job-detail-side__row tw:flex tw:justify-between tw:gap-3 tw:py-2.5 tw:px-0">
                          <span>Nổi bật</span>
                          <strong>{job.featured == "1" ? "Có" : "Không"}</strong>
                        </div>
                        <div className="job-detail-side__row tw:flex tw:justify-between tw:gap-3 tw:py-2.5 tw:px-0">
                          <span>Danh mục</span>
                          <strong>{category && category.title ? category.title : "Chưa cập nhật"}</strong>
                        </div>
                        <div className="job-detail-side__row tw:flex tw:justify-between tw:gap-3 tw:py-2.5 tw:px-0">
                          <span>Địa điểm</span>
                          <strong>{job.location || "Chưa cập nhật"}</strong>
                        </div>
                      </div>
                      <div className="job-detail-side__actions tw:grid tw:gap-2.5">
                        {!!((role.permissions.includes("jobs-edit"))) && (
                          <a className="btn btn-primary" href={`/${prefixAdmin}/job/edit/${job.id}`}>
                            <i className="fa-solid fa-pen" />
                            <span>Chỉnh sửa</span>
                          </a>
                        )}
                        <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/job`}>
                          <i className="fa-solid fa-arrow-left" />
                          <span>Danh sách</span>
                        </a>
                      </div>
                    </div>
                  </section>
                </aside>
              </div>
            </div>
            <Script src="/admin/js/job.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default JobDetailPage;
