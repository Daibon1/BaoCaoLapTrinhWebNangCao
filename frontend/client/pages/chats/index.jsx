const ClientLayout = require("../../layouts/ClientLayout.jsx");
const ListBtnUsers = require("../../partials/list-btn-users.jsx");
const { Fragment } = require("react");

function ChatsPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, chats }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={(<>
      <link rel="stylesheet" href="/css/users.css" />
      <link rel="stylesheet" href="/css/chat.css" />
    </>)} scripts={(<>
      <script type="module" src="/js/chat.js" />
      <script type="module" src="https://cdn.jsdelivr.net/npm/emoji-picker-element@^1/index.js" />
      <script src="https://unpkg.com/file-upload-with-preview@6.1.2/dist/index.iife.js" />
    </>)}>
      <>
        <ListBtnUsers user={user} />
        <div className="chat" my-id={user.id}>
          <div className="inner-body">
            {chats.map((chat, index) => (
              <Fragment key={index}>
                <div className={chat.user_id==user.id?"inner-outgoing":"inner-incomeing"}>
                  {Boolean((chat.user_id!==user.id)) && (
                    <div className="inner-name">{chat.userInfo.fullName}</div>
                  )}
                  {Boolean((chat.content)) && (
                    <div className="inner-content">{chat.content}</div>
                  )}
                  {Boolean((chat.images.length>0)) && (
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
            <div className="inner-list-typing" />
          </div>
          <div className="inner-preview-images">
            <div className="custom-file-container" data-upload-id="upload-images" />
          </div>
          <div className="inner-foot">
            <form className="inner-form" action="" method="POST">
              <input type="text" name="content" placeholder="Nhập tin nhắn..." autoComplete="off" />
              <label className="btn" button-images="" htmlFor="file-upload-with-preview-upload-images"> <i className="fa-solid fa-image" style={{ fontSize: "20px" }} /></label>
              <span className="btn" button-icon=""><i className="fa-solid fa-face-smile" style={{ fontSize: "20px" }} /></span>
              <button type="submit">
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

module.exports = ChatsPage;
