import { authActions } from "../../../services/authService";
import profileStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function UserInfoPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <AlertSuccess time={2000} messages={messages} />
        <AlertError time={2000} messages={messages} />
        <style>{profileStyles}</style>
        <div className="profile-container tw:flex tw:justify-center tw:mt-10">
          <div className="profile-card">
            <div className="profile-header">
              {user.avatar ? (
                <img className="profile-avatar tw:w-27.5 tw:h-27.5 tw:object-cover tw:mb-[15px]" src={user.avatar || undefined} alt="Avatar" />
              ) : (
                <img className="profile-avatar tw:w-27.5 tw:h-27.5 tw:object-cover tw:mb-[15px]" src="/images/avatar.png" />
              )}
              <h2 className="profile-name tw:text-[22px] tw:font-semibold">{user.fullName}</h2>
              <p className="profile-email tw:text-[#777] tw:text-[14px]">{user.email}</p>
            </div>
            <div className="profile-info tw:text-left tw:mt-5">
              <div className="info-item tw:flex tw:justify-between tw:py-2.5 tw:px-0">
                <span className="label">Số điện thoại:</span>
                <span className="value">{user.phone || "Chưa cập nhật"}</span>
              </div>
              <div className="info-item tw:flex tw:justify-between tw:py-2.5 tw:px-0">
                <span className="label">Trạng thái:</span>
                <span className="value status">{user.status}</span>
              </div>
              {!!(user.cvFile) && (
                <div className="info-item tw:flex tw:justify-between tw:py-2.5 tw:px-0">
                  <span className="label">CV:</span>
                  <a className="cv-link tw:text-[#2196F3] tw:no-underline" href={user.cvFile} target="_blank">Xem CV</a>
                </div>
              )}
            </div>
            <div className="profile-actions tw:mt-[25px]">
              <a className="btn-edit" href="/user/info/edit">Chỉnh sửa hồ sơ</a>
              <a className="btn-logout" href={authActions.logout}>Đăng xuất</a>
            </div>
          </div>
        </div>
      </>
    </ClientLayout>
  );
}

export default UserInfoPage;
