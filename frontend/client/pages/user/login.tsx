import StyleSheet from "../../../styles/StyleSheet";
import authStyles from "./authStyles";
import type { ClientViewProps, FlashMessages } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";

type UserLoginPageProps = ClientViewProps & {
  messages?: FlashMessages;
};

function UserLoginPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }: UserLoginPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={authStyles} />}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="client-auth">
          <section className="client-auth__panel">
            <div className="client-auth__intro">
              <span className="client-auth__eyebrow">Dành cho ứng viên</span>
              <h1>Đăng nhập ứng viên</h1>
              <p>Theo dõi việc làm đã lưu, hồ sơ đã ứng tuyển và cập nhật thông tin cá nhân của bạn.</p>
              <div className="client-auth__switch">
                <span>Bạn là nhà tuyển dụng?</span>
                <a href="/employer/register">
                  <span>Đăng ký nhà tuyển dụng</span>
                  <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="client-auth__card">
              <form className="client-auth__form" action="/user/login" method="POST">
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
                <div className="client-auth__options">
                  <a href="/user/password/forgot">Quên mật khẩu?</a>
                </div>
                <button className="client-auth__submit" type="submit">
                  <span>Đăng nhập</span>
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </form>
              <div className="client-auth__divider">
                <span>Hoặc đăng nhập với</span>
              </div>
              <div className="client-auth__socials">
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
              <p className="client-auth__register">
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
