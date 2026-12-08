import StyleSheet from "../../../styles/StyleSheet";
import categoryStyles from "./styles";
import type { AdminViewProps, Category, FlashMessages } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import SelectTree from "../../mixins/select-tree";

type JobCategoryEditPageProps = AdminViewProps & {
  messages?: FlashMessages;
  data: Category;
  records: Category[];
};

function JobCategoryEditPage({ title, user, role, prefixAdmin, currentUrl, messages, data, records }: JobCategoryEditPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={categoryStyles} />}>
      {() => (
        (role.permissions.includes("jobs-category-edit")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-category-page">
              <div className="job-category-page__header">
                <div className="job-category-page__title">
                  <span className="job-category-page__icon">
                    <i className="fa-solid fa-pen-to-square" />
                  </span>
                  <div>
                    <h1>Cập nhật danh mục</h1>
                    <p className="category-form__subtitle">Chỉnh sửa thông tin phân loại việc làm</p>
                  </div>
                </div>
                <a className="btn btn-outline-secondary category-form__back" href={`/${prefixAdmin}/job-category`}>
                  <i className="fa-solid fa-arrow-left" />
                  <span>Quay lại</span>
                </a>
              </div>
              <form
                className="category-form"
                action={`/${prefixAdmin}/job-category/edit/${data.id}?_method=PATCH`}
                id="form-edit-job-category"
                method="POST"
                encType="multipart/form-data"
              >
                <div className="category-form__main">
                  <section className="category-panel">
                    <div className="category-panel__head">
                      <span className="category-panel__icon">
                        <i className="fa-solid fa-file-lines" />
                      </span>
                      <div>
                        <h2>Thông tin danh mục</h2>
                        <p>Tên, danh mục cha và mô tả hiển thị</p>
                      </div>
                    </div>
                    <div className="category-form-grid">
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
                    <div className="category-panel__head">
                      <span className="category-panel__icon">
                        <i className="fa-solid fa-image" />
                      </span>
                      <div>
                        <h2>Hình ảnh và trạng thái</h2>
                        <p>Ảnh đại diện và trạng thái sử dụng</p>
                      </div>
                    </div>
                    <div className="category-form-field">
                      <label className="form-label">Thumbnail</label>
                      <div className="category-upload" id="preview-img">
                        <img src={data.thumbnail || "" || undefined} alt="" id="img-preview" />
                        <div className="category-upload__content">
                          <i className="fa-solid fa-cloud-arrow-up" />
                          <span>Chọn ảnh danh mục</span>
                          <small>PNG, JPG hoặc WEBP</small>
                        </div>
                        <input className="category-upload__input" type="file" name="thumbnail" accept="image/*" id="file-input" />
                      </div>
                    </div>
                    <div className="category-form-field">
                      <label className="form-label">Trạng thái</label>
                      <div className="category-choice-group category-choice-group--stack">
                        <label className="category-choice">
                          <input className="form-check-input" type="radio" name="status" defaultValue="active" defaultChecked={data.status=="active" ? true : false} />
                          <span>Hoạt động</span>
                        </label>
                        <label className="category-choice">
                          <input className="form-check-input" type="radio" name="status" defaultValue="inactive" defaultChecked={data.status=="inactive" ? true : false} />
                          <span>Ngừng hoạt động</span>
                        </label>
                      </div>
                    </div>
                    <div className="category-form-actions">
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
