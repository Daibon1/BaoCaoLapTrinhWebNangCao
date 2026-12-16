import { authActions } from "../../../services/authService";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserOtpPasswordPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, email }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="my-5">
          {" "}
          <div className="row justify-content-center">
            <div className="col-5">
              <h1 className="text-center mb-5">Xác nhận mã OTP</h1>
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
            </div>
          </div>
        </div>
      </>
    </ClientLayout>
  );
}

export default UserOtpPasswordPage;
