import StyleSheet from "../../../styles/StyleSheet";
import roomStyles from "./styles";
import type { ChatFriend, ClientViewProps } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import BoxHead from "../../mixins/box-head";
import { Fragment } from "react";

type RoomsChatCreatePageProps = ClientViewProps & {
  friendList: ChatFriend[];
};

function RoomsChatCreatePage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, friendList }: RoomsChatCreatePageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={roomStyles} />}>
      <div className="room-chat-page">
        <div className="room-chat-create">
          <div className="create-header">
            <BoxHead title="Tạo phòng chat" />
            <a className="btn btn-outline-secondary btn-sm" href="/rooms-chat">
              <i className="fa-solid fa-arrow-left" />
              <span>Quay lại</span>
            </a>
          </div>
          <form className="create-room-form" action="/rooms-chat/create" method="POST">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Tên phòng chat</label>
              <input className="form-control" id="title" type="text" name="title" placeholder="Ví dụ: Nhóm trao đổi việc làm" required />
            </div>
            <div className="form-group">
              <div className="friends-heading">
                <label className="form-label">Chọn bạn bè</label>
                <span className="friends-count">{friendList.length} bạn bè demo</span>
              </div>
              <div className="friends-list">
                {friendList.map((friend, index) => (
                  <Fragment key={index}>
                    <label className="friend-option" htmlFor={`user-${friend.user_id}`}>
                      <input type="checkbox" name="userId" defaultValue={`${friend.user_id}`} id={`user-${friend.user_id}`} />
                      <span className="friend-card">
                        <span className="friend-avatar">
                          <img src="/images/avatar.png" alt="Nguyễn Minh Anh" />
                        </span>
                        <span className="friend-info">
                          <span className="friend-name">{friend.infoFriend.fullName}</span>
                          <span className="friend-status">{friend.infoFriend.statusOnline}</span>
                        </span>
                        <span className="friend-check">
                          <i className="fa-solid fa-check" />
                        </span>
                      </span>
                    </label>
                  </Fragment>
                ))}
              </div>
            </div>
            <div className="form-actions">
              <a className="btn btn-light" href="/rooms-chat">Hủy</a>
              <button className="btn btn-success" type="submit">
                <i className="fa-solid fa-plus" />
                <span>Tạo phòng</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </ClientLayout>
  );
}

export default RoomsChatCreatePage;
