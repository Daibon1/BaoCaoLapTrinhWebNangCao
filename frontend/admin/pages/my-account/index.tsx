import type { Account, AdminViewProps } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { MomentDate } from "../../../client/mixins/moment";

type MyAccountPageProps = AdminViewProps & {
  account: Account;
};

function MyAccountPage({ title, user, role, prefixAdmin, currentUrl, account }: MyAccountPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <div className="admin-profile">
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
              <a className="edit-btn" href={`/${prefixAdmin}/my-account/edit`}>
                {" "}
                <i className="fa-solid fa-pencil" />
              </a>
            </div>
            <hr className="divider" />
            <div className="profile-body">
              <div className="info-group">
                <label>Username</label>
                <span>{account.fullName}</span>
              </div>
              <div className="info-group">
                <label>Phone</label>
                <span>{account.phone || "Chưa cập nhật"}</span>
              </div>
              <div className="info-group">
                <label>Created At</label>
                <MomentDate time={account.createdAt} />
              </div>
              <div className="info-group">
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
