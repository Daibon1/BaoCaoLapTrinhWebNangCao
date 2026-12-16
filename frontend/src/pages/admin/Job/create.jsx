import Script from "../../../components/common/Script";
import jobStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import SelectTree from "../../../components/admin/SelectTree";

function JobCreatePage({ title, user, role, prefixAdmin, currentUrl, messages, categories }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{jobStyles}</style>}>
      {() => (
        (role.permissions.includes("jobs-create")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="job-create-page tw:p-4 tw:text-ink">
              <div className="job-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="job-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="job-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#059669]">
                    <i className="fa-solid fa-briefcase" />
                  </span>
                  <div>
                    <h1>Tạo việc làm</h1>
                    <p className="job-create-page__subtitle tw:text-muted tw:text-[13px] tw:font-medium">Điền thông tin tuyển dụng để đăng việc làm mới</p>
                  </div>
                </div>
                <a className="btn btn-outline-secondary job-create-page__back" href={`/${prefixAdmin}/job`}>
                  <i className="fa-solid fa-arrow-left" />
                  <span>Quay lại</span>
                </a>
              </div>
              <form className="job-create-form tw:grid tw:gap-4" action={`/api/${prefixAdmin}/job/create`} method="POST" id="form-create-job" encType="multipart/form-data">
                <div className="job-create-form__main tw:flex tw:flex-col tw:gap-4 tw:min-w-0">
                  <section className="job-create-panel">
                    <div className="job-create-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="job-create-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#059669]">
                        <i className="fa-solid fa-file-lines" />
                      </span>
                      <div>
                        <h2>Thông tin chính</h2>
                        <p>Nội dung hiển thị với ứng viên</p>
                      </div>
                    </div>
                    <div className="job-form-grid tw:grid tw:gap-4 tw:p-4.5">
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
                          <label className="job-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer" htmlFor="featured-1">
                            <input className="form-check-input" type="radio" name="featured" id="featured-1" defaultValue="1" />
                            <span>Nổi bật</span>
                          </label>
                          <label className="job-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer" htmlFor="featured-0">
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
                    <div className="job-create-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="job-create-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#059669]">
                        <i className="fa-solid fa-sliders" />
                      </span>
                      <div>
                        <h2>Yêu cầu và đãi ngộ</h2>
                        <p>Kỹ năng, địa điểm, lương và kinh nghiệm</p>
                      </div>
                    </div>
                    <div className="job-form-grid tw:grid tw:gap-4 tw:p-4.5">
                      <div className="job-form-field job-form-field--wide">
                        <label className="form-label" htmlFor="skillInput">Kỹ năng</label>
                        <input className="form-control" id="skillInput" type="text" name="skill" placeholder="VD: NodeJS, MongoDB, React" />
                        <small className="job-form-hint tw:block tw:mt-1.5 tw:text-muted tw:text-[12px]">Tối đa 5 kỹ năng, cách nhau bằng dấu phẩy</small>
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
                          <label className="job-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer">
                            <input className="form-check-input" type="radio" name="type" defaultValue="Full-time" defaultChecked />
                            <span>Full-time</span>
                          </label>
                          <label className="job-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer">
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
                <aside className="job-create-form__side tw:min-w-0">
                  <section className="job-create-panel job-create-panel--sticky">
                    <div className="job-create-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="job-create-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#059669]">
                        <i className="fa-solid fa-image" />
                      </span>
                      <div>
                        <h2>Hình ảnh và trạng thái</h2>
                        <p>Thiết lập trước khi đăng</p>
                      </div>
                    </div>
                    <div className="job-form-field">
                      <label className="form-label">Thumbnail</label>
                      <div className="job-upload tw:relative tw:flex tw:items-center tw:justify-center tw:min-h-47.5 tw:overflow-hidden tw:rounded-[8px]" id="preview-img">
                        <img alt="" id="img-preview" />
                        <div className="job-upload__content tw:relative tw:flex tw:flex-col tw:items-center tw:gap-[5px] tw:text-muted tw:text-center tw:pointer-events-none">
                          <i className="fa-solid fa-cloud-arrow-up" />
                          <span>Chọn ảnh công việc</span>
                          <small>PNG, JPG hoặc WEBP</small>
                        </div>
                        <input className="job-upload__input tw:absolute tw:inset-0 tw:cursor-pointer" type="file" name="thumbnail" accept="image/*" id="file-input" />
                      </div>
                    </div>
                    <div className="job-form-field">
                      <label className="form-label">Trạng thái</label>
                      <div className="job-pending-note tw:flex tw:gap-2.5 tw:p-3 tw:rounded-[8px] tw:text-[#92400e]">
                        <i className="fa-solid fa-clock" />
                        <div>
                          <strong>Chờ admin duyệt</strong>
                          <span>Việc làm mới sẽ được lưu ở trạng thái chờ duyệt trước khi hiển thị.</span>
                        </div>
                      </div>
                    </div>
                    <div className="job-create-actions tw:grid tw:gap-2.5">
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
            <Script src="/admin/js/job.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default JobCreatePage;
