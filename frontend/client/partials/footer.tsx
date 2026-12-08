import type { ClientViewProps } from "../../view-types";
function Footer({ user }: Pick<ClientViewProps, "user">) {
  return (
    <footer className="client-footer">
      <div className="client-footer__inner">
        <div className="client-footer__brand">
          <div className="client-footer__logo">
            <img src="/images/dds_job_logo.svg" alt="DDS Jobs" />
          </div>
          <div>
            <strong>DDS Jobs</strong>
            <p>Nền tảng tìm việc làm hàng đầu Việt Nam. Kết nối nhà tuyển dụng với ứng viên tiềm năng.</p>
            <div className="client-footer__socials">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f" />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in" />
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <i className="fa-brands fa-twitter" />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram" />
              </a>
            </div>
          </div>
        </div>
        <div className="client-footer__links">
          <div className="client-footer__group">
            <h3>Khám phá</h3>
            <a href="/jobs">Việc làm</a>
            <a href="/company">Công ty</a>
            <a href="/saved-jobs">Việc làm đã lưu</a>
          </div>
          <div className="client-footer__group">
            <h3>Tài khoản</h3>
            {(user) ? (
              <>
                <a href="/user/info">Hồ sơ cá nhân</a>
                <a href="/applications">Đã ứng tuyển</a>
              </>
            ) : (
              <>
                <a href="/user/login">Đăng nhập</a>
                <a href="/user/register">Đăng ký</a>
              </>
            )}
          </div>
          <div className="client-footer__group">
            <h3>Liên hệ</h3>
            <span>support@ddsjobs.vn</span>
            <span>024 1234 5678</span>
          </div>
        </div>
      </div>
      <div className="client-footer__bottom">
        <span>© 2026 DDS Jobs. All rights reserved.</span>
        <span>Nền tảng tuyển dụng trực tuyến</span>
      </div>
    </footer>
  );
}

export default Footer;
