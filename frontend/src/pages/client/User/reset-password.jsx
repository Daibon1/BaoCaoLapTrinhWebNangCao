import { authActions } from "../../../services/authService";
import { validatePasswords } from "../../../features/auth/PasswordInput";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserResetPasswordPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <main className="password-flow">
          <span>Bước 3 / 3</span>
          <h1>Đổi mật khẩu</h1>
          <p>Đặt mật khẩu mới cho tài khoản DDS Jobs.</p>
          <form onInput={validatePasswords} action={authActions.resetPassword} method="POST">
            <div className="form-group">
              <label htmlFor="password">Mật khẩu mới</label>
              <input className="form-control" type="password" name="password" id="password" placeholder="Mật khẩu mới" required />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Xác nhận mật khẩu</label>
              <input className="form-control" type="password" name="confirmPassword" id="confirmPassword" placeholder="Xác nhận mật khẩu" required />
            </div>
            <button className="btn btn-primary w-100" type="submit">Đổi mật khẩu</button>
          </form>
          <a href="/user/login">Quay lại đăng nhập</a>
        </main>
      </>
    </ClientLayout>
  );
}

export default UserResetPasswordPage;
