import { SessionContext } from "../stores/session";
import { createBrowserRouter, useLoaderData, useRouteError } from "react-router";
import { loadPage } from "../services/api";
import clientRoutes from "./clientRoutes";
import adminRoutes from "./adminRoutes";

function PageError() {
  const error = useRouteError();
  const message = error.status === 404 ? "Không tìm thấy trang."
    : error.status === 403 ? "Bạn không có quyền truy cập."
    : "Không tải được trang. Vui lòng thử lại.";
  return <main className="page-state"><img src="/images/dds_job_logo.svg" alt="DDS Jobs" /><h1>{message}</h1><a href="/">Về trang chủ</a></main>;
}

const routes = Object.entries({ ...clientRoutes, ...adminRoutes }).map(([path, load]) => ({
  path,
  loader: loadPage,
  lazy: async () => {
    const { default: Page } = await load();
    function PageRoute() {
      const data = useLoaderData();
      return (
        <SessionContext.Provider value={{ user: data.user, role: data.role }}>
          <Page {...data} />
        </SessionContext.Provider>
      );
    }
    return { Component: PageRoute };
  },
}));

export const router = createBrowserRouter([{
  children: routes,
  ErrorBoundary: PageError,
  HydrateFallback: () => <div className="page-state" role="status"><img src="/images/dds_job_logo.svg" alt="DDS Jobs" />Đang tải…</div>,
}]);
