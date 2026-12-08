import type { AdminViewProps, FlashMessages, Role } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";

type RolesEditPageProps = AdminViewProps & {
  messages?: FlashMessages;
  record: Role;
};

function RolesEditPage({ title, user, role, prefixAdmin, currentUrl, messages, record }: RolesEditPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        (role.permissions.includes("roles-edit")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <h2 className="mb-4">Chỉnh sửa nhóm quyền</h2>
            <form action={`/${prefixAdmin}/roles/edit/${record.id}?_method=PATCH`} method="post">
              <div className="form-group">
                <label htmlFor="title">Tên nhóm quyền</label>
                <input className="form-control" type="text" name="title" id="title" defaultValue={record.title} required />
              </div>
              <div className="form-group">
                <label htmlFor="description">Mô tả nhóm quyền</label>
                <input className="form-control" type="text" name="description" id="description" defaultValue={record.description} />
              </div>
              <div className="form-group mt-3">
                <button className="btn btn-primary" type="submit">Cập nhật</button>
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

export default RolesEditPage;
