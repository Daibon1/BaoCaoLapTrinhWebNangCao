const ClientLayout = require("../../layouts/ClientLayout.jsx");
const ListBtnUsers = require("../../partials/list-btn-users.jsx");
const BoxHead = require("../../mixins/box-head.jsx");
const { Fragment } = require("react");

function UsersNotFriendPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, users }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={(<link rel="stylesheet" href="/css/users.css" />)} scripts={(<script src="/js/users.js" />)}>
      <div className="container my-3 users-page">
        <ListBtnUsers user={user} />
        <div className="row">
          <div className="col-md-12">
            <BoxHead title="Danh sách người dùng" />
          </div>
        </div>
        <div className="row" data-user-not-friend={user.id}>
          {users.map((user, index) => (
            <Fragment key={index}>
              <div className="col-12 col-sm-6 col-md-6 col-lg-4" user-id={user.id}>
                <div className="box-user">
                  <div className="inner-avatar">
                    <img src={user.avatar?user.avatar:'/images/avatar.png' || undefined} alt={user.fullName} />
                  </div>
                  <div className="inner-info">
                    <div className="inner-name">{user.fullName}</div>
                    <div className="inner-buttons">
                      <button className="btn btn-primary m-1" btn-add-friend={user.id}>Kết bạn</button>
                      <button className="btn btn-danger m-1" btn-cancel-friend={user.id}>Hủy bạn</button>
                    </div>
                  </div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </ClientLayout>
  );
}

module.exports = UsersNotFriendPage;
