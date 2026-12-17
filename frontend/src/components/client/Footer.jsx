function Footer({ user }) {
  return (
    <footer className="client-footer tw:mt-9 tw:text-[#cbd5e1]">
      <div className="client-footer__inner tw:max-w-306 tw:my-0 tw:mx-auto tw:grid tw:gap-8.5 tw:py-8.5 tw:px-6">
        <div className="client-footer__brand tw:flex tw:gap-3">
          <div className="client-footer__logo tw:w-14.5 tw:h-14.5 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px]">
            <img src="/images/dds_job_logo.svg" alt="DDS Jobs" />
          </div>
          <div>
            <strong>DDS Jobs</strong>
            <p>Tìm việc, lưu tin tuyển dụng và theo dõi hồ sơ ứng tuyển tại DDS Jobs.</p>
            <div className="client-footer__socials tw:flex tw:flex-wrap tw:gap-2 tw:min-[340px]:gap-3.5 tw:mt-5.5">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <img src="/images/auth/facebook.svg" alt="" width="28" height="28" />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <img src="/images/social/linkedin.svg" alt="" width="28" height="28" />
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <img src="/images/social/twitter.svg" alt="" width="28" height="28" />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <img src="/images/social/instagram.svg" alt="" width="28" height="28" />
              </a>
            </div>
          </div>
        </div>
        <div className="client-footer__links tw:grid tw:gap-5">
          <div className="client-footer__group tw:flex tw:flex-col tw:gap-2">
            <h3>Khám phá</h3>
            <a href="/jobs">Việc làm</a>
            <a href="/company">Công ty</a>
            <a href="/saved-jobs">Việc làm đã lưu</a>
          </div>
          <div className="client-footer__group tw:flex tw:flex-col tw:gap-2">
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
          <div className="client-footer__group tw:flex tw:flex-col tw:gap-2">
            <h3>Liên hệ</h3>
            <a href="mailto:support@ddsjobs.vn">support@ddsjobs.vn</a>
          </div>
        </div>
      </div>
      <div className="client-footer__bottom tw:max-w-306 tw:my-0 tw:mx-auto tw:flex tw:justify-between tw:gap-3 tw:text-[#b9c9dd] tw:text-[14px]">
        <span>© 2026 DDS Jobs. All rights reserved.</span>
        <span>Nền tảng tuyển dụng trực tuyến</span>
      </div>
    </footer>
  );
}

export default Footer;
