import StyleSheet from "../../../styles/StyleSheet";
import companyStyles from "./styles";
import type { AdminViewProps, Company } from "../../../view-types";
import AdminLayout from "../../layouts/AdminLayout";

type CompanyPageProps = AdminViewProps & {
  company: Company | null;
};

function CompanyPage({ title, user, role, prefixAdmin, currentUrl, company }: CompanyPageProps) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <>
          <StyleSheet styles={companyStyles} />
          <div className="my-company">
            {company ? (
              <>
                <div className="my-company__header">
                  <img className="my-company__logo" src={company.logo || undefined} />
                  <div className="my-company__info">
                    <h1>{company.name}</h1>
                    <p>📍 {company.address || "Chưa cập nhật"}</p>
                    <a className="btn-edit" href={`/admin/company/edit/${company._id}`}>Chỉnh sửa công ty</a>
                  </div>
                </div>
                <div className="my-company__body">
                  <div className="company-box">
                    <h3>Giới thiệu</h3>
                    <p>{company.description || "Chưa có mô tả"}</p>
                  </div>
                  <div className="company-box">
                    <h3>Thông tin liên hệ</h3>
                    <ul>
                      <li>Email: {company.email || "Chưa cập nhật"}</li>
                      <li>Điện thoại: {company.phone || "Chưa cập nhật"}</li>
                      <li>
                        Website:
                        {company.website ? (
                          <a href={company.website} target="_blank">{company.website}</a>
                        ) : (
                          <span>Chưa cập nhật</span>
                        )}
                      </li>
                    </ul>
                  </div>
                  <div className="company-box">
                    <h3>Quy mô</h3>
                    <p>{company.size || "Đang cập nhật"}</p>
                  </div>
                </div>
              </>
            ) : (
              <div className="no-company">
                <h2>Bạn chưa tạo công ty</h2>
                <a className="create-btn" href="/admin/company/create">Tạo công ty ngay</a>
              </div>
            )}
          </div>
        </>
      )}
    </AdminLayout>
  );
}

export default CompanyPage;
