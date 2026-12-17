import AdminLayout from "../../../layouts/AdminLayout";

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
}) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <div className="dashboard-page tw:p-4 tw:text-ink">
          <div className={`dashboard-hero tw:flex tw:justify-between tw:mb-4.5 ${isEmployer ? "dashboard-hero--employer dashboard-card--green" : "tw:items-stretch tw:gap-5 tw:p-6 tw:rounded-[16px] tw:text-white"}`}>
            <div className="dashboard-hero__content">
              {isEmployer && (
                <div className="dashboard-card__icon tw:row-span-3 tw:self-center tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                  <i className="fa-solid fa-chart-line" aria-hidden="true" />
                </div>
              )}
              <span className="dashboard-hero__badge tw:inline-flex tw:items-center tw:gap-2 tw:py-[7px] tw:px-2.5 tw:rounded-[999px] tw:text-[13px] tw:font-semibold">
                {!isEmployer && <i className="fa-solid fa-chart-line" />}
                {" "}
                {isEmployer ? "Tổng quan tuyển dụng" : "Tổng quan hệ thống"}
              </span>
              <h1>{isEmployer ? "Dashboard nhà tuyển dụng" : "Dashboard quản trị"}</h1>
              <p>{isEmployer ? "Theo dõi nhanh việc làm và hồ sơ ứng tuyển thuộc tài khoản của bạn." : "Theo dõi nhanh tình trạng việc làm, tài khoản và danh mục trong hệ thống DDSJob."}</p>
            </div>
            <div className="dashboard-hero__summary tw:min-w-60 tw:p-4.5 tw:rounded-[14px]">
              <span>Tỉ lệ việc làm đang hiển thị</span>
              <strong>{percentActive}%</strong>
              <div className="dashboard-progress">
                <div className="dashboard-progress__bar tw:h-full" style={{ width: `${percentActive}%` }} />
              </div>
            </div>
          </div>
          <div className="dashboard-stats tw:grid tw:gap-3.5 tw:mb-4.5">
            <div className="dashboard-card dashboard-card--blue">
              <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                <i className="fa-solid fa-briefcase" />
              </div>
              <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                <span>{isEmployer ? "Việc làm của tôi" : "Tổng việc làm"}</span>
                <strong>{totalJob}</strong>
                <small>{isEmployer ? "Tất cả việc làm bạn đã đăng" : "Tất cả việc làm trong hệ thống"}</small>
              </div>
            </div>
            <div className="dashboard-card dashboard-card--green">
              <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                <i className="fa-solid fa-circle-check" />
              </div>
              <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                <span>Đang hiển thị</span>
                <strong>{activeJob}</strong>
                <small>Việc làm đang được kích hoạt</small>
              </div>
            </div>
            <div className="dashboard-card dashboard-card--red">
              <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                <i className="fa-solid fa-circle-pause" />
              </div>
              <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                <span>Đang ẩn</span>
                <strong>{inactiveJob}</strong>
                <small>Việc làm tạm ngừng hiển thị</small>
              </div>
            </div>
            {(isEmployer) ? (
              <div className="dashboard-card dashboard-card--purple">
                <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                  <i className="fa-solid fa-file-signature" />
                </div>
                <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                  <span>Hồ sơ ứng tuyển</span>
                  <strong>{totalApplication}</strong>
                  <small>Tổng hồ sơ ứng tuyển vào việc làm của bạn</small>
                </div>
              </div>
            ) : (
              <div className="dashboard-card dashboard-card--purple">
                <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                  <i className="fa-solid fa-users" />
                </div>
                <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                  <span>Tài khoản</span>
                  <strong>{totalAccount}</strong>
                  <small>Tổng số tài khoản quản trị</small>
                </div>
              </div>
            )}
            <div className="dashboard-card dashboard-card--orange">
              <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                <i className="fa-solid fa-calendar-week" />
              </div>
              <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                <span>Mới trong 7 ngày</span>
                <strong>{newJobWeek}</strong>
                <small>Việc làm mới được tạo gần đây</small>
              </div>
            </div>
            {!!((!isEmployer)) && (
              <div className="dashboard-card dashboard-card--cyan">
                <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                  <i className="fa-solid fa-layer-group" />
                </div>
                <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                  <span>Danh mục</span>
                  <strong>{totalCategory}</strong>
                  <small>Tổng danh mục việc làm</small>
                </div>
              </div>
            )}
          </div>
          <div className="dashboard-grid tw:grid tw:gap-4.5">
            <div className="dashboard-panel tw:p-4.5 tw:rounded-[14px]">
              <div className="dashboard-panel__head tw:flex tw:items-center tw:justify-between tw:gap-4 tw:mb-4.5">
                <div>
                  <span className="dashboard-panel__label tw:text-secondary tw:text-[12px] tw:font-bold tw:uppercase">Hiệu suất</span>
                  <h2>Tình trạng việc làm</h2>
                </div>
                <i className="fa-solid fa-signal" />
              </div>
              <div className="dashboard-status-list tw:flex tw:flex-col tw:gap-4.5">
                <div className="dashboard-status-item">
                  <div className="dashboard-status-item__text tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-2">
                    <span>Việc làm đang hiển thị</span>
                    <strong>{activeJob} / {totalJob}</strong>
                  </div>
                  <div className="dashboard-status-line">
                    <div className="dashboard-status-line__bar dashboard-status-line__bar--green" style={{ width: `${percentActive}%` }} />
                  </div>
                </div>
                <div className="dashboard-status-item">
                  <div className="dashboard-status-item__text tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-2">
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
                  <div className="dashboard-status-item__text tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-2">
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
            <div className="dashboard-panel tw:p-4.5 tw:rounded-[14px]">
              <div className="dashboard-panel__head tw:flex tw:items-center tw:justify-between tw:gap-4 tw:mb-4.5">
                <div>
                  <span className="dashboard-panel__label tw:text-secondary tw:text-[12px] tw:font-bold tw:uppercase">Truy cập nhanh</span>
                  <h2>{isEmployer ? "Thao tác tuyển dụng" : "Thao tác quản trị"}</h2>
                </div>
                <i className="fa-solid fa-bolt" />
              </div>
              <div className="dashboard-actions tw:flex tw:flex-col tw:gap-2.5">
                {!!((role.permissions.includes("jobs-view"))) && (
                  <a className="dashboard-action tw:flex tw:items-center tw:gap-3 tw:p-[13px] tw:rounded-[12px] tw:text-ink tw:no-underline" href={`/${prefixAdmin}/job`}>
                    <i className="fa-solid fa-briefcase" />
                    <div>
                      <strong>Quản lý việc làm</strong>
                      <span>Xem, sửa và cập nhật trạng thái</span>
                    </div>
                  </a>
                )}
                {!!((role.permissions.includes("user-approval-view"))) && (
                  <a className="dashboard-action tw:flex tw:items-center tw:gap-3 tw:p-[13px] tw:rounded-[12px] tw:text-ink tw:no-underline" href={`/${prefixAdmin}/user-approval`}>
                    <i className="fa-solid fa-user-check" />
                    <div>
                      <strong>Duyệt ứng tuyển</strong>
                      <span>Xem hồ sơ ứng viên theo việc làm</span>
                    </div>
                  </a>
                )}
                {!!((role.permissions.includes("accounts-view"))) && (
                  <a className="dashboard-action tw:flex tw:items-center tw:gap-3 tw:p-[13px] tw:rounded-[12px] tw:text-ink tw:no-underline" href={`/${prefixAdmin}/account`}>
                    <i className="fa-solid fa-users-gear" />
                    <div>
                      <strong>Quản lý tài khoản</strong>
                      <span>Phân quyền và kiểm soát tài khoản</span>
                    </div>
                  </a>
                )}
                {!!((role.permissions.includes("jobs-category-view"))) && (
                  <a className="dashboard-action tw:flex tw:items-center tw:gap-3 tw:p-[13px] tw:rounded-[12px] tw:text-ink tw:no-underline" href={`/${prefixAdmin}/job-category`}>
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
