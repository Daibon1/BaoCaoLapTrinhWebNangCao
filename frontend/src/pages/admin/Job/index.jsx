import Script from "../../../components/common/Script";
import jobStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import FilterStatus from "../../../components/admin/FilterStatus";
import { Fragment } from "react";
import { formatDate } from "../../../utils/formatDate";
import Pagination from "../../../components/admin/Pagination";

function JobPage({
  title,
  user,
  role,
  prefixAdmin,
  currentUrl,
  messages,
  filterStatus,
  filterLocation,
  keyword,
  jobs,
  pagination,
}) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{jobStyles}</style>}>
      {() => (
        (role.permissions.includes("jobs-view")) ? (
          <>
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="job-page tw:p-4 tw:text-ink">
              <div className="job-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="job-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="job-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#059669]">
                    <i className="fa-solid fa-briefcase" />
                  </span>
                  <h1>Quản lý việc làm</h1>
                </div>
                {!!((role.title == "Employer" && role.permissions.includes("jobs-create"))) && (
                  <a className="btn btn-primary btn-sm job-page__create" href={`/${prefixAdmin}/job/create`}>
                    <i className="fa-solid fa-plus" />
                    <span>Thêm việc làm</span>
                  </a>
                )}
              </div>
              <div className="job-toolbar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:p-3 tw:mb-3 tw:rounded-[14px]">
                <div className="job-toolbar__status">
                  <FilterStatus filterStatus={filterStatus} currentUrl={currentUrl} />
                </div>
                {(() => {
                  const activeStatus = filterStatus.find(item => item.class);
                  return (<form className="job-toolbar__search tw:flex tw:items-center tw:justify-end tw:gap-2 tw:flex-auto tw:basis-[480px] tw:min-w-0" id="form-search" method="GET">
                    {!!(activeStatus && activeStatus.status) && (
                      <input type="hidden" name="status" defaultValue={activeStatus.status} />
                    )}
                    <div className="job-search-field">
                      <i className="fa-solid fa-location-dot" />
                      <select className="form-select" name="location" aria-label="Địa điểm" defaultValue={filterLocation.find(item => item.selected)?.name}>
                        {filterLocation.map((item, index) => (
                          <Fragment key={index}>
                            <option value={item.name}>{item.name ? item.name : "Địa điểm"}</option>
                          </Fragment>
                        ))}
                      </select>
                    </div>
                    <div className="job-search-field job-search-field--keyword">
                      <i className="fa-solid fa-magnifying-glass" />
                      <input className="form-control" type="text" name="keyword" aria-label="Tên công việc" placeholder="Tìm theo tên công việc..." defaultValue={keyword} />
                    </div>
                    <button className="btn btn-primary" type="submit">
                      <i className="fa-solid fa-filter" />
                      <span>Lọc</span>
                    </button>
                    <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/job`}>
                      <i className="fa-solid fa-rotate-left" />
                      <span>Xóa lọc</span>
                    </a>
                  </form>);
                })()}
              </div>
              <div className="job-actions-bar tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:p-3 tw:mb-3 tw:rounded-[14px]">
                <form className="job-bulk-form" action={`/api/${prefixAdmin}/job/change-multi?_method=PATCH`} method="POST" form-change-multi="">
                  <select className="form-select" name="type" aria-label="Chọn hành động" defaultValue={""}>
                    <option value="" disabled>Chọn hành động</option>
                    {!!((role.title != "Employer")) && (
                      <>
                        <option value="pending">Chờ duyệt</option>
                        <option value="active">Hoạt động</option>
                        <option value="inactive">Ngừng hoạt động</option>
                      </>
                    )}
                    <option value="delete-all">Xóa</option>
                    <option value="change-position">Thay đổi vị trí</option>
                  </select>
                  <input className="form-control d-none" type="text" name="ids" defaultValue="" />
                  <button className="btn btn-primary" type="submit">
                    <i className="fa-solid fa-check" />
                    <span>Áp dụng</span>
                  </button>
                </form>
                <div className="job-sort" {...{ sort: "" }}>
                  <label htmlFor="job-sort">Sắp xếp</label>
                  <select className="form-select form-select-sm" id="job-sort" name="sort" sort-select="">
                    <option value="position-desc">Vị trí giảm dần</option>
                    <option value="position-asc">Vị trí tăng dần</option>
                    <option value="salaryMin-desc">Lương giảm dần</option>
                    <option value="salaryMin-asc">Lương tăng dần</option>
                    <option value="title-desc">Tiêu đề Z-A</option>
                    <option value="title-asc">Tiêu đề A-Z</option>
                  </select>
                  <button className="btn btn-sm btn-outline-secondary" type="button" sort-clear="">Xóa sắp xếp</button>
                </div>
              </div>
              <div className="job-table-shell tw:overflow-hidden tw:rounded-[14px]">
                <div className="job-table-shell__top tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:py-4 tw:px-4.5">
                  <h2>Danh sách việc làm</h2>
                  <div className="job-table-shell__meta tw:inline-flex tw:items-center tw:gap-2 tw:text-secondary tw:rounded-[8px] tw:py-[7px] tw:px-2.5 tw:text-[13px] tw:whitespace-nowrap">
                    <i className="fa-solid fa-list-check" />
                    <span>{jobs.length} việc làm</span>
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="job-table table align-middle mb-0" checkbox-multi="">
                    <thead>
                      <tr>
                        <th className="job-table__checkbox">
                          <input className="form-check-input" type="checkbox" name="checkbox-all" id="select-all-jobs" aria-label="Chọn tất cả việc làm" />
                          <label className="job-select-all" htmlFor="select-all-jobs">Chọn tất cả</label>
                        </th>
                        <th>STT</th>
                        <th>Việc làm</th>
                        <th>Địa điểm</th>
                        <th>Lương</th>
                        <th>Vị trí</th>
                        <th>Tạo bởi</th>
                        <th>Trạng thái</th>
                        <th className="text-end">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobs.length > 0 ? (
                        jobs.map((item, index) => (
                          <Fragment key={index}>
                            {(() => {
                              const updatedBy = item.updatedBy.slice(-1)[0];
                              return (<tr>
                                <td className="job-table__checkbox">
                                  <input className="form-check-input" type="checkbox" name="id" aria-label={`Chọn ${item.title}`} defaultValue={item.id} />
                                </td>
                                <td className="job-table__index tw:text-muted tw:font-semibold">{(pagination.page-1)*pagination.limitItem+index+1}</td>
                                <td>
                                  <div className="job-item-main tw:flex tw:items-center tw:gap-2.5 tw:min-w-0">
                                    <div className="job-thumb tw:w-10 tw:h-10 tw:rounded-[8px] tw:overflow-hidden">
                                      {item.thumbnail ? (
                                        <img src={item.thumbnail || undefined} alt={item.title} />
                                      ) : (
                                        <img src="/images/dds_job_logo.svg" alt="No Image" />
                                      )}
                                    </div>
                                    <div className="job-item-main__info tw:flex tw:flex-col tw:gap-1 tw:min-w-0">
                                      <strong>{item.title || "Chưa cập nhật"}</strong>
                                      {!!(item.type) && (
                                        <span>{item.type}</span>
                                      )}
                                    </div>
                                  </div>
                                </td>
                                <td>
                                  <div className="job-location">
                                    <i className="fa-solid fa-location-dot" />
                                    <span>{item.location || "Chưa cập nhật"}</span>
                                  </div>
                                </td>
                                <td>
                                  <div className="job-salary salary-value">
                                    {item.salaryMin || item.salaryMax ? (
                                      item.salaryMin && item.salaryMax ? (
                                        <>
                                          {item.salaryMin / 1000000}
                                          {" "}-{" "}
                                          {item.salaryMax / 1000000}
                                          {" "}triệu
                                        </>
                                      ) : (
                                        item.salaryMin ? (
                                          <>
                                            Từ{" "}
                                            {item.salaryMin / 1000000}
                                            {" "}triệu
                                          </>
                                        ) : (
                                          <>
                                            Đến{" "}
                                            {item.salaryMax / 1000000}
                                            {" "}triệu
                                          </>
                                        )
                                      )
                                    ) : (
                                      <>
                                        Chưa cập nhật
                                      </>
                                    )}
                                  </div>
                                </td>
                                <td>
                                  <input className="job-position" type="number" min="1" defaultValue={item.position} name="position" aria-label={`Vị trí ${item.title}`} />
                                </td>
                                <td>
                                  <div className="job-audit">
                                    <strong>{item.accountFullName || "Chưa cập nhật"}</strong>
                                    {!!((item.createdBy && item.createdBy.createAt)) && (
                                      <span>
                                        <span>{formatDate(item.createdBy.createAt)}</span>
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td>
                                  {(() => {
                                    const canChangeJobStatus = role.permissions.includes("jobs-edit") && (role.title != "Employer" || item.status != "pending");
                                    return ((canChangeJobStatus) ? (
                                      (item.status=="active") ? (
                                        <button className="job-status job-status--active border-0" data-id={item.id} type="button" change-status="" data-status={item.status}>
                                          <i className="fa-solid fa-circle-check" />
                                          <span>Hoạt động</span>
                                        </button>
                                      ) : (
                                        (item.status=="pending") ? (
                                          <button className="job-status job-status--pending border-0" type="button" change-status="" data-id={item.id} data-status={item.status}>
                                            <i className="fa-solid fa-clock" />
                                            <span>Chờ duyệt</span>
                                          </button>
                                        ) : (
                                          <button className="job-status job-status--inactive border-0" type="button" change-status="" data-id={item.id} data-status={item.status}>
                                            <i className="fa-solid fa-circle-pause" />
                                            <span>Ngừng hoạt động</span>
                                          </button>
                                        )
                                      )
                                    ) : (
                                      (item.status=="active") ? (
                                        <span className="job-status job-status--active">
                                          <i className="fa-solid fa-circle-check" />
                                          <span>Hoạt động</span>
                                        </span>
                                      ) : (
                                        (item.status=="pending") ? (
                                          <span className="job-status job-status--pending">
                                            <i className="fa-solid fa-clock" />
                                            <span>Chờ duyệt</span>
                                          </span>
                                        ) : (
                                          <span className="job-status job-status--inactive">
                                            <i className="fa-solid fa-circle-pause" />
                                            <span>Ngừng hoạt động</span>
                                          </span>
                                        )
                                      )
                                    ));
                                  })()}
                                </td>
                                <td>
                                  <div className="job-row-actions tw:flex tw:justify-end tw:gap-[5px] tw:whitespace-nowrap">
                                    <a className="btn btn-sm detail-action" href={`/${prefixAdmin}/job/detail/${item.id}`} title="Chi tiết" aria-label="Chi tiết">
                                      <i className="fa-solid fa-eye" />
                                    </a>
                                    {!!((role.permissions.includes("jobs-edit"))) && (
                                      <a className="btn btn-outline-primary btn-sm" href={`/${prefixAdmin}/job/edit/${item.id}`} title="Sửa" aria-label="Sửa">
                                        <i className="fa-solid fa-pen" />
                                      </a>
                                    )}
                                    {!!((role.permissions.includes("jobs-delete"))) && (
                                      <button className="btn btn-outline-danger btn-sm" type="button" button-delete="" data-id={item.id} title="Xóa" aria-label="Xóa">
                                        <i className="fa-solid fa-trash" />
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>);
                            })()}
                          </Fragment>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={9}>
                            <div className="job-empty tw:flex tw:flex-col tw:items-center tw:justify-center tw:min-h-52.5 tw:text-center tw:text-muted">
                              <i className="fa-solid fa-briefcase" />
                              <h3>Không tìm thấy việc làm phù hợp</h3>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="job-pagination tw:flex tw:justify-end">
                  <Pagination pagination={pagination} currentUrl={currentUrl} />
                </div>
              </div>
              <form action="" method="POST" name="form-change-status" id="form-change-status" {...{ path: `/api/${prefixAdmin}/job/change-status` }} />
              <form action="" method="POST" name="form-delete-item" id="form-delete-item" {...{ path: `/api/${prefixAdmin}/job/delete` }} />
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

export default JobPage;
