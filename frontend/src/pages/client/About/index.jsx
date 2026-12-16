import ClientLayout from "../../../layouts/ClientLayout";

function AboutPage({ activeJobs, activeCompanies, ...layout }) {
  return (
    <ClientLayout {...layout}>
      <AboutContent activeJobs={activeJobs} activeCompanies={activeCompanies} />
    </ClientLayout>
  );
}

function AboutContent({ activeJobs, activeCompanies }) {
  return (
    <div className="about-page tw:max-w-295 tw:my-0 tw:mx-auto">
      <section className="about-hero tw:grid tw:gap-7 tw:items-stretch tw:p-9.5 tw:rounded-[8px]">
        <div className="about-hero__content tw:flex tw:flex-col tw:justify-center">
          <span className="about-eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold tw:leading-[1.35]">DDS Jobs</span>
          <h1>Kết nối ứng viên phù hợp với cơ hội việc làm đáng tin cậy</h1>
          <p>DDS Jobs giúp ứng viên tìm kiếm, lưu và ứng tuyển công việc nhanh hơn; đồng thời hỗ trợ nhà tuyển dụng quản lý hồ sơ rõ ràng hơn trong một hệ thống thống nhất.</p>
          <div className="about-hero__actions tw:flex tw:flex-wrap tw:gap-2.5 tw:mt-6">
            <a className="about-btn about-btn--primary" href="/jobs">
              <i className="fa-solid fa-magnifying-glass" />
              <span>Tìm việc ngay</span>
            </a>
            <a className="about-btn about-btn--secondary" href="/employer/register">
              <i className="fa-solid fa-building-user" />
              <span>Đăng ký tuyển dụng</span>
            </a>
          </div>
        </div>
        <div className="about-hero__panel tw:flex tw:flex-col tw:gap-3">
          <div className="about-brand-card tw:min-h-52.5 tw:flex tw:flex-col tw:justify-end tw:gap-3.5 tw:p-5 tw:text-white">
            <img src="/images/dds_job_logo.svg" alt="DDS Jobs" />
            <div>
              <strong>DDS Jobs</strong>
              <span>Nền tảng tuyển dụng trực tuyến</span>
            </div>
          </div>
          <div className="about-mini-grid tw:grid tw:gap-3">
            <div className="about-mini-card tw:p-4">
              <i className="fa-solid fa-briefcase" />
              <strong>{activeJobs}+</strong>
              <span>Việc làm đang mở</span>
            </div>
            <div className="about-mini-card tw:p-4">
              <i className="fa-solid fa-building" />
              <strong>{activeCompanies}+</strong>
              <span>Công ty hoạt động</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-section">
        <div className="about-section__head tw:mb-3.5">
          <span className="about-eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold tw:leading-[1.35]">Giá trị cốt lõi</span>
          <h2>Tập trung vào quy trình tuyển dụng thực tế</h2>
        </div>
        <div className="about-values">
          <div className="about-value">
            <i className="fa-solid fa-filter-circle-dollar" />
            <h3>Tìm kiếm có trọng tâm</h3>
            <p>Bộ lọc theo từ khóa, địa điểm và nhóm công việc giúp ứng viên thu hẹp lựa chọn thay vì lướt qua quá nhiều tin không phù hợp.</p>
          </div>
          <div className="about-value">
            <i className="fa-solid fa-bookmark" />
            <h3>Theo dõi cơ hội quan tâm</h3>
            <p>Ứng viên có thể lưu việc làm, xem lại danh sách đã ứng tuyển và chủ động quản lý các cơ hội đang theo đuổi.</p>
          </div>
          <div className="about-value">
            <i className="fa-solid fa-user-check" />
            <h3>Duyệt hồ sơ rõ ràng</h3>
            <p>Nhà tuyển dụng có khu vực quản trị để theo dõi hồ sơ, cập nhật trạng thái và phản hồi ứng viên theo từng vòng xử lý.</p>
          </div>
        </div>
      </section>
      <section className="about-band tw:grid tw:gap-6 tw:items-center tw:p-7 tw:rounded-[8px]">
        <div className="about-band__content">
          <span className="about-eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold tw:leading-[1.35]">Dành cho hai phía</span>
          <h2>Một trải nghiệm thống nhất cho ứng viên và nhà tuyển dụng</h2>
          <p>Từ khám phá việc làm, nộp CV, lưu công việc đến duyệt hồ sơ ứng tuyển, DDS Jobs được xây dựng để các thao tác chính diễn ra nhanh, dễ kiểm soát và ít bị gián đoạn.</p>
        </div>
        <div className="about-checklist tw:flex tw:flex-col tw:gap-2.5">
          <div className="about-check tw:flex tw:items-start tw:gap-2.5 tw:p-3 tw:rounded-[8px] tw:text-body tw:text-[14px] tw:font-medium">
            <i className="fa-solid fa-circle-check" />
            <span>Hồ sơ ứng tuyển được lưu theo từng công việc</span>
          </div>
          <div className="about-check tw:flex tw:items-start tw:gap-2.5 tw:p-3 tw:rounded-[8px] tw:text-body tw:text-[14px] tw:font-medium">
            <i className="fa-solid fa-circle-check" />
            <span>Doanh nghiệp quản lý tin tuyển dụng trong trang quản trị</span>
          </div>
          <div className="about-check tw:flex tw:items-start tw:gap-2.5 tw:p-3 tw:rounded-[8px] tw:text-body tw:text-[14px] tw:font-medium">
            <i className="fa-solid fa-circle-check" />
            <span>Ứng viên đăng nhập để lưu việc và theo dõi lịch sử ứng tuyển</span>
          </div>
        </div>
      </section>
      <section className="about-section">
        <div className="about-section__head tw:mb-3.5">
          <span className="about-eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold tw:leading-[1.35]">Quy trình</span>
          <h2>Cách DDS Jobs vận hành</h2>
        </div>
        <div className="about-steps">
          <div className="about-step">
            <span>01</span>
            <h3>Khám phá việc làm</h3>
            <p>Ứng viên tìm kiếm công việc theo nhu cầu, xem chi tiết vị trí, mức lương, kỹ năng và thông tin công ty.</p>
          </div>
          <div className="about-step">
            <span>02</span>
            <h3>Ứng tuyển và lưu hồ sơ</h3>
            <p>Người dùng nộp CV, viết thư giới thiệu và lưu lại các vị trí muốn theo dõi thêm.</p>
          </div>
          <div className="about-step">
            <span>03</span>
            <h3>Nhà tuyển dụng xử lý</h3>
            <p>Hồ sơ được chuyển vào trang duyệt ứng viên để cập nhật trạng thái như phỏng vấn, chấp nhận hoặc từ chối.</p>
          </div>
        </div>
      </section>
      <section className="about-cta tw:flex tw:items-center tw:justify-between tw:gap-4.5 tw:p-6.5 tw:rounded-[8px]">
        <div>
          <span className="about-eyebrow tw:inline-flex tw:items-center tw:min-h-7 tw:py-[5px] tw:px-2.5 tw:rounded-[8px] tw:text-[#047857] tw:text-[12px] tw:font-semibold tw:leading-[1.35]">Bắt đầu</span>
          <h2>Sẵn sàng tìm cơ hội phù hợp hơn?</h2>
        </div>
        <a className="about-btn about-btn--primary" href="/jobs">
          <i className="fa-solid fa-arrow-right" />
          <span>Xem việc làm</span>
        </a>
      </section>
    </div>
  );
}

export default AboutPage;
