import StyleSheet from "../../../styles/StyleSheet";
import userStyles from "./styles";
import type { ClientViewProps, User } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import ListBtnUsers from "../../partials/list-btn-users";
import BoxHead from "../../mixins/box-head";
import { Fragment } from "react";

type UsersAcceptPageProps = ClientViewProps & {
  users: User[];
  user: User;
};

function UsersAcceptPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, users }: UsersAcceptPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={userStyles} />} scripts={(<script src="/js/users.js" />)}>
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
