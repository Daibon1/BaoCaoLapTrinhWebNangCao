import roomStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import BoxHead from "../../../components/client/BoxHead";
import { Fragment } from "react";

function RoomsChatPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, rooms }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{roomStyles}</style>}>
      <div className="room-chat-page tw:my-0 tw:mx-auto">
        <div className="rooms-chat-header tw:flex tw:items-end tw:justify-between tw:gap-4.5 tw:mb-5">
          <div className="rooms-chat-title">
            <BoxHead title="Danh sách phòng chat" />
            <p>Theo dõi các cuộc trò chuyện nhóm và tiếp tục trao đổi với bạn bè của bạn.</p>
          </div>
          <a className="rooms-create-btn tw:inline-flex tw:items-center tw:justify-center tw:gap-2 tw:min-h-10.5 tw:py-0 tw:px-4 tw:rounded-[8px] tw:text-white tw:text-[14px] tw:font-bold tw:leading-[1.35] tw:no-underline tw:whitespace-nowrap" href="/rooms-chat/create">
            <i className="fa-solid fa-plus" />
            <span>Tạo phòng</span>
          </a>
        </div>
        {rooms && rooms.length ? (
          <div className="rooms-chat-grid tw:grid tw:gap-4">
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
                        <span className="status-dot tw:w-2 tw:h-2" />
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
          <div className="rooms-empty tw:flex tw:items-center tw:flex-col tw:justify-center tw:min-h-90 tw:py-9 tw:px-5 tw:rounded-[8px] tw:text-center">
            <div className="rooms-empty-icon tw:inline-flex tw:items-center tw:justify-center tw:w-17.5 tw:h-17.5 tw:text-brand tw:text-[30px]">
              <i className="fa-regular fa-comments" />
            </div>
            <h2>Chưa có phòng chat</h2>
            <p>Tạo phòng mới để bắt đầu trò chuyện cùng bạn bè.</p>
            <a className="rooms-create-btn tw:inline-flex tw:items-center tw:justify-center tw:gap-2 tw:min-h-10.5 tw:py-0 tw:px-4 tw:rounded-[8px] tw:text-white tw:text-[14px] tw:font-bold tw:leading-[1.35] tw:no-underline tw:whitespace-nowrap" href="/rooms-chat/create">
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
