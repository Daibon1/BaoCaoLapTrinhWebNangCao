import StyleSheet from "../../../styles/StyleSheet";
import approvalStyles from "./styles";
import type { AdminViewProps, Application, FlashMessages, Job, PaginationState } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import { Fragment } from "react";
import Pagination from "../../mixins/pagination";

type UserApprovalPageProps = AdminViewProps & {
  messages?: FlashMessages;
  totalApplications: number;
  pendingApplications: number;
  acceptedApplications: number;
  selectedJobId?: string;
  jobs: Job[];
  selectedStatus?: string;
  keyword?: string;
  countApplications: number;
  pagination: PaginationState;
  applications: Application[];
};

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
}: UserApprovalPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={approvalStyles} />}>
      {() => (
        (role.permissions.includes("user-approval-view")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="approval-page">
              <div className="approval-page__header">
                <div className="approval-page__title">
                  <span className="approval-page__icon">
                    <i className="fa-solid fa-user-check" />
                  </span>
                  <div>
                    <h1>Duyệt ứng tuyển</h1>
                    <p>Quản lý hồ sơ ứng viên ứng tuyển vào các việc làm của bạn.</p>
                  </div>
                </div>
              </div>
              <div className="approval-summary">
                <div className="approval-summary__card">
                  <div className="approval-summary__icon">
                    <i className="fa-solid fa-file-signature" />
                  </div>
                  <div className="approval-summary__content">
                    <span>Tổng hồ sơ</span>
                    <strong>{totalApplications}</strong>
                  </div>
                </div>
                <div className="approval-summary__card">
                  <div className="approval-summary__icon">
                    <i className="fa-solid fa-clock" />
                  </div>
                  <div className="approval-summary__content">
                    <span>Chờ xử lý</span>
                    <strong>{pendingApplications}</strong>
                  </div>
                </div>
                <div className="approval-summary__card">
                  <div className="approval-summary__icon">
                    <i className="fa-solid fa-circle-check" />
                  </div>
                  <div className="approval-summary__content">
                    <span>Đã chấp nhận</span>
                    <strong>{acceptedApplications}</strong>
                  </div>
                </div>
              </div>
              <form className="approval-filter" method="GET">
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
              <div className="approval-shell">
                <div className="approval-shell__top">
                  <h2>Danh sách ứng viên</h2>
                  <div className="approval-shell__meta">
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
                                <div className="approval-candidate">
                                  <div className="approval-avatar">
                                    {app.userId && app.userId.avatar ? (
                                      <img src={app.userId.avatar || undefined} alt={app.userId.fullName} />
                                    ) : (
                                      <img src="/admin/images/no-image.png" alt="No Image" />
                                    )}
                                  </div>
                                  <div className="approval-candidate__info">
                                    <strong>{app.userId ? app.userId.fullName : "Chưa cập nhật"}</strong>
                                    <span>{app.userId ? app.userId.email : "Chưa cập nhật"}</span>
                                  </div>
                                </div>
                              </td>
                              <td>
                                {app.jobId ? (
                                  <a className="approval-job" href={`/admin/job/detail/${app.jobId._id}`}>{app.jobId.title}</a>
                                ) : (
                                  <span className="approval-muted">Chưa cập nhật</span>
                                )}
                              </td>
                              <td>
                                <div className="approval-profile-links">
                                  {app.cvUrl ? (
                                    <a className="approval-cv" href={app.cvUrl} target="_blank" rel="noopener noreferrer">
                                      <i className="fa-solid fa-file-lines" />
                                      <span>CV</span>
                                    </a>
                                  ) : (
                                    <span className="approval-muted">Không có CV</span>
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
                                <span className="approval-date">{app.createdAt.toLocaleDateString()}</span>
                              </td>
                              <td>
                                <div className="approval-actions">
                                  <form className="form-status-application" method="POST" action={`/admin/user-approval/change-status/${app._id}?_method=PATCH`}>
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
                            <div className="approval-empty">
                              <i className="fa-solid fa-user-slash" />
                              <h3>Chưa có hồ sơ ứng tuyển nào</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="approval-pagination">
                  <Pagination pagination={pagination} currentUrl={currentUrl} />
                </div>
              </div>
            </div>
            <div className="div-cover-modal">
              <div className="div-cover-modal__overlay" />
              <div className="div-cover-modal__content">
                <span className="div-cover-modal__close">x</span>
                <h3>Cover Letter</h3>
                <p className="div-cover-modal__text" />
              </div>
            </div>
            <script src="/admin/js/user-approval.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default UserApprovalPage;
