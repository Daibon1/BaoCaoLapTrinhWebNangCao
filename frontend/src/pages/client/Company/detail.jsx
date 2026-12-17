import companyStyles from "./styles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { Fragment } from "react";

function CompanyDetailPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, company, jobs }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{companyStyles}</style>}>
      <div className="company-detail tw:max-w-306 tw:my-0 tw:mx-auto">
        <section className="company-detail__hero tw:grid tw:gap-5.5 tw:items-center tw:p-8 tw:rounded-[8px]">
          <div className="company-detail__logo tw:w-29 tw:h-29 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px]">
            {company.logo ? (
              <img src={company.logo || undefined} alt={company.name} />
            ) : (
              <img src="/images/dds_job_logo.svg" alt={company.name} />
            )}
          </div>
          <div className="company-detail__intro">
            <a className="company-detail__back tw:inline-flex tw:items-center tw:gap-[7px] tw:text-brand tw:text-[14px] tw:font-semibold tw:no-underline" href="/company">
              <i className="fa-solid fa-arrow-left" />
              <span>Danh sách công ty</span>
            </a>
            <h1 className="company-detail__name tw:text-ink tw:text-[34px] tw:leading-[1.25] tw:font-bold">{company.name}</h1>
            <p className="company-detail__address tw:flex tw:items-start tw:gap-2 tw:max-w-190 tw:text-muted tw:text-[15px] tw:leading-[1.65]">
              <i className="fa-solid fa-location-dot" />
              <span>{company.address || "Chưa cập nhật địa chỉ"}</span>
            </p>
            <div className="company-detail__meta tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-4">
              <span>
                <i className="fa-solid fa-users" />
                {" "}Quy mô:{" "}
                {company.size || "Đang cập nhật"}
              </span>
              <span>
                <i className="fa-solid fa-envelope" />
                {" "}
                {company.email || "Chưa cập nhật email"}
              </span>
            </div>
          </div>
        </section>
        <div className="company-detail__body tw:grid tw:gap-5.5 tw:mt-6">
          <div className="company-detail__main tw:flex tw:min-w-0 tw:flex-col tw:gap-4.5">
            <section className="company-box">
              <div className="company-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                <i className="fa-solid fa-building" />
                <h2>Giới thiệu công ty</h2>
              </div>
              {company.description ? (
                <p className="company-box__content tw:m-0 tw:text-secondary tw:text-[15px] tw:leading-[1.8]">{company.description}</p>
              ) : (
                <p className="company-box__empty tw:m-0 tw:text-subtle tw:text-[14px] tw:leading-[1.65]">Công ty chưa cập nhật mô tả.</p>
              )}
            </section>
            <section className="company-box">
              <div className="company-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                <i className="fa-solid fa-briefcase" />
                <h2>Việc làm đang tuyển</h2>
              </div>
              {jobs && jobs.length ? (
                <div className="company-detail-jobs tw:grid tw:gap-3">
                  {jobs.map((job, index) => (
                    <Fragment key={index}>
                      <a className="company-detail-job tw:flex tw:items-center tw:justify-between tw:gap-3.5 tw:p-4 tw:rounded-[8px] tw:text-ink tw:no-underline" href={`/jobs/detail/${job.slug}`}>
                        <div>
                          <h3>{job.title}</h3>
                          <p>
                            <i className="fa-solid fa-location-dot" />
                            <span>{job.location || "Chưa cập nhật địa điểm"}</span>
                          </p>
                        </div>
                        <div className="company-detail-job__salary tw:inline-flex tw:items-center tw:gap-2.5 tw:flex-none tw:text-brand tw:text-[14px] tw:font-bold tw:whitespace-nowrap">
                          {job.salaryMin && job.salaryMax ? (
                            <span className="salary-value">{(job.salaryMin / 1000000).toLocaleString()} - {(job.salaryMax / 1000000).toLocaleString()} triệu</span>
                          ) : (
                            <span className="salary-value">Thỏa thuận</span>
                          )}
                          <i className="fa-solid fa-arrow-right" />
                        </div>
                      </a>
                    </Fragment>
                  ))}
                </div>
              ) : (
                <p className="company-box__empty tw:m-0 tw:text-subtle tw:text-[14px] tw:leading-[1.65]">Công ty chưa đăng tuyển việc làm nào.</p>
              )}
            </section>
          </div>
          <aside className="company-detail__aside">
            <section className="company-box company-box--sticky">
              <div className="company-box__head tw:flex tw:items-center tw:gap-2.5 tw:mb-4">
                <i className="fa-solid fa-circle-info" />
                <h2>Thông tin nhanh</h2>
              </div>
              <ul className="company-info tw:list-none tw:flex tw:flex-col tw:gap-3.5 tw:m-0 tw:p-0">
                <li>
                  <span>Website</span>
                  {company.website ? (
                    <a href={company.website} target="_blank">{company.website}</a>
                  ) : (
                    <strong>Chưa cập nhật</strong>
                  )}
                </li>
                <li>
                  <span>Điện thoại</span>
                  <strong>{company.phone || "Chưa cập nhật"}</strong>
                </li>
                <li>
                  <span>Email</span>
                  <strong>{company.email || "Chưa cập nhật"}</strong>
                </li>
                <li>
                  <span>Quy mô</span>
                  <strong>{company.size || "Đang cập nhật"}</strong>
                </li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </ClientLayout>
  );
}

export default CompanyDetailPage;
