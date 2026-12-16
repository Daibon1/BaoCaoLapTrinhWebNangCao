import { redirectDocument } from "react-router";

export async function getPageData(request) {
  const { pathname, search } = new URL(request.url);
  const response = await fetch(`/api${pathname}${search}`, {
    signal: request.signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw response;
  return response.json();
}

export async function loadPage({ request }) {
  const { pathname, search } = new URL(request.url);
  const data = await getPageData(request);
  if (data.redirect) return redirectDocument(data.redirect);
  return { ...data, currentUrl: pathname + search, prefixAdmin: "admin" };
}
