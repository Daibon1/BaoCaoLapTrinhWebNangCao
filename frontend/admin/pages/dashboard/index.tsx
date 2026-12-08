import type { AdminViewProps } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";

type DashboardPageProps = AdminViewProps & {
  isEmployer: boolean;
  percentActive: number;
  totalJob: number;
  activeJob: number;
  inactiveJob: number;
  totalApplication: number;
  totalAccount: number;
  newJobWeek: number;
  totalCategory: number;
};

function DashboardPage({
  title,
  user,
  role,
  prefixAdmin,
  currentUrl,
  isEmployer,
  percentActive,
  totalJob,
  activeJob,
  inactiveJob,
  totalApplication,
  totalAccount,
  newJobWeek,
  totalCategory,
}: DashboardPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <div className="dashboard-page">
          <div className="dashboard-hero">
            <div className="dashboard-hero__content">
              <span className="dashboard-hero__badge">
                <i className="fa-solid fa-chart-line" />
                {" "}
                {isEmployer ? "Tổng quan tuyển dụng" : "Tổng quan hệ thống"}
              </span>
              <h1>{isEmployer ? "Dashboard nhà tuyển dụng" : "Dashboard quản trị"}</h1>
              <p>{isEmployer ? "Theo dõi nhanh việc làm và hồ sơ ứng tuyển thuộc tài khoản của bạn." : "Theo dõi nhanh tình trạng việc làm, tài khoản và danh mục trong hệ thống DDSJob."}</p>
            </div>
            <div className="dashboard-hero__summary">
              <span>Tỉ lệ việc làm đang hiển thị</span>
              <strong>{percentActive}%</strong>
              <div className="dashboard-progress">
                <div className="dashboard-progress__bar" style={{ width: `${percentActive}%` }} />
              </div>
            </div>
          </div>
          <div className="dashboard-stats">
            <div className="dashboard-card dashboard-card--blue">
              <div className="dashboard-card__icon">
                <i className="fa-solid fa-briefcase" />
              </div>
              <div className="dashboard-card__content">
                <span>{isEmployer ? "Việc làm của tôi" : "Tổng việc làm"}</span>
                <strong>{totalJob}</strong>
                <small>{isEmployer ? "Tất cả việc làm bạn đã đăng" : "Tất cả việc làm trong hệ thống"}</small>
              </div>
            </div>
            <div className="dashboard-card dashboard-card--green">
              <div className="dashboard-card__icon">
                <i className="fa-solid fa-circle-check" />
              </div>
              <div className="dashboard-card__content">
                <span>Đang hiển thị</span>
                <strong>{activeJob}</strong>
                <small>Việc làm đang được kích hoạt</small>
              </div>
            </div>
            <div className="dashboard-card dashboard-card--red">
              <div className="dashboard-card__icon">
                <i className="fa-solid fa-circle-pause" />
              </div>
              <div className="dashboard-card__content">
                <span>Đang ẩn</span>
                <strong>{inactiveJob}</strong>
                <small>Việc làm tạm ngừng hiển thị</small>
              </div>
            </div>
            {(isEmployer) ? (
              <div className="dashboard-card dashboard-card--purple">
                <div className="dashboard-card__icon">
                  <i className="fa-solid fa-file-signature" />
                </div>
                <div className="dashboard-card__content">
                  <span>Hồ sơ ứng tuyển</span>
                  <strong>{totalApplication}</strong>
                  <small>Tổng hồ sơ ứng tuyển vào việc làm của bạn</small>
                </div>
              </div>
            ) : (
              <div className="dashboard-card dashboard-card--purple">
                <div className="dashboard-card__icon">
                  <i className="fa-solid fa-users" />
                </div>
                <div className="dashboard-card__content">
                  <span>Tài khoản</span>
                  <strong>{totalAccount}</strong>
                  <small>Tổng số tài khoản quản trị</small>
                </div>
              </div>
            )}
            <div className="dashboard-card dashboard-card--orange">
              <div className="dashboard-card__icon">
                <i className="fa-solid fa-calendar-week" />
              </div>
              <div className="dashboard-card__content">
                <span>Mới trong 7 ngày</span>
                <strong>{newJobWeek}</strong>
                <small>Việc làm mới được tạo gần đây</small>
              </div>
            </div>
            {!!((!isEmployer)) && (
              <div className="dashboard-card dashboard-card--cyan">
                <div className="dashboard-card__icon">
                  <i className="fa-solid fa-layer-group" />
                </div>
                <div className="dashboard-card__content">
                  <span>Danh mục</span>
                  <strong>{totalCategory}</strong>
                  <small>Tổng danh mục việc làm</small>
                </div>
              </div>
            )}
          </div>
          <div className="dashboard-grid">
            <div className="dashboard-panel">
              <div className="dashboard-panel__head">
                <div>
                  <span className="dashboard-panel__label">Hiệu suất</span>
                  <h2>Tình trạng việc làm</h2>
                </div>
                <i className="fa-solid fa-signal" />
              </div>
              <div className="dashboard-status-list">
                <div className="dashboard-status-item">
                  <div className="dashboard-status-item__text">
                    <span>Việc làm đang hiển thị</span>
                    <strong>{activeJob} / {totalJob}</strong>
                  </div>
                  <div className="dashboard-status-line">
                    <div className="dashboard-status-line__bar dashboard-status-line__bar--green" style={{ width: `${percentActive}%` }} />
                  </div>
                </div>
                <div className="dashboard-status-item">
                  <div className="dashboard-status-item__text">
                    <span>Việc làm đang ẩn</span>
                    <strong>{inactiveJob}</strong>
                  </div>
                  <div className="dashboard-status-line">
                    {(() => {
                      const inactivePercent = totalJob === 0 ? 0 : Math.round((inactiveJob / totalJob) * 100);
                      return (<div className="dashboard-status-line__bar dashboard-status-line__bar--red" style={{ width: `${inactivePercent}%` }} />);
                    })()}
                  </div>
                </div>
                <div className="dashboard-status-item">
                  <div className="dashboard-status-item__text">
                    <span>Việc làm mới 7 ngày</span>
                    <strong>{newJobWeek}</strong>
                  </div>
                  <div className="dashboard-status-line">
                    {(() => {
                      const newWeekPercent = totalJob === 0 ? 0 : Math.min(100, Math.round((newJobWeek / totalJob) * 100));
                      return (<div className="dashboard-status-line__bar dashboard-status-line__bar--blue" style={{ width: `${newWeekPercent}%` }} />);
                    })()}
                  </div>
                </div>
              </div>
            </div>
            <div className="dashboard-panel">
              <div className="dashboard-panel__head">
                <div>
                  <span className="dashboard-panel__label">Truy cập nhanh</span>
                  <h2>{isEmployer ? "Thao tác tuyển dụng" : "Thao tác quản trị"}</h2>
                </div>
                <i className="fa-solid fa-bolt" />
              </div>
              <div className="dashboard-actions">
                {!!((role.permissions.includes("jobs-view"))) && (
                  <a className="dashboard-action" href={`/${prefixAdmin}/job`}>
                    <i className="fa-solid fa-briefcase" />
                    <div>
                      <strong>Quản lý việc làm</strong>
                      <span>Xem, sửa và cập nhật trạng thái</span>
                    </div>
                  </a>
                )}
                {!!((role.permissions.includes("user-approval-view"))) && (
                  <a className="dashboard-action" href={`/${prefixAdmin}/user-approval`}>
                    <i className="fa-solid fa-user-check" />
                    <div>
                      <strong>Duyệt ứng tuyển</strong>
                      <span>Xem hồ sơ ứng viên theo việc làm</span>
                    </div>
                  </a>
                )}
                {!!((role.permissions.includes("accounts-view"))) && (
                  <a className="dashboard-action" href={`/${prefixAdmin}/account`}>
                    <i className="fa-solid fa-users-gear" />
                    <div>
                      <strong>Quản lý tài khoản</strong>
                      <span>Phân quyền và kiểm soát tài khoản</span>
                    </div>
                  </a>
                )}
                {!!((role.permissions.includes("jobs-category-view"))) && (
                  <a className="dashboard-action" href={`/${prefixAdmin}/job-category`}>
                    <i className="fa-solid fa-layer-group" />
                    <div>
                      <strong>Danh mục việc làm</strong>
                      <span>Quản lý nhóm ngành nghề</span>
                    </div>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default DashboardPage;
