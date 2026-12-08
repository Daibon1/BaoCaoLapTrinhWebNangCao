import StyleSheet from "../../../styles/StyleSheet";
import accountStyles from "./styles";
import type { AdminViewProps, FlashMessages, Role } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";
import { Fragment } from "react";

type AccountCreatePageProps = AdminViewProps & {
  messages?: FlashMessages;
  roles: Role[];
};

function AccountCreatePage({ title, user, role, prefixAdmin, currentUrl, messages, roles }: AccountCreatePageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl} styles={<StyleSheet styles={accountStyles} />}>
      {() => (
        (role.permissions.includes("accounts-create")) ? (
          <>
            <AlertSuccess time={3000} messages={messages} />
            <AlertError time={3000} messages={messages} />
            <div className="account-page">
              <div className="account-page__header">
                <div className="account-page__title">
                  <span className="account-page__icon">
                    <i className="fa-solid fa-user-plus" />
                  </span>
                  <div>
                    <h1>Tạo tài khoản</h1>
                    <p className="account-form__subtitle">Tạo tài khoản quản trị và phân quyền truy cập</p>
                  </div>
                </div>
                <a className="btn btn-outline-secondary account-form__back" href={`/${prefixAdmin}/account`}>
                  <i className="fa-solid fa-arrow-left" />
                  <span>Quay lại</span>
                </a>
              </div>
              <form className="account-form" action={`/${prefixAdmin}/account/create`} method="POST" id="form-create-account" encType="multipart/form-data">
                <div className="account-form__main">
                  <section className="account-panel">
                    <div className="account-panel__head">
                      <span className="account-panel__icon">
                        <i className="fa-solid fa-id-card" />
                      </span>
                      <div>
                        <h2>Thông tin tài khoản</h2>
                        <p>Tên, email, mật khẩu và liên hệ</p>
                      </div>
                    </div>
                    <div className="account-form-grid">
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="account-fullname">Họ tên</label>
                        <input className="form-control" id="account-fullname" type="text" name="fullName" placeholder="VD: Nguyễn Văn A" required />
                      </div>
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="account-email">Email</label>
                        <input className="form-control" id="account-email" type="email" name="email" placeholder="name@example.com" />
                      </div>
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="password-input">Mật khẩu</label>
                        <div className="account-password">
                          <input className="form-control" id="password-input" type="password" name="password" placeholder="Nhập mật khẩu" />
                          <button className="account-password__toggle" id="toggle-password" type="button" aria-label="Hiện mật khẩu">
                            <i className="fas fa-eye" id="eye-icon" />
                          </button>
                        </div>
                      </div>
                      <div className="account-form-field">
                        <label className="form-label" htmlFor="account-phone">Số điện thoại</label>
                        <input className="form-control" id="account-phone" type="text" name="phone" placeholder="VD: 0987654321" />
                      </div>
                      <div className="account-form-field account-form-field--wide">
                        <label className="form-label" htmlFor="role_id">Phân quyền</label>
                        <select className="form-select" id="role_id" name="role_id">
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
                    <div className="account-panel__head">
                      <span className="account-panel__icon">
                        <i className="fa-solid fa-image" />
                      </span>
                      <div>
                        <h2>Ảnh và khóa tài khoản</h2>
                        <p>Thiết lập avatar và trạng thái truy cập</p>
                      </div>
                    </div>
                    <div className="account-form-field">
                      <label className="form-label">Avatar</label>
                      <div className="account-upload" id="preview-img">
                        <img alt="" id="img-preview" />
                        <div className="account-upload__content">
                          <i className="fa-solid fa-cloud-arrow-up" />
                          <span>Chọn ảnh đại diện</span>
                          <small>PNG, JPG hoặc WEBP</small>
                        </div>
                        <input className="account-upload__input" type="file" name="avatar" accept="image/*" id="file-input" />
                      </div>
                    </div>
                    <div className="account-form-field">
                      <label className="form-label">Khóa tài khoản</label>
                      <div className="account-choice-group account-choice-group--stack">
                        <label className="account-choice">
                          <input className="form-check-input" type="radio" name="status" id="status-active" defaultValue="active" defaultChecked />
                          <span>Không khóa</span>
                        </label>
                        <label className="account-choice">
                          <input className="form-check-input" type="radio" name="status" id="status-inactive" defaultValue="inactive" />
                          <span>Khóa tài khoản</span>
                        </label>
                      </div>
                    </div>
                    <div className="account-form-actions">
                      <button className="btn btn-primary" type="submit">
                        <i className="fa-solid fa-plus" />
                        <span>Tạo mới</span>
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
            <script src="/admin/js/account.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )
      )}
    </AdminLayout>
  );
}

export default AccountCreatePage;
