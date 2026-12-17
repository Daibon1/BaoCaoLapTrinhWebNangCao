import { authActions } from "../../../services/authService";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserOtpPasswordPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, email }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <main className="password-flow">
          <span>Bước 2 / 3</span>
          <h1>Xác nhận mã OTP</h1>
          <p>Nhập mã xác nhận đã gửi đến email của bạn.</p>
          <form action={authActions.verifyOtp} method="POST">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input className="form-control" type="email" name="email" id="email" placeholder="Email" defaultValue={email} readOnly />
            </div>
            <div className="form-group">
              <label htmlFor="otp">Mã OTP</label>
              <input className="form-control" type="number" name="otp" id="otp" placeholder="Mã OTP" required />
            </div>
            <button className="btn btn-primary w-100" type="submit">Xác nhận OTP</button>
          </form>
          <a href="/user/login">Quay lại đăng nhập</a>
        </main>
      </>
    </ClientLayout>
  );
}

export default UserOtpPasswordPage;
