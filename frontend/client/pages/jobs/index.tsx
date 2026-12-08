import type { ClientViewProps, FilterOption, FlashMessages, Job, PaginationState } from "../../../view-types";
import ClientLayout from "../../layouts/ClientLayout";
import { AlertSuccess, AlertError } from "../../mixins/alert";
import FormSearch from "../../mixins/form-search";

type JobsPageProps = ClientViewProps & {
  messages?: FlashMessages;
  jobs: Job[];
  filterLocation: FilterOption[];
  filterType: FilterOption[];
  pagination: PaginationState;
};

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
}: JobsPageProps) {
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

export default JobsPage;
