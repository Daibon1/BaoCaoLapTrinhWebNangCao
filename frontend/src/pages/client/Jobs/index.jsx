import searchStyles from "./searchStyles.css?inline";
import ClientLayout from "../../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../../components/common/Alert";
import FormSearch from "../../../features/jobs/FormSearch";

function JobsPage({
  pageTitle,
  user,
  keyword,
  layoutProductsCategory,
  miniSavedJobs,
  messages,
  jobs,
  filterLocation,
  filterType,
  pagination,
}) {
  return (
    <ClientLayout pageTitle={pageTitle} user={user} keyword={keyword} layoutProductsCategory={layoutProductsCategory} miniSavedJobs={miniSavedJobs} styles={<style>{searchStyles}</style>}>
      <>
        <AlertSuccess time={3000} messages={messages} />
        <AlertError time={3000} messages={messages} />
        <FormSearch miniSavedJobs={miniSavedJobs} keyword={keyword} jobs={jobs} filterLocation={filterLocation} filterType={filterType} pagination={pagination} />
      </>
    </ClientLayout>
  );
}

export default JobsPage;
