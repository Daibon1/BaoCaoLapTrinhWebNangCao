import Script from "../../../components/common/Script";
import permissionStyles from "./permissionStyles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";

function RolesPermissionsPage({ title, user, role, prefixAdmin, currentUrl, messages, records }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{permissionStyles}</style>}>
      {() => (
        (role.permissions.includes("roles-permissions")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="permissions-page tw:p-4 tw:text-ink">
              <div className="permissions-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="permissions-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="permissions-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#059669]">
                    <i className="fa-solid fa-key" />
                  </span>
                  <div>
                    <h1>Phân quyền</h1>
                    <p>Thiết lập quyền truy cập cho từng nhóm quyền trong hệ thống.</p>
                  </div>
                </div>
                {!!((records.length > 0)) && (
                  <button className="btn btn-primary permissions-page__save" type="submit" button-submit="">
                    <i className="fa-solid fa-floppy-disk" />
                    <span>Cập nhật phân quyền</span>
                  </button>
                )}
              </div>
              {(records.length > 0) ? (
                <>
                  <div className="d-none" data-records={JSON.stringify(records)} />
                  <div className="permissions-summary tw:grid tw:gap-3.5 tw:mb-3.5">
                    <div className="permissions-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                      <div className="permissions-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                        <i className="fa-solid fa-users-gear" />
                      </div>
                      <div className="permissions-summary__content tw:flex tw:flex-col tw:min-w-0">
                        <span>Nhóm quyền</span>
                        <strong>{records.length}</strong>
                      </div>
                    </div>
                    <div className="permissions-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                      <div className="permissions-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                        <i className="fa-solid fa-check-double" />
                      </div>
                      <div className="permissions-summary__content tw:flex tw:flex-col tw:min-w-0">
                        <span>Nhóm đã cấu hình</span>
                        <strong>{records.filter(item => item.permissions && item.permissions.length > 0).length}</strong>
                      </div>
                    </div>
                    <div className="permissions-summary__card tw:flex tw:items-center tw:gap-3 tw:p-4 tw:rounded-[14px]">
                      <div className="permissions-summary__icon tw:inline-flex tw:items-center tw:justify-center tw:w-10.5 tw:h-10.5 tw:rounded-[10px] tw:text-brand">
                        <i className="fa-solid fa-shield-halved" />
                      </div>
                      <div className="permissions-summary__content tw:flex tw:flex-col tw:min-w-0">
                        <span>Quyền hệ thống</span>
                        <strong>20+</strong>
                      </div>
                    </div>
                  </div>
                  <div className="permissions-shell tw:overflow-hidden tw:rounded-[14px]">
                    <div className="permissions-shell__top tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:py-4 tw:px-4.5">
                      <h2>Ma trận phân quyền</h2>
                      <div className="permissions-shell__meta tw:inline-flex tw:items-center tw:gap-2 tw:py-[7px] tw:px-2.5 tw:rounded-[8px] tw:text-secondary tw:text-[13px] tw:font-normal tw:whitespace-nowrap">
                        <i className="fa-solid fa-table-list" />
                        <span>{records.length} nhóm quyền</span>
                      </div>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-hover permissions-table mb-0" table-permissions="">
                        <thead>
                          <tr>
                            <th>Tính năng</th>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <th className="text-center">{record.title}</th>
                              </Fragment>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="d-none" data-name="id">
                            <td />
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="text" name="id" defaultValue={record.id} />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr className="permissions-group-row">
                            <td colSpan={records.length + 1}>
                              <b>Danh mục việc làm</b>
                            </td>
                          </tr>
                          <tr data-name="jobs-category-view">
                            <td>Xem</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-category-view" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="jobs-category-create">
                            <td>Thêm mới</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-category-create" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="jobs-category-edit">
                            <td>Chỉnh sửa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-category-edit" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="jobs-category-delete">
                            <td>Xóa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-category-delete" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr className="permissions-group-row">
                            <td colSpan={records.length + 1}>
                              <b>Việc làm</b>
                            </td>
                          </tr>
                          <tr data-name="jobs-view">
                            <td>Xem</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-view" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="jobs-create">
                            <td>Thêm mới</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-create" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="jobs-edit">
                            <td>Chỉnh sửa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-edit" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="jobs-delete">
                            <td>Xóa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="jobs-delete" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr className="permissions-group-row">
                            <td colSpan={records.length + 1}>
                              <b>Nhóm quyền</b>
                            </td>
                          </tr>
                          <tr data-name="roles-view">
                            <td>Xem</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="roles-view" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="roles-create">
                            <td>Thêm mới</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="roles-create" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="roles-edit">
                            <td>Chỉnh sửa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="roles-edit" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="roles-delete">
                            <td>Xóa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="roles-delete" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="roles-permissions">
                            <td>Phân quyền</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="roles-permissions" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr className="permissions-group-row">
                            <td colSpan={records.length + 1}>
                              <b>Tài khoản</b>
                            </td>
                          </tr>
                          <tr data-name="accounts-view">
                            <td>Xem</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="accounts-view" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="accounts-create">
                            <td>Thêm mới</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="accounts-create" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="accounts-edit">
                            <td>Chỉnh sửa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="accounts-edit" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="accounts-delete">
                            <td>Xóa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="accounts-delete" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr className="permissions-group-row">
                            <td colSpan={records.length + 1}>
                              <b>User client</b>
                            </td>
                          </tr>
                          <tr data-name="client-users-view">
                            <td>Xem</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="client-users-view" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="client-users-edit">
                            <td>Chỉnh sửa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="client-users-edit" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="client-users-delete">
                            <td>Xóa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="client-users-delete" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr className="permissions-group-row">
                            <td colSpan={records.length + 1}>
                              <b>Duyệt ứng tuyển</b>
                            </td>
                          </tr>
                          <tr data-name="user-approval-view">
                            <td>Xem</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="user-approval-view" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="user-approval-edit">
                            <td>Chỉnh sửa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="user-approval-edit" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                          <tr data-name="user-approval-delete">
                            <td>Xóa</td>
                            {records.map((record, index) => (
                              <Fragment key={index}>
                                <td className="text-center">
                                  <input type="checkbox" name="user-approval-delete" defaultValue="true" />
                                </td>
                              </Fragment>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <form className="d-none" id="form-change-permissions" method="POST" action={`/api/${prefixAdmin}/roles/permissions?_method=PATCH`}>
                    <div className="form-group">
                      <input className="form-control" type="text" name="permissions" />
                    </div>
                  </form>
                  <Script src="/admin/js/role.js" />
                </>
              ) : (
                <div className="permissions-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-52.5 tw:text-muted tw:text-center">
                  <i className="fa-solid fa-key" />
                  <h3>Chưa có nhóm quyền để phân quyền</h3>
                </div>
              )}
            </div>
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default RolesPermissionsPage;
