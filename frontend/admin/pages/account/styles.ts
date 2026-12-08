import { defineStyles } from "../../../styles/StyleSheet";

const accountStyles = defineStyles([
  // 1. Khung trang quan ly tai khoan

  [".account-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".account-page__header", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "14px",
  }],

  [".account-page__title", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minWidth: "0",
  }],

  [".account-page__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "44px",
    height: "44px",
    flex: "0 0 44px",
    borderRadius: "8px",
    background: "#eef2ff",
    color: "#4f46e5",
  }],

  [".account-page__title h1", {
    margin: "0",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".account-page__create", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    whiteSpace: "nowrap",
    borderRadius: "8px",
    padding: "9px 14px",
  }],

  // 2. Thanh loc va tim kiem

  [".account-toolbar", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "12px",
    marginBottom: "12px",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 8px 20px rgba(15, 23, 42, .04)",
  }],

  [".account-toolbar__status .filter-status", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".account-toolbar__status .filter-status .btn", {
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    color: "#334155",
    background: "#f8fafc",
    fontSize: "13px",
    padding: "8px 12px",
  }],

  [".account-toolbar__status .filter-status .btn-success", {
    borderColor: "#198754",
    color: "#fff",
    background: "#198754",
  }],

  [".account-toolbar__search", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "8px",
    flex: "1",
    minWidth: "0",
  }],

  [".account-toolbar__search .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "40px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".account-search", {
    position: "relative",
    flex: "1",
    maxWidth: "480px",
  }],

  [".account-search i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
    fontSize: "14px",
  }],

  [".account-search .form-control", {
    height: "40px",
    paddingLeft: "38px",
    borderRadius: "8px",
    borderColor: "#d7dde8",
  }],

  [".account-search .form-control:focus", {
    borderColor: "#4f46e5",
    boxShadow: "0 0 0 3px rgba(79, 70, 229, .12)",
  }],

  // 3. Khung bang danh sach

  [".account-table-shell", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".account-table-shell__top", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".account-table-shell__top h2", {
    margin: "0",
    fontSize: "17px",
    fontWeight: "700",
  }],

  [".account-table-shell__meta", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#475569",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "7px 10px",
    fontSize: "13px",
    whiteSpace: "nowrap",
  }],

  // 4. Bang va thong tin tai khoan

  [".account-table", {
    width: "100%",
    tableLayout: "fixed",
  }],

  // Cố định độ rộng cột để bảng không bị tràn

  [".account-table thead th:nth-child(1),\n.account-table tbody td:nth-child(1)", {
    width: "46px",
  }],

  [".account-table thead th:nth-child(2),\n.account-table tbody td:nth-child(2)", {
    width: "170px",
  }],

  [".account-table thead th:nth-child(3),\n.account-table tbody td:nth-child(3)", {
    width: "170px",
  }],

  [".account-table thead th:nth-child(4),\n.account-table tbody td:nth-child(4)", {
    width: "100px",
  }],

  [".account-table thead th:nth-child(5),\n.account-table tbody td:nth-child(5)", {
    width: "110px",
  }],

  [".account-table thead th:nth-child(6),\n.account-table tbody td:nth-child(6)", {
    width: "110px",
  }],

  [".account-table thead th:nth-child(7),\n.account-table tbody td:nth-child(7)", {
    width: "110px",
  }],

  [".account-table thead th", {
    background: "#f8fafc",
    color: "#475569",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    borderBottom: "1px solid #e2e8f0",
    padding: "10px",
  }],

  [".account-table tbody td", {
    padding: "8px 10px",
    borderBottom: "1px solid #edf2f7",
    verticalAlign: "middle",
    fontSize: "13px",
  }],

  [".account-table tbody tr:last-child td", {
    borderBottom: "0",
  }],

  [".account-table tbody tr:hover", {
    background: "#f8fbff",
  }],

  [".account-table__index", {
    width: "58px",
    color: "#64748b",
    fontWeight: "600",
  }],

  [".account-user", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: "160px",
  }],

  [".account-avatar", {
    width: "38px",
    height: "38px",
    flex: "0 0 38px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    overflow: "hidden",
  }],

  [".account-avatar img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }],

  [".account-user__info", {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    minWidth: "0",
  }],

  [".account-user__info strong,\n.account-email", {
    color: "#172033",
    fontSize: "13px",
    maxWidth: "100%",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".account-user__info span", {
    color: "#94a3b8",
    fontSize: "11px",
    maxWidth: "160px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".account-role", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "28px",
    padding: "4px 8px",
    borderRadius: "8px",
    background: "#eef2ff",
    color: "#4f46e5",
    fontSize: "12px",
    fontWeight: "600",
    whiteSpace: "nowrap",
  }],

  [".account-role--empty", {
    background: "#f1f5f9",
    color: "#64748b",
  }],

  // 5. Khoa tai khoan

  [".account-status", {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    minHeight: "28px",
    padding: "4px 8px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    textDecoration: "none",
    whiteSpace: "nowrap",
  }],

  [".account-status--active", {
    background: "#eaf7ef",
    color: "#146c43",
  }],

  [".account-status--inactive", {
    background: "#fff0f0",
    color: "#b42318",
  }],

  [".account-status:hover", {
    filter: "brightness(.97)",
    textDecoration: "none",
  }],

  // 6. Nut thao tac va trang thai rong

  [".account-actions", {
    display: "flex",
    justifyContent: "flex-end",
    gap: "6px",
    whiteSpace: "nowrap",
  }],

  [".account-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    minHeight: "28px",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
  }],

  [".account-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "210px",
    textAlign: "center",
    color: "#64748b",
  }],

  [".account-empty i", {
    fontSize: "34px",
    color: "#94a3b8",
    marginBottom: "10px",
  }],

  [".account-empty h3", {
    margin: "0",
    color: "#172033",
    fontSize: "18px",
  }],

  [".account-pagination", {
    display: "flex",
    justifyContent: "flex-end",
    padding: "14px 18px 18px",
    borderTop: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".account-pagination nav", {
    maxWidth: "100%",
  }],

  [".account-pagination .pagination", {
    alignItems: "center",
    flexWrap: "wrap",
    gap: "6px",
    margin: "0",
    padding: "6px",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .06)",
  }],

  [".account-pagination .page-item", {
    margin: "0",
  }],

  [".account-pagination .page-item:not(:first-child) .page-link", {
    marginLeft: "0",
  }],

  [".account-pagination .page-link", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "38px",
    minHeight: "38px",
    padding: "8px 13px",
    border: "0",
    borderRadius: "7px",
    color: "#334155",
    background: "transparent",
    fontSize: "13px",
    fontWeight: "700",
    lineHeight: "1",
    textAlign: "center",
    whiteSpace: "nowrap",
    transition: "background-color .2s ease, color .2s ease, transform .2s ease, box-shadow .2s ease",
  }],

  [".account-pagination .page-link:hover", {
    color: "#0d6efd",
    background: "#eff6ff",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 18px rgba(13, 110, 253, .14)",
  }],

  [".account-pagination .page-item.active .page-link", {
    color: "#fff",
    background: "#0d6efd",
    boxShadow: "0 10px 22px rgba(13, 110, 253, .28)",
  }],

  [".account-pagination .page-item.disabled .page-link", {
    color: "#94a3b8",
    background: "#f1f5f9",
    boxShadow: "none",
    pointerEvents: "none",
  }],

  // 7. Form tao/sua tai khoan

  [".account-form__subtitle", {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".account-form__back", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    minHeight: "40px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".account-form", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 320px",
    gap: "16px",
    alignItems: "start",
  }],

  [".account-form__main,\n.account-form__side", {
    minWidth: "0",
  }],

  [".account-panel", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".account-panel--sticky", {
    position: "sticky",
    top: "72px",
  }],

  [".account-panel__head", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".account-panel__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "38px",
    height: "38px",
    flex: "0 0 38px",
    borderRadius: "8px",
    background: "#eef2ff",
    color: "#4f46e5",
  }],

  [".account-panel__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "16px",
    fontWeight: "700",
  }],

  [".account-panel__head p", {
    margin: "2px 0 0",
    color: "#64748b",
    fontSize: "12px",
  }],

  [".account-form-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
    padding: "18px",
  }],

  [".account-form-field", {
    minWidth: "0",
  }],

  [".account-form-field--wide", {
    gridColumn: "1 / -1",
  }],

  [".account-form-field .form-label", {
    marginBottom: "7px",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "700",
  }],

  [".account-form-field .form-control,\n.account-form-field .form-select", {
    minHeight: "42px",
    borderColor: "#d7dde8",
    borderRadius: "8px",
    color: "#172033",
    fontSize: "14px",
  }],

  [".account-form-field .form-control::placeholder", {
    color: "#94a3b8",
  }],

  [".account-form-field .form-control:focus,\n.account-form-field .form-select:focus", {
    borderColor: "#4f46e5",
    boxShadow: "0 0 0 3px rgba(79, 70, 229, .12)",
  }],

  [".account-password", {
    position: "relative",
  }],

  [".account-password .form-control", {
    paddingRight: "44px",
  }],

  [".account-password__toggle", {
    position: "absolute",
    top: "50%",
    right: "10px",
    width: "30px",
    height: "30px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transform: "translateY(-50%)",
    border: "0",
    borderRadius: "8px",
    background: "transparent",
    color: "#64748b",
    cursor: "pointer",
  }],

  [".account-password__toggle:hover", {
    background: "#f1f5f9",
    color: "#172033",
  }],

  [".account-choice-group", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".account-choice-group--stack", {
    flexDirection: "column",
  }],

  [".account-choice", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    minHeight: "42px",
    padding: "9px 12px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  }],

  [".account-choice .form-check-input", {
    margin: "0",
  }],

  [".account-upload", {
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "190px",
    margin: "0 18px 16px",
    overflow: "hidden",
    border: "1px dashed #a7b4c8",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".account-upload img", {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: "0",
    zIndex: "1",
  }],

  ["#preview-img.account-upload #img-preview", {
    width: "100%",
    height: "100%",
    margin: "0",
    border: "0",
  }],

  [".account-upload img[src]:not([src=\"\"])", {
    opacity: "1",
  }],

  [".account-upload:has(img[src]:not([src=\"\"])) .account-upload__content", {
    opacity: "0",
  }],

  [".account-upload__content", {
    position: "relative",
    zIndex: "2",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "5px",
    color: "#64748b",
    textAlign: "center",
    pointerEvents: "none",
  }],

  [".account-upload__content i", {
    color: "#4f46e5",
    fontSize: "28px",
  }],

  [".account-upload__content span", {
    color: "#334155",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".account-upload__content small", {
    fontSize: "12px",
  }],

  [".account-upload__input", {
    position: "absolute",
    inset: "0",
    zIndex: "3",
    opacity: "0",
    cursor: "pointer",
  }],

  [".account-form__side .account-form-field:not(:first-child)", {
    padding: "0 18px 16px",
  }],

  [".account-form-actions", {
    display: "grid",
    gap: "10px",
    padding: "0 18px 18px",
  }],

  [".account-form-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "42px",
    borderRadius: "8px",
    fontWeight: "700",
  }],

  // 8. Responsive

  ["@media (max-width: 992px)", [
    [".account-page__header,\n  .account-toolbar,\n  .account-toolbar__search", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".account-toolbar__search,\n  .account-search", {
      minWidth: "0",
      maxWidth: "none",
      width: "100%",
    }],

    [".account-page__create", {
      justifyContent: "center",
    }],

    [".account-form", {
      gridTemplateColumns: "1fr",
    }],

    [".account-panel--sticky", {
      position: "static",
    }],
  ]],

  ["@media (max-width: 576px)", [
    [".account-page", {
      padding: "16px 10px 24px",
    }],

    [".account-toolbar,\n  .account-table-shell__top", {
      padding: "12px",
    }],

    [".account-toolbar__search .btn", {
      width: "100%",
    }],

    [".account-pagination", {
      justifyContent: "center",
      padding: "12px",
    }],

    [".account-pagination nav,\n  .account-pagination .pagination", {
      width: "100%",
    }],

    [".account-pagination .pagination", {
      justifyContent: "center",
    }],

    [".account-pagination .page-link", {
      minWidth: "36px",
      minHeight: "36px",
      padding: "8px 10px",
      fontSize: "12px",
    }],

    [".account-form-grid", {
      gridTemplateColumns: "1fr",
      padding: "14px",
    }],

    [".account-panel__head", {
      padding: "14px",
    }],

    [".account-upload", {
      margin: "0 14px 14px",
    }],

    [".account-form__side .account-form-field:not(:first-child),\n  .account-form-actions", {
      paddingLeft: "14px",
      paddingRight: "14px",
    }],

    [".account-form__back", {
      justifyContent: "center",
    }],
  ]],
]);

export default accountStyles;
