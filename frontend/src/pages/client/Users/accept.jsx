import Script from "../../../components/common/Script";
import userStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import ListBtnUsers from "../../../features/chat/ListBtnUsers";
import BoxHead from "../../../components/client/BoxHead";
import { Fragment } from "react";

function UsersAcceptPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, users }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{userStyles}</style>} scripts={(<Script src="/js/users.js" />)}>
      <div className="container my-3 users-page">
        <ListBtnUsers user={user} />
        <div className="row">
          <div className="col-md-12">
            <BoxHead title="Lời mời đã gửi" />
          </div>
        </div>
        <div className="row" data-user-accept={user.id}>
          {users.map((user, index) => (
            <Fragment key={index}>
              <div className="col-12 col-sm-6 col-md-6 col-lg-4" user-id={user.id}>
                <div className="box-user add">
                  <div className="inner-avatar">
                    <img src={user.avatar || "/images/avatar.png"} alt={user.fullName} />
                  </div>
                  <div className="inner-info">
                    <div className="inner-name">{user.fullName}</div>
                    <div className="inner-buttons">
                      <button className="btn btn-primary m-1" btn-accept-friend={user.id}>Chấp nhận</button>
                      <button className="btn btn-danger m-1" btn-refuse-friend={user.id}>Xóa</button>
                      <button className="btn btn-secondary m-1" btn-deleted-friend="" {...{ disable: "" }}>Đã xóa</button>
                      <button className="btn btn-primary m-1" btn-accepted-friend="" {...{ disable: "" }}>Đã chấp nhận</button>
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

export default UsersAcceptPage;
