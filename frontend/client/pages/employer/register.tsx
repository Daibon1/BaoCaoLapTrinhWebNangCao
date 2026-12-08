import StyleSheet from "../../../styles/StyleSheet";
import authStyles from "../user/authStyles";
import type { ClientViewProps, FlashMessages } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";

type EmployerRegisterPageProps = ClientViewProps & {
  messages?: FlashMessages;
};

function EmployerRegisterPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }: EmployerRegisterPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={authStyles} />}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="client-auth">
          <section className="client-auth__panel">
            <div className="client-auth__intro">
              <span className="client-auth__eyebrow">Dành cho nhà tuyển dụng</span>
              <h1>Đăng ký nhà tuyển dụng</h1>
              <p>Tạo tài khoản quản lý tuyển dụng. Sau khi gửi thông tin, admin sẽ duyệt tài khoản trước khi bạn đăng tin việc làm.</p>
              <div className="client-auth__switch">
                <span>Bạn là ứng viên?</span>
                <a href="/user/register">
                  <span>Đăng ký ứng viên</span>
                  <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <div className="client-auth__card">
              <form className="client-auth__form" action="/employer/register" method="POST">
                <div className="client-auth__field">
                  <label htmlFor="fullName">Tên người liên hệ</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-user" />
                    <input type="text" name="fullName" id="fullName" placeholder="Nhập họ và tên" required />
                  </div>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="email">Email công việc</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-envelope" />
                    <input type="email" name="email" id="email" placeholder="Nhập email nhà tuyển dụng" required />
                  </div>
                </div>
                <div className="client-auth__field">
                  <label htmlFor="phone">Số điện thoại</label>
                  <div className="client-auth__input">
                    <i className="fa-solid fa-phone" />
                    <input type="text" name="phone" id="phone" placeholder="Nhập số điện thoại" />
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
                <div className="client-auth__notice">
                  <i className="fa-solid fa-circle-info" />
                  <span>Tài khoản sẽ ở trạng thái chờ duyệt. Khi admin mở khóa, bạn có thể đăng nhập trang quản lý.</span>
                </div>
                <button className="client-auth__submit" type="submit">
                  <span>Gửi đăng ký</span>
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </form>
              <p className="client-auth__register">
                Đã có tài khoản nhà tuyển dụng?
                <a href="/admin/auth/login">Đăng nhập trang quản lý</a>
              </p>
            </div>
          </section>
        </div>
      </>
    </ClientLayout>
  );
}

export default EmployerRegisterPage;
