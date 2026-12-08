import StyleSheet from "../../../styles/StyleSheet";
import userStyles from "./styles";
import type { ClientViewProps, FriendUser, User } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import ListBtnUsers from "../../partials/list-btn-users";
import BoxHead from "../../mixins/box-head";
import { Fragment } from "react";

type UsersFriendsPageProps = ClientViewProps & {
  users: FriendUser[];
  user: User;
};

function UsersFriendsPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, users }: UsersFriendsPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={userStyles} />} scripts={(<script src="/js/users.js" />)}>
      <div className="container my-3 users-page">
        <ListBtnUsers user={user} />
        <div className="row">
          <div className="col-md-12">
            <BoxHead title="Danh sách bạn bè" />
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
                      <a className="btn btn-primary m-1" href={`/chat/${user.inforFriend.room_chat_id}`}>Nhắn tin</a>
                    </div>
                  </div>
                  <div className="inner-status" {...{ status: user.statusOnline }}><i className="fa-solid fa-circle-dot" /></div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </ClientLayout>
  );
}

export default UsersFriendsPage;
