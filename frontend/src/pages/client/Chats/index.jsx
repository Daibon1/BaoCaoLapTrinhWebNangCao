import Script from "../../../components/common/Script";
import chatStyles from "./styles.css?inline";
import userStyles from "../Users/styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import ListBtnUsers from "../../../features/chat/ListBtnUsers";
import { Fragment } from "react";

function ChatsPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, chats }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={(<>
      <style>{userStyles}</style>
      <style>{chatStyles}</style>
    </>)} scripts={(<>
      <Script src="https://unpkg.com/file-upload-with-preview@6.1.2/dist/index.iife.js" />
      <Script type="module" src="/js/chat.js" />
      <Script type="module" src="https://cdn.jsdelivr.net/npm/emoji-picker-element@^1/index.js" />
    </>)}>
      <>
        <ListBtnUsers user={user} />
        <div className="chat" my-id={user.id}>
          <div className="inner-body tw:flex-1 tw:min-h-0 tw:p-5 tw:overflow-y-auto">
            {chats.map((chat, index) => (
              <Fragment key={index}>
                <div className={chat.user_id==user.id?"inner-outgoing":"inner-incomeing"}>
                  {!!((chat.user_id!==user.id)) && (
                    <div className="inner-name">{chat.userInfo.fullName}</div>
                  )}
                  {!!((chat.content)) && (
                    <div className="inner-content">{chat.content}</div>
                  )}
                  {!!((chat.images.length>0)) && (
                    <div className="inner-images">
                      {chat.images.map((image, index) => (
                        <Fragment key={index}>
                          <img src={image || undefined} />
                        </Fragment>
                      ))}
                    </div>
                  )}
                </div>
              </Fragment>
            ))}
            <div className="inner-list-typing tw:flex tw:flex-col tw:p-0" />
          </div>
          <div className="inner-preview-images">
            <div className="custom-file-container" data-upload-id="upload-images" />
          </div>
          <div className="inner-foot tw:p-3.5">
            <form className="inner-form tw:flex tw:flex-wrap tw:gap-2.5 tw:items-center tw:justify-between" action="" method="POST">
              <input type="text" name="content" aria-label="Tin nhắn" placeholder="Nhập tin nhắn..." autoComplete="off" />
              <label className="btn" button-images="" htmlFor="file-upload-with-preview-upload-images"> <i className="fa-solid fa-image" style={{ fontSize: "20px" }} /></label>
              <button type="button" className="btn" button-icon="" aria-label="Biểu tượng cảm xúc"><i className="fa-solid fa-face-smile" style={{ fontSize: "20px" }} /></button>
              <button type="submit" aria-label="Gửi tin nhắn">
                <i className="fa fa-paper-plane" />
              </button>
            </form>
          </div>
        </div>
        <div className="tooltip" role="tooltip">
          <emoji-picker />
        </div>
      </>
    </ClientLayout>
  );
}

export default ChatsPage;
