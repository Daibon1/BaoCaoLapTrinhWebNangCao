import { useImagePreview } from "../../../hooks/useImagePreview";
import profileStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";

function UserEditPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs }) {
  const preview = useImagePreview(user.avatar || "/images/avatar.png");
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs}>
      <>
        <style>{profileStyles}</style>
        <div className="profile-edit-page tw:max-w-275 tw:m-auto tw:p-7.5">
          <h1 className="page-title">Chỉnh sửa hồ sơ cá nhân</h1>
          <form method="POST" action={`/api/user/info/edit?_method=PATCH`} encType="multipart/form-data">
            <div className="profile-layout">
              <div className="profile-left">
                <div className="avatar-card" id="preview-img">
                  <img className="avatar" src={preview.src} alt="Avatar" id="img-preview" />
                  <label className="change-avatar">Đổi ảnh đại diện</label>
                  <input type="file" name="avatar" accept="image/*" id="file-input" onChange={preview.onChange} />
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
                      <a className="cv-link tw:text-[#2196F3] tw:no-underline" href={user.cvFile} target="_blank">Xem CV hiện tại</a>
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
