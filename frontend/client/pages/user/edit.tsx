import StyleSheet from "../../../styles/StyleSheet";
import profileStyles from "./styles";
import type { ClientViewProps, User } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";

type UserEditPageProps = ClientViewProps & {
  user: User;
};

function UserEditPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs }: UserEditPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <StyleSheet styles={profileStyles} />
        <div className="profile-edit-page">
          <h1 className="page-title">Chỉnh sửa hồ sơ cá nhân</h1>
          <form method="POST" action={`/user/info/edit?_method=PATCH`} encType="multipart/form-data">
            <div className="profile-layout">
              <div className="profile-left">
                <div className="avatar-card" id="preview-img">
                  {user.avatar ? (
                    <img className="avatar" src={user.avatar || undefined} alt="Avatar" id="img-preview" />
                  ) : (
                    <img className="avatar" src="/images/avatar-default.png" id="img-preview" />
                  )}
                  <label className="change-avatar">Đổi ảnh đại diện</label>
                  <input type="file" name="avatar" accept="image/*" id="file-input" />
                </div>
              </div>
              <div className="profile-right">
                <div className="form-box">
                  <div className="form-group">
                    <label>Họ và tên</label>
                    <input type="text" name="fullName" defaultValue={user.fullName} required />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" defaultValue={user.email} disabled />
                  </div>
                  <div className="form-group">
                    <label>Số điện thoại</label>
                    <input type="text" name="phone" defaultValue={user.phone} />
                  </div>
                  <div className="form-group">
                    <label>CV cá nhân</label>
                    <input type="file" name="cvFile" />
                    {!!(user.cvFile) && (
                      <a className="cv-link" href={user.cvFile} target="_blank">Xem CV hiện tại</a>
                    )}
                  </div>
                </div>
                <div className="form-action">
                  <button className="btn-save" type="submit">Lưu thông tin</button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </>
    </ClientLayout>
  );
}

export default UserEditPage;
