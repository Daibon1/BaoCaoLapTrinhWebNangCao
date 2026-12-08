import { defineStyles } from "../../../styles/StyleSheet";

const approvalStyles = defineStyles([
  [".approval-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".approval-page__header", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "14px",
  }],

  [".approval-page__title", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minWidth: "0",
  }],

  [".approval-page__icon", {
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

  [".approval-page__title h1", {
    margin: "0",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".approval-page__title p", {
    margin: "3px 0 0",
    color: "#64748b",
    fontSize: "13px",
  }],

  [".approval-summary", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
    marginBottom: "14px",
  }],

  [".approval-summary__card", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".approval-summary__icon", {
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

  [".approval-summary__card:nth-child(2) .approval-summary__icon", {
    background: "#fff7ed",
    color: "#f97316",
  }],

  [".approval-summary__card:nth-child(3) .approval-summary__icon", {
    background: "#eaf7ef",
    color: "#198754",
  }],

  [".approval-summary__content", {
    display: "flex",
    flexDirection: "column",
    minWidth: "0",
  }],

  [".approval-summary__content span", {
    color: "#475569",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".approval-summary__content strong", {
    color: "#172033",
    fontSize: "24px",
    lineHeight: "1.15",
    fontWeight: "700",
  }],

  [".approval-filter", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "8px",
    padding: "12px",
    marginBottom: "12px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 8px 20px rgba(15, 23, 42, .04)",
  }],

  [".approval-filter__field", {
    position: "relative",
    minWidth: "170px",
  }],

  [".approval-filter__field--search", {
    flex: "1",
    minWidth: "240px",
  }],

  [".approval-filter__field i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    zIndex: "1",
    color: "#94a3b8",
    fontSize: "14px",
  }],

  [".approval-filter__field .form-control,\n.approval-filter__field .form-select", {
    height: "40px",
    paddingLeft: "38px",
    borderColor: "#d7dde8",
    borderRadius: "8px",
  }],

  [".approval-filter__field .form-control:focus,\n.approval-filter__field .form-select:focus", {
    borderColor: "#059669",
    boxShadow: "0 0 0 3px rgba(5, 150, 105, .12)",
  }],

  [".approval-filter .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "40px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".approval-shell", {
    overflow: "hidden",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".approval-shell__top", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".approval-shell__top h2", {
    margin: "0",
    fontSize: "17px",
    fontWeight: "700",
  }],

  [".approval-shell__meta", {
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

  [".approval-table", {
    width: "100%",
    tableLayout: "fixed",
  }],

  [".approval-table thead th:nth-child(1),\n.approval-table tbody td:nth-child(1)", {
    width: "230px",
  }],

  [".approval-table thead th:nth-child(2),\n.approval-table tbody td:nth-child(2)", {
    width: "210px",
  }],

  [".approval-table thead th:nth-child(3),\n.approval-table tbody td:nth-child(3)", {
    width: "130px",
  }],

  [".approval-table thead th:nth-child(4),\n.approval-table tbody td:nth-child(4)", {
    width: "110px",
  }],

  [".approval-table thead th:nth-child(5),\n.approval-table tbody td:nth-child(5)", {
    width: "105px",
  }],

  [".approval-table thead th:nth-child(6),\n.approval-table tbody td:nth-child(6)", {
    width: "210px",
  }],

  [".approval-table thead th", {
    padding: "10px 12px",
    background: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
    color: "#475569",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    verticalAlign: "middle",
  }],

  [".approval-table tbody td", {
    padding: "10px 12px",
    borderBottom: "1px solid #edf2f7",
    color: "#334155",
    fontSize: "13px",
    verticalAlign: "middle",
  }],

  [".approval-table tbody tr:hover", {
    background: "#f8fbff",
  }],

  [".approval-profile-links", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "6px",
  }],

  [".approval-candidate", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: "0",
  }],

  [".approval-avatar", {
    width: "40px",
    height: "40px",
    flex: "0 0 40px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    overflow: "hidden",
    background: "#f8fafc",
  }],

  [".approval-avatar img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }],

  [".approval-candidate__info", {
    display: "flex",
    flexDirection: "column",
    minWidth: "0",
  }],

  [".approval-candidate__info strong,\n.approval-job", {
    color: "#172033",
    fontSize: "14px",
    fontWeight: "700",
    overflow: "hidden",
    textDecoration: "none",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".approval-candidate__info span", {
    color: "#64748b",
    fontSize: "12px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".approval-job:hover,\n.cover-preview:hover", {
    color: "#0d6efd",
  }],

  [".approval-cv", {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    minHeight: "30px",
    padding: "5px 8px",
    borderRadius: "7px",
    background: "#e9f2ff",
    color: "#0d6efd",
    fontSize: "12px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".approval-cv:hover", {
    background: "#dbeafe",
    color: "#0d6efd",
  }],

  [".approval-cover", {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    minHeight: "30px",
    padding: "5px 8px",
    borderRadius: "7px",
    background: "#f8fafc",
    color: "#0d6efd",
    fontSize: "12px",
    fontWeight: "500",
    cursor: "pointer",
  }],

  [".approval-muted", {
    color: "#94a3b8",
    fontSize: "13px",
  }],

  [".approval-status", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "28px",
    padding: "4px 8px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "capitalize",
    whiteSpace: "nowrap",
  }],

  [".approval-status--pending", {
    background: "#fff7ed",
    color: "#c2410c",
  }],

  [".approval-status--reviewing", {
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".approval-status--interview", {
    background: "#eef2ff",
    color: "#4f46e5",
  }],

  [".approval-status--accepted", {
    background: "#eaf7ef",
    color: "#146c43",
  }],

  [".approval-status--rejected", {
    background: "#fff0f0",
    color: "#b42318",
  }],

  [".approval-date", {
    color: "#475569",
    whiteSpace: "nowrap",
  }],

  [".approval-actions form", {
    display: "flex",
    justifyContent: "flex-end",
    gap: "6px",
    whiteSpace: "nowrap",
  }],

  [".approval-actions .form-select", {
    width: "112px",
    borderRadius: "7px",
    fontSize: "12px",
  }],

  [".approval-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "5px",
    minHeight: "30px",
    padding: "5px 9px",
    borderRadius: "7px",
    fontSize: "12px",
  }],

  [".approval-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "210px",
    color: "#64748b",
    textAlign: "center",
  }],

  [".approval-empty i", {
    marginBottom: "10px",
    color: "#94a3b8",
    fontSize: "34px",
  }],

  [".approval-empty h3", {
    margin: "0",
    color: "#172033",
    fontSize: "18px",
  }],

  [".approval-pagination", {
    display: "flex",
    justifyContent: "flex-end",
    padding: "14px 18px 16px",
    borderTop: "1px solid #e2e8f0",
  }],

  [".approval-pagination .pagination", {
    flexWrap: "wrap",
    gap: "6px",
    justifyContent: "flex-end",
    margin: "0",
  }],

  [".approval-pagination .page-link", {
    minWidth: "38px",
    borderRadius: "8px",
    color: "#334155",
    fontSize: "13px",
    textAlign: "center",
  }],

  [".approval-pagination .page-item.active .page-link", {
    borderColor: "#059669",
    background: "#059669",
    color: "#fff",
  }],

  [".approval-pagination .page-item.disabled .page-link", {
    color: "#94a3b8",
    pointerEvents: "none",
  }],

  [".div-cover-modal", {
    position: "fixed",
    inset: "0",
    display: "none",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "9999",
  }],

  [".div-cover-modal.active", {
    display: "flex",
  }],

  [".div-cover-modal__overlay", {
    position: "absolute",
    inset: "0",
    background: "rgba(15, 23, 42, .55)",
  }],

  [".div-cover-modal__content", {
    position: "relative",
    width: "min(620px, calc(100vw - 32px))",
    maxHeight: "70vh",
    padding: "24px",
    overflowY: "auto",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 20px 45px rgba(15, 23, 42, .22)",
    animation: "popup .25s ease",
  }],

  [".div-cover-modal__content h3", {
    margin: "0 36px 14px 0",
    color: "#172033",
    fontSize: "20px",
    fontWeight: "700",
  }],

  [".div-cover-modal__text", {
    color: "#334155",
    fontSize: "14px",
    lineHeight: "1.6",
  }],

  [".div-cover-modal__close", {
    position: "absolute",
    top: "12px",
    right: "14px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "30px",
    height: "30px",
    borderRadius: "8px",
    background: "#f1f5f9",
    color: "#475569",
    fontSize: "18px",
    cursor: "pointer",
  }],

  ["@keyframes popup", [
    ["from", {
      transform: "translateY(20px)",
      opacity: "0",
    }],

    ["to", {
      transform: "translateY(0)",
      opacity: "1",
    }],
  ]],

  ["@media (max-width: 1200px)", [
    [".approval-table", {
      minWidth: "860px",
    }],
  ]],

  ["@media (max-width: 992px)", [
    [".approval-summary", {
      gridTemplateColumns: "1fr",
    }],

    [".approval-page__header,\n  .approval-shell__top,\n  .approval-filter", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".approval-filter__field,\n  .approval-filter__field--search,\n  .approval-filter .btn", {
      minWidth: "0",
      width: "100%",
    }],
  ]],

  ["@media (max-width: 768px)", [
    [".approval-page", {
      padding: "12px",
    }],
  ]],
]);

export default approvalStyles;
