import Script from "../../../components/common/Script";
import roleStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";

function RolesPage({ title, user, role, prefixAdmin, currentUrl, messages, records }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{roleStyles}</style>}>
      {() => (
        (role.permissions.includes("roles-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="roles-page tw:p-4 tw:text-ink">
              <div className="roles-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="roles-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="roles-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#059669]">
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
              <div className="roles-summary tw:grid tw:gap-3.5 tw:mb-3.5">
                <div className="roles-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                  <div className="roles-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                    <i className="fa-solid fa-users-gear" />
                  </div>
                  <div className="roles-summary__content tw:flex tw:flex-col tw:min-w-0">
                    <span>Tổng nhóm quyền</span>
                    <strong>{records.length}</strong>
                  </div>
                </div>
                <div className="roles-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                  <div className="roles-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                    <i className="fa-solid fa-key" />
                  </div>
                  <div className="roles-summary__content tw:flex tw:flex-col tw:min-w-0">
                    <span>Có phân quyền</span>
                    <strong>{records.filter(item => item.permissions && item.permissions.length > 0).length}</strong>
                  </div>
                </div>
                <div className="roles-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                  <div className="roles-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                    <i className="fa-solid fa-layer-group" />
                  </div>
                  <div className="roles-summary__content tw:flex tw:flex-col tw:min-w-0">
                    <span>Đang hoạt động</span>
                    <strong>{records.length}</strong>
                  </div>
                </div>
              </div>
              <div className="roles-shell tw:overflow-hidden tw:rounded-[14px]">
                <div className="roles-shell__top tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:py-4 tw:px-4.5">
                  <h2>Danh sách nhóm quyền</h2>
                  <div className="roles-shell__meta tw:inline-flex tw:items-center tw:gap-2 tw:py-[7px] tw:px-2.5 tw:rounded-[8px] tw:text-secondary tw:text-[13px] tw:whitespace-nowrap">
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
                              <td className="roles-index tw:text-muted tw:font-bold">{index + 1}</td>
                              <td>
                                <div className="roles-name tw:inline-flex tw:items-center tw:gap-[9px] tw:min-w-0 tw:text-ink tw:text-[14px] tw:font-bold">
                                  <i className="fa-solid fa-user-shield" />
                                  <span>{record.title}</span>
                                </div>
                              </td>
                              <td>
                                <div className="roles-description tw:max-w-full tw:overflow-hidden tw:text-secondary tw:text-[13px] tw:text-ellipsis tw:whitespace-nowrap">{record.description || "Chưa có mô tả"}</div>
                              </td>
                              <td>
                                <div className="roles-actions tw:flex tw:justify-end tw:gap-1.5 tw:whitespace-nowrap">
                                  <a className="btn btn-sm detail-action" href={`/${prefixAdmin}/roles/detail/${record.id}`}>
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
                            <div className="roles-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-52.5 tw:text-muted tw:text-center">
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
              <form {...{ actiton: "" }} method="post" id="form-delete-item" {...{ path: `/api/${prefixAdmin}/roles/delete` }} />
            </div>
            <Script src="/admin/js/role.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default RolesPage;
