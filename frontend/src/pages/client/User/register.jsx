import { authActions } from "../../../services/authService";
import PasswordInput, { validatePasswords } from "../../../features/auth/PasswordInput";
import authStyles from "./authStyles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserRegisterPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{authStyles}</style>}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="client-auth tw:max-w-295 tw:my-0 tw:mx-auto">
          <section className="client-auth__panel tw:grid tw:gap-7 tw:items-center tw:p-8.5 tw:rounded-[8px]">
            <div className="client-auth__intro">
              <span className="client-auth__eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold">Dành cho ứng viên</span>
              <h1>Đăng ký ứng viên</h1>
              <p>Tạo tài khoản để lưu việc làm, ứng tuyển nhanh và theo dõi trạng thái hồ sơ của bạn.</p>
              <div className="client-auth__switch tw:inline-flex tw:items-center tw:gap-2.5 tw:flex-wrap tw:mt-6 tw:p-3 tw:rounded-[8px]">
                <span>Bạn là nhà tuyển dụng?</span>
                <a href="/employer/register">
                  <span>Đăng ký nhà tuyển dụng</span>
                  <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="client-auth__card tw:p-6 tw:rounded-[8px]">
              <form onInput={validatePasswords} className="client-auth__form tw:grid tw:gap-4" action={authActions.register} method="POST">
                <div className="client-auth__field">
                  <label htmlFor="fullName">Họ và tên</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-user" />
                    <input type="text" name="fullName" id="fullName" placeholder="Nhập họ và tên" required />
                  </div>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="email">Email</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-envelope" />
                    <input type="email" name="email" id="email" placeholder="Nhập email ứng viên" required />
                  </div>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="password">
                    Mật khẩu
                    <span className="client-auth__required tw:ml-1 tw:text-[#ef4444]">*</span>
                  </label>
                  <div className="client-auth__input client-auth__input--password">
                    <i className="fa-solid fa-lock" />
                    <PasswordInput name="password" id="password" placeholder="Tối thiểu 8 ký tự" minLength={8} required />
                  </div>
                  <p className="client-auth__hint tw:text-muted tw:text-[13px] tw:leading-[1.45]">Mật khẩu phải có ít nhất 8 ký tự</p>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="confirmPassword">
                    Xác nhận mật khẩu
                    <span className="client-auth__required tw:ml-1 tw:text-[#ef4444]">*</span>
                  </label>
                  <div className="client-auth__input client-auth__input--password">
                    <i className="fa-solid fa-lock" />
                    <PasswordInput name="confirmPassword" id="confirmPassword" placeholder="Nhập lại mật khẩu" minLength={8} required />
                  </div>
                </div>
                <div className="client-auth__terms">
                  <label htmlFor="agreePolicy">
                    <input type="checkbox" name="agreePolicy" id="agreePolicy" defaultValue="1" required />
                    <span>Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật.</span>
                  </label>
                </div>
                <button className="client-auth__submit client-auth__submit--register" type="submit">
                  <span>Đăng ký</span>
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </form>
              <p className="client-auth__register tw:text-muted tw:text-[14px] tw:text-center">
                Đã có tài khoản?
                <a href="/user/login">Đăng nhập ứng viên</a>
              </p>
            </div>
          </section>
        </div>
      </>
    </ClientLayout>
  );
}

export default UserRegisterPage;
