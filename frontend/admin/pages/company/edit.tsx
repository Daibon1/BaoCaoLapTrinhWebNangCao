import StyleSheet from "../../../styles/StyleSheet";
import companyStyles from "./styles";
import type { AdminViewProps, Company, FlashMessages } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";
import { AlertSuccess, AlertError } from "../../../client/mixins/alert";

type CompanyEditPageProps = AdminViewProps & {
  messages?: FlashMessages;
  company: Company;
};

function CompanyEditPage({ title, user, role, prefixAdmin, currentUrl, messages, company }: CompanyEditPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <>
          <StyleSheet styles={companyStyles} />
          <AlertSuccess time={2000} messages={messages} />
          <AlertError time={2000} messages={messages} />
          <div className="company-edit">
            <h1>Chỉnh sửa công ty</h1>
            <form method="POST" action={`/admin/company/edit/${company._id}?_method=PATCH`} encType="multipart/form-data">
              <div className="form-group">
                <label>Tên công ty</label>
                <input type="text" name="name" defaultValue={company.name} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" defaultValue={company.email} />
              </div>
              <div className="form-group">
                <label>Điện thoại</label>
                <input type="text" name="phone" defaultValue={company.phone} />
              </div>
              <div className="form-group">
                <label>Website</label>
                <input type="text" name="website" defaultValue={company.website} />
              </div>
              <div className="form-group">
                <label>Địa chỉ</label>
                <input type="text" name="address" defaultValue={company.address} />
              </div>
              <div className="form-group">
                <label>Quy mô</label>
                <select
                  name="size"
                  defaultValue={(company.size==="1-10" ? "1-10" : undefined) ?? (company.size==="10-50" ? "10-50" : undefined) ?? (company.size==="50-100" ? "50-100" : undefined) ?? (company.size==="100-500" ? "100-500" : undefined) ?? (company.size==="500+" ? "500+" : undefined)}
                >
                  <option value="1-10">1-10</option>
                  <option value="10-50">10-50</option>
                  <option value="50-100">50-100</option>
                  <option value="100-500">100-500</option>
                  <option value="500+">500+</option>
                </select>
              </div>
              <div className="form-group">
                <label>Logo</label>
                <div id="preview-img">
                  <input type="file" name="logo" accept="image/*" id="file-input" />
                  <img className="preview" src={company.logo || undefined} alt="Logo công ty" id="img-preview" />
                </div>
              </div>
              <div className="form-group">
                <label>Mô tả công ty</label>
                <textarea name="description" defaultValue={company.description} />
              </div>
              <button className="save-btn" type="submit">Cập nhật công ty</button>
            </form>
          </div>
        </>
      )}
    </AdminLayout>
  );
}

export default CompanyEditPage;
