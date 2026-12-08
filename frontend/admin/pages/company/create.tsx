import StyleSheet from "../../../styles/StyleSheet";
import companyStyles from "./styles";
import type { AdminViewProps, FlashMessages } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";

type CompanyCreatePageProps = AdminViewProps & {
  messages?: FlashMessages;
};

function CompanyCreatePage({ title, user, role, prefixAdmin, currentUrl, messages }: CompanyCreatePageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        (!user.company_id) ? (
          <>
            <StyleSheet styles={companyStyles} />
            <AlertSuccess time={2000} messages={messages} />
            <AlertError time={2000} messages={messages} />
            <div className="company-create-page">
              <div className="company-container">
                <div className="company-header">
                  <h2>Tạo hồ sơ công ty</h2>
                  <p>Hoàn thiện thông tin công ty trước khi đăng tuyển</p>
                </div>
                <form className="company-form" method="POST" action="/admin/company/create" encType="multipart/form-data">
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Tên công ty *</label>
                      <input type="text" name="name" placeholder="VD: FPT Software" required />
                    </div>
                    <div className="form-group">
                      <label>Email công ty</label>
                      <input type="email" name="email" placeholder="contact@company.com" />
                    </div>
                    <div className="form-group">
                      <label>Website</label>
                      <input type="text" name="website" placeholder="https://company.com" />
                    </div>
                    <div className="form-group">
                      <label>Phone </label>
                      <input type="text" name="phone" placeholder="09123456789" />
                    </div>
                    <div className="form-group">
                      <label>Quy mô công ty</label>
                      <select name="size">
                        <option value="">-- Chọn quy mô --</option>
                        <option value="1-10">1-10 nhân viên</option>
                        <option value="10-50">10-50 nhân viên</option>
                        <option value="50-100">50-100 nhân viên</option>
                        <option value="100-500">100-500 nhân viên</option>
                        <option value="500+">500+ nhân viên</option>
                      </select>
                    </div>
                    <div className="form-group full">
                      <label>Địa chỉ</label>
                      <input type="text" name="address" placeholder="Hà Nội / TP.HCM" />
                    </div>
                    <div className="form-group full">
                      <label>Mô tả công ty</label>
                      <textarea name="description" rows={5} placeholder="Giới thiệu về công ty..." />
                    </div>
                    <div className="form-group full">
                      <label>Logo công ty</label>
                      <input type="file" name="logo" accept="image/*" />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button className="btn-create" type="submit">Tạo công ty</button>
                  </div>
                </form>
              </div>
            </div>
          </>
        ) : (
          <div className="alert alert-warning">Bạn đã tạo công ty rồi!</div>
        )
      )}
    </AdminLayout>
  );
}

export default CompanyCreatePage;
