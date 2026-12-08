import type { AdminViewProps, FlashMessages, Role } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import { Fragment } from "react";

type RolesDetailPageProps = AdminViewProps & {
  messages?: FlashMessages;
  record: Role;
};

function RolesDetailPage({ title, user, role, prefixAdmin, currentUrl, messages, record }: RolesDetailPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        (role.permissions.includes("roles-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            {(() => {
              const permissionGroups = [
                {
                  label: "Danh mục việc làm",
                  items: [
                    { key: "jobs-category-view", label: "Xem" },
                    { key: "jobs-category-create", label: "Thêm mới" },
                    { key: "jobs-category-edit", label: "Chỉnh sửa" },
                    { key: "jobs-category-delete", label: "Xóa" }
                  ]
                },
                {
                  label: "Việc làm",
                  items: [
                    { key: "jobs-view", label: "Xem" },
                    { key: "jobs-create", label: "Thêm mới" },
                    { key: "jobs-edit", label: "Chỉnh sửa" },
                    { key: "jobs-delete", label: "Xóa" }
                  ]
                },
                {
                  label: "Nhóm quyền",
                  items: [
                    { key: "roles-view", label: "Xem" },
                    { key: "roles-create", label: "Thêm mới" },
                    { key: "roles-edit", label: "Chỉnh sửa" },
                    { key: "roles-delete", label: "Xóa" },
                    { key: "roles-permissions", label: "Phân quyền" }
                  ]
                },
                {
                  label: "Accounts",
                  items: [
                    { key: "accounts-view", label: "Xem" },
                    { key: "accounts-create", label: "Thêm mới" },
                    { key: "accounts-edit", label: "Chỉnh sửa" },
                    { key: "accounts-delete", label: "Xóa" }
                  ]
                },
                {
                  label: "User client",
                  items: [
                    { key: "client-users-view", label: "Xem" },
                    { key: "client-users-edit", label: "Chỉnh sửa" },
                    { key: "client-users-delete", label: "Xóa" }
                  ]
                },
                {
                  label: "Duyệt ứng tuyển",
                  items: [
                    { key: "user-approval-view", label: "Xem" },
                    { key: "user-approval-edit", label: "Chỉnh sửa" },
                    { key: "user-approval-delete", label: "Xóa" }
                  ]
                }
              ];
              const knownPermissions = permissionGroups.flatMap(group => group.items.map(item => item.key));
              const otherPermissions = (record.permissions || []).filter(permission => !knownPermissions.includes(permission));
              return (<main className="main">
                <header className="admin-header d-flex justify-content-between align-items-center mb-3">
                  <h4 className="mb-0">Chi tiết nhóm quyền</h4>
                  <a className="btn btn-outline-secondary btn-sm" href={`/${prefixAdmin}/roles`}>
                    <i className="fa-solid fa-arrow-left me-1" />
                    Quay lại
                  </a>
                </header>
                <div className="card mb-4">
                  <div className="card-header">
                    <h3 className="card-title mb-0">Thông tin nhóm quyền</h3>
                  </div>
                  <div className="card-body">
                    <div className="row mb-3">
                      <div className="col-md-3">
                        <strong>Tên nhóm quyền</strong>
                      </div>
                      <div className="col-md-9">{record.title || "Chưa cập nhật"}</div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-md-3">
                        <strong>Mô tả</strong>
                      </div>
                      <div className="col-md-9">{record.description || "Chưa cập nhật"}</div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-md-3">
                        <strong>Ngày tạo</strong>
                      </div>
                      <div className="col-md-9">{record.createdAt ? record.createdAt.toLocaleString("vi-VN") : "Chưa cập nhật"}</div>
                    </div>
                    <div className="row mb-3">
                      <div className="col-md-3">
                        <strong>Cập nhật gần nhất</strong>
                      </div>
                      <div className="col-md-9">{record.updatedAt ? record.updatedAt.toLocaleString("vi-VN") : "Chưa cập nhật"}</div>
                    </div>
                  </div>
                </div>
                <div className="card mb-4">
                  <div className="card-header">
                    <h3 className="card-title mb-0">Quyền được cấp</h3>
                  </div>
                  <div className="card-body">
                    {(record.permissions && record.permissions.length > 0) ? (
                      <div className="table-responsive">
                        <table className="table table-hover align-middle">
                          <thead>
                            <tr>
                              <th>Nhóm chức năng</th>
                              <th>Quyền</th>
                              <th>Mã quyền</th>
                            </tr>
                          </thead>
                          <tbody>
                            {permissionGroups.map((group, index) => (
                              <Fragment key={index}>
                                {(() => {
                                  const activeItems = group.items.filter(item => record.permissions.includes(item.key));
                                  return (Boolean((activeItems.length > 0)) && (
                                    <>
                                      <tr className="table-light">
                                        <td colSpan={3}>
                                          <strong>{group.label}</strong>
                                        </td>
                                      </tr>
                                      {activeItems.map((item, index) => (
                                        <Fragment key={index}>
                                          <tr>
                                            <td>{group.label}</td>
                                            <td>{item.label}</td>
                                            <td>
                                              <code>{item.key}</code>
                                            </td>
                                          </tr>
                                        </Fragment>
                                      ))}
                                    </>
                                  ));
                                })()}
                              </Fragment>
                            ))}
                            {!!((otherPermissions.length > 0)) && (
                              <>
                                <tr className="table-light">
                                  <td colSpan={3}>
                                    <strong>Khác</strong>
                                  </td>
                                </tr>
                                {otherPermissions.map((permission, index) => (
                                  <Fragment key={index}>
                                    <tr>
                                      <td>Khác</td>
                                      <td>Chưa phân loại</td>
                                      <td>
                                        <code>{permission}</code>
                                      </td>
                                    </tr>
                                  </Fragment>
                                ))}
                              </>
                            )}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="alert alert-warning mb-0">Nhóm quyền này chưa được cấp quyền nào.</div>
                    )}
                  </div>
                </div>
                <div className="d-flex gap-2">
                  {!!((role.permissions.includes("roles-edit"))) && (
                    <a className="btn btn-primary btn-sm" href={`/${prefixAdmin}/roles/edit/${record.id}`}>Chỉnh sửa</a>
                  )}
                  {!!((role.permissions.includes("roles-permissions"))) && (
                    <a className="btn btn-outline-primary btn-sm" href={`/${prefixAdmin}/roles/permissions`}>Phân quyền</a>
                  )}
                  <a className="btn btn-outline-secondary btn-sm" href={`/${prefixAdmin}/roles`}>Quay lại danh sách</a>
                </div>
              </main>);
            })()}
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default RolesDetailPage;
