import { authActions } from "../../../services/authService";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserForgotPasswordPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <main className="password-flow">
          <span>Bước 1 / 3</span>
          <h1>Lấy lại mật khẩu</h1>
          <p>Nhập email đăng ký để nhận mã xác nhận.</p>
          <form action={authActions.forgotPassword} method="POST">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input className="form-control" type="email" name="email" id="email" placeholder="Email" required />
              <button className="btn btn-primary w-100" type="submit">Gửi mã xác nhận</button>
            </div>
          </form>
          <a href="/user/login">Quay lại đăng nhập</a>
        </main>
      </>
    </ClientLayout>
  );
}

export default UserForgotPasswordPage;
