import Script from "../components/common/Script";
import { createPortal } from "react-dom";
import clientStyles from "../styles/client/styles.css?inline";
import typographyStyles from "../styles/typography.css?inline";
import jobDisplayStyles from "../styles/jobDisplay.css?inline";
import Header from "../components/client/Header";
import headerStyles from "../components/client/headerStyles.css?inline";
import Footer from "../components/client/Footer";

function ClientLayout({ children, pageTitle, styles, scripts, user, keyword, layoutProductsCategory, miniSavedJobs }) {
  return (
    <>
      {createPortal(<>
        <title>{pageTitle || "Website tuyển dụng"}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <style>{typographyStyles}</style>
        <link rel="stylesheet" href="https://unpkg.com/file-upload-with-preview/dist/style.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/viewerjs/1.11.7/viewer.css" />
        <style>{clientStyles}</style>
        <style>{headerStyles}</style>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
        {styles}
        <style>{jobDisplayStyles}</style>
      </>, document.head)}
      <a className="skip-content visually-hidden-focusable" href="#main-content">Đến nội dung chính</a>
      <Header keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} />
      <div id="main-content" className="main" tabIndex={-1}>{children}</div>
      <Footer user={user} />
      <Script src="/socket.io/socket.io.js" />
      <Script src="/js/socket.js" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/viewerjs/1.11.7/viewer.js" />
      {scripts}
    </>
  );
}

export default ClientLayout;
