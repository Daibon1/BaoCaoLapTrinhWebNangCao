import { defineStyles } from "../../../styles/StyleSheet";

const roleStyles = defineStyles([
  [".roles-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".roles-page__header", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "14px",
  }],

  [".roles-page__title", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minWidth: "0",
  }],

  [".roles-page__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "44px",
    height: "44px",
    flex: "0 0 44px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#059669",
  }],

  [".roles-page__title h1", {
    margin: "0",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".roles-page__title p", {
    margin: "3px 0 0",
    color: "#64748b",
    fontSize: "13px",
  }],

  [".roles-page__create", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    minHeight: "40px",
    padding: "9px 14px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".roles-summary", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
    marginBottom: "14px",
  }],

  [".roles-summary__card", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".roles-summary__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "42px",
    height: "42px",
    flex: "0 0 42px",
    borderRadius: "10px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".roles-summary__card:nth-child(2) .roles-summary__icon", {
    background: "#eaf7ef",
    color: "#198754",
  }],

  [".roles-summary__card:nth-child(3) .roles-summary__icon", {
    background: "#fff7ed",
    color: "#f97316",
  }],

  [".roles-summary__content", {
    display: "flex",
    flexDirection: "column",
    minWidth: "0",
  }],

  [".roles-summary__content span", {
    color: "#475569",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".roles-summary__content strong", {
    color: "#172033",
    fontSize: "26px",
    lineHeight: "1.15",
    fontWeight: "700",
  }],

  [".roles-shell", {
    overflow: "hidden",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".roles-shell__top", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".roles-shell__top h2", {
    margin: "0",
    fontSize: "17px",
    fontWeight: "700",
  }],

  [".roles-shell__meta", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 10px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#475569",
    fontSize: "13px",
    whiteSpace: "nowrap",
  }],

  [".roles-table", {
    width: "100%",
    tableLayout: "fixed",
  }],

  [".roles-table thead th:nth-child(1),\n.roles-table tbody td:nth-child(1)", {
    width: "58px",
  }],

  [".roles-table thead th:nth-child(2),\n.roles-table tbody td:nth-child(2)", {
    width: "220px",
  }],

  [".roles-table thead th:nth-child(4),\n.roles-table tbody td:nth-child(4)", {
    width: "210px",
  }],

  [".roles-table thead th", {
    padding: "11px 12px",
    background: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
    color: "#475569",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
  }],

  [".roles-table tbody td", {
    padding: "12px",
    borderBottom: "1px solid #edf2f7",
    color: "#334155",
    fontSize: "13px",
    verticalAlign: "middle",
  }],

  [".roles-table tbody tr:last-child td", {
    borderBottom: "0",
  }],

  [".roles-table tbody tr:hover", {
    background: "#f8fbff",
  }],

  [".roles-index", {
    color: "#64748b",
    fontWeight: "700",
  }],

  [".roles-name", {
    display: "inline-flex",
    alignItems: "center",
    gap: "9px",
    minWidth: "0",
    color: "#172033",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".roles-name i", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28px",
    height: "28px",
    flex: "0 0 28px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#059669",
    fontSize: "12px",
  }],

  [".roles-description", {
    maxWidth: "100%",
    overflow: "hidden",
    color: "#475569",
    fontSize: "13px",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".roles-actions", {
    display: "flex",
    justifyContent: "flex-end",
    gap: "6px",
    whiteSpace: "nowrap",
  }],

  [".roles-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "5px",
    minHeight: "30px",
    padding: "5px 9px",
    borderRadius: "7px",
    fontSize: "12px",
  }],

  [".roles-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "210px",
    color: "#64748b",
    textAlign: "center",
  }],

  [".roles-empty i", {
    marginBottom: "10px",
    color: "#94a3b8",
    fontSize: "34px",
  }],

  [".roles-empty h3", {
    margin: "0",
    color: "#172033",
    fontSize: "18px",
  }],

  ["@media (max-width: 992px)", [
    [".roles-summary", {
      gridTemplateColumns: "1fr",
    }],

    [".roles-shell__top,\n  .roles-page__header", {
      alignItems: "stretch",
      flexDirection: "column",
    }],
  ]],

  ["@media (max-width: 768px)", [
    [".roles-page", {
      padding: "12px",
    }],

    [".roles-table", {
      minWidth: "760px",
    }],
  ]],
]);

export default roleStyles;
