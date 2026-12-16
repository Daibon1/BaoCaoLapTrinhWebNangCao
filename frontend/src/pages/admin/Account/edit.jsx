import Script from "../../../components/common/Script";
import accountStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import { Fragment } from "react";

function AccountEditPage({ title, user, role, prefixAdmin, currentUrl, messages, account, roles }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<style>{accountStyles}</style>}>
      {() => (
        (role.permissions.includes("accounts-edit")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="account-page tw:p-4 tw:text-ink">
              <div className="account-page__header tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:mb-3.5">
                <div className="account-page__title tw:flex tw:items-center tw:gap-3.5 tw:min-w-0">
                  <span className="account-page__icon tw:inline-flex tw:items-center tw:justify-center tw:w-11 tw:h-11 tw:rounded-[8px] tw:text-[#4f46e5]">
                    <i className="fa-solid fa-user-pen" />
                  </span>
                  <div>
                    <h1>Cập nhật tài khoản</h1>
                    <p className="account-form__subtitle tw:text-muted tw:text-[13px] tw:font-medium">Chỉnh sửa thông tin, phân quyền và trạng thái khóa</p>
                  </div>
                </div>
                <a className="btn btn-outline-secondary account-form__back" href={`/${prefixAdmin}/account`}>
                  <i className="fa-solid fa-arrow-left" />
                  <span>Quay lại</span>
                </a>
              </div>
              <form
                className="account-form tw:grid tw:gap-4"
                action={`/api/${prefixAdmin}/account/edit/${account.id}?_method=PATCH`}
                method="POST"
                id="form-edit-account"
                encType="multipart/form-data"
              >
                <div className="account-form__main">
                  <section className="account-panel">
                    <div className="account-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="account-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#4f46e5]">
                        <i className="fa-solid fa-id-card" />
                      </span>
                      <div>
                        <h2>Thông tin tài khoản</h2>
                        <p>Tên, email, mật khẩu và liên hệ</p>
                      </div>
                    </div>
                    <div className="account-form-grid tw:grid tw:gap-4 tw:p-4.5">
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="account-fullname">Họ tên</label>
                        <input className="form-control" id="account-fullname" type="text" name="fullName" defaultValue={account.fullName} required />
                      </div>
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="account-email">Email</label>
                        <input className="form-control" id="account-email" type="email" name="email" defaultValue={account.email} />
                      </div>
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="password-input">Mật khẩu mới</label>
                        <div className="account-password tw:relative">
                          <input
                            className="form-control"
                            id="password-input"
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            placeholder="Để trống nếu không đổi"
                          />
                          <button className="account-password__toggle tw:absolute tw:right-2.5 tw:w-7.5 tw:h-7.5 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px] tw:text-muted tw:cursor-pointer" id="toggle-password" type="button" aria-label="Hiện mật khẩu">
                            <i className="fas fa-eye" id="eye-icon" />
                          </button>
                        </div>
                      </div>
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="account-phone">Số điện thoại</label>
                        <input className="form-control" id="account-phone" type="text" name="phone" defaultValue={account.phone} />
                      </div>
                      <div className="account-form-field account-form-field--wide">
                        <label className="form-label" htmlFor="role_id">Phân quyền</label>
                        <select className="form-select" id="role_id" name="role_id" defaultValue={roles.find(item => account.role_id==item.id)?.id}>
                          <option value="">Chọn phân quyền</option>
                          {roles.map((item, index) => (
                            <Fragment key={index}>
                              <option value={item.id}>{item.title}</option>
                            </Fragment>
                          ))}
                        </select>
                      </div>
                    </div>
                  </section>
                </div>
                <aside className="account-form__side">
                  <section className="account-panel account-panel--sticky">
                    <div className="account-panel__head tw:flex tw:items-center tw:gap-3 tw:py-4 tw:px-4.5">
                      <span className="account-panel__icon tw:inline-flex tw:items-center tw:justify-center tw:w-9.5 tw:h-9.5 tw:rounded-[8px] tw:text-[#4f46e5]">
                        <i className="fa-solid fa-image" />
                      </span>
                      <div>
                        <h2>Ảnh và khóa tài khoản</h2>
                        <p>Thiết lập avatar và trạng thái truy cập</p>
                      </div>
                    </div>
                    <div className="account-form-field">
                      <label className="form-label">Avatar</label>
                      <div className="account-upload tw:relative tw:flex tw:items-center tw:justify-center tw:min-h-47.5 tw:overflow-hidden tw:rounded-[8px]" id="preview-img">
                        <img src={account.avatar || "" || undefined} alt="" id="img-preview" />
                        <div className="account-upload__content tw:relative tw:flex tw:flex-col tw:items-center tw:gap-[5px] tw:text-muted tw:text-center tw:pointer-events-none">
                          <i className="fa-solid fa-cloud-arrow-up" />
                          <span>Chọn ảnh đại diện</span>
                          <small>PNG, JPG hoặc WEBP</small>
                        </div>
                        <input className="account-upload__input tw:absolute tw:inset-0 tw:cursor-pointer" type="file" name="avatar" accept="image/*" id="file-input" />
                      </div>
                    </div>
                    <div className="account-form-field">
                      <label className="form-label">Khóa tài khoản</label>
                      <div className="account-choice-group account-choice-group--stack">
                        <label className="account-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="status"
                            id="status-active"
                            defaultValue="active"
                            defaultChecked={account.status=="active" ? true : false}
                          />
                          <span>Không khóa</span>
                        </label>
                        <label className="account-choice tw:inline-flex tw:items-center tw:gap-2 tw:min-h-10.5 tw:py-[9px] tw:px-3 tw:rounded-[8px] tw:text-body tw:text-[13px] tw:font-semibold tw:cursor-pointer">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="status"
                            id="status-inactive"
                            defaultValue="inactive"
                            defaultChecked={account.status=="inactive" ? true : false}
                          />
                          <span>Khóa tài khoản</span>
                        </label>
                      </div>
                    </div>
                    <div className="account-form-actions tw:grid tw:gap-2.5">
                      <button className="btn btn-primary" type="submit">
                        <i className="fa-solid fa-floppy-disk" />
                        <span>Cập nhật</span>
                      </button>
                      <a className="btn btn-outline-secondary" href={`/${prefixAdmin}/account`}>
                        <i className="fa-solid fa-xmark" />
                        <span>Hủy</span>
                      </a>
                    </div>
                  </section>
                </aside>
              </form>
            </div>
            <Script src="/admin/js/account.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default AccountEditPage;
