import type { AdminViewProps, FlashMessages } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";

type RolesCreatePageProps = AdminViewProps & {
  messages?: FlashMessages;
};

function RolesCreatePage({ title, user, role, prefixAdmin, currentUrl, messages }: RolesCreatePageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        (role.permissions.includes("roles-create")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <h2 className="mb-4">Thêm nhóm quyền</h2>
            <form action={`/${prefixAdmin}/roles/create`} method="post">
              <div className="form-group">
                <label htmlFor="title">Tên nhóm quyền</label>
                <input className="form-control" type="text" name="title" id="title" required />
              </div>
              <div className="form-group">
                <label htmlFor="description">Mô tả nhóm quyền</label>
                <input className="form-control" type="text" name="description" id="description" />
              </div>
              <div className="form-group mt-3">
                <button className="btn btn-primary" type="submit">Thêm</button>
              </div>
            </form>
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default RolesCreatePage;
