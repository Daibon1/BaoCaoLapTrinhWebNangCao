import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function MyAccountEditPage({ title, user, role, prefixAdmin, currentUrl, messages }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <>
          <AlertSuccess time={3000} messages={messages} />
          <AlertError time={3000} messages={messages} />
          <div className="admin-profile-edit tw:p-7.5">
            <div className="edit-card tw:max-w-212.5 tw:m-auto tw:p-7.5 tw:rounded-[16px]">
              <h2 className="page-title">
                <i className="fa-solid fa-user-pen" />
                {" "}Chỉnh sửa thông tin cá nhân
              </h2>
              <form method="POST" action="/api/admin/my-account/edit?_method=PATCH" encType="multipart/form-data">
                <div className="avatar-section tw:text-center tw:mb-[25px]">
                  <div id="preview-img">
                    <input className="form-control-file" type="file" name="avatar" accept="image/*" id="file-input" />
                    <img src={user.avatar || undefined} alt="" id="img-preview" />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Username</label>
                    <input type="text" name="fullName" defaultValue={user.fullName} required />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" name="email" defaultValue={user.email} required />
                  </div>
                  <div className="form-group">
                    <label>Số điện thoại</label>
                    <input type="text" name="phone" defaultValue={user.phone} />
                  </div>
                </div>
                <div className="actions">
                  <a className="cancel-btn tw:py-2.5 tw:px-4 tw:rounded-[8px] tw:no-underline tw:text-body" href="/admin/my-account">Huỷ</a>
                  <button className="save-btn" type="submit">
                    <i className="fa-solid fa-floppy-disk" />
                    {" "}Lưu thay đổi
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}

export default MyAccountEditPage;
