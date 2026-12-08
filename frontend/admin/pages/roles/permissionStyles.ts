import { defineStyles } from "../../../styles/StyleSheet";

const permissionStyles = defineStyles([
  [".permissions-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".permissions-page__header", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "14px",
  }],

  [".permissions-page__title", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minWidth: "0",
  }],

  [".permissions-page__icon", {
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

  [".permissions-page__title h1", {
    margin: "0",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".permissions-page__title p", {
    margin: "3px 0 0",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "400",
  }],

  [".permissions-page__save", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    minHeight: "40px",
    padding: "9px 14px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    whiteSpace: "nowrap",
  }],

  [".permissions-summary", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
    marginBottom: "14px",
  }],

  [".permissions-summary__card", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".permissions-summary__icon", {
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

  [".permissions-summary__card:nth-child(2) .permissions-summary__icon", {
    background: "#eaf7ef",
    color: "#198754",
  }],

  [".permissions-summary__card:nth-child(3) .permissions-summary__icon", {
    background: "#fff7ed",
    color: "#f97316",
  }],

  [".permissions-summary__content", {
    display: "flex",
    flexDirection: "column",
    minWidth: "0",
  }],

  [".permissions-summary__content span", {
    color: "#475569",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".permissions-summary__content strong", {
    color: "#172033",
    fontSize: "24px",
    lineHeight: "1.15",
    fontWeight: "700",
  }],

  [".permissions-shell", {
    overflow: "hidden",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".permissions-shell__top", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".permissions-shell__top h2", {
    margin: "0",
    fontSize: "17px",
    fontWeight: "700",
  }],

  [".permissions-shell__meta", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 10px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#475569",
    fontSize: "13px",
    fontWeight: "400",
    whiteSpace: "nowrap",
  }],

  [".permissions-table", {
    minWidth: "900px",
    width: "100%",
  }],

  [".permissions-table thead th", {
    position: "sticky",
    top: "0",
    zIndex: "1",
    padding: "11px 12px",
    background: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
    color: "#475569",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    verticalAlign: "middle",
  }],

  [".permissions-table tbody td", {
    padding: "10px 12px",
    borderBottom: "1px solid #edf2f7",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "400",
    verticalAlign: "middle",
  }],

  [".permissions-table tbody tr:hover", {
    background: "#f8fbff",
  }],

  [".permissions-table tbody tr:last-child td", {
    borderBottom: "0",
  }],

  [".permissions-table tbody tr:not([data-name]) td,\n.permissions-group-row td", {
    background: "#f8fafc",
    color: "#172033",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: ".03em",
  }],

  [".permissions-table input[type=\"checkbox\"]", {
    width: "18px",
    height: "18px",
    cursor: "pointer",
    accentColor: "#059669",
  }],

  [".permissions-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "210px",
    color: "#64748b",
    textAlign: "center",
  }],

  [".permissions-empty i", {
    marginBottom: "10px",
    color: "#94a3b8",
    fontSize: "34px",
  }],

  [".permissions-empty h3", {
    margin: "0",
    color: "#172033",
    fontSize: "18px",
  }],

  ["@media (max-width: 992px)", [
    [".permissions-summary", {
      gridTemplateColumns: "1fr",
    }],

    [".permissions-page__header,\n  .permissions-shell__top", {
      alignItems: "stretch",
      flexDirection: "column",
    }],
  ]],

  ["@media (max-width: 768px)", [
    [".permissions-page", {
      padding: "12px",
    }],
  ]],
]);

export default permissionStyles;
