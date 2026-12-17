import { useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { authActions } from "../../services/authService";
import { useAuth } from "../../hooks/useAuth";
import SubMenu from "./SubMenu";
import { primaryLinks } from "../../constants/navigation";

function Header({ layoutProductsCategory, keyword, miniSavedJobs }) {
  const { user } = useAuth();
  const savedCount = miniSavedJobs?.totalSavedJobs ?? 0;
  const { pathname } = useLocation();
  const menu = useRef(null);
  const links = primaryLinks.map(link => (
    <a href={link.href} key={link.href} aria-current={pathname === link.href || pathname.startsWith(link.href + "/") ? "page" : undefined}>
      {link.label}
    </a>
  ));

  useEffect(() => {
    const panel = menu.current;
    function closeOutside(event) {
      if (panel.open && !panel.contains(event.target)) panel.open = false;
    }
    function handleKey(event) {
      if (event.key === "Escape" && panel.open) {
        panel.open = false;
        panel.querySelector("summary").focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <header className="site-header tw:sticky tw:top-0 tw:text-[#14223e]">
      <div className="site-header__inner tw:flex tw:items-center tw:justify-between tw:gap-4.5 tw:min-h-17 tw:max-w-306 tw:my-0 tw:mx-auto tw:py-0 tw:px-6">
        <a className="site-header__brand tw:gap-2 tw:shrink-0 tw:whitespace-nowrap" href="/">
          <span className="site-header__mark tw:grid tw:place-items-center tw:w-10 tw:h-10 tw:rounded-[10px]"><img src="/images/dds_job_logo.svg" alt="" width="40" height="33" /></span>
          <span>DDS Jobs</span>
        </a>
        <nav className="site-header__links tw:flex-1 tw:font-semibold tw:whitespace-nowrap" aria-label="Điều hướng chính">{links}</nav>
        <div className="site-header__actions">
          <a className="site-header__saved" href="/saved-jobs" aria-label={`Việc làm đã lưu (${savedCount})`}>
            <i className="fa-regular fa-bookmark" aria-hidden="true" />
            <span className="site-header__saved-text">Đã lưu</span>
            <span className="site-header__count tw:min-w-5.5 tw:py-px tw:px-1 tw:rounded-[6px] tw:text-[#2348d4] tw:leading-[1.4] tw:text-center">{savedCount}</span>
          </a>
          <div className="site-header__account">
            {user ? (
              <a className="site-header__profile tw:grid tw:place-items-center tw:w-11 tw:h-11" href="/user/info" aria-label="Hồ sơ cá nhân">
                <img src={user.avatar || "/images/avatar.png"} alt="" width="36" height="36" />
              </a>
            ) : (
              <>
                <a className="site-header__login" href="/user/login">Đăng nhập</a>
                <a className="site-header__register" href="/user/register">Đăng ký</a>
              </>
            )}
          </div>
          <details ref={menu} className="site-menu tw:relative">
            <summary aria-label="Menu">
              <i className="fa-solid fa-bars" aria-hidden="true" />
              <span>Menu</span>
            </summary>
            <div className="site-menu__panel tw:absolute tw:overflow-auto tw:rounded-[14px] tw:p-2.5">
              <label className="tw:block tw:mb-1 tw:px-1 tw:font-semibold" htmlFor="menu-keyword">Tìm việc nhanh</label>
              <form className="site-menu__search tw:flex tw:items-center tw:rounded-[10px] tw:p-[3px] tw:mb-2" action="/search" method="GET" role="search" aria-label="Tìm kiếm trong menu">
                <input type="search" name="keyword" id="menu-keyword" placeholder="Tìm việc, công ty..." defaultValue={keyword} required />
                <button type="submit" aria-label="Tìm kiếm"><i className="fa-solid fa-magnifying-glass" aria-hidden="true" /></button>
              </form>
              <nav className="site-menu__links" aria-label="Điều hướng trong menu">
                <div className="site-menu__primary">{links}</div>
                {layoutProductsCategory?.length ? (
                  <div className="site-menu__categories tw:pb-1.5">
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
                    <a href={authActions.logout}>Đăng xuất</a>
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
