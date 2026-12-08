import dashboardStyles from "./dashboardStyles";
import adminStyles from "./styles";
import StyleSheet from "../../styles/StyleSheet";
import typographyStyles from "../../styles/typography";
import jobDisplayStyles from "../../styles/jobDisplay";
import type { AdminViewProps } from "../../view-types";
import type { ReactNode } from "react";
import Header from "../partials/header";
import Sidebar from "../partials/sidebar";

type AdminLayoutProps = AdminViewProps & {
  children: () => ReactNode;
  styles?: ReactNode;
};

function AdminLayout({ children, title, styles, user, role, prefixAdmin, currentUrl }: AdminLayoutProps) {
  const canAccessAdmin = role?.permissions?.length > 0;

  return (
    <html lang="vi">
      <head>
        <meta charSet="UTF-8" />
        <title>{title || "Admin"}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <StyleSheet styles={typographyStyles} />
        <StyleSheet styles={adminStyles} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <StyleSheet styles={dashboardStyles} />
        {styles}
        <StyleSheet styles={jobDisplayStyles} />
      </head>
      <body>
        {canAccessAdmin ? (
          <>
            <Header prefixAdmin={prefixAdmin} role={role} user={user} />
            <div className="admin-layout">
              <Sidebar prefixAdmin={prefixAdmin} role={role} user={user} currentUrl={currentUrl} />
              <main className="main">{children()}</main>
            </div>
            <script src="/admin/js/script.js" />
            <script
              src="https://cdn.tiny.cloud/1/qzrvr6li0ogxfmetlhrz141aqk1vwsl8dvfo28lnqla5n259/tinymce/8/tinymce.min.js"
              referrerPolicy="origin"
              crossOrigin="anonymous"
            />
            <script src="/admin/js/tinymce-config.js" />
            <script src="https://cdn.jsdelivr.net/npm/chart.js" />
            <script src="/admin/js/dashboard.js" />
          </>
        ) : (
          <h2>Không có quyền truy cập</h2>
        )}
      </body>
    </html>
  );
}

export default AdminLayout;
