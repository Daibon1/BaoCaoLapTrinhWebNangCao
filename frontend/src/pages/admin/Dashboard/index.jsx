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
  const jobsPath = role.permissions.includes("jobs-view") ? `/${prefixAdmin}/job` : null;
  const stats = [
    {
      label: isEmployer ? "Việc làm của tôi" : "Tổng việc làm",
      count: totalJob,
      icon: "briefcase",
      color: "blue",
      href: jobsPath,
      hint: isEmployer ? "Tất cả tin bạn đã đăng" : "Tất cả tin trên hệ thống",
    },
    {
      label: "Đang hiển thị",
      count: activeJob,
      icon: "circle-check",
      color: "green",
      href: jobsPath && `${jobsPath}?status=active`,
      hint: "Tin đang tuyển dụng",
    },
    {
      label: "Đang ẩn",
      count: inactiveJob,
      icon: "circle-pause",
      color: "red",
      href: jobsPath && `${jobsPath}?status=inactive`,
      hint: "Tin tạm ngừng hiển thị",
    },
    isEmployer
      ? {
          label: "Hồ sơ ứng tuyển",
          count: totalApplication,
          icon: "file-signature",
          color: "navy",
          href: role.permissions.includes("user-approval-view") && `/${prefixAdmin}/user-approval`,
          hint: "Hồ sơ bạn đã nhận",
        }
      : {
          label: "Tài khoản",
          count: totalAccount,
          icon: "users",
          color: "navy",
          href: role.permissions.includes("accounts-view") && `/${prefixAdmin}/account`,
          hint: "Tài khoản quản trị",
        },
    {
      label: "Mới trong 7 ngày",
      count: newJobWeek,
      icon: "calendar-week",
      color: "orange",
      hint: "Tin được tạo gần đây",
    },
  ];
  if (!isEmployer) {
    stats.push({
      label: "Danh mục",
      count: totalCategory,
      icon: "layer-group",
      color: "cyan",
      href: role.permissions.includes("jobs-category-view") && `/${prefixAdmin}/job-category`,
      hint: "Danh mục việc làm",
    });
  }

  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <div className="dashboard-page tw:p-4 tw:text-ink">
          <div className={`dashboard-hero tw:flex tw:justify-between tw:mb-4.5 ${isEmployer ? "dashboard-hero--employer dashboard-card--green" : "dashboard-card--blue"}`}>
            <div className="dashboard-hero__content">
              <div className="dashboard-card__icon tw:row-span-3 tw:self-center tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                <i className="fa-solid fa-chart-line" aria-hidden="true" />
              </div>
              <span className="dashboard-hero__badge tw:inline-flex tw:items-center tw:gap-2 tw:text-[13px] tw:font-semibold">
                {isEmployer ? "Tổng quan tuyển dụng" : "Tổng quan hệ thống"}
              </span>
              <h1>{isEmployer ? "Tuyển dụng của bạn" : "Quản trị DDS Jobs"}</h1>
              <p>{isEmployer ? "Theo dõi tin đã đăng và hồ sơ ứng tuyển." : "Theo dõi tin tuyển dụng, tài khoản và danh mục trên hệ thống."}</p>
            </div>
            <div className="dashboard-hero__summary tw:min-w-60">
              <span>Tỉ lệ việc làm đang hiển thị</span>
              <strong>{percentActive}%</strong>
              <div className="dashboard-progress">
                <div className="dashboard-progress__bar tw:h-full" style={{ width: `${percentActive}%` }} />
              </div>
            </div>
          </div>
          <div className={`dashboard-stats ${isEmployer ? "dashboard-stats--employer" : ""} tw:grid tw:gap-3.5 tw:mb-4.5`}>
            {stats.map(({ label, count, icon, color, href, hint }) => {
              const Card = href ? "a" : "div";
              return (
                <Card key={color} className={`dashboard-card dashboard-card--${color}`} href={href || undefined}>
                  <div className="dashboard-card__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:rounded-[12px] tw:text-[18px]">
                    <i className={`fa-solid fa-${icon}`} aria-hidden="true" />
                  </div>
                  <div className="dashboard-card__content tw:flex tw:flex-col tw:min-w-0">
                    <span>{label}</span>
                    <strong>{count}</strong>
                    <small>{hint}</small>
                  </div>
                  {href && <i className="fa-solid fa-arrow-right dashboard-card__arrow" aria-hidden="true" />}
                </Card>
              );
            })}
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
