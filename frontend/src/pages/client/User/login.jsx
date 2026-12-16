import { authActions } from "../../../services/authService";
import authStyles from "./authStyles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserLoginPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{authStyles}</style>}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="client-auth tw:max-w-295 tw:my-0 tw:mx-auto">
          <section className="client-auth__panel tw:grid tw:gap-7 tw:items-center tw:p-8.5 tw:rounded-[8px]">
            <div className="client-auth__intro">
              <span className="client-auth__eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold">Dành cho ứng viên</span>
              <h1>Đăng nhập ứng viên</h1>
              <p>Theo dõi việc làm đã lưu, hồ sơ đã ứng tuyển và cập nhật thông tin cá nhân của bạn.</p>
              <div className="client-auth__switch tw:inline-flex tw:items-center tw:gap-2.5 tw:flex-wrap tw:mt-6 tw:p-3 tw:rounded-[8px]">
                <span>Bạn là nhà tuyển dụng?</span>
                <a href="/employer/register">
                  <span>Đăng ký nhà tuyển dụng</span>
                  <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="client-auth__card tw:p-6 tw:rounded-[8px]">
              <form className="client-auth__form tw:grid tw:gap-4" action={authActions.login} method="POST">
                <div className="client-auth__field">
                  <label htmlFor="email">Email</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-envelope" />
                    <input type="email" name="email" id="email" placeholder="Nhập email ứng viên" required />
                  </div>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="password">Mật khẩu</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-lock" />
                    <input type="password" name="password" id="password" placeholder="Nhập mật khẩu" required />
                  </div>
                </div>
                <div className="client-auth__options tw:flex tw:justify-end">
                  <a href="/user/password/forgot">Quên mật khẩu?</a>
                </div>
                <button className="client-auth__submit" type="submit">
                  <span>Đăng nhập</span>
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </form>
              <div className="client-auth__divider tw:flex tw:items-center tw:gap-3 tw:text-subtle tw:text-[13px]">
                <span>Hoặc đăng nhập với</span>
              </div>
              <div className="client-auth__socials tw:grid tw:gap-2.5">
                <a href="/user/google">
                  <img src="/images/auth/google.svg" alt="" width="20" height="20" />
                  <span>Google</span>
                </a>
                <a href="/user/facebook">
                  <img src="/images/auth/facebook.svg" alt="" width="20" height="20" />
                  <span>Facebook</span>
                </a>
                <a href="/user/github">
                  <img src="/images/auth/github.svg" alt="" width="20" height="20" />
                  <span>GitHub</span>
                </a>
              </div>
              <p className="client-auth__register tw:text-muted tw:text-[14px] tw:text-center">
                Chưa có tài khoản?
                <a href="/user/register">Đăng ký ứng viên</a>
              </p>
            </div>
          </section>
        </div>
      </>
    </ClientLayout>
  );
}

export default UserLoginPage;
