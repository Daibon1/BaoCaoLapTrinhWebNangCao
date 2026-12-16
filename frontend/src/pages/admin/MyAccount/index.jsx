import AdminLayout from "../../../layouts/AdminLayout";
import { formatDate } from "../../../utils/formatDate";

function MyAccountPage({ title, user, role, prefixAdmin, currentUrl, account }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <div className="admin-profile tw:p-7.5">
          <div className="profile-card">
            <div className="profile-header">
              <div className="avatar">
                <img src={account.avatar || "/images/avatar.png" || undefined} />
              </div>
              <div className="info">
                <h2 className="name">{account.fullName}</h2>
                <p className="role">{role.title}</p>
                <p className="email">{account.email}</p>
              </div>
              <a className="edit-btn tw:ml-auto tw:text-white tw:py-2.5 tw:px-4 tw:rounded-[8px] tw:cursor-pointer" href={`/${prefixAdmin}/my-account/edit`}>
                {" "}
                <i className="fa-solid fa-pencil" />
              </a>
            </div>
            <hr className="divider" />
            <div className="profile-body tw:grid tw:gap-5">
              <div className="info-group tw:flex tw:flex-col">
                <label>Username</label>
                <span>{account.fullName}</span>
              </div>
              <div className="info-group tw:flex tw:flex-col">
                <label>Phone</label>
                <span>{account.phone || "Chưa cập nhật"}</span>
              </div>
              <div className="info-group tw:flex tw:flex-col">
                <label>Created At</label>
                <span>{formatDate(account.createdAt)}</span>
              </div>
              <div className="info-group tw:flex tw:flex-col">
                <label>Status</label>
                {(account.status=="active") ? (
                  <span className="status">Active</span>
                ) : (
                  <span className="status">Inactive</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

export default MyAccountPage;
