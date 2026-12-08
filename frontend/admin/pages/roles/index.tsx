import StyleSheet from "../../../styles/StyleSheet";
import roleStyles from "./styles";
import type { AdminViewProps, FlashMessages, Role } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import { Fragment } from "react";

type RolesPageProps = AdminViewProps & {
  messages?: FlashMessages;
  records: Role[];
};

function RolesPage({ title, user, role, prefixAdmin, currentUrl, messages, records }: RolesPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={roleStyles} />}>
      {() => (
        (role.permissions.includes("roles-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="roles-page">
              <div className="roles-page__header">
                <div className="roles-page__title">
                  <span className="roles-page__icon">
                    <i className="fa-solid fa-user-shield" />
                  </span>
                  <div>
                    <h1>Nhóm quyền</h1>
                    <p>Quản lý vai trò và phạm vi truy cập trong hệ thống.</p>
                  </div>
                </div>
                {!!((role.permissions.includes("roles-create"))) && (
                  <a className="btn btn-primary roles-page__create" href={`/${prefixAdmin}/roles/create`}>
                    <i className="fa-solid fa-plus" />
                    <span>Thêm nhóm quyền</span>
                  </a>
                )}
              </div>
              <div className="roles-summary">
                <div className="roles-summary__card">
                  <div className="roles-summary__icon">
                    <i className="fa-solid fa-users-gear" />
                  </div>
                  <div className="roles-summary__content">
                    <span>Tổng nhóm quyền</span>
                    <strong>{records.length}</strong>
                  </div>
                </div>
                <div className="roles-summary__card">
                  <div className="roles-summary__icon">
                    <i className="fa-solid fa-key" />
                  </div>
                  <div className="roles-summary__content">
                    <span>Có phân quyền</span>
                    <strong>{records.filter(item => item.permissions && item.permissions.length > 0).length}</strong>
                  </div>
                </div>
                <div className="roles-summary__card">
                  <div className="roles-summary__icon">
                    <i className="fa-solid fa-layer-group" />
                  </div>
                  <div className="roles-summary__content">
                    <span>Đang hoạt động</span>
                    <strong>{records.length}</strong>
                  </div>
                </div>
              </div>
              <div className="roles-shell">
                <div className="roles-shell__top">
                  <h2>Danh sách nhóm quyền</h2>
                  <div className="roles-shell__meta">
                    <i className="fa-solid fa-address-card" />
                    <span>{records.length} nhóm quyền</span>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="roles-table table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Tên nhóm quyền</th>
                        <th>Mô tả</th>
                        <th className="text-end">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.length > 0 ? (
                        records.map((record, index) => (
                          <Fragment key={index}>
                            <tr>
                              <td className="roles-index">{index + 1}</td>
                              <td>
                                <div className="roles-name">
                                  <i className="fa-solid fa-user-shield" />
                                  <span>{record.title}</span>
                                </div>
                              </td>
                              <td>
                                <div className="roles-description">{record.description || "Chưa có mô tả"}</div>
                              </td>
                              <td>
                                <div className="roles-actions">
                                  <a className="btn btn-outline-success btn-sm" href={`/${prefixAdmin}/roles/detail/${record.id}`}>
                                    <i className="fa-solid fa-eye" />
                                    <span>Chi tiết</span>
                                  </a>
                                  {!!((role.permissions.includes("roles-edit"))) && (
                                    <a className="btn btn-outline-primary btn-sm" href={`/${prefixAdmin}/roles/edit/${record.id}`}>
                                      <i className="fa-solid fa-pen" />
                                      <span>Sửa</span>
                                    </a>
                                  )}
                                  {!!((role.permissions.includes("roles-delete"))) && (
                                    <button className="btn btn-outline-danger btn-sm button-delete" type="button" data-id={record.id}>
                                      <i className="fa-solid fa-trash" />
                                      <span>Xóa</span>
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          </Fragment>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4}>
                            <div className="roles-empty">
                              <i className="fa-solid fa-user-shield" />
                              <h3>Chưa có nhóm quyền nào</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <form {...{ actiton: "" }} method="post" id="form-delete-item" {...{ path: `/${prefixAdmin}/roles/delete` }} />
            </div>
            <script src="/admin/js/role.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default RolesPage;
