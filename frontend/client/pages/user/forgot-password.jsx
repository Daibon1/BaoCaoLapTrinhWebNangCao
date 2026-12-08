const ClientLayout = require("../../layouts/ClientLayout.jsx");
const { AlertSuccess, AlertError } = require("../../mixins/alert.jsx");

function UserForgotPasswordPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <div className="my-5">
          {" "}
          <div className="row justify-content-center">
            <div className="col-5">
              <h1 className="text-center mb-5">Lấy lại mật khẩu</h1>
              <form action="/user/password/forgot" method="POST">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input className="form-control" type="email" name="email" id="email" placeholder="Email" required />
                  <button className="btn btn-primary w-100" type="submit">Gửi mail xác nhận</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>
    </ClientLayout>
  );
}

module.exports = UserForgotPasswordPage;
