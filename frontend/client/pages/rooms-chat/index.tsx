import StyleSheet from "../../../styles/StyleSheet";
import roomStyles from "./styles";
import type { ChatRoom, ClientViewProps } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import BoxHead from "../../mixins/box-head";
import { Fragment } from "react";

type RoomsChatPageProps = ClientViewProps & {
  rooms: ChatRoom[];
};

function RoomsChatPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, rooms }: RoomsChatPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={roomStyles} />}>
      <div className="room-chat-page">
        <div className="rooms-chat-header">
          <div className="rooms-chat-title">
            <BoxHead title="Danh sách phòng chat" />
            <p>Theo dõi các cuộc trò chuyện nhóm và tiếp tục trao đổi với bạn bè của bạn.</p>
          </div>
          <a className="rooms-create-btn" href="/rooms-chat/create">
            <i className="fa-solid fa-plus" />
            <span>Tạo phòng</span>
          </a>
        </div>
        {rooms && rooms.length ? (
          <div className="rooms-chat-grid">
            {rooms.map((room, index) => (
              <Fragment key={index}>
                {(() => {
                  const roomAvatar = room.avatar || "/images/avatar.png";
                  const memberCount = room.users ? room.users.length : 0;
                  return (<a className="box-room" href={`/chat/${room.id}`}>
                    <div className="inner-avatar">
                      <img src={roomAvatar || undefined} alt={room.title || "Phòng chat"} />
                    </div>
                    <div className="inner-info">
                      <div className="inner-name">{room.title || "Phòng chat"}</div>
                      <div className="inner-meta">
                        <i className="fa-solid fa-user-group" />
                        <span>{memberCount} thành viên</span>
                      </div>
                      <div className="inner-status">
                        <span className="status-dot" />
                        <span>Sẵn sàng trò chuyện</span>
                      </div>
                    </div>
                    <div className="inner-action">
                      <i className="fa-solid fa-message" />
                    </div>
                  </a>);
                })()}
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="rooms-empty">
            <div className="rooms-empty-icon">
              <i className="fa-regular fa-comments" />
            </div>
            <h2>Chưa có phòng chat</h2>
            <p>Tạo phòng mới để bắt đầu trò chuyện cùng bạn bè.</p>
            <a className="rooms-create-btn" href="/rooms-chat/create">
              <i className="fa-solid fa-plus" />
              <span>Tạo phòng chat</span>
            </a>
          </div>
        )}
      </div>
    </ClientLayout>
  );
}

export default RoomsChatPage;
