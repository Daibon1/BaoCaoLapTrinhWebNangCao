import StyleSheet from "../../../styles/StyleSheet";
import companyStyles from "./styles";
import type { ClientViewProps, Company, Job } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { Fragment } from "react";

type CompanyDetailPageProps = ClientViewProps & {
  company: Company;
  jobs: Job[];
};

function CompanyDetailPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, company, jobs }: CompanyDetailPageProps) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<StyleSheet styles={companyStyles} />}>
      <div className="company-detail">
        <section className="company-detail__hero">
          <div className="company-detail__logo">
            {company.logo ? (
              <img src={company.logo || undefined} alt={company.name} />
            ) : (
              <img src="/images/company-default.png" alt={company.name} />
            )}
          </div>
          <div className="company-detail__intro">
            <a className="company-detail__back" href="/company">
              <i className="fa-solid fa-arrow-left" />
              <span>Danh sách công ty</span>
            </a>
            <h1 className="company-detail__name">{company.name}</h1>
            <p className="company-detail__address">
              <i className="fa-solid fa-location-dot" />
              <span>{company.address || "Chưa cập nhật địa chỉ"}</span>
            </p>
            <div className="company-detail__meta">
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
        <div className="company-detail__body">
          <div className="company-detail__main">
            <section className="company-box">
              <div className="company-box__head">
                <i className="fa-solid fa-building" />
                <h2>Giới thiệu công ty</h2>
              </div>
              {company.description ? (
                <p className="company-box__content">{company.description}</p>
              ) : (
                <p className="company-box__empty">Công ty chưa cập nhật mô tả.</p>
              )}
            </section>
            <section className="company-box">
              <div className="company-box__head">
                <i className="fa-solid fa-briefcase" />
                <h2>Việc làm đang tuyển</h2>
              </div>
              {jobs && jobs.length ? (
                <div className="company-detail-jobs">
                  {jobs.map((job, index) => (
                    <Fragment key={index}>
                      <a className="company-detail-job" href={`/jobs/detail/${job.slug}`}>
                        <div>
                          <h3>{job.title}</h3>
                          <p>
                            <i className="fa-solid fa-location-dot" />
                            <span>{job.location || "Chưa cập nhật địa điểm"}</span>
                          </p>
                        </div>
                        <div className="company-detail-job__salary">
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
                <p className="company-box__empty">Công ty chưa đăng tuyển việc làm nào.</p>
              )}
            </section>
          </div>
          <aside className="company-detail__aside">
            <section className="company-box company-box--sticky">
              <div className="company-box__head">
                <i className="fa-solid fa-circle-info" />
                <h2>Thông tin nhanh</h2>
              </div>
              <ul className="company-info">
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
