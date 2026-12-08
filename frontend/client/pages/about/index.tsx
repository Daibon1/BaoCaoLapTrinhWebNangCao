import type { ClientViewProps } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";

type AboutPageProps = ClientViewProps & {
  activeJobs: number;
  activeCompanies: number;
};

type AboutContentProps = {
  activeJobs: number;
  activeCompanies: number;
};

function AboutPage({ activeJobs, activeCompanies, ...layout }: AboutPageProps) {
  return (
    <ClientLayout {...layout}>
      <AboutContent activeJobs={activeJobs} activeCompanies={activeCompanies} />
    </ClientLayout>
  );
}

function AboutContent({ activeJobs, activeCompanies }: AboutContentProps) {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-hero__content">
          <span className="about-eyebrow">DDS Jobs</span>
          <h1>Kết nối ứng viên phù hợp với cơ hội việc làm đáng tin cậy</h1>
          <p>DDS Jobs giúp ứng viên tìm kiếm, lưu và ứng tuyển công việc nhanh hơn; đồng thời hỗ trợ nhà tuyển dụng quản lý hồ sơ rõ ràng hơn trong một hệ thống thống nhất.</p>
          <div className="about-hero__actions">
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
        <div className="about-hero__panel">
          <div className="about-brand-card">
            <img src="/images/dds_job_logo.svg" alt="DDS Jobs" />
            <div>
              <strong>DDS Jobs</strong>
              <span>Nền tảng tuyển dụng trực tuyến</span>
            </div>
          </div>
          <div className="about-mini-grid">
            <div className="about-mini-card">
              <i className="fa-solid fa-briefcase" />
              <strong>{activeJobs}+</strong>
              <span>Việc làm đang mở</span>
            </div>
            <div className="about-mini-card">
              <i className="fa-solid fa-building" />
              <strong>{activeCompanies}+</strong>
              <span>Công ty hoạt động</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-section">
        <div className="about-section__head">
          <span className="about-eyebrow">Giá trị cốt lõi</span>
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
      <section className="about-band">
        <div className="about-band__content">
          <span className="about-eyebrow">Dành cho hai phía</span>
          <h2>Một trải nghiệm thống nhất cho ứng viên và nhà tuyển dụng</h2>
          <p>Từ khám phá việc làm, nộp CV, lưu công việc đến duyệt hồ sơ ứng tuyển, DDS Jobs được xây dựng để các thao tác chính diễn ra nhanh, dễ kiểm soát và ít bị gián đoạn.</p>
        </div>
        <div className="about-checklist">
          <div className="about-check">
            <i className="fa-solid fa-circle-check" />
            <span>Hồ sơ ứng tuyển được lưu theo từng công việc</span>
          </div>
          <div className="about-check">
            <i className="fa-solid fa-circle-check" />
            <span>Doanh nghiệp quản lý tin tuyển dụng trong trang quản trị</span>
          </div>
          <div className="about-check">
            <i className="fa-solid fa-circle-check" />
            <span>Ứng viên đăng nhập để lưu việc và theo dõi lịch sử ứng tuyển</span>
          </div>
        </div>
      </section>
      <section className="about-section">
        <div className="about-section__head">
          <span className="about-eyebrow">Quy trình</span>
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
      <section className="about-cta">
        <div>
          <span className="about-eyebrow">Bắt đầu</span>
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
