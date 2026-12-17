import companyStyles from "./styles.css?inline";
import AdminLayout from "../../../layouts/AdminLayout";

function CompanyPage({ title, user, role, prefixAdmin, currentUrl, company }) {
  return (
    <AdminLayout title={title} user={user} role={role} prefixAdmin={prefixAdmin} currentUrl={currentUrl}>
      {() => (
        <>
          <style>{companyStyles}</style>
          <div className="my-company tw:max-w-225 tw:m-auto tw:p-5">
            {company ? (
              <>
                <div className="my-company__header tw:flex tw:gap-5 tw:p-5 tw:rounded-[10px] tw:mb-5 tw:items-center">
                  <img className="my-company__logo tw:w-27.5 tw:h-27.5 tw:shrink-0 tw:object-contain tw:p-2 tw:rounded-[10px]" src={company.logo || undefined} alt={company.name} />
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
              <div className="no-company tw:text-center tw:p-10 tw:rounded-[10px]">
                <h2>Bạn chưa tạo công ty</h2>
                <a className="create-btn tw:inline-block tw:mt-[15px] tw:py-2.5 tw:px-4.5 tw:rounded-[6px] tw:no-underline" href="/admin/company/create">Tạo công ty ngay</a>
              </div>
            )}
          </div>
        </>
      )}
    </AdminLayout>
  );
}

export default CompanyPage;
