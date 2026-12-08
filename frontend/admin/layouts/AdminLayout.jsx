const Header = require("../partials/header.jsx");
const Sidebar = require("../partials/sidebar.jsx");

function AdminLayout({ children, title, styles, user, role, prefixAdmin, currentUrl }) {
  const canAccessAdmin = role?.permissions?.length > 0;

  return (
    <html lang="vi">
      <head>
        <meta charSet="UTF-8" />
        <title>{title || "Admin"}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <link rel="stylesheet" href="/admin/css/style.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" />
        <link rel="stylesheet" href="/admin/css/dashboard.css" />
        {styles}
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

module.exports = AdminLayout;
