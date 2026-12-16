import categoryStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import SelectTree from "../../../components/admin/SelectTree";

function JobCategoryEditPage({ title, user, role, prefixAdmin, currentUrl, messages, data, records }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{categoryStyles}</style>}>
      {() => (
        (role.permissions.includes("jobs-category-edit")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-category-page tw:text-ink">
              <div className="job-category-page__header tw:flex tw:items-center tw:justify-between tw:gap-4 tw:mb-4.5">
                <div className="job-category-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="job-category-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-brand">
                    <i className="fa-solid fa-pen-to-square" />
                  </span>
                  <div>
                    <h1>Cập nhật danh mục</h1>
                    <p className="category-form__subtitle tw:text-muted tw:text-[13px] tw:font-medium">Chỉnh sửa thông tin phân loại việc làm</p>
                  </div>
                </div>
                <a className="btn btn-outline-secondary category-form__back" href={`/${prefixAdmin}/job-category`}>
                  <i className="fa-solid fa-arrow-left" />
                  <span>Quay lại</span>
                </a>
              </div>
              <form
                className="category-form tw:grid tw:gap-4"
                action={`/api/${prefixAdmin}/job-category/edit/${data.id}?_method=PATCH`}
                id="form-edit-job-category"
                method="POST"
                encType="multipart/form-data"
              >
                <div className="category-form__main">
                  <section className="category-panel">
                    <div className="category-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="category-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-brand">
                        <i className="fa-solid fa-file-lines" />
                      </span>
                      <div>
                        <h2>Thông tin danh mục</h2>
                        <p>Tên, danh mục cha và mô tả hiển thị</p>
                      </div>
                    </div>
                    <div className="category-form-grid tw:grid tw:gap-4 tw:p-4.5">
                      <div className="category-form-field category-form-field--wide">
                        <label className="form-label" htmlFor="category-title">Tiêu đề danh mục</label>
                        <input className="form-control" id="category-title" type="text" name="title" defaultValue={data.title} required />
                      </div>
                      <div className="category-form-field">
                        <label className="form-label" htmlFor="category-parent">Danh mục cha</label>
                        <select className="form-select" id="category-parent" name="parent_id" defaultValue={data.parent_id}>
                          <option value="">Không có danh mục cha</option>
                          <SelectTree items={records} level={1} />
                        </select>
                      </div>
                      <div className="category-form-field">
                        <label className="form-label" htmlFor="category-position">Vị trí</label>
                        <input
                          className="form-control"
                          id="category-position"
                          type="number"
                          name="position"
                          min="0"
                          placeholder="Tự động tăng"
                          defaultValue={data.position}
                        />
                      </div>
                      <div className="category-form-field category-form-field--wide">
                        <label className="form-label" htmlFor="category-description">Mô tả danh mục</label>
                        <textarea className="form-control tinymce" id="category-description" name="description" rows={8} defaultValue={data.description} />
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="category-form__side">
                  <section className="category-panel category-panel--sticky">
                    <div className="category-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="category-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-brand">
                        <i className="fa-solid fa-image" />
                      </span>
                      <div>
                        <h2>Hình ảnh và trạng thái</h2>
                        <p>Ảnh đại diện và trạng thái sử dụng</p>
                      </div>
                    </div>
                    <div className="category-form-field">
                      <label className="form-label">Thumbnail</label>
                      <div className="category-upload tw:relative tw:flex tw:items-center tw:justify-center tw:min-h-47.5 tw:overflow-hidden tw:rounded-[8px]" id="preview-img">
                        <img src={data.thumbnail || "" || undefined} alt="" id="img-preview" />
                        <div className="category-upload__content tw:relative tw:flex tw:flex-col tw:items-center tw:gap-[5px] tw:text-muted tw:text-center tw:pointer-events-none">
                          <i className="fa-solid fa-cloud-arrow-up" />
                          <span>Chọn ảnh danh mục</span>
                          <small>PNG, JPG hoặc WEBP</small>
                        </div>
                        <input className="category-upload__input tw:absolute tw:inset-0 tw:cursor-pointer" type="file" name="thumbnail" accept="image/*" id="file-input" />
                      </div>
                    </div>
                    <div className="category-form-field">
                      <label className="form-label">Trạng thái</label>
                      <div className="category-choice-group category-choice-group--stack">
                        <label className="category-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer">
                          <input className="form-check-input" type="radio" name="status" defaultValue="active" defaultChecked={data.status=="active" ? true : false} />
                          <span>Hoạt động</span>
                        </label>
                        <label className="category-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer">
                          <input className="form-check-input" type="radio" name="status" defaultValue="inactive" defaultChecked={data.status=="inactive" ? true : false} />
                          <span>Ngừng hoạt động</span>
                        </label>
                      </div>
                    </div>
                    <div className="category-form-actions tw:grid tw:gap-2.5">
                      <button className="btn btn-primary" type="submit">
                        <i className="fa-solid fa-floppy-disk" />
                        <span>Cập nhật</span>
                      </button>
                      <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/job-category`}>
                        <i className="fa-solid fa-xmark" />
                        <span>Hủy</span>
                      </a>
                    </div>
                  </section>
                </aside>
              </form>
            </div>
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default JobCategoryEditPage;
