import StyleSheet from "../../../styles/StyleSheet";
import authStyles from "./authStyles";
import type { ClientViewProps, FlashMessages } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";

type UserRegisterPageProps = ClientViewProps & {
  messages?: FlashMessages;
};

function UserRegisterPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }: UserRegisterPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={authStyles} />}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="client-auth">
          <section className="client-auth__panel">
            <div className="client-auth__intro">
              <span className="client-auth__eyebrow">Dành cho ứng viên</span>
              <h1>Đăng ký ứng viên</h1>
              <p>Tạo tài khoản để lưu việc làm, ứng tuyển nhanh và theo dõi trạng thái hồ sơ của bạn.</p>
              <div className="client-auth__switch">
                <span>Bạn là nhà tuyển dụng?</span>
                <a href="/employer/register">
                  <span>Đăng ký nhà tuyển dụng</span>
                  <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="client-auth__card">
              <form className="client-auth__form" action="/user/register" method="POST">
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
                    <span className="client-auth__required">*</span>
                  </label>
                  <div className="client-auth__input client-auth__input--password">
                    <i className="fa-solid fa-lock" />
                    <input type="password" name="password" id="password" placeholder="Tối thiểu 8 ký tự" minLength={8} required />
                    <button className="client-auth__password-toggle" type="button" data-password-toggle="" aria-label="Hiện mật khẩu" aria-controls="password">
                      <i className="fa-solid fa-eye" />
                    </button>
                  </div>
                  <p className="client-auth__hint">Mật khẩu phải có ít nhất 8 ký tự</p>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="confirmPassword">
                    Xác nhận mật khẩu
                    <span className="client-auth__required">*</span>
                  </label>
                  <div className="client-auth__input client-auth__input--password">
                    <i className="fa-solid fa-lock" />
                    <input type="password" name="confirmPassword" id="confirmPassword" placeholder="Nhập lại mật khẩu" minLength={8} required />
                    <button
                      className="client-auth__password-toggle"
                      type="button"
                      data-password-toggle=""
                      aria-label="Hiện mật khẩu"
                      aria-controls="confirmPassword"
                    >
                      <i className="fa-solid fa-eye" />
                    </button>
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
              <p className="client-auth__register">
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
