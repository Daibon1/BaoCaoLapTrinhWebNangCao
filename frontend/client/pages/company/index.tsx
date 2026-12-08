import StyleSheet from "../../../styles/StyleSheet";
import companyStyles from "./styles";
import type { ClientViewProps, Company } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { Fragment } from "react";

type CompanyPageProps = ClientViewProps & {
  companies: Company[];
};

function CompanyPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, companies }: CompanyPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={companyStyles} />}>
      <div className="client-company-page">
        <section className="company-hero">
          <div className="company-hero__content">
            <span className="company-hero__eyebrow">Công ty tuyển dụng</span>
            <h1>Khám phá các công ty đang tuyển dụng</h1>
            <p>Tìm hiểu môi trường làm việc, quy mô công ty và các cơ hội đang mở trên DDS Jobs.</p>
          </div>
          <form className="company-search" action="/company" method="GET">
            <div className="company-search__field">
              <i className="fa-solid fa-magnifying-glass" />
              <input type="text" name="keyword" placeholder="Tìm theo tên công ty, địa điểm..." defaultValue={keyword} />
            </div>
            <button type="submit">
              <span>Tìm kiếm</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        </section>
        <section className="company-section">
          <div className="company-section__head">
            <div>
              <span className="company-section__count">{companies ? companies.length : 0} công ty phù hợp</span>
              <h2>Danh sách công ty</h2>
            </div>
            {Boolean(keyword) && (
              <a className="company-section__link" href="/company">
                <span>Xóa tìm kiếm</span>
                <i className="fa-solid fa-xmark" />
              </a>
            )}
          </div>
          {companies && companies.length ? (
            <div className="company-grid">
              {companies.map((company, index) => (
                <Fragment key={index}>
                  <a className="company-card" href={`/company/detail/${company.slug}`}>
                    <div className="company-card__top">
                      <div className="company-card__logo-wrap">
                        {company.logo ? (
                          <img className="company-card__logo" src={company.logo || undefined} alt={company.name} />
                        ) : (
                          <img className="company-card__logo" src="/images/company-default.png" alt={company.name} />
                        )}
                      </div>
                      <div className="company-card__info">
                        <h3>{company.name}</h3>
                        <p>
                          <i className="fa-solid fa-location-dot" />
                          <span>{company.address || "Chưa cập nhật địa chỉ"}</span>
                        </p>
                      </div>
                    </div>
                    <div className="company-card__desc">
                      {company.description ? (
                        <p>{company.description.length > 130 ? company.description.substring(0, 130) + "..." : company.description}</p>
                      ) : (
                        <p>Chưa có mô tả công ty.</p>
                      )}
                    </div>
                    <div className="company-card__meta">
                      <span>
                        <i className="fa-solid fa-users" />
                        {" "}
                        {company.size || "Đang cập nhật"}
                      </span>
                      <i className="fa-solid fa-arrow-right" />
                    </div>
                  </a>
                </Fragment>
              ))}
            </div>
          ) : (
            <div className="company-empty">
              <i className="fa-solid fa-building" />
              <h2>Không tìm thấy công ty</h2>
              <p>Thử tìm bằng tên công ty, địa điểm hoặc từ khóa khác.</p>
              <a href="/company">Xem tất cả công ty</a>
            </div>
          )}
        </section>
      </div>
    </ClientLayout>
  );
}

export default CompanyPage;
