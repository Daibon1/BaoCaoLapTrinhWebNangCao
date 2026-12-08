import type { StatusFilter } from "../../view-types";
type FilterStatusProps = {
  filterStatus: StatusFilter[];
  currentUrl?: string;
};

function FilterStatus({ filterStatus, currentUrl }: FilterStatusProps) {
  return (
    <div className="filter-status">
      {filterStatus.map(item => {
        const url = new URL(currentUrl || "/", "http://localhost");
        if (item.status) {
          url.searchParams.set("status", item.status);
        } else {
          url.searchParams.delete("status");
        }
        url.searchParams.set("page", "1");

        return (
          <a
            key={item.status}
            className={item.class ? `btn ${item.class}` : "btn"}
            href={url.pathname + url.search}
            button-{...{ status: item.status }}
          >
            {item.name}
          </a>
        );
      })}
    </div>
  );
}

export default FilterStatus;
