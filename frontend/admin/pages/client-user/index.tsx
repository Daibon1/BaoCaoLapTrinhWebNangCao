import StyleSheet from "../../../styles/StyleSheet";
import accountStyles from "../account/styles";
import type { AdminViewProps, FlashMessages, PaginationState, StatusFilter, User } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import FilterStatus from "../../mixins/filter-status";
import { Fragment } from "react";
import Pagination from "../../mixins/pagination";

type ClientUserPageProps = AdminViewProps & {
  messages?: FlashMessages;
  filterStatus: StatusFilter[];
  keyword?: string;
  users: User[];
  pagination: PaginationState;
};

function ClientUserPage({ title, user, role, prefixAdmin, currentUrl, messages, filterStatus, keyword, users, pagination }: ClientUserPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={accountStyles} />}>
      {() => {
        const canViewClientUsers = role.permissions.includes("client-users-view");
        const canEditClientUsers = role.permissions.includes("client-users-edit");
        const canDeleteClientUsers = role.permissions.includes("client-users-delete");

        return (
          (canViewClientUsers) ? (
            <>
              <AlertSuccess time={2000} messages={messages} />
              <AlertError time={2000} messages={messages} />
              <div className="account-page">
                <div className="account-page__header">
                  <div className="account-page__title">
                    <span className="account-page__icon">
                      <i className="fa-solid fa-users" />
                    </span>
                    <h1>Quản lý user client</h1>
                  </div>
                </div>
                <div className="account-toolbar">
                  <div className="account-toolbar__status">
                    <FilterStatus filterStatus={filterStatus} currentUrl={currentUrl} />
                  </div>
                  {(() => {
                    const activeStatus = filterStatus.find(item => item.class);
                    return (<form className="account-toolbar__search" id="form-search" method="GET">
                      {!!(activeStatus && activeStatus.status) && (
                        <input type="hidden" name="status" defaultValue={activeStatus.status} />
                      )}
                      <div className="account-search">
                        <i className="fa-solid fa-magnifying-glass" />
                        <input className="form-control" type="text" name="keyword" placeholder="Tìm theo tên, email, số điện thoại..." defaultValue={keyword} />
                      </div>
                      <button className="btn btn-primary" type="submit">
                        <i className="fa-solid fa-filter" />
                        <span>Lọc</span>
                      </button>
                      <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/client-user`}>
                        <i className="fa-solid fa-rotate-left" />
                        <span>Xóa lọc</span>
                      </a>
                    </form>);
                  })()}
                </div>
                <div className="account-table-shell">
                  <div className="account-table-shell__top">
                    <h2>Danh sách user client</h2>
                    <div className="account-table-shell__meta">
                      <i className="fa-solid fa-address-book" />
                      <span>{users.length} user</span>
                    </div>
                  </div>
                  <div className="table-responsive">
                    <table className="account-table table align-middle mb-0">
                      <thead>
                        <tr>
                          <th>STT</th>
                          <th>Tài khoản</th>
                          <th>Email</th>
                          <th>CV</th>
                          <th>Số điện thoại</th>
                          <th>Khóa</th>
                          <th className="text-end">Hành động</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.length > 0 ? (
                          users.map((item, index) => (
                            <Fragment key={index}>
                              <tr>
                                <td className="account-table__index">{(pagination.page-1)*pagination.limitItem+index+1}</td>
                                <td>
                                  <div className="account-user">
                                    <div className="account-avatar">
                                      {item.avatar ? (
                                        <img src={item.avatar || undefined} alt={item.fullName} />
                                      ) : (
                                        <img src="/admin/images/no-image.png" alt="No Image" />
                                      )}
                                    </div>
                                    <div className="account-user__info">
                                      <strong>{item.fullName || "Chưa cập nhật"}</strong>
                                      <span>ID: {item.id}</span>
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <div className="account-email">{item.email || "Chưa cập nhật"}</div>
                                </td>
                                <td>
                                  {item.cvFile ? (
                                    <a className="account-role" href={item.cvFile} target="_blank" rel="noopener noreferrer">
                                      <i className="fa-solid fa-file-lines" />
                                      <span>Xem CV</span>
                                    </a>
                                  ) : (
                                    <span className="account-role account-role--empty">Chưa có CV</span>
                                  )}
                                </td>
                                <td>{item.phone || "Chưa cập nhật"}</td>
                                <td>
                                  {(item.status=="active") ? (
                                    (canEditClientUsers) ? (
                                      <button className="account-status account-status--active border-0" data-id={item.id} type="button" change-status="" data-status={item.status}>
                                        <i className="fa-solid fa-lock-open" />
                                        <span>Không khóa</span>
                                      </button>
                                    ) : (
                                      <span className="account-status account-status--active">
                                        <i className="fa-solid fa-lock-open" />
                                        <span>Không khóa</span>
                                      </span>
                                    )
                                  ) : (
                                    (canEditClientUsers) ? (
                                      <button className="account-status account-status--inactive border-0" type="button" change-status="" data-id={item.id} data-status={item.status}>
                                        <i className="fa-solid fa-lock" />
                                        <span>Đã khóa</span>
                                      </button>
                                    ) : (
                                      <span className="account-status account-status--inactive">
                                        <i className="fa-solid fa-lock" />
                                        <span>Đã khóa</span>
                                      </span>
                                    )
                                  )}
                                </td>
                                <td>
                                  <div className="account-actions">
                                    {!!((canDeleteClientUsers)) && (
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
                              <div className="account-empty">
                                <i className="fa-solid fa-user-slash" />
                                <h3>Không tìm thấy user phù hợp</h3>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  <div className="account-pagination">
                    <Pagination pagination={pagination} currentUrl={currentUrl} />
                  </div>
                </div>
                <form action="" method="POST" name="form-change-status" id="form-change-status" {...{ path: `/${prefixAdmin}/client-user/change-status` }} />
                <form action="" method="POST" name="form-delete-item" id="form-delete-item" {...{ path: `/${prefixAdmin}/client-user/delete` }} />
              </div>
              <script src="/admin/js/account.js" />
            </>
          ) : (
            <h2>Không có quyền truy cập</h2>
          )
        );
      }}
    </AdminLayout>
  );
}

export default ClientUserPage;
