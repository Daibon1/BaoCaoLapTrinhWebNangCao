import { authActions } from "../../services/authService";
function Header({ prefixAdmin, role, user, collapsed, onToggle }) {
  return (
    <header className="header fixed-top">
      <div className="header-inner tw:flex tw:items-center tw:justify-between tw:h-14 tw:py-0 tw:px-5 tw:max-w-full">
        <button type="button" className="header-collapse" aria-controls="admin-menu" aria-expanded={!collapsed} aria-label={collapsed ? "Hiện thanh bên" : "Thu gọn thanh bên"} onClick={onToggle}>
          <i className={`fa-solid fa-${collapsed ? "bars" : "outdent"}`} aria-hidden="true" />
        </button>
        <button type="button" className="header-menu" popoverTarget="admin-menu" aria-label="Menu quản lý">
          <i className="fa-solid fa-bars" aria-hidden="true" />
        </button>
        <a className="header-logo tw:inline-flex tw:items-center tw:gap-2.5 tw:text-brand tw:text-[20px] tw:font-extrabold tw:no-underline" href={`/${prefixAdmin}/dashboard`}>
          <img className="header-logo__image tw:inline-flex tw:items-center tw:justify-center tw:w-11.5 tw:h-11.5 tw:object-contain tw:rounded-[8px]" src="/images/dds_job_logo.svg" alt="DDS Jobs" />
          <span>DDS Jobs</span>
        </a>
        <div className="header-actions tw:flex tw:items-center tw:gap-2">
          {!!((role.title === "Employer")) && (
            (user.company_id) ? (
              <a className={`header-btn header-btn--company${user.companyLogo ? " header-btn--company-logo" : ""}`} href={`/${prefixAdmin}/company/my-company`} title="Công ty của tôi">
                {user.companyLogo ? (
                  <img className="tw:w-full tw:h-full tw:object-contain" src={user.companyLogo} alt={user.company_id.name || "Công ty của tôi"} />
                ) : (
                  <>
                    <i className="fa-regular fa-building" />
                    <span>{user.company_id.name}</span>
                  </>
                )}
              </a>
            ) : (
              <a className="header-btn header-btn--company" href={`/${prefixAdmin}/company/create`} title="Tạo công ty" aria-label="Tạo công ty">
                <i className="fa-regular fa-building" />
                <span>Tạo công ty</span>
              </a>
            )
          )}
          <a className="header-btn header-btn--account" href={`/${prefixAdmin}/my-account`} title="Tài khoản" aria-label="Tài khoản">
            {(user.avatar) ? (
              <img className="header-avatar" src={user.avatar || undefined} alt={user.fullName} />
            ) : (
              <div className="header-avatar header-avatar--fallback">
                <i className="fa-solid fa-user" />
              </div>
            )}
            <span className="header-name tw:max-w-35 tw:overflow-hidden tw:text-ellipsis">{user.fullName || "Admin"}</span>
          </a>
          <a className="header-btn header-btn--logout" href={authActions.adminLogout} title="Đăng xuất">
            <i className="fa-solid fa-right-from-bracket" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
