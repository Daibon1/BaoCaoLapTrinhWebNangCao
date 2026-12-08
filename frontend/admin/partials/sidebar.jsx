function Sidebar({ currentUrl, prefixAdmin, user, role }) {
  const activeUrl = typeof currentUrl !== "undefined" ? currentUrl : "";
  const isActive = (path) => activeUrl === path || activeUrl.startsWith(`${path}/`);
  const dashboardPath = `/${prefixAdmin}/dashboard`;
  const jobPath = `/${prefixAdmin}/job`;
  const jobCategoryPath = `/${prefixAdmin}/job-category`;
  const userApprovalPath = `/${prefixAdmin}/user-approval`;
  const clientUserPath = `/${prefixAdmin}/client-user`;
  const accountPath = `/${prefixAdmin}/account`;
  const rolesPath = `/${prefixAdmin}/roles`;
  const permissionsPath = `/${prefixAdmin}/roles/permissions`;
  return (
    <aside className="sidebar">
      <div className="sidebar-inner">
        <div className="sidebar-profile">
          <div className="sidebar-profile__avatar">
            {user.avatar ? (
              <img src={user.avatar || undefined} alt={user.fullName} />
            ) : (
              <i className="fa-solid fa-user" />
            )}
          </div>
          <div className="sidebar-profile__meta">
            <strong>{user.fullName}</strong>
            <span>{role.title || "Admin"}</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-section">
            <div className="sidebar-section__label">Tổng quan</div>
            <a className={['sidebar-item', isActive(dashboardPath) ? "active" : ""].filter(Boolean).join(" ")} href={dashboardPath}>
              <i className="fa-solid fa-chart-line" />
              <span>Tổng quan</span>
            </a>
          </div>
          <div className="sidebar-section">
            <div className="sidebar-section__label">Quản lý</div>
            {Boolean((role.permissions.includes("jobs-view"))) && (
              <a className={['sidebar-item', isActive(jobPath) ? "active" : ""].filter(Boolean).join(" ")} href={jobPath}>
                <i className="fa-solid fa-briefcase" />
                <span>Việc làm</span>
              </a>
            )}
            {Boolean((role.permissions.includes("jobs-category-view"))) && (
              <a className={['sidebar-item', isActive(jobCategoryPath) ? "active" : ""].filter(Boolean).join(" ")} href={jobCategoryPath}>
                <i className="fa-solid fa-layer-group" />
                <span>Danh mục việc làm</span>
              </a>
            )}
            {Boolean((role.permissions.includes("user-approval-view"))) && (
              <a className={['sidebar-item', isActive(userApprovalPath) ? "active" : ""].filter(Boolean).join(" ")} href={userApprovalPath}>
                <i className="fa-solid fa-user-check" />
                <span>Duyệt ứng tuyển</span>
              </a>
            )}
            {Boolean((role.permissions.includes("client-users-view"))) && (
              <a className={['sidebar-item', isActive(clientUserPath) ? "active" : ""].filter(Boolean).join(" ")} href={clientUserPath}>
                <i className="fa-solid fa-users" />
                <span>User client</span>
              </a>
            )}
          </div>
          <div className="sidebar-section">
            <div className="sidebar-section__label">Hệ thống</div>
            {Boolean((role.permissions.includes("accounts-view"))) && (
              <a className={['sidebar-item', isActive(accountPath) ? "active" : ""].filter(Boolean).join(" ")} href={accountPath}>
                <i className="fa-solid fa-users-gear" />
                <span>Tài khoản</span>
              </a>
            )}
            {Boolean((role.permissions.includes("roles-view"))) && (
              <a
                className={['sidebar-item', (isActive(rolesPath) && !isActive(permissionsPath)) ? "active" : ""].filter(Boolean).join(" ")}
                href={rolesPath}
              >
                <i className="fa-solid fa-user-shield" />
                <span>Nhóm quyền</span>
              </a>
            )}
            {Boolean((role.permissions.includes("roles-permissions"))) && (
              <a className={['sidebar-item', isActive(permissionsPath) ? "active" : ""].filter(Boolean).join(" ")} href={permissionsPath}>
                <i className="fa-solid fa-key" />
                <span>Phân quyền</span>
              </a>
            )}
          </div>
        </nav>
        <div className="sidebar-footer">
          <a className="sidebar-footer__link" href={`/${prefixAdmin}/my-account`}>
            <i className="fa-regular fa-user" />
            <span>Tài khoản của tôi</span>
          </a>
        </div>
      </div>
    </aside>
  );
}

module.exports = Sidebar;
