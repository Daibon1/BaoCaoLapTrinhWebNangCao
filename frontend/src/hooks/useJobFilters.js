import { useSearchParams } from "react-router";

export function useJobFilters() {
  const [params, setParams] = useSearchParams();

  function update(values) {
    const next = new URLSearchParams(params);
    next.delete("page");
    for (const [key, value] of Object.entries(values)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next);
  }

  function submit(event) {
    event.preventDefault();
    update(Object.fromEntries(new FormData(event.currentTarget)));
  }

  function sortBy(value) {
    const [sortKey, sortValue] = value.split("-");
    update({ sortKey, sortValue });
  }

  return {
    submit,
    sortBy,
    sort: params.has("sortKey") ? [params.get("sortKey"), params.get("sortValue")].join("-") : "",
    removeFilter: key => update({ [key]: "" }),
    clearFilters: () => update({ location: "", type: "" }),
    goToPage: page => update({ page }),
    query: params.toString(),
  };
}
