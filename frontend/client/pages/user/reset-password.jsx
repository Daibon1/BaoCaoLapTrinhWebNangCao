const ClientLayout = require("../../layouts/ClientLayout.jsx");
const { AlertSuccess, AlertError } = require("../../mixins/alert.jsx");

function UserResetPasswordPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="my-5">
          {" "}
          <div className="row justify-content-center">
            <div className="col-5">
              <h1 className="text-center mb-5">Đổi mật khẩu</h1>
              <form action="/user/password/reset" method="POST">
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
            </div>
          </div>
        </div>
      </>
    </ClientLayout>
  );
}

module.exports = UserResetPasswordPage;
