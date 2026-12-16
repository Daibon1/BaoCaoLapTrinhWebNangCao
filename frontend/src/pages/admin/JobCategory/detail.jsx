import categoryStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";

function JobCategoryDetailPage({ title, user, role, prefixAdmin, currentUrl, messages, data, parent }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{categoryStyles}</style>}>
      {() => (
        (role.permissions.includes("jobs-category-view")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-category-page tw:text-ink">
              <div className="job-category-page__header tw:flex tw:items-center tw:justify-between tw:gap-4 tw:mb-4.5">
                <div className="job-category-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="job-category-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-brand">
                    <i className="fa-solid fa-layer-group" />
                  </span>
                  <div>
                    <h1>Chi tiết danh mục</h1>
                    <p className="category-form__subtitle tw:text-muted tw:text-[13px] tw:font-medium">Xem thông tin phân loại việc làm</p>
                  </div>
                </div>
                <div className="category-detail__actions tw:flex tw:flex-wrap tw:gap-2">
                  {!!((role.permissions.includes("jobs-category-edit"))) && (
                    <a className="btn btn-primary category-detail__button" href={`/${prefixAdmin}/job-category/edit/${data.id}`}>
                      <i className="fa-solid fa-pen" />
                      <span>Chỉnh sửa</span>
                    </a>
                  )}
                  <a className="btn btn-outline-secondary category-detail__button" href={`/${prefixAdmin}/job-category`}>
                    <i className="fa-solid fa-arrow-left" />
                    <span>Quay lại</span>
                  </a>
                </div>
              </div>
              <div className="category-detail-layout tw:grid tw:gap-4">
                <div className="category-detail-main tw:flex tw:flex-col tw:gap-4 tw:min-w-0">
                  <section className="category-panel">
                    <div className="category-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="category-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-brand">
                        <i className="fa-solid fa-file-lines" />
                      </span>
                      <div>
                        <h2>Thông tin chính</h2>
                        <p>Tên, cấp cha và dữ liệu hệ thống</p>
                      </div>
                    </div>
                    <div className="category-detail-title">
                      <span className="category-detail-title__label">Tiêu đề danh mục</span>
                      <h3>{data.title || "Chưa cập nhật"}</h3>
                    </div>
                    <div className="category-detail-grid tw:grid tw:gap-3">
                      <div className="category-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px]">
                        <span className="category-detail-item__label">Danh mục cha</span>
                        <strong>{parent ? parent.title : "Không có"}</strong>
                      </div>
                      <div className="category-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px]">
                        <span className="category-detail-item__label">Vị trí</span>
                        <strong>{data.position || "Chưa cập nhật"}</strong>
                      </div>
                      <div className="category-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px]">
                        <span className="category-detail-item__label">Slug</span>
                        <code>{data.slug || "Chưa cập nhật"}</code>
                      </div>
                      <div className="category-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px]">
                        <span className="category-detail-item__label">Ngày tạo</span>
                        <strong>{data.createdAt ? new Date(data.createdAt).toLocaleString("vi-VN") : "Chưa cập nhật"}</strong>
                      </div>
                      <div className="category-detail-item tw:min-w-0 tw:p-3 tw:rounded-[8px]">
                        <span className="category-detail-item__label">Cập nhật gần nhất</span>
                        <strong>{data.updatedAt ? new Date(data.updatedAt).toLocaleString("vi-VN") : "Chưa cập nhật"}</strong>
                      </div>
                    </div>
                  </section>
                  <section className="category-panel">
                    <div className="category-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="category-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-brand">
                        <i className="fa-solid fa-align-left" />
                      </span>
                      <div>
                        <h2>Mô tả danh mục</h2>
                        <p>Nội dung giới thiệu cho nhóm việc làm</p>
                      </div>
                    </div>
                    {data.description ? (
                      <div className="category-detail-description tw:p-4.5 tw:text-body tw:text-[14px] tw:leading-[1.7]" dangerouslySetInnerHTML={{ __html: data.description }} />
                    ) : (
                      <div className="category-detail-empty tw:p-4.5 tw:text-muted tw:text-[14px]">Chưa cập nhật mô tả danh mục</div>
                    )}
                  </section>
                </div>
                <aside className="category-detail-side tw:min-w-0">
                  <section className="category-panel category-panel--sticky">
                    <div className="category-detail-cover tw:overflow-hidden">
                      {data.thumbnail ? (
                        <img src={data.thumbnail || undefined} alt={data.title} />
                      ) : (
                        <img src="/images/dds_job_logo.svg" alt="No Image" />
                      )}
                    </div>
                    <div className="category-detail-side__body tw:flex tw:flex-col tw:gap-3.5 tw:p-4">
                      {data.status == "active" ? (
                        <span className="category-status category-status--active">
                          <i className="fa-solid fa-circle-check" />
                          <span>Hoạt động</span>
                        </span>
                      ) : (
                        data.status == "inactive" ? (
                          <span className="category-status category-status--inactive">
                            <i className="fa-solid fa-circle-pause" />
                            <span>Ngừng hoạt động</span>
                          </span>
                        ) : (
                          <span className="category-status category-status--inactive">
                            <i className="fa-solid fa-circle-question" />
                            <span>{data.status || "Chưa cập nhật"}</span>
                          </span>
                        )
                      )}
                      <div className="category-detail-side__summary tw:flex tw:flex-col tw:gap-2.5">
                        <div className="category-detail-side__row tw:flex tw:justify-between tw:gap-3 tw:py-2.5 tw:px-0">
                          <span>Danh mục cha</span>
                          <strong>{parent ? parent.title : "Không có"}</strong>
                        </div>
                        <div className="category-detail-side__row tw:flex tw:justify-between tw:gap-3 tw:py-2.5 tw:px-0">
                          <span>Vị trí</span>
                          <strong>{data.position || "Chưa cập nhật"}</strong>
                        </div>
                        <div className="category-detail-side__row tw:flex tw:justify-between tw:gap-3 tw:py-2.5 tw:px-0">
                          <span>Slug</span>
                          <strong>{data.slug || "Chưa cập nhật"}</strong>
                        </div>
                      </div>
                      <div className="category-detail-side__actions tw:grid tw:gap-2.5">
                        {!!((role.permissions.includes("jobs-category-edit"))) && (
                          <a className="btn btn-primary" href={`/${prefixAdmin}/job-category/edit/${data.id}`}>
                            <i className="fa-solid fa-pen" />
                            <span>Chỉnh sửa</span>
                          </a>
                        )}
                        <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/job-category`}>
                          <i className="fa-solid fa-arrow-left" />
                          <span>Danh sách</span>
                        </a>
                      </div>
                    </div>
                  </section>
                </aside>
              </div>
            </div>
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default JobCategoryDetailPage;
