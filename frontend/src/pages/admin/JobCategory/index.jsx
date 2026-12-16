import Script from "../../../components/common/Script";
import categoryStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import FilterStatus from "../../../components/admin/FilterStatus";
import { Fragment } from "react";
import Pagination from "../../../components/admin/Pagination";

function JobCategoryPage({ title, user, role, prefixAdmin, currentUrl, messages, filterStatus, keyword, records, pagination }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{categoryStyles}</style>}>
      {() => (
        (role.permissions.includes("jobs-category-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="job-category-page tw:text-ink">
              <div className="job-category-page__header tw:flex tw:items-center tw:justify-between tw:gap-4 tw:mb-4.5">
                <div className="job-category-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="job-category-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-brand">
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
              <div className="category-toolbar tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:p-3.5 tw:mb-4 tw:rounded-[8px]">
                <div className="category-toolbar__status">
                  <FilterStatus filterStatus={filterStatus} currentUrl={currentUrl} />
                </div>
                {(() => {
                  const activeStatus = filterStatus.find(item => item.class);
                  return (<form className="category-toolbar__search tw:flex tw:items-center tw:justify-end tw:gap-2.5 tw:flex-1 tw:min-w-90" id="form-search" method="GET">
                    {!!(activeStatus && activeStatus.status) && (
                      <input type="hidden" name="status" defaultValue={activeStatus.status} />
                    )}
                    <div className="category-search tw:relative tw:flex-1 tw:max-w-105">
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
              <div className="category-table-shell tw:overflow-hidden tw:rounded-[8px]">
                <div className="category-table-shell__top tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:py-4 tw:px-4.5">
                  <div>
                    <h2>Danh sách danh mục</h2>
                  </div>
                  <div className="category-table-shell__meta tw:inline-flex tw:items-center tw:gap-2 tw:text-body tw:rounded-[8px] tw:py-[9px] tw:px-[13px] tw:text-[13px] tw:font-bold tw:whitespace-nowrap">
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
                              <td className="category-table__index tw:w-14.5 tw:text-muted tw:font-semibold">{(pagination.page-1)*pagination.limitItem+index+1}</td>
                              <td>
                                <div className="category-thumb tw:w-15.5 tw:h-15.5 tw:rounded-[8px] tw:flex tw:items-center tw:justify-center tw:overflow-hidden">
                                  {item.thumbnail ? (
                                    <img src={item.thumbnail || undefined} alt={item.title} />
                                  ) : (
                                    <img src="/images/dds_job_logo.svg" alt="No Image" />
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
                                <div className="category-actions tw:flex tw:justify-end tw:gap-[9px] tw:whitespace-nowrap">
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
                            <div className="category-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-52.5 tw:text-center tw:text-muted">
                              <i className="fa-solid fa-folder-open" />
                              <h3>Không tìm thấy danh mục phù hợp</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="category-pagination tw:flex tw:justify-end">
                  <Pagination pagination={pagination} currentUrl={currentUrl} />
                </div>
              </div>
              <form action="" method="POST" name="form-change-status" id="form-change-status" {...{ path: `/api/${prefixAdmin}/job-category/change-status` }} />
              <form action="" method="POST" name="form-delete-item" id="form-delete-item" {...{ path: `/api/${prefixAdmin}/job-category/delete` }} />
            </div>
            <Script src="/admin/js/job.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default JobCategoryPage;
