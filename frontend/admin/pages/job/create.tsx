import StyleSheet from "../../../styles/StyleSheet";
import jobStyles from "./styles";
import type { AdminViewProps, Category, FlashMessages } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import SelectTree from "../../mixins/select-tree";

type JobCreatePageProps = AdminViewProps & {
  messages?: FlashMessages;
  categories: Category[];
};

function JobCreatePage({ title, user, role, prefixAdmin, currentUrl, messages, categories }: JobCreatePageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={jobStyles} />}>
      {() => (
        (role.permissions.includes("jobs-create")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-create-page">
              <div className="job-page__header">
                <div className="job-page__title">
                  <span className="job-page__icon">
                    <i className="fa-solid fa-briefcase" />
                  </span>
                  <div>
                    <h1>Tạo việc làm</h1>
                    <p className="job-create-page__subtitle">Điền thông tin tuyển dụng để đăng việc làm mới</p>
                  </div>
                </div>
                <a className="btn btn-outline-secondary job-create-page__back" href={`/${prefixAdmin}/job`}>
                  <i className="fa-solid fa-arrow-left" />
                  <span>Quay lại</span>
                </a>
              </div>
              <form className="job-create-form" action={`/${prefixAdmin}/job/create`} method="POST" id="form-create-job" encType="multipart/form-data">
                <div className="job-create-form__main">
                  <section className="job-create-panel">
                    <div className="job-create-panel__head">
                      <span className="job-create-panel__icon">
                        <i className="fa-solid fa-file-lines" />
                      </span>
                      <div>
                        <h2>Thông tin chính</h2>
                        <p>Nội dung hiển thị với ứng viên</p>
                      </div>
                    </div>
                    <div className="job-form-grid">
                      <div className="job-form-field job-form-field--wide">
                        <label className="form-label" htmlFor="job-title">Tiêu đề công việc</label>
                        <input className="form-control" id="job-title" type="text" name="title" placeholder="VD: Backend Developer NodeJS" required />
                      </div>
                      <div className="job-form-field">
                        <label className="form-label" htmlFor="job-category">Danh mục việc làm</label>
                        <select className="form-select" id="job-category" name="category">
                          <option value="">Chọn danh mục</option>
                          <SelectTree items={categories} />
                        </select>
                      </div>
                      <div className="job-form-field">
                        <label className="form-label">Chế độ nổi bật</label>
                        <div className="job-choice-group">
                          <label className="job-choice" htmlFor="featured-1">
                            <input className="form-check-input" type="radio" name="featured" id="featured-1" defaultValue="1" />
                            <span>Nổi bật</span>
                          </label>
                          <label className="job-choice" htmlFor="featured-0">
                            <input className="form-check-input" type="radio" name="featured" id="featured-0" defaultValue="0" defaultChecked />
                            <span>Không nổi bật</span>
                          </label>
                        </div>
                      </div>
                      <div className="job-form-field job-form-field--wide">
                        <label className="form-label" htmlFor="job-description">Mô tả công việc</label>
                        <textarea className="form-control tinymce" id="job-description" name="description" rows={8} />
                      </div>
                    </div>
                  </section>
                  <section className="job-create-panel">
                    <div className="job-create-panel__head">
                      <span className="job-create-panel__icon">
                        <i className="fa-solid fa-sliders" />
                      </span>
                      <div>
                        <h2>Yêu cầu và đãi ngộ</h2>
                        <p>Kỹ năng, địa điểm, lương và kinh nghiệm</p>
                      </div>
                    </div>
                    <div className="job-form-grid">
                      <div className="job-form-field job-form-field--wide">
                        <label className="form-label" htmlFor="skillInput">Kỹ năng</label>
                        <input className="form-control" id="skillInput" type="text" name="skill" placeholder="VD: NodeJS, MongoDB, React" />
                        <small className="job-form-hint">Tối đa 5 kỹ năng, cách nhau bằng dấu phẩy</small>
                        <div className="invalid-feedback" id="skillError" />
                      </div>
                      <div className="job-form-field">
                        <label className="form-label" htmlFor="job-location">Địa điểm làm việc</label>
                        <select className="form-select" id="job-location" name="location">
                          <option value="">Chọn địa điểm</option>
                          <option value="Hà Nội">Hà Nội</option>
                          <option value="TP.HCM">TP.HCM</option>
                          <option value="Đà Nẵng">Đà Nẵng</option>
                          <option value="Bắc Ninh">Bắc Ninh</option>
                          <option value="Hải Phòng">Hải Phòng</option>
                        </select>
                      </div>
                      <div className="job-form-field">
                        <label className="form-label" htmlFor="job-experience">Kinh nghiệm yêu cầu</label>
                        <input className="form-control" id="job-experience" type="text" name="experience" placeholder="VD: 2 năm" />
                      </div>
                      <div className="job-form-field">
                        <label className="form-label">Thời gian làm việc</label>
                        <div className="job-choice-group">
                          <label className="job-choice">
                            <input className="form-check-input" type="radio" name="type" defaultValue="Full-time" defaultChecked />
                            <span>Full-time</span>
                          </label>
                          <label className="job-choice">
                            <input className="form-check-input" type="radio" name="type" defaultValue="Part-time" />
                            <span>Part-time</span>
                          </label>
                        </div>
                      </div>
                      <div className="job-form-field">
                        <label className="form-label" htmlFor="job-salary-min">Lương tối thiểu (VNĐ)</label>
                        <input className="form-control" id="job-salary-min" type="number" name="salaryMin" min="0" placeholder="10000000" />
                      </div>
                      <div className="job-form-field">
                        <label className="form-label" htmlFor="job-salary-max">Lương tối đa (VNĐ)</label>
                        <input className="form-control" id="job-salary-max" type="number" name="salaryMax" min="0" placeholder="20000000" />
                      </div>
                      <div className="job-form-field">
                        <label className="form-label" htmlFor="job-position">Vị trí</label>
                        <input className="form-control" id="job-position" type="number" name="position" min="0" placeholder="Tự động tăng" />
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="job-create-form__side">
                  <section className="job-create-panel job-create-panel--sticky">
                    <div className="job-create-panel__head">
                      <span className="job-create-panel__icon">
                        <i className="fa-solid fa-image" />
                      </span>
                      <div>
                        <h2>Hình ảnh và trạng thái</h2>
                        <p>Thiết lập trước khi đăng</p>
                      </div>
                    </div>
                    <div className="job-form-field">
                      <label className="form-label">Thumbnail</label>
                      <div className="job-upload" id="preview-img">
                        <img alt="" id="img-preview" />
                        <div className="job-upload__content">
                          <i className="fa-solid fa-cloud-arrow-up" />
                          <span>Chọn ảnh công việc</span>
                          <small>PNG, JPG hoặc WEBP</small>
                        </div>
                        <input className="job-upload__input" type="file" name="thumbnail" accept="image/*" id="file-input" />
                      </div>
                    </div>
                    <div className="job-form-field">
                      <label className="form-label">Trạng thái</label>
                      <div className="job-pending-note">
                        <i className="fa-solid fa-clock" />
                        <div>
                          <strong>Chờ admin duyệt</strong>
                          <span>Việc làm mới sẽ được lưu ở trạng thái chờ duyệt trước khi hiển thị.</span>
                        </div>
                      </div>
                    </div>
                    <div className="job-create-actions">
                      <button className="btn btn-primary" type="submit">
                        <i className="fa-solid fa-plus" />
                        <span>Tạo mới</span>
                      </button>
                      <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/job`}>
                        <i className="fa-solid fa-xmark" />
                        <span>Hủy</span>
                      </a>
                    </div>
                  </section>
                </aside>
              </form>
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

export default JobCreatePage;
