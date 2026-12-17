import { useEffect, useState } from "react";

const mobileMenu = window.matchMedia("(max-width: 960px)");

function Sidebar({ currentUrl = "", prefixAdmin, user, role }) {
  const [compact, setCompact] = useState(mobileMenu.matches);

  useEffect(() => {
    const update = () => setCompact(mobileMenu.matches);
    mobileMenu.addEventListener("change", update);
    return () => mobileMenu.removeEventListener("change", update);
  }, []);

  const isActive = (path) => currentUrl === path || currentUrl.startsWith(`${path}/`);
  const dashboardPath = `/${prefixAdmin}/dashboard`;
  const jobPath = `/${prefixAdmin}/job`;
  const jobCategoryPath = `/${prefixAdmin}/job-category`;
  const userApprovalPath = `/${prefixAdmin}/user-approval`;
  const clientUserPath = `/${prefixAdmin}/client-user`;
  const accountPath = `/${prefixAdmin}/account`;
  const rolesPath = `/${prefixAdmin}/roles`;
  const permissionsPath = `/${prefixAdmin}/roles/permissions`;
  return (
    <aside className="sidebar" id="admin-menu" popover={compact ? "auto" : undefined} aria-label="Menu quản lý">
      <div className="sidebar-inner tw:sticky tw:top-14 tw:flex tw:flex-col tw:py-4 tw:px-3">
        <div className="sidebar-profile tw:flex tw:items-center tw:gap-2.5 tw:p-2.5 tw:mb-3.5 tw:rounded-[8px]">
          <div className="sidebar-profile__avatar tw:w-10 tw:h-10 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px] tw:text-brand tw:overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar || undefined} alt={user.fullName} />
            ) : (
              <i className="fa-solid fa-user" />
            )}
          </div>
          <div className="sidebar-profile__meta tw:min-w-0 tw:flex tw:flex-col tw:gap-0.5">
            <strong>{user.fullName}</strong>
            <span>{role.title === "Employer" ? "Nhà tuyển dụng" : role.title || "Admin"}</span>
          </div>
          {compact && (
            <button type="button" className="header-menu tw:ml-auto" popoverTarget="admin-menu" popoverTargetAction="hide" aria-label="Đóng menu">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          )}
        </div>
        <nav className="sidebar-nav tw:flex tw:flex-1 tw:flex-col tw:gap-3.5 tw:overflow-y-auto tw:pr-0.5">
          <div className="sidebar-section">
            <div className="sidebar-section__label tw:text-subtle tw:text-[11px] tw:font-bold tw:uppercase">Tổng quan</div>
            <a className={['sidebar-item', isActive(dashboardPath) ? "active" : ""].filter(Boolean).join(" ")} href={dashboardPath}>
              <i className="fa-solid fa-chart-line" />
              <span>Tổng quan</span>
            </a>
          </div>
          <div className="sidebar-section">
            <div className="sidebar-section__label tw:text-subtle tw:text-[11px] tw:font-bold tw:uppercase">Quản lý</div>
            {!!((role.permissions.includes("jobs-view"))) && (
              <a className={['sidebar-item', isActive(jobPath) ? "active" : ""].filter(Boolean).join(" ")} href={jobPath}>
                <i className="fa-solid fa-briefcase" />
                <span>Việc làm</span>
              </a>
            )}
            {!!((role.permissions.includes("jobs-category-view"))) && (
              <a className={['sidebar-item', isActive(jobCategoryPath) ? "active" : ""].filter(Boolean).join(" ")} href={jobCategoryPath}>
                <i className="fa-solid fa-layer-group" />
                <span>Danh mục việc làm</span>
              </a>
            )}
            {!!((role.permissions.includes("user-approval-view"))) && (
              <a className={['sidebar-item', isActive(userApprovalPath) ? "active" : ""].filter(Boolean).join(" ")} href={userApprovalPath}>
                <i className="fa-solid fa-user-check" />
                <span>Duyệt ứng tuyển</span>
              </a>
            )}
            {!!((role.permissions.includes("client-users-view"))) && (
              <a className={['sidebar-item', isActive(clientUserPath) ? "active" : ""].filter(Boolean).join(" ")} href={clientUserPath}>
                <i className="fa-solid fa-users" />
                <span>Người dùng</span>
              </a>
            )}
          </div>
          <div className="sidebar-section">
            <div className="sidebar-section__label tw:text-subtle tw:text-[11px] tw:font-bold tw:uppercase">Hệ thống</div>
            {!!((role.permissions.includes("accounts-view"))) && (
              <a className={['sidebar-item', isActive(accountPath) ? "active" : ""].filter(Boolean).join(" ")} href={accountPath}>
                <i className="fa-solid fa-users-gear" />
                <span>Tài khoản</span>
              </a>
            )}
            {!!((role.permissions.includes("roles-view"))) && (
              <a
                className={['sidebar-item', (isActive(rolesPath) && !isActive(permissionsPath)) ? "active" : ""].filter(Boolean).join(" ")}
                href={rolesPath}
              >
                <i className="fa-solid fa-user-shield" />
                <span>Nhóm quyền</span>
              </a>
            )}
            {!!((role.permissions.includes("roles-permissions"))) && (
              <a className={['sidebar-item', isActive(permissionsPath) ? "active" : ""].filter(Boolean).join(" ")} href={permissionsPath}>
                <i className="fa-solid fa-key" />
                <span>Phân quyền</span>
              </a>
            )}
          </div>
        </nav>
        <div className="sidebar-footer tw:pt-3 tw:mt-3">
          <a className="sidebar-footer__link tw:flex tw:items-center tw:gap-2.5 tw:min-h-10 tw:py-[9px] tw:px-2.5 tw:text-secondary tw:no-underline tw:rounded-[8px] tw:text-[14px] tw:font-semibold" href={`/${prefixAdmin}/my-account`}>
            <i className="fa-regular fa-user" />
            <span>Tài khoản của tôi</span>
          </a>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
