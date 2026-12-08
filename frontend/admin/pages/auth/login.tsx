import type { FlashMessages } from "../../../view-types";
import AuthLayout from "../../layouts/AuthLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";

type AuthLoginPageProps = {
  title?: string;
  messages?: FlashMessages;
  prefixAdmin: string;
};

function AuthLoginPage({ title, messages, prefixAdmin }: AuthLoginPageProps) {
  return (
    <AuthLayout title={title}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <div className="auth-heading">
          <span className="auth-heading__eyebrow">Trang quản lý</span>
          <h1>Đăng nhập hệ thống</h1>
          <p>Quản lý việc làm, danh mục, tài khoản và phân quyền.</p>
        </div>
        <form className="auth-form" action={`/${prefixAdmin}/auth/login`} method="POST" id="form-login">
          <div className="auth-field">
            <label className="form-label" htmlFor="email-input">Email</label>
            <div className="auth-input">
              <i className="fa-solid fa-envelope" />
              <input className="form-control" id="email-input" tabIndex={1} type="text" name="email" placeholder="Nhập email" />
            </div>
          </div>
          <div className="auth-field">
            <label className="form-label" htmlFor="password-input">Mật khẩu</label>
            <div className="auth-input">
              <i className="fa-solid fa-lock" />
              <input className="form-control" id="password-input" tabIndex={2} type="password" name="password" placeholder="Nhập mật khẩu" />
              <button className="auth-password-toggle" id="toggle-password" type="button" aria-label="Hiện mật khẩu">
                <i className="fas fa-eye" id="eye-icon" />
              </button>
            </div>
          </div>
          <button className="btn btn-primary auth-submit" id="submitBtn" type="submit" tabIndex={3}>
            <i className="fa-solid fa-right-to-bracket" />
            <span>Đăng nhập</span>
          </button>
        </form>
        <script src="/admin/js/auth.js" />
      </>
    </AuthLayout>
  );
}

export default AuthLoginPage;
