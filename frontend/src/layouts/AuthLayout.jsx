import { useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import authStyles from "../styles/admin/authStyles.css?inline";
import adminStyles from "../styles/admin/styles.css?inline";
import typographyStyles from "../styles/typography.css?inline";

function AuthLayout({ children, title }) {
  useLayoutEffect(() => {
    document.body.classList.add("auth-body");
    return () => document.body.classList.remove("auth-body");
  }, []);

  return (
    <>
      {createPortal(<>
        <title>{title || "Auth"}</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" />
        <style>{typographyStyles}</style>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <style>{adminStyles}</style>
        <style>{authStyles}</style>
      </>, document.head)}
      <div className="auth-page tw:flex tw:items-center tw:justify-center tw:py-7 tw:px-3.5">
        <div className="auth-panel tw:overflow-hidden tw:rounded-[8px]">
          <div className="auth-brand tw:flex tw:items-center tw:gap-3 tw:py-4.5 tw:px-5">
            <div className="auth-brand__mark tw:w-11 tw:h-11 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px] tw:text-brand tw:text-[20px]"><i className="fa-solid fa-shield-halved" /></div>
            <div className="auth-brand__text tw:flex tw:flex-col tw:gap-0.5">
              <span>Quản lý tuyển dụng</span>
              <strong>DDS Jobs</strong>
            </div>
          </div>
          <div className="auth-content">{children}</div>
        </div>
      </div>
    </>
  );
}

export default AuthLayout;
