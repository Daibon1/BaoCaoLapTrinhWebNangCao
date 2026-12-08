const ClientLayout = require("../../layouts/ClientLayout.jsx");
const { AlertSuccess, AlertError } = require("../../mixins/alert.jsx");
const FormSearch = require("../../mixins/form-search.jsx");

function JobsPage({ pageTitle, user, keyword, layoutProductsCategory, miniSavedJobs, messages, jobs, filterLocation, filterType, pagination }) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={(<link rel="stylesheet" href="/css/form-search.css" />)}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <FormSearch keyword={keyword} jobs={jobs} filterLocation={filterLocation} filterType={filterType} pagination={pagination} />
        <script src="/js/jobs.js" />
      </>
    </ClientLayout>
  );
}

module.exports = JobsPage;
