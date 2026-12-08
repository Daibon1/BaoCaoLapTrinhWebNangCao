import StyleSheet from "../../../styles/StyleSheet";
import profileStyles from "./styles";
import type { ClientViewProps, FlashMessages, User } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";

type UserInfoPageProps = ClientViewProps & {
  messages?: FlashMessages;
  user: User;
};

function UserInfoPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }: UserInfoPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <StyleSheet styles={profileStyles} />
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-header">
              {user.avatar ? (
                <img className="profile-avatar" src={user.avatar || undefined} alt="Avatar" />
              ) : (
                <img className="profile-avatar" src="/images/default-avatar.png" />
              )}
              <h2 className="profile-name">{user.fullName}</h2>
              <p className="profile-email">{user.email}</p>
            </div>
            <div className="profile-info">
              <div className="info-item">
                <span className="label">Số điện thoại:</span>
                <span className="value">{user.phone || "Chưa cập nhật"}</span>
              </div>
              <div className="info-item">
                <span className="label">Trạng thái:</span>
                <span className="value status">{user.status}</span>
              </div>
              {!!(user.cvFile) && (
                <div className="info-item">
                  <span className="label">CV:</span>
                  <a className="cv-link" href={user.cvFile} target="_blank">Xem CV</a>
                </div>
              )}
            </div>
            <div className="profile-actions">
              <a className="btn-edit" href="/user/info/edit">Chỉnh sửa hồ sơ</a>
              <a className="btn-logout" href="/user/logout">Đăng xuất</a>
            </div>
          </div>
        </div>
      </>
    </ClientLayout>
  );
}

export default UserInfoPage;
