import Script from "../../../components/common/Script";
import approvalStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";
import Pagination from "../../../components/admin/Pagination";

function UserApprovalPage({
  title,
  user,
  role,
  prefixAdmin,
  currentUrl,
  messages,
  totalApplications,
  pendingApplications,
  acceptedApplications,
  selectedJobId,
  jobs,
  selectedStatus,
  keyword,
  countApplications,
  pagination,
  applications,
}) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{approvalStyles}</style>}>
      {() => (
        (role.permissions.includes("user-approval-view")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="approval-page tw:p-4 tw:text-ink">
              <div className="approval-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="approval-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="approval-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#059669]">
                    <i className="fa-solid fa-user-check" />
                  </span>
                  <div>
                    <h1>Duyệt ứng tuyển</h1>
                    <p>Quản lý hồ sơ ứng viên ứng tuyển vào các việc làm của bạn.</p>
                  </div>
                </div>
              </div>
              <div className="approval-summary tw:grid tw:gap-3.5 tw:mb-3.5">
                <div className="approval-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                  <div className="approval-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                    <i className="fa-solid fa-file-signature" />
                  </div>
                  <div className="approval-summary__content tw:flex tw:flex-col tw:min-w-0">
                    <span>Tổng hồ sơ</span>
                    <strong>{totalApplications}</strong>
                  </div>
                </div>
                <div className="approval-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                  <div className="approval-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                    <i className="fa-solid fa-clock" />
                  </div>
                  <div className="approval-summary__content tw:flex tw:flex-col tw:min-w-0">
                    <span>Chờ xử lý</span>
                    <strong>{pendingApplications}</strong>
                  </div>
                </div>
                <div className="approval-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                  <div className="approval-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                    <i className="fa-solid fa-circle-check" />
                  </div>
                  <div className="approval-summary__content tw:flex tw:flex-col tw:min-w-0">
                    <span>Đã chấp nhận</span>
                    <strong>{acceptedApplications}</strong>
                  </div>
                </div>
              </div>
              <form className="approval-filter tw:flex tw:flex-wrap tw:items-center tw:justify-end tw:gap-2 tw:p-3 tw:mb-3 tw:rounded-[8px]" method="GET">
                <div className="approval-filter__field">
                  <i className="fa-solid fa-briefcase" />
                  <select className="form-select" name="jobId" defaultValue={(!selectedJobId ? "" : undefined) ?? jobs.find(job => selectedJobId == job.id)?.id}>
                    <option value="">Tất cả công việc</option>
                    {jobs.map((job, index) => (
                      <Fragment key={index}>
                        <option value={job.id}>{job.title}</option>
                      </Fragment>
                    ))}
                  </select>
                </div>
                <div className="approval-filter__field">
                  <i className="fa-solid fa-circle-check" />
                  <select
                    className="form-select"
                    name="status"
                    defaultValue={(!selectedStatus ? "" : undefined) ?? (selectedStatus == "pending" ? "pending" : undefined) ?? (selectedStatus == "reviewing" ? "reviewing" : undefined) ?? (selectedStatus == "interview" ? "interview" : undefined) ?? (selectedStatus == "accepted" ? "accepted" : undefined) ?? (selectedStatus == "rejected" ? "rejected" : undefined)}
                  >
                    <option value="">Tất cả trạng thái</option>
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="interview">Interview</option>
                    <option value="accepted">Accepted</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <div className="approval-filter__field approval-filter__field--search">
                  <i className="fa-solid fa-magnifying-glass" />
                  <input className="form-control" type="text" name="keyword" placeholder="Tìm theo tên/email ứng viên..." defaultValue={keyword} />
                </div>
                <button className="btn btn-primary" type="submit">
                  <i className="fa-solid fa-filter" />
                  <span>Lọc</span>
                </button>
                <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/user-approval`}>
                  <i className="fa-solid fa-rotate-left" />
                  <span>Xóa lọc</span>
                </a>
              </form>
              <div className="approval-shell tw:overflow-hidden tw:rounded-[14px]">
                <div className="approval-shell__top tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:py-4 tw:px-4.5">
                  <h2>Danh sách ứng viên</h2>
                  <div className="approval-shell__meta tw:inline-flex tw:items-center tw:gap-2 tw:py-[7px] tw:px-2.5 tw:rounded-[8px] tw:text-secondary tw:text-[13px] tw:whitespace-nowrap">
                    <i className="fa-solid fa-address-book" />
                    {countApplications > 0 ? (
                      <span>Hiển thị {pagination.skipItem + 1}-{pagination.skipItem + applications.length} / {countApplications} hồ sơ</span>
                    ) : (
                      <span>0 hồ sơ</span>
                    )}
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="approval-table table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Ứng viên</th>
                        <th>Việc làm</th>
                        <th>Hồ sơ</th>
                        <th>Trạng thái</th>
                        <th>Ngày apply</th>
                        <th className="text-end">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.length > 0 ? (
                        applications.map((app, index) => (
                          <Fragment key={index}>
                            <tr>
                              <td>
                                <div className="approval-candidate tw:flex tw:items-center tw:gap-2.5 tw:min-w-0">
                                  <div className="approval-avatar tw:w-10 tw:h-10 tw:rounded-[8px] tw:overflow-hidden">
                                    {app.userId && app.userId.avatar ? (
                                      <img src={app.userId.avatar || undefined} alt={app.userId.fullName} />
                                    ) : (
                                      <img src="/images/avatar.png" alt="No Image" />
                                    )}
                                  </div>
                                  <div className="approval-candidate__info tw:flex tw:flex-col tw:min-w-0">
                                    <strong>{app.userId ? app.userId.fullName : "Chưa cập nhật"}</strong>
                                    <span>{app.userId ? app.userId.email : "Chưa cập nhật"}</span>
                                  </div>
                                </div>
                              </td>
                              <td>
                                {app.jobId ? (
                                  <a className="approval-job" href={`/admin/job/detail/${app.jobId._id}`}>{app.jobId.title}</a>
                                ) : (
                                  <span className="approval-muted tw:text-subtle tw:text-[13px]">Chưa cập nhật</span>
                                )}
                              </td>
                              <td>
                                <div className="approval-profile-links tw:flex tw:flex-wrap tw:items-center tw:gap-1.5">
                                  {app.cvUrl ? (
                                    <a className="approval-cv tw:inline-flex tw:items-center tw:gap-[5px] tw:min-h-7.5 tw:py-[5px] tw:px-2 tw:rounded-[7px] tw:text-brand tw:text-[12px] tw:font-semibold tw:no-underline" href={app.cvUrl} target="_blank" rel="noopener noreferrer">
                                      <i className="fa-solid fa-file-lines" />
                                      <span>CV</span>
                                    </a>
                                  ) : (
                                    <span className="approval-muted tw:text-subtle tw:text-[13px]">Không có CV</span>
                                  )}
                                  {!!(app.coverLetter) && (
                                    <span className="cover-preview approval-cover" data-text={app.coverLetter}>
                                      <i className="fa-solid fa-envelope-open-text" />
                                      <span>Thư</span>
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td>
                                <span className={`approval-status approval-status--${app.status}`}>{app.status}</span>
                              </td>
                              <td>
                                <span className="approval-date tw:text-secondary tw:whitespace-nowrap">{new Date(app.createdAt).toLocaleDateString()}</span>
                              </td>
                              <td>
                                <div className="approval-actions">
                                  <form className="form-status-application" method="POST" action={`/api/admin/user-approval/change-status/${app._id}?_method=PATCH`}>
                                    <select
                                      className="form-select form-select-sm"
                                      name="status"
                                      defaultValue={(app.status=="pending" ? "pending" : undefined) ?? (app.status=="reviewing" ? "reviewing" : undefined) ?? (app.status=="interview" ? "interview" : undefined) ?? (app.status=="accepted" ? "accepted" : undefined) ?? (app.status=="rejected" ? "rejected" : undefined)}
                                    >
                                      <option value="pending">Pending</option>
                                      <option value="reviewing">Reviewing</option>
                                      <option value="interview">Interview</option>
                                      <option value="accepted">Accepted</option>
                                      <option value="rejected">Rejected</option>
                                    </select>
                                    <button className="btn btn-success btn-sm" type="submit">
                                      <i className="fa-solid fa-check" />
                                      <span>Cập nhật</span>
                                    </button>
                                  </form>
                                </div>
                              </td>
                            </tr>
                          </Fragment>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6}>
                            <div className="approval-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-52.5 tw:text-muted tw:text-center">
                              <i className="fa-solid fa-user-slash" />
                              <h3>Chưa có hồ sơ ứng tuyển nào</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="approval-pagination tw:flex tw:justify-end">
                  <Pagination pagination={pagination} currentUrl={currentUrl} />
                </div>
              </div>
            </div>
            <div className="div-cover-modal tw:fixed tw:inset-0 tw:hidden tw:justify-center tw:items-center">
              <div className="div-cover-modal__overlay tw:absolute tw:inset-0" />
              <div className="div-cover-modal__content tw:relative tw:p-6 tw:overflow-y-auto tw:rounded-[14px]">
                <span className="div-cover-modal__close tw:absolute tw:top-3 tw:right-3.5 tw:inline-flex tw:items-center tw:justify-center tw:w-7.5 tw:h-7.5 tw:rounded-[8px] tw:text-secondary tw:text-[18px] tw:cursor-pointer">x</span>
                <h3>Cover Letter</h3>
                <p className="div-cover-modal__text tw:text-body tw:text-[14px] tw:leading-[1.6]" />
              </div>
            </div>
            <Script src="/admin/js/user-approval.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default UserApprovalPage;
