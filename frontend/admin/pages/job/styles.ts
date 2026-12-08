import { defineStyles } from "../../../styles/StyleSheet";

const jobStyles = defineStyles([
  // 1. Khung trang quan ly viec lam

  [".job-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".job-page__header", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "14px",
  }],

  [".job-page__title", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minWidth: "0",
  }],

  [".job-page__icon", {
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

  [".job-page__title h1", {
    margin: "0",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".job-page__create", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    whiteSpace: "nowrap",
    borderRadius: "8px",
    padding: "9px 14px",
  }],

  // 2. Thanh loc va tim kiem

  [".job-toolbar", {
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

  [".job-toolbar__status .filter-status", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".job-toolbar__status .filter-status .btn", {
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    color: "#334155",
    background: "#f8fafc",
    fontSize: "13px",
    padding: "8px 12px",
  }],

  [".job-toolbar__status .filter-status .btn-success", {
    borderColor: "#198754",
    color: "#fff",
    background: "#198754",
  }],

  [".job-toolbar__search", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "8px",
    flex: "1",
    minWidth: "0",
  }],

  [".job-toolbar__search .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "40px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".job-search-field", {
    position: "relative",
    minWidth: "150px",
  }],

  [".job-search-field--keyword", {
    flex: "1",
    minWidth: "220px",
  }],

  [".job-search-field i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    zIndex: "1",
    color: "#94a3b8",
    fontSize: "14px",
  }],

  [".job-search-field .form-control,\n.job-search-field .form-select", {
    height: "40px",
    paddingLeft: "38px",
    borderRadius: "8px",
    borderColor: "#d7dde8",
  }],

  [".job-search-field .form-control:focus,\n.job-search-field .form-select:focus", {
    borderColor: "#059669",
    boxShadow: "0 0 0 3px rgba(5, 150, 105, .12)",
  }],

  // 3. Hanh dong hang loat va sap xep

  [".job-actions-bar", {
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
  }],

  [".job-bulk-form,\n.job-sort", {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "10px",
  }],

  [".job-bulk-form .form-select", {
    minWidth: "190px",
  }],

  [".job-sort label", {
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "600",
    whiteSpace: "nowrap",
  }],

  [".job-sort .form-select", {
    width: "auto",
    minWidth: "170px",
  }],

  [".job-actions-bar .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  // 4. Khung bang danh sach

  [".job-table-shell", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".job-table-shell__top", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".job-table-shell__top h2", {
    margin: "0",
    fontSize: "17px",
    fontWeight: "700",
  }],

  [".job-table-shell__meta", {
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

  // 5. Bang va noi dung viec lam

  [".job-table", {
    width: "100%",
    tableLayout: "fixed",
  }],

  // Cố định độ rộng cột để bảng không bị tràn

  [".job-table thead th:nth-child(1),\n.job-table tbody td:nth-child(1)", {
    width: "46px",
  }],

  [".job-table thead th:nth-child(2),\n.job-table tbody td:nth-child(2)", {
    width: "46px",
  }],

  [".job-table thead th:nth-child(3),\n.job-table tbody td:nth-child(3)", {
    width: "180px",
  }],

  [".job-table thead th:nth-child(4),\n.job-table tbody td:nth-child(4)", {
    width: "110px",
  }],

  [".job-table thead th:nth-child(5),\n.job-table tbody td:nth-child(5)", {
    width: "110px",
  }],

  [".job-table thead th:nth-child(6),\n.job-table tbody td:nth-child(6)", {
    width: "70px",
  }],

  [".job-table thead th:nth-child(7),\n.job-table tbody td:nth-child(7)", {
    width: "130px",
  }],

  [".job-table thead th:nth-child(8),\n.job-table tbody td:nth-child(8)", {
    width: "110px",
  }],

  [".job-table thead th:nth-child(9),\n.job-table tbody td:nth-child(9)", {
    width: "110px",
  }],

  [".job-table thead th", {
    background: "#f8fafc",
    color: "#475569",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    borderBottom: "1px solid #e2e8f0",
    padding: "10px",
  }],

  [".job-table tbody td", {
    padding: "8px 10px",
    borderBottom: "1px solid #edf2f7",
    verticalAlign: "middle",
    fontSize: "13px",
  }],

  [".job-table tbody tr:last-child td", {
    borderBottom: "0",
  }],

  [".job-table tbody tr:hover", {
    background: "#f8fbff",
  }],

  [".job-table__checkbox", {
    width: "46px",
  }],

  [".job-table__index", {
    width: "58px",
    color: "#64748b",
    fontWeight: "600",
  }],

  [".job-item-main", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: "160px",
    maxWidth: "260px",
  }],

  [".job-thumb", {
    width: "40px",
    height: "40px",
    flex: "0 0 40px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    overflow: "hidden",
  }],

  [".job-thumb img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }],

  [".job-item-main__info", {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    minWidth: "0",
  }],

  [".job-item-main__info strong", {
    color: "#172033",
    fontSize: "13px",
    lineHeight: "1.35",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".job-item-main__info span,\n.job-audit span", {
    color: "#94a3b8",
    fontSize: "12px",
  }],

  [".job-location,\n.job-audit", {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    minWidth: "0",
  }],

  [".job-location", {
    flexDirection: "row",
    alignItems: "center",
    gap: "6px",
    color: "#475569",
    fontSize: "13px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".job-location i", {
    color: "#94a3b8",
  }],

  [".job-audit strong", {
    color: "#172033",
    fontSize: "13px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".job-salary", {
    minWidth: "0",
    color: "#0f766e",
    fontWeight: "700",
    whiteSpace: "nowrap",
    fontSize: "13px",
  }],

  [".job-position", {
    width: "56px",
    height: "32px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    textAlign: "center",
    color: "#334155",
  }],

  // 6. Trang thai va nut thao tac

  [".job-status", {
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

  [".job-status--active", {
    background: "#eaf7ef",
    color: "#146c43",
  }],

  [".job-status--inactive", {
    background: "#fff0f0",
    color: "#b42318",
  }],

  [".job-status--pending", {
    background: "#fffbeb",
    color: "#b45309",
  }],

  [".job-status:hover", {
    filter: "brightness(.97)",
    textDecoration: "none",
  }],

  [".job-row-actions", {
    display: "flex",
    justifyContent: "flex-end",
    gap: "5px",
    whiteSpace: "nowrap",
  }],

  [".job-row-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "30px",
    height: "30px",
    padding: "0",
    borderRadius: "6px",
  }],

  [".job-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "210px",
    textAlign: "center",
    color: "#64748b",
  }],

  [".job-empty i", {
    fontSize: "34px",
    color: "#94a3b8",
    marginBottom: "10px",
  }],

  [".job-empty h3", {
    margin: "0",
    color: "#172033",
    fontSize: "18px",
  }],

  [".job-pagination", {
    display: "flex",
    justifyContent: "flex-end",
    padding: "14px 18px 18px",
    borderTop: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".job-pagination nav", {
    maxWidth: "100%",
  }],

  [".job-pagination .pagination", {
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
    margin: "0",
    padding: "0",
    background: "transparent",
    border: "0",
    borderRadius: "8px",
    boxShadow: "none",
  }],

  [".job-pagination .page-item", {
    margin: "0",
  }],

  [".job-pagination .page-item:not(:first-child) .page-link", {
    marginLeft: "0",
  }],

  [".job-pagination .page-link", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "38px",
    minHeight: "52px",
    padding: "12px 18px",
    border: "1px solid #cbd5e1",
    borderRadius: "7px",
    color: "#475569",
    background: "#fff",
    fontSize: "15px",
    fontWeight: "700",
    lineHeight: "1",
    textAlign: "center",
    whiteSpace: "nowrap",
    boxShadow: "0 8px 18px rgba(15, 23, 42, .06)",
    transition: "background-color .2s ease, color .2s ease, border-color .2s ease, transform .2s ease, box-shadow .2s ease",
  }],

  [".job-pagination .page-link:hover", {
    color: "#fff",
    background: "#0d6efd",
    borderColor: "#0d6efd",
    transform: "translateY(-2px)",
    boxShadow: "0 14px 26px rgba(13, 110, 253, .26)",
  }],

  [".job-pagination .page-item.active .page-link", {
    color: "#fff",
    background: "#0d6efd",
    borderColor: "#0d6efd",
    boxShadow: "0 14px 28px rgba(13, 110, 253, .32)",
  }],

  [".job-pagination .page-item.disabled .page-link", {
    color: "#94a3b8",
    background: "#f8fafc",
    borderColor: "#e2e8f0",
    boxShadow: "0 4px 10px rgba(15, 23, 42, .04)",
    pointerEvents: "none",
  }],

  // 7. Trang tao viec lam

  [".job-create-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".job-create-page__subtitle", {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".job-create-page__back", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    minHeight: "40px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".job-create-form", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 320px",
    gap: "16px",
    alignItems: "start",
  }],

  [".job-create-form__main", {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    minWidth: "0",
  }],

  [".job-create-form__side", {
    minWidth: "0",
  }],

  [".job-create-panel", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".job-create-panel--sticky", {
    position: "sticky",
    top: "72px",
  }],

  [".job-create-panel__head", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".job-create-panel__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "38px",
    height: "38px",
    flex: "0 0 38px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#059669",
  }],

  [".job-create-panel__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "16px",
    fontWeight: "700",
  }],

  [".job-create-panel__head p", {
    margin: "2px 0 0",
    color: "#64748b",
    fontSize: "12px",
  }],

  [".job-form-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
    padding: "18px",
  }],

  [".job-form-field", {
    minWidth: "0",
  }],

  [".job-form-field--wide", {
    gridColumn: "1 / -1",
  }],

  [".job-form-field .form-label", {
    marginBottom: "7px",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "700",
  }],

  [".job-form-field .form-control,\n.job-form-field .form-select", {
    minHeight: "42px",
    borderColor: "#d7dde8",
    borderRadius: "8px",
    color: "#172033",
    fontSize: "14px",
  }],

  [".job-form-field .form-control::placeholder", {
    color: "#94a3b8",
  }],

  [".job-form-field .form-control:focus,\n.job-form-field .form-select:focus", {
    borderColor: "#059669",
    boxShadow: "0 0 0 3px rgba(5, 150, 105, .12)",
  }],

  [".job-form-hint", {
    display: "block",
    marginTop: "6px",
    color: "#64748b",
    fontSize: "12px",
  }],

  [".job-choice-group", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".job-choice-group--stack", {
    flexDirection: "column",
  }],

  [".job-choice", {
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

  [".job-choice .form-check-input", {
    margin: "0",
  }],

  [".job-pending-note", {
    display: "flex",
    gap: "10px",
    padding: "12px",
    border: "1px solid #fde68a",
    borderRadius: "8px",
    background: "#fffbeb",
    color: "#92400e",
  }],

  [".job-pending-note i", {
    marginTop: "2px",
    color: "#d97706",
  }],

  [".job-pending-note strong,\n.job-pending-note span", {
    display: "block",
  }],

  [".job-pending-note strong", {
    fontSize: "13px",
    fontWeight: "800",
  }],

  [".job-pending-note span", {
    marginTop: "3px",
    color: "#a16207",
    fontSize: "12px",
    lineHeight: "1.45",
  }],

  [".job-upload", {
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

  [".job-upload img", {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    objectFit: "cover",
    opacity: "0",
    zIndex: "1",
  }],

  ["#preview-img.job-upload #img-preview", {
    width: "100%",
    height: "100%",
    margin: "0",
    border: "0",
  }],

  [".job-upload img[src]:not([src=\"\"])", {
    opacity: "1",
  }],

  [".job-upload:has(img[src]:not([src=\"\"])) .job-upload__content", {
    opacity: "0",
  }],

  [".job-upload__content", {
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

  [".job-upload__content i", {
    color: "#059669",
    fontSize: "28px",
  }],

  [".job-upload__content span", {
    color: "#334155",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".job-upload__content small", {
    fontSize: "12px",
  }],

  [".job-upload__input", {
    position: "absolute",
    inset: "0",
    zIndex: "3",
    opacity: "0",
    cursor: "pointer",
  }],

  [".job-create-form__side .job-form-field:not(:first-child)", {
    padding: "0 18px 16px",
  }],

  [".job-create-actions", {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "10px",
    padding: "0 18px 18px",
  }],

  [".job-create-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "42px",
    borderRadius: "8px",
    fontWeight: "700",
  }],

  // 8. Trang chi tiet viec lam

  [".job-detail-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".job-detail-page__subtitle", {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".job-detail-page__actions", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".job-detail-page__button,\n.job-detail-side__actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "40px",
    borderRadius: "8px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  }],

  [".job-detail-layout", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 320px",
    gap: "16px",
    alignItems: "start",
  }],

  [".job-detail-main", {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    minWidth: "0",
  }],

  [".job-detail-side", {
    minWidth: "0",
  }],

  [".job-detail-panel", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".job-detail-panel--sticky", {
    position: "sticky",
    top: "72px",
  }],

  [".job-detail-panel__head", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".job-detail-panel__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "38px",
    height: "38px",
    flex: "0 0 38px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#059669",
  }],

  [".job-detail-panel__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "16px",
    fontWeight: "700",
  }],

  [".job-detail-panel__head p", {
    margin: "2px 0 0",
    color: "#64748b",
    fontSize: "12px",
  }],

  [".job-detail-title", {
    padding: "18px 18px 4px",
  }],

  [".job-detail-title__label,\n.job-detail-item__label", {
    display: "block",
    marginBottom: "5px",
    color: "#64748b",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: ".03em",
  }],

  [".job-detail-title h3", {
    margin: "0",
    color: "#172033",
    fontSize: "22px",
    lineHeight: "1.3",
    fontWeight: "800",
  }],

  [".job-detail-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "12px",
    padding: "14px 18px 18px",
  }],

  [".job-detail-item", {
    minWidth: "0",
    padding: "12px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".job-detail-item strong", {
    display: "block",
    color: "#172033",
    fontSize: "14px",
    lineHeight: "1.4",
    wordBreak: "break-word",
  }],

  [".job-detail-skills", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    padding: "18px",
  }],

  [".job-detail-skill", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "30px",
    padding: "6px 10px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#047857",
    fontSize: "13px",
    fontWeight: "700",
  }],

  [".job-detail-description", {
    padding: "18px",
    color: "#334155",
    fontSize: "14px",
    lineHeight: "1.7",
  }],

  [".job-detail-description p:last-child", {
    marginBottom: "0",
  }],

  [".job-detail-empty", {
    padding: "18px",
    color: "#64748b",
    fontSize: "14px",
  }],

  [".job-detail-cover", {
    aspectRatio: "16 / 10",
    overflow: "hidden",
    background: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".job-detail-cover img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  }],

  [".job-detail-side__body", {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    padding: "16px",
  }],

  [".job-detail-side__summary", {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }],

  [".job-detail-side__row", {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    padding: "10px 0",
    borderBottom: "1px solid #edf2f7",
  }],

  [".job-detail-side__row span", {
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".job-detail-side__row strong", {
    minWidth: "0",
    color: "#172033",
    fontSize: "13px",
    textAlign: "right",
    wordBreak: "break-word",
  }],

  [".job-detail-side__actions", {
    display: "grid",
    gap: "10px",
  }],

  // 9. Responsive

  ["@media (max-width: 1200px)", [
    [".job-toolbar,\n  .job-toolbar__search,\n  .job-actions-bar", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".job-toolbar__search,\n  .job-search-field,\n  .job-search-field--keyword,\n  .job-bulk-form,\n  .job-sort", {
      minWidth: "0",
      maxWidth: "none",
      width: "100%",
    }],

    [".job-bulk-form,\n  .job-sort", {
      flexWrap: "wrap",
    }],

    [".job-page__create,\n  .job-toolbar__search .btn", {
      justifyContent: "center",
    }],

    [".job-create-form", {
      gridTemplateColumns: "1fr",
    }],

    [".job-create-panel--sticky", {
      position: "static",
    }],

    [".job-detail-layout", {
      gridTemplateColumns: "1fr",
    }],

    [".job-detail-panel--sticky", {
      position: "static",
    }],
  ]],

  ["@media (max-width: 576px)", [
    [".job-page,\n  .job-create-page,\n  .job-detail-page", {
      padding: "16px 10px 24px",
    }],

    [".job-page__header,\n  .job-table-shell__top", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".job-toolbar,\n  .job-actions-bar,\n  .job-table-shell__top", {
      padding: "12px",
    }],

    [".job-toolbar__search .btn,\n  .job-bulk-form .btn,\n  .job-sort .btn", {
      width: "100%",
    }],

    [".job-pagination", {
      justifyContent: "center",
      padding: "12px",
    }],

    [".job-pagination nav,\n  .job-pagination .pagination", {
      width: "100%",
    }],

    [".job-pagination .pagination", {
      justifyContent: "center",
    }],

    [".job-pagination .page-link", {
      minWidth: "36px",
      minHeight: "36px",
      padding: "8px 10px",
      fontSize: "12px",
    }],

    [".job-form-grid", {
      gridTemplateColumns: "1fr",
      padding: "14px",
    }],

    [".job-create-panel__head", {
      padding: "14px",
    }],

    [".job-upload", {
      margin: "0 14px 14px",
    }],

    [".job-create-form__side .job-form-field:not(:first-child),\n  .job-create-actions", {
      paddingLeft: "14px",
      paddingRight: "14px",
    }],

    [".job-create-page__back", {
      justifyContent: "center",
    }],

    [".job-detail-page__actions,\n  .job-detail-page__button", {
      width: "100%",
    }],

    [".job-detail-grid", {
      gridTemplateColumns: "1fr",
      padding: "14px",
    }],

    [".job-detail-panel__head,\n  .job-detail-title,\n  .job-detail-skills,\n  .job-detail-description,\n  .job-detail-empty,\n  .job-detail-side__body", {
      padding: "14px",
    }],
  ]],
]);

export default jobStyles;
