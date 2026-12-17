import { useState } from "react";
import ProtectedRoute from "../routes/ProtectedRoute";
import Script from "../components/common/Script";
import { createPortal } from "react-dom";
import dashboardStyles from "../styles/admin/dashboardStyles.css?inline";
import adminStyles from "../styles/admin/styles.css?inline";
import typographyStyles from "../styles/typography.css?inline";
import jobDisplayStyles from "../styles/jobDisplay.css?inline";
import Header from "../components/admin/Header";
import Sidebar from "../components/admin/Sidebar";

function AdminLayout({ children, title, styles, user, role, prefixAdmin, currentUrl }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <>
      {createPortal(<>
        <title>{title || "Admin"}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <style>{typographyStyles}</style>
        <style>{adminStyles}</style>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <style>{dashboardStyles}</style>
        {styles}
        <style>{jobDisplayStyles}</style>
      </>, document.head)}
      <ProtectedRoute>
        <Header prefixAdmin={prefixAdmin} role={role} user={user} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
        <div className={`admin-layout tw:flex${collapsed ? " admin-layout--collapsed" : ""}`}>
          <Sidebar prefixAdmin={prefixAdmin} role={role} user={user} currentUrl={currentUrl} />
          <main className="main">{children()}</main>
        </div>
        <Script src="/admin/js/script.js" />
        <Script src="/tinymce/tinymce.min.js" />
        <Script src="/admin/js/tinymce-config.js" />
      </ProtectedRoute>
    </>
  );
}

export default AdminLayout;
