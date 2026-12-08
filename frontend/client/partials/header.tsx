import type { ClientViewProps } from "../../view-types";
import SubMenu from "../mixins/sub-menu";

const primaryLinks = [
  { href: "/jobs", label: "Việc làm" },
  { href: "/company", label: "Công ty" },
  { href: "/applications", label: "Đã ứng tuyển" },
  { href: "/about", label: "Giới thiệu" },
];

function Header({ layoutProductsCategory, keyword, user, miniSavedJobs }: ClientViewProps) {
  const savedCount = miniSavedJobs?.totalSavedJobs ?? 0;
  const links = primaryLinks.map(link => <a href={link.href} key={link.href}>{link.label}</a>);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="/">
          <span className="site-header__mark"><img src="/images/dds_job_logo.svg" alt="" width="40" height="33" /></span>
          <span>DDS Jobs</span>
        </a>
        <nav className="site-header__links" aria-label="Điều hướng chính">{links}</nav>
        <div className="site-header__actions">
          <a className="site-header__saved" href="/saved-jobs" aria-label={`Việc làm đã lưu (${savedCount})`}>
            <i className="fa-regular fa-bookmark" aria-hidden="true" />
            <span className="site-header__saved-text">Đã lưu</span>
            <span className="site-header__count">{savedCount}</span>
          </a>
          <div className="site-header__account">
            {user ? (
              <a className="site-header__profile" href="/user/info" aria-label="Hồ sơ cá nhân">
                <img src={user.avatar || "/images/avatar.png"} alt="" width="36" height="36" />
              </a>
            ) : (
              <>
                <a className="site-header__login" href="/user/login">Đăng nhập</a>
                <a className="site-header__register" href="/user/register">Đăng ký</a>
              </>
            )}
          </div>
          <details className="site-menu">
            <summary aria-label="Menu">
              <i className="fa-solid fa-bars" aria-hidden="true" />
              <span>Menu</span>
            </summary>
            <div className="site-menu__panel">
              <form className="site-menu__search" action="/search" method="GET" role="search" aria-label="Tìm kiếm trong menu">
                <input type="search" name="keyword" aria-label="Từ khóa tìm việc" placeholder="Tìm việc, công ty..." defaultValue={keyword} required />
                <button type="submit" aria-label="Tìm kiếm"><i className="fa-solid fa-magnifying-glass" aria-hidden="true" /></button>
              </form>
              <nav className="site-menu__links" aria-label="Điều hướng trong menu">
                <div className="site-menu__primary">{links}</div>
                {layoutProductsCategory?.length ? (
                  <div className="site-menu__categories">
                    <span>Danh mục việc làm</span>
                    <SubMenu items={layoutProductsCategory} jobsPath="/jobs" />
                  </div>
                ) : null}
                <a href="/users/friends">Bạn bè</a>
                <a href="/rooms-chat">Phòng chat</a>
                <a href="/employer/register">Dành cho nhà tuyển dụng</a>
                {user ? (
                  <>
                    <a className="site-menu__mobile-account" href="/user/info">Hồ sơ cá nhân</a>
                    <a href="/user/logout">Đăng xuất</a>
                  </>
                ) : (
                  <div className="site-menu__mobile-account">
                    <a href="/user/login">Đăng nhập</a>
                    <a className="site-header__register" href="/user/register">Đăng ký</a>
                  </div>
                )}
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export default Header;
