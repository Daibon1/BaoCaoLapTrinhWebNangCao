import Script from "../../../components/common/Script";
import accountStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import FilterStatus from "../../../components/admin/FilterStatus";
import { Fragment } from "react";
import Pagination from "../../../components/admin/Pagination";

function AccountPage({
  title,
  user,
  role,
  prefixAdmin,
  currentUrl,
  messages,
  filterStatus,
  keyword,
  accounts,
  pagination,
}) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{accountStyles}</style>}>
      {() => (
        (role.permissions.includes("accounts-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="account-page tw:p-4 tw:text-ink">
              <div className="account-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="account-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="account-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#4f46e5]">
                    <i className="fa-solid fa-users-gear" />
                  </span>
                  <h1>Quản lý tài khoản</h1>
                </div>
                {!!((role.permissions.includes("accounts-create"))) && (
                  <a className="btn btn-primary account-page__create" href={`/${prefixAdmin}/account/create`}>
                    <i className="fa-solid fa-user-plus" />
                    <span>Tạo tài khoản</span>
                  </a>
                )}
              </div>
              <div className="account-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:p-3 tw:mb-3 tw:rounded-[8px]">
                <div className="account-toolbar__status">
                  <FilterStatus filterStatus={filterStatus} currentUrl={currentUrl} />
                </div>
                {(() => {
                  const activeStatus = filterStatus.find(item => item.class);
                  return (<form className="account-toolbar__search tw:flex tw:flex-wrap tw:items-center tw:justify-end tw:gap-2 tw:flex-1 tw:min-w-0" id="form-search" method="GET">
                    {!!(activeStatus && activeStatus.status) && (
                      <input type="hidden" name="status" defaultValue={activeStatus.status} />
                    )}
                    <div className="account-search tw:relative tw:flex-1 tw:max-w-120">
                      <i className="fa-solid fa-magnifying-glass" />
                      <input className="form-control" type="text" name="keyword" placeholder="Tìm theo tên, email, số điện thoại..." defaultValue={keyword} />
                    </div>
                    <button className="btn btn-primary" type="submit">
                      <i className="fa-solid fa-filter" />
                      <span>Lọc</span>
                    </button>
                    <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/account`}>
                      <i className="fa-solid fa-rotate-left" />
                      <span>Xóa lọc</span>
                    </a>
                  </form>);
                })()}
              </div>
              <div className="account-table-shell tw:overflow-hidden tw:rounded-[8px]">
                <div className="account-table-shell__top tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:py-4 tw:px-4.5">
                  <h2>Danh sách tài khoản</h2>
                  <div className="account-table-shell__meta tw:inline-flex tw:items-center tw:gap-2 tw:text-secondary tw:rounded-[8px] tw:py-[7px] tw:px-2.5 tw:text-[13px] tw:whitespace-nowrap">
                    <i className="fa-solid fa-address-book" />
                    <span>{accounts.length} tài khoản</span>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="account-table table align-middle mb-0" checkbox-multi="">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Tài khoản</th>
                        <th>Email</th>
                        <th>Phân quyền</th>
                        <th>Số điện thoại</th>
                        <th>Khóa</th>
                        <th className="text-end">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accounts.length > 0 ? (
                        accounts.map((item, index) => (
                          <Fragment key={index}>
                            <tr>
                              <td className="account-table__index tw:w-14.5 tw:text-muted tw:font-semibold">{(pagination.page-1)*pagination.limitItem+index+1}</td>
                              <td>
                                <div className="account-user tw:flex tw:items-center tw:gap-2.5 tw:min-w-40">
                                  <div className="account-avatar tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:overflow-hidden">
                                    {item.avatar ? (
                                      <img src={item.avatar || undefined} alt={item.fullName} />
                                    ) : (
                                      <img src="/images/avatar.png" alt="No Image" />
                                    )}
                                  </div>
                                  <div className="account-user__info tw:flex tw:flex-col tw:gap-[3px] tw:min-w-0">
                                    <strong>{item.fullName || "Chưa cập nhật"}</strong>
                                    <span>ID: {item.id}</span>
                                  </div>
                                </div>
                              </td>
                              <td>
                                <div className="account-email">{item.email || "Chưa cập nhật"}</div>
                              </td>
                              <td>
                                {item.role ? (
                                  <span className="account-role">{item.role.title}</span>
                                ) : (
                                  <span className="account-role account-role--empty">Chưa phân quyền</span>
                                )}
                              </td>
                              <td>{item.phone || "Chưa cập nhật"}</td>
                              <td>
                                {(item.status=="active") ? (
                                  <button className="account-status account-status--active border-0" data-id={item.id} type="button" change-status="" data-status={item.status}>
                                    <i className="fa-solid fa-lock-open" />
                                    <span>Không khóa</span>
                                  </button>
                                ) : (
                                  <button className="account-status account-status--inactive border-0" type="button" change-status="" data-id={item.id} data-status={item.status}>
                                    <i className="fa-solid fa-lock" />
                                    <span>Đã khóa</span>
                                  </button>
                                )}
                              </td>
                              <td>
                                <div className="account-actions tw:flex tw:justify-end tw:gap-1.5 tw:whitespace-nowrap">
                                  {!!((role.permissions.includes("accounts-edit"))) && (
                                    <a className="btn btn-outline-primary btn-sm" href={`/${prefixAdmin}/account/edit/${item.id}`} title="Sửa">
                                      <i className="fa-solid fa-pen" />
                                      <span>Sửa</span>
                                    </a>
                                  )}
                                  {!!((role.permissions.includes("accounts-delete"))) && (
                                    <button className="btn btn-outline-danger btn-sm" type="button" button-delete="" data-id={item.id} title="Xóa">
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
                          <td colSpan={7}>
                            <div className="account-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-52.5 tw:text-center tw:text-muted">
                              <i className="fa-solid fa-user-slash" />
                              <h3>Không tìm thấy tài khoản phù hợp</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="account-pagination tw:flex tw:justify-end">
                  <Pagination pagination={pagination} currentUrl={currentUrl} />
                </div>
              </div>
              <form action="" method="POST" name="form-change-status" id="form-change-status" {...{ path: `/api/${prefixAdmin}/account/change-status` }} />
              <form action="" method="POST" name="form-delete-item" id="form-delete-item" {...{ path: `/api/${prefixAdmin}/account/delete` }} />
            </div>
            <Script src="/admin/js/account.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default AccountPage;
