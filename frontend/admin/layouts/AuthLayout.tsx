import authStyles from "./authStyles";
import adminStyles from "./styles";
import StyleSheet from "../../styles/StyleSheet";
import typographyStyles from "../../styles/typography";
import type { ReactNode } from "react";
type AuthLayoutProps = {
  children: ReactNode;
  title?: string;
};

function AuthLayout({ children, title }: AuthLayoutProps) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title || "Auth"}</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" />
        <StyleSheet styles={typographyStyles} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <StyleSheet styles={adminStyles} />
        <StyleSheet styles={authStyles} />
      </head>
      <body className="auth-body">
        <div className="auth-page">
          <div className="auth-panel">
            <div className="auth-brand">
              <div className="auth-brand__mark"><i className="fa-solid fa-shield-halved" /></div>
              <div className="auth-brand__text">
                <span>Quản lý tuyển dụng</span>
                <strong>DDS Jobs</strong>
              </div>
            </div>
            <div className="auth-content">{children}</div>
          </div>
        </div>
        <script src="/admin/js/script.js" />
      </body>
    </html>
  );
}

export default AuthLayout;
