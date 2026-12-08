import type { AdminViewProps } from "../../view-types";
function Header({ prefixAdmin, role, user }: Pick<AdminViewProps, "prefixAdmin" | "role" | "user">) {
  return (
    <header className="header fixed-top">
      <div className="header-inner">
        <a className="header-logo" href={`/${prefixAdmin}/dashboard`}>
          <img className="header-logo__image" src="/images/dds_job_logo.svg" alt="DDS Jobs" />
          <span>DDSJob</span>
        </a>
        <div className="header-actions">
          {!!((role.title === "Employer")) && (
            (user.company_id) ? (
              <a className="header-btn header-btn--company" href={`/${prefixAdmin}/company/my-company`} title="Công ty của tôi">
                <i className="fa-regular fa-building" />
                <span>{user.company_id.name}</span>
              </a>
            ) : (
              <a className="header-btn header-btn--company" href={`/${prefixAdmin}/company/create`} title="Tạo công ty">
                <i className="fa-regular fa-building" />
                <span>Tạo công ty</span>
              </a>
            )
          )}
          <a className="header-btn header-btn--account" href={`/${prefixAdmin}/my-account`} title="Tài khoản">
            {(user.avatar) ? (
              <img className="header-avatar" src={user.avatar || undefined} alt={user.fullName} />
            ) : (
              <div className="header-avatar header-avatar--fallback">
                <i className="fa-solid fa-user" />
              </div>
            )}
            <span className="header-name">{user.fullName || "Admin"}</span>
          </a>
          <a className="header-btn header-btn--logout" href={`/${prefixAdmin}/auth/logout`} title="Đăng xuất">
            <i className="fa-solid fa-right-from-bracket" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
