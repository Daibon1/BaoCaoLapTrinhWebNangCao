import StyleSheet from "../../../styles/StyleSheet";
import categoryStyles from "./styles";
import type { AdminViewProps, Category, FlashMessages } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";

type JobCategoryDetailPageProps = AdminViewProps & {
  messages?: FlashMessages;
  data: Category;
  parent: Category | null;
};

function JobCategoryDetailPage({ title, user, role, prefixAdmin, currentUrl, messages, data, parent }: JobCategoryDetailPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={categoryStyles} />}>
      {() => (
        (role.permissions.includes("jobs-category-view")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-category-page">
              <div className="job-category-page__header">
                <div className="job-category-page__title">
                  <span className="job-category-page__icon">
                    <i className="fa-solid fa-layer-group" />
                  </span>
                  <div>
                    <h1>Chi tiết danh mục</h1>
                    <p className="category-form__subtitle">Xem thông tin phân loại việc làm</p>
                  </div>
                </div>
                <div className="category-detail__actions">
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
              <div className="category-detail-layout">
                <div className="category-detail-main">
                  <section className="category-panel">
                    <div className="category-panel__head">
                      <span className="category-panel__icon">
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
                    <div className="category-detail-grid">
                      <div className="category-detail-item">
                        <span className="category-detail-item__label">Danh mục cha</span>
                        <strong>{parent ? parent.title : "Không có"}</strong>
                      </div>
                      <div className="category-detail-item">
                        <span className="category-detail-item__label">Vị trí</span>
                        <strong>{data.position || "Chưa cập nhật"}</strong>
                      </div>
                      <div className="category-detail-item">
                        <span className="category-detail-item__label">Slug</span>
                        <code>{data.slug || "Chưa cập nhật"}</code>
                      </div>
                      <div className="category-detail-item">
                        <span className="category-detail-item__label">Ngày tạo</span>
                        <strong>{data.createdAt ? data.createdAt.toLocaleString("vi-VN") : "Chưa cập nhật"}</strong>
                      </div>
                      <div className="category-detail-item">
                        <span className="category-detail-item__label">Cập nhật gần nhất</span>
                        <strong>{data.updatedAt ? data.updatedAt.toLocaleString("vi-VN") : "Chưa cập nhật"}</strong>
                      </div>
                    </div>
                  </section>
                  <section className="category-panel">
                    <div className="category-panel__head">
                      <span className="category-panel__icon">
                        <i className="fa-solid fa-align-left" />
                      </span>
                      <div>
                        <h2>Mô tả danh mục</h2>
                        <p>Nội dung giới thiệu cho nhóm việc làm</p>
                      </div>
                    </div>
                    {data.description ? (
                      <div className="category-detail-description" dangerouslySetInnerHTML={{ __html: data.description }} />
                    ) : (
                      <div className="category-detail-empty">Chưa cập nhật mô tả danh mục</div>
                    )}
                  </section>
                </div>
                <aside className="category-detail-side">
                  <section className="category-panel category-panel--sticky">
                    <div className="category-detail-cover">
                      {data.thumbnail ? (
                        <img src={data.thumbnail || undefined} alt={data.title} />
                      ) : (
                        <img src="/admin/images/no-image.png" alt="No Image" />
                      )}
                    </div>
                    <div className="category-detail-side__body">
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
                      <div className="category-detail-side__summary">
                        <div className="category-detail-side__row">
                          <span>Danh mục cha</span>
                          <strong>{parent ? parent.title : "Không có"}</strong>
                        </div>
                        <div className="category-detail-side__row">
                          <span>Vị trí</span>
                          <strong>{data.position || "Chưa cập nhật"}</strong>
                        </div>
                        <div className="category-detail-side__row">
                          <span>Slug</span>
                          <strong>{data.slug || "Chưa cập nhật"}</strong>
                        </div>
                      </div>
                      <div className="category-detail-side__actions">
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
