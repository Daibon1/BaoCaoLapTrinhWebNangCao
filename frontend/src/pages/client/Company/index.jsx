import companyStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { Fragment } from "react";

function CompanyPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, companies }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{companyStyles}</style>}>
      <div className="client-company-page tw:max-w-295 tw:my-0 tw:mx-auto">
        <section className="company-hero tw:grid tw:gap-6 tw:items-center tw:p-8 tw:rounded-[8px]">
          <div className="company-hero__content">
            <span className="company-hero__eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold">Công ty tuyển dụng</span>
            <h1>Khám phá các công ty đang tuyển dụng</h1>
            <p>Tìm hiểu môi trường làm việc, quy mô công ty và các cơ hội đang mở trên DDS Jobs.</p>
          </div>
          <form className="company-search tw:flex tw:items-center tw:gap-2.5 tw:p-2 tw:rounded-[8px]" action="/company" method="GET">
            <div className="company-search__field tw:relative tw:flex-1 tw:min-w-0">
              <i className="fa-solid fa-magnifying-glass" />
              <input type="text" name="keyword" placeholder="Tìm theo tên công ty, địa điểm..." defaultValue={keyword} />
            </div>
            <button type="submit">
              <span>Tìm kiếm</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </form>
        </section>
        <section className="company-section tw:mt-7">
          <div className="company-section__head tw:flex tw:justify-between tw:items-end tw:gap-4 tw:mb-4">
            <div>
              <span className="company-section__count tw:text-[#047857] tw:text-[13px] tw:font-semibold">{companies ? companies.length : 0} công ty phù hợp</span>
              <h2>Danh sách công ty</h2>
            </div>
            {Boolean(keyword) && (
              <a className="company-section__link tw:inline-flex tw:items-center tw:gap-[7px] tw:text-brand tw:text-[14px] tw:font-semibold tw:no-underline" href="/company">
                <span>Xóa tìm kiếm</span>
                <i className="fa-solid fa-xmark" />
              </a>
            )}
          </div>
          {companies && companies.length ? (
            <div className="company-grid tw:grid tw:gap-4.5">
              {companies.map((company, index) => (
                <Fragment key={index}>
                  <a className="company-card tw:flex tw:min-h-57.5 tw:flex-col tw:p-4.5 tw:rounded-[8px] tw:text-ink tw:no-underline" href={`/company/detail/${company.slug}`}>
                    <div className="company-card__top tw:flex tw:items-start tw:gap-3.5">
                      <div className="company-card__logo-wrap tw:w-15 tw:h-15 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px]">
                        {company.logo ? (
                          <img className="company-card__logo tw:w-11.5 tw:h-11.5 tw:object-contain" src={company.logo || undefined} alt={company.name} />
                        ) : (
                          <img className="company-card__logo tw:w-11.5 tw:h-11.5 tw:object-contain" src="/images/dds_job_logo.svg" alt={company.name} />
                        )}
                      </div>
                      <div className="company-card__info tw:min-w-0">
                        <h3>{company.name}</h3>
                        <p>
                          <i className="fa-solid fa-location-dot" />
                          <span>{company.address || "Chưa cập nhật địa chỉ"}</span>
                        </p>
                      </div>
                    </div>
                    <div className="company-card__desc tw:flex-1 tw:mt-4">
                      {company.description ? (
                        <p>{company.description.length > 130 ? company.description.substring(0, 130) + "..." : company.description}</p>
                      ) : (
                        <p>Chưa có mô tả công ty.</p>
                      )}
                    </div>
                    <div className="company-card__meta tw:flex tw:items-center tw:justify-between tw:gap-3 tw:mt-4.5 tw:pt-3.5">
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
            <div className="company-empty tw:flex tw:min-h-65 tw:flex-col tw:items-center tw:justify-center tw:py-8.5 tw:px-4.5 tw:rounded-[8px] tw:text-center">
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
