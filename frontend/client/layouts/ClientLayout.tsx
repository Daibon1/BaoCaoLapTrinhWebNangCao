import clientStyles from "./styles";
import StyleSheet from "../../styles/StyleSheet";
import typographyStyles from "../../styles/typography";
import jobDisplayStyles from "../../styles/jobDisplay";
import type { ClientViewProps } from "../../view-types";
import type { ReactNode } from "react";
import Header from "../partials/header";
import headerStyles from "../partials/headerStyles";
import Footer from "../partials/footer";

type ClientLayoutProps = ClientViewProps & {
  children: ReactNode;
  styles?: ReactNode;
  scripts?: ReactNode;
};

function ClientLayout({ children, pageTitle, styles, scripts, user, keyword, layoutProductsCategory, miniSavedJobs }: ClientLayoutProps) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{pageTitle || "Website tuyển dụng"}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.3/dist/css/bootstrap.min.css" rel="stylesheet" />
        <StyleSheet styles={typographyStyles} />
        <link rel="stylesheet" href="https://unpkg.com/file-upload-with-preview/dist/style.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/viewerjs/1.11.7/viewer.css" />
        <StyleSheet styles={clientStyles} />
        <StyleSheet styles={headerStyles} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
        {styles}
        <StyleSheet styles={jobDisplayStyles} />
      </head>
      <body>
        <Header user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} />
        <div className="main">{children}</div>
        <Footer user={user} />
        <script src="/js/script.js" />
        <script src="/socket.io/socket.io.js" />
        <script src="/js/socket.js" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/viewerjs/1.11.7/viewer.js" />
        {scripts}
      </body>
    </html>
  );
}

export default ClientLayout;
