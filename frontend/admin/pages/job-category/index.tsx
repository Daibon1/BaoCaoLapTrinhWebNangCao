import StyleSheet from "../../../styles/StyleSheet";
import categoryStyles from "./styles";
import type { AdminViewProps, Category, FlashMessages, PaginationState, StatusFilter } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import FilterStatus from "../../mixins/filter-status";
import { Fragment } from "react";
import Pagination from "../../mixins/pagination";

type JobCategoryPageProps = AdminViewProps & {
  messages?: FlashMessages;
  filterStatus: StatusFilter[];
  keyword?: string;
  records: Category[];
  pagination: PaginationState;
};

function JobCategoryPage({ title, user, role, prefixAdmin, currentUrl, messages, filterStatus, keyword, records, pagination }: JobCategoryPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={categoryStyles} />}>
      {() => (
        (role.permissions.includes("jobs-category-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="job-category-page">
              <div className="job-category-page__header">
                <div className="job-category-page__title">
                  <span className="job-category-page__icon">
                    <i className="fa-solid fa-layer-group" />
                  </span>
                  <div>
                    <h1>Danh mục công việc</h1>
                  </div>
                </div>
                {!!((role.permissions.includes("jobs-category-create"))) && (
                  <a className="btn btn-primary job-category-page__create" href={`/${prefixAdmin}/job-category/create`}>
                    <i className="fa-solid fa-plus" />
                    <span>Thêm danh mục</span>
                  </a>
                )}
              </div>
              <div className="category-toolbar">
                <div className="category-toolbar__status">
                  <FilterStatus filterStatus={filterStatus} currentUrl={currentUrl} />
                </div>
                {(() => {
                  const activeStatus = filterStatus.find(item => item.class);
                  return (<form className="category-toolbar__search" id="form-search" method="GET">
                    {!!(activeStatus && activeStatus.status) && (
                      <input type="hidden" name="status" defaultValue={activeStatus.status} />
                    )}
                    <div className="category-search">
                      <i className="fa-solid fa-magnifying-glass" />
                      <input className="form-control" type="text" name="keyword" placeholder="Tìm theo tên danh mục..." defaultValue={keyword} />
                    </div>
                    <button className="btn btn-primary" type="submit">
                      <i className="fa-solid fa-filter" />
                      <span>Lọc</span>
                    </button>
                    <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/job-category`}>
                      <i className="fa-solid fa-rotate-left" />
                      <span>Xóa lọc</span>
                    </a>
                  </form>);
                })()}
              </div>
              <div className="category-table-shell">
                <div className="category-table-shell__top">
                  <div>
                    <h2>Danh sách danh mục</h2>
                  </div>
                  <div className="category-table-shell__meta">
                    <i className="fa-solid fa-list-check" />
                    <span>{records.length} mục</span>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="category-table table align-middle mb-0" checkbox-multi="">
                    <thead>
                      <tr>
                        <th>STT</th>
                        <th>Hình ảnh</th>
                        <th>Tiêu đề</th>
                        <th>Vị trí</th>
                        <th>Trạng thái</th>
                        <th className="text-end">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {records.length > 0 ? (
                        records.map((item, index) => (
                          <Fragment key={index}>
                            <tr>
                              <td className="category-table__index">{(pagination.page-1)*pagination.limitItem+index+1}</td>
                              <td>
                                <div className="category-thumb">
                                  {item.thumbnail ? (
                                    <img src={item.thumbnail || undefined} alt={item.title} />
                                  ) : (
                                    <img src="/admin/images/no-image.png" alt="No Image" />
                                  )}
                                </div>
                              </td>
                              <td>
                                <div className="category-title">
                                  <strong>{item.title}</strong>
                                  {!!(item.slug) && (
                                    <span>/{item.slug}</span>
                                  )}
                                </div>
                              </td>
                              <td>
                                <input className="category-position" type="number" min="1" defaultValue={item.position} name="position" />
                              </td>
                              <td>
                                {(item.status=="active") ? (
                                  <button className="category-status category-status--active border-0" data-id={item.id} type="button" change-status="" data-status={item.status}>
                                    <i className="fa-solid fa-circle-check" />
                                    <span>Hoạt động</span>
                                  </button>
                                ) : (
                                  <button
                                    className="category-status category-status--inactive border-0"
                                    type="button"
                                    change-status=""
                                    data-id={item.id}
                                    data-status={item.status}
                                  >
                                    <i className="fa-solid fa-circle-pause" />
                                    <span>Ngừng hoạt động</span>
                                  </button>
                                )}
                              </td>
                              <td>
                                <div className="category-actions">
                                  <a className="btn btn-sm detail-action" href={`/${prefixAdmin}/job-category/detail/${item.id}`} title="Chi tiết">
                                    <i className="fa-solid fa-eye" />
                                    <span>Chi tiết</span>
                                  </a>
                                  {!!((role.permissions.includes("jobs-category-edit"))) && (
                                    <a className="btn btn-outline-primary btn-sm" href={`/${prefixAdmin}/job-category/edit/${item.id}`} title="Sửa">
                                      <i className="fa-solid fa-pen" />
                                      <span>Sửa</span>
                                    </a>
                                  )}
                                  {!!((role.permissions.includes("jobs-category-delete"))) && (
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
                          <td colSpan={6}>
                            <div className="category-empty">
                              <i className="fa-solid fa-folder-open" />
                              <h3>Không tìm thấy danh mục phù hợp</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="category-pagination">
                  <Pagination pagination={pagination} currentUrl={currentUrl} />
                </div>
              </div>
              <form action="" method="POST" name="form-change-status" id="form-change-status" {...{ path: `/${prefixAdmin}/job-category/change-status` }} />
              <form action="" method="POST" name="form-delete-item" id="form-delete-item" {...{ path: `/${prefixAdmin}/job-category/delete` }} />
            </div>
            <script src="/admin/js/job.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default JobCategoryPage;
