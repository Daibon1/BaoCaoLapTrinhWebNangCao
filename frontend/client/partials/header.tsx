import type { ClientViewProps } from "../../view-types";
import SubMenu from "../mixins/sub-menu";

function Header({ layoutProductsCategory, keyword, user, miniSavedJobs }: Pick<ClientViewProps, "layoutProductsCategory" | "keyword" | "user" | "miniSavedJobs">) {
  const jobsPath = "/jobs";

  return (
    <header className="client-header">
      <div className="container-header">
        <div className="left">
          <a className="logo" href="/">
            <div className="logo-icon">
              <img src="/images/dds_job_logo.svg" alt="DDS Jobs" />
            </div>
            <span className="logo-text">DDS Jobs</span>
          </a>
          <nav className="nav">
            <ul className="nav-list">
              <li>
                <a className="nav-item" href={jobsPath}>Việc làm</a>
                <SubMenu items={layoutProductsCategory} jobsPath={jobsPath} />
              </li>
              <li>
                <a className="nav-item" href="/company">Công ty</a>
              </li>
              <li>
                <a className="nav-item" href="/about">Giới thiệu</a>
              </li>
              <li>
                <a className="nav-item" href="/applications">Đã ứng tuyển</a>
              </li>
              <li>
                <a className="nav-item" href="/users/friends">Bạn bè</a>
              </li>
              <li>
                <a className="nav-item" href="/rooms-chat">Phòng chat</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="right">
          <form action="/search" method="GET">
            <div className="search">
              <input name="keyword" type="text" placeholder="Tìm việc, công ty..." defaultValue={keyword} />
              <button className="btn" type="submit">
                <i className="fa-solid fa-magnifying-glass" />
              </button>
            </div>
          </form>
          {user ? (
            <>
              <a href="/user/info">
                <img className="avatar-profile" src={user.avatar || "/images/avatar.png"} alt="Avatar" />
              </a>
              <a className="logout" href="/user/logout">Đăng xuất</a>
            </>
          ) : (
            <>
              <a className="login" href="/user/login">Đăng nhập</a>
              <a className="register" href="/user/register">Đăng ký</a>
            </>
          )}
          <div className="save-job-header">
            <a href="/saved-jobs">
              <span>Đã lưu({miniSavedJobs?.totalSavedJobs ?? 0})</span>
              <i className="fa-solid fa-heart" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
