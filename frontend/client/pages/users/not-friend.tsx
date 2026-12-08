import StyleSheet from "../../../styles/StyleSheet";
import userStyles from "./styles";
import type { ClientViewProps, User } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import ListBtnUsers from "../../partials/list-btn-users";
import BoxHead from "../../mixins/box-head";
import { Fragment } from "react";

type UsersNotFriendPageProps = ClientViewProps & {
  users: User[];
  user: User;
};

function UsersNotFriendPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, users }: UsersNotFriendPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={userStyles} />} scripts={(<script src="/js/users.js" />)}>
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
                    <img src={user.avatar || "/images/avatar.png"} alt={user.fullName} />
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

export default UsersNotFriendPage;
