import { authActions } from "../../../services/authService";
import PasswordInput from "../../../features/auth/PasswordInput";

import AuthLayout from "../../../layouts/AuthLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function focusNextField(event) {
  if (event.key !== "Enter" || event.target.tagName !== "INPUT") return;
  event.preventDefault();
  const fields = event.currentTarget.elements;
  const next = event.target.name === "email" ? fields.password : fields.submitBtn;
  next.focus();
}

function AuthLoginPage({ title, messages }) {
  return (
    <AuthLayout title={title}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <div className="auth-heading tw:mb-5">
          <span className="auth-heading__eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:mb-2.5 tw:py-[5px] tw:px-[9px] tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-extrabold">Trang quản lý</span>
          <h1>Đăng nhập hệ thống</h1>
          <p>Quản lý việc làm, danh mục, tài khoản và phân quyền.</p>
        </div>
        <form className="auth-form tw:flex tw:flex-col tw:gap-[15px]" action={authActions.adminLogin} method="POST" id="form-login" onKeyDown={focusNextField}>
          <div className="auth-field">
            <label className="form-label" htmlFor="email-input">Email</label>
            <div className="auth-input tw:relative">
              <i className="fa-solid fa-envelope" />
              <input className="form-control" id="email-input" tabIndex={1} type="text" name="email" placeholder="Nhập email" />
            </div>
          </div>
          <div className="auth-field">
            <label className="form-label" htmlFor="password-input">Mật khẩu</label>
            <div className="auth-input tw:relative">
              <i className="fa-solid fa-lock" />
              <PasswordInput admin className="form-control" id="password-input" tabIndex={2} name="password" placeholder="Nhập mật khẩu" />
            </div>
          </div>
          <button className="btn btn-primary auth-submit" id="submitBtn" type="submit" tabIndex={3}>
            <i className="fa-solid fa-right-to-bracket" />
            <span>Đăng nhập</span>
          </button>
        </form>
      </>
    </AuthLayout>
  );
}

export default AuthLoginPage;
