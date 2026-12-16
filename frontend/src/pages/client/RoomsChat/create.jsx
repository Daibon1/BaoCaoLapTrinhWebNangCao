import roomStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import BoxHead from "../../../components/client/BoxHead";
import { Fragment } from "react";

function RoomsChatCreatePage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, friendList }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{roomStyles}</style>}>
      <div className="room-chat-page tw:my-0 tw:mx-auto">
        <div className="room-chat-create tw:max-w-215">
          <div className="create-header">
            <BoxHead title="Tạo phòng chat" />
            <a className="btn btn-outline-secondary btn-sm" href="/rooms-chat">
              <i className="fa-solid fa-arrow-left" />
              <span>Quay lại</span>
            </a>
          </div>
          <form className="create-room-form tw:rounded-[8px] tw:p-6" action="/api/rooms-chat/create" method="POST">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Tên phòng chat</label>
              <input className="form-control" id="title" type="text" name="title" placeholder="Ví dụ: Nhóm trao đổi việc làm" required />
            </div>
            <div className="form-group">
              <div className="friends-heading tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mb-3">
                <label className="form-label">Chọn bạn bè</label>
                <span className="friends-count tw:text-[#6b7280] tw:text-[13px] tw:font-medium">{friendList.length} bạn bè demo</span>
              </div>
              <div className="friends-list tw:grid tw:gap-3">
                {friendList.map((friend, index) => (
                  <Fragment key={index}>
                    <label className="friend-option tw:cursor-pointer tw:m-0" htmlFor={`user-${friend.user_id}`}>
                      <input type="checkbox" name="userId" defaultValue={`${friend.user_id}`} id={`user-${friend.user_id}`} />
                      <span className="friend-card tw:flex tw:items-center tw:gap-3 tw:min-h-19.5 tw:rounded-[8px] tw:p-3">
                        <span className="friend-avatar tw:relative tw:w-12 tw:h-12 tw:overflow-hidden">
                          <img src="/images/avatar.png" alt="Nguyễn Minh Anh" />
                        </span>
                        <span className="friend-info tw:flex tw:flex-1 tw:min-w-0 tw:flex-col">
                          <span className="friend-name tw:text-[#111827] tw:text-[14px] tw:font-semibold tw:leading-[1.35] tw:overflow-hidden tw:text-ellipsis tw:whitespace-nowrap">{friend.infoFriend.fullName}</span>
                          <span className="friend-status tw:text-[#6b7280] tw:text-[12px] tw:leading-[1.5]">{friend.infoFriend.statusOnline}</span>
                        </span>
                        <span className="friend-check tw:flex tw:items-center tw:justify-center tw:w-6 tw:h-6 tw:text-[12px]">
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
