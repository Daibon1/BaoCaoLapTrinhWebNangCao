import { defineStyles } from "../../../styles/StyleSheet";

const categoryStyles = defineStyles([
  // 1. Khung trang quan ly danh muc

  [".job-category-page", {
    padding: "22px 20px 32px",
    color: "#172033",
  }],

  [".job-category-page__header", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "18px",
  }],

  [".job-category-page__title", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minWidth: "0",
  }],

  [".job-category-page__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "44px",
    height: "44px",
    flex: "0 0 44px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".job-category-page__title h1", {
    margin: "0",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".job-category-page__create", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    whiteSpace: "nowrap",
    borderRadius: "8px",
    padding: "11px 18px",
    fontWeight: "700",
    boxShadow: "0 12px 24px rgba(13, 110, 253, .24)",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".job-category-page__create:hover", {
    transform: "translateY(-2px)",
    boxShadow: "0 16px 30px rgba(13, 110, 253, .32)",
  }],

  // 2. Thanh loc va tim kiem

  [".category-toolbar", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "14px",
    marginBottom: "16px",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 8px 20px rgba(15, 23, 42, .04)",
  }],

  [".category-toolbar__status .filter-status", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".category-toolbar__status .filter-status .btn", {
    minHeight: "40px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    color: "#334155",
    background: "#fff",
    fontSize: "13px",
    fontWeight: "700",
    padding: "9px 16px",
    boxShadow: "0 6px 14px rgba(15, 23, 42, .05)",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease, border-color .2s ease",
  }],

  [".category-toolbar__status .filter-status .btn:hover", {
    borderColor: "#0d6efd",
    color: "#0d6efd",
    background: "#eff6ff",
    transform: "translateY(-2px)",
    boxShadow: "0 12px 22px rgba(13, 110, 253, .14)",
  }],

  [".category-toolbar__status .filter-status .btn-success", {
    borderColor: "#15803d",
    color: "#fff",
    background: "#15803d",
    boxShadow: "0 12px 24px rgba(21, 128, 61, .24)",
  }],

  [".category-toolbar__status .filter-status .btn-success:hover", {
    borderColor: "#166534",
    color: "#fff",
    background: "#166534",
    boxShadow: "0 16px 28px rgba(21, 128, 61, .3)",
  }],

  [".category-toolbar__search", {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "10px",
    flex: "1",
    minWidth: "360px",
  }],

  [".category-toolbar__search .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "42px",
    borderRadius: "8px",
    padding: "9px 16px",
    fontWeight: "700",
    whiteSpace: "nowrap",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease, border-color .2s ease",
  }],

  [".category-toolbar__search .btn-primary", {
    boxShadow: "0 12px 24px rgba(13, 110, 253, .22)",
  }],

  [".category-toolbar__search .btn-primary:hover", {
    transform: "translateY(-2px)",
    boxShadow: "0 16px 30px rgba(13, 110, 253, .3)",
  }],

  [".category-toolbar__search .btn-outline-secondary", {
    color: "#475569",
    background: "#fff",
    borderColor: "#cbd5e1",
    boxShadow: "0 6px 14px rgba(15, 23, 42, .05)",
  }],

  [".category-toolbar__search .btn-outline-secondary:hover", {
    color: "#334155",
    background: "#f8fafc",
    borderColor: "#94a3b8",
    transform: "translateY(-2px)",
    boxShadow: "0 12px 22px rgba(15, 23, 42, .12)",
  }],

  [".category-search", {
    position: "relative",
    flex: "1",
    maxWidth: "420px",
  }],

  [".category-search i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
    fontSize: "14px",
  }],

  [".category-search .form-control", {
    height: "40px",
    paddingLeft: "38px",
    borderRadius: "8px",
    borderColor: "#d7dde8",
  }],

  [".category-search .form-control:focus", {
    borderColor: "#0d6efd",
    boxShadow: "0 0 0 3px rgba(13, 110, 253, .12)",
  }],

  // 3. Khung bang danh sach

  [".category-table-shell", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".category-table-shell__top", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".category-table-shell__top h2", {
    margin: "0",
    fontSize: "17px",
    fontWeight: "700",
  }],

  [".category-table-shell__meta", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    color: "#334155",
    background: "#fff",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
    padding: "9px 13px",
    fontSize: "13px",
    fontWeight: "700",
    whiteSpace: "nowrap",
    boxShadow: "0 8px 18px rgba(15, 23, 42, .06)",
  }],

  [".category-table-shell__meta i", {
    color: "#0d6efd",
  }],

  // 4. Bang va cac o du lieu

  [".category-table", {
    minWidth: "820px",
  }],

  [".category-table thead th", {
    background: "#f8fafc",
    color: "#475569",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
    borderBottom: "1px solid #e2e8f0",
    padding: "12px 14px",
  }],

  [".category-table tbody td", {
    padding: "13px 14px",
    borderBottom: "1px solid #edf2f7",
    verticalAlign: "middle",
  }],

  [".category-table tbody tr:last-child td", {
    borderBottom: "0",
  }],

  [".category-table tbody tr:hover", {
    background: "#f8fbff",
  }],

  [".category-table__index", {
    width: "58px",
    color: "#64748b",
    fontWeight: "600",
  }],

  [".category-thumb", {
    width: "62px",
    height: "62px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  }],

  [".category-thumb img", {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  }],

  [".category-title", {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    minWidth: "180px",
  }],

  [".category-title strong", {
    color: "#172033",
    fontSize: "14px",
  }],

  [".category-title span", {
    color: "#94a3b8",
    fontSize: "12px",
  }],

  [".category-position", {
    width: "64px",
    height: "34px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    textAlign: "center",
    color: "#334155",
  }],

  // 5. Trang thai danh muc

  [".category-status", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    minHeight: "32px",
    padding: "6px 10px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    whiteSpace: "nowrap",
  }],

  [".category-status--active", {
    background: "#eaf7ef",
    color: "#146c43",
  }],

  [".category-status--inactive", {
    background: "#fff0f0",
    color: "#b42318",
  }],

  [".category-status:hover", {
    filter: "brightness(.97)",
    textDecoration: "none",
  }],

  // 6. Nut thao tac va trang thai rong

  [".category-actions", {
    display: "flex",
    justifyContent: "flex-end",
    gap: "9px",
    whiteSpace: "nowrap",
  }],

  [".category-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "38px",
    padding: "8px 12px",
    borderRadius: "8px",
    fontWeight: "700",
    lineHeight: "1",
    boxShadow: "0 8px 18px rgba(15, 23, 42, .06)",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease, color .2s ease, border-color .2s ease",
  }],

  [".category-actions .btn i", {
    fontSize: "14px",
  }],

  [".category-actions .btn:hover", {
    transform: "translateY(-2px)",
    textDecoration: "none",
  }],

  [".category-actions .btn-light", {
    color: "#475569",
    background: "#f8fafc",
    borderColor: "#e2e8f0",
  }],

  [".category-actions .btn-light:hover", {
    color: "#334155",
    background: "#f1f5f9",
    borderColor: "#cbd5e1",
    boxShadow: "0 12px 22px rgba(15, 23, 42, .12)",
  }],

  [".category-actions .btn-outline-primary", {
    color: "#fff",
    background: "#0d6efd",
    borderColor: "#0d6efd",
    boxShadow: "0 10px 22px rgba(13, 110, 253, .24)",
  }],

  [".category-actions .btn-outline-primary:hover", {
    color: "#fff",
    background: "#0b5ed7",
    borderColor: "#0b5ed7",
    boxShadow: "0 14px 26px rgba(13, 110, 253, .32)",
  }],

  [".category-actions .btn-outline-danger", {
    color: "#fff",
    background: "#dc2626",
    borderColor: "#dc2626",
    boxShadow: "0 10px 22px rgba(220, 38, 38, .24)",
  }],

  [".category-actions .btn-outline-danger:hover", {
    color: "#fff",
    background: "#b91c1c",
    borderColor: "#b91c1c",
    boxShadow: "0 14px 26px rgba(220, 38, 38, .32)",
  }],

  [".category-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "210px",
    textAlign: "center",
    color: "#64748b",
  }],

  [".category-empty i", {
    fontSize: "34px",
    color: "#94a3b8",
    marginBottom: "10px",
  }],

  [".category-empty h3", {
    margin: "0 0 6px",
    color: "#172033",
    fontSize: "18px",
  }],

  [".category-pagination", {
    display: "flex",
    justifyContent: "flex-end",
    padding: "14px 18px 18px",
    borderTop: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".category-pagination nav", {
    maxWidth: "100%",
  }],

  [".category-pagination .pagination", {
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

  [".category-pagination .page-item", {
    margin: "0",
  }],

  [".category-pagination .page-item:not(:first-child) .page-link", {
    marginLeft: "0",
  }],

  [".category-pagination .page-link", {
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

  [".category-pagination .page-link:hover", {
    color: "#0d6efd",
    background: "#eff6ff",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 18px rgba(13, 110, 253, .14)",
  }],

  [".category-pagination .page-item.active .page-link", {
    color: "#fff",
    background: "#0d6efd",
    boxShadow: "0 10px 22px rgba(13, 110, 253, .28)",
  }],

  [".category-pagination .page-item.disabled .page-link", {
    color: "#94a3b8",
    background: "#f1f5f9",
    boxShadow: "none",
    pointerEvents: "none",
  }],

  // 7. Form tao/sua danh muc

  [".category-form__subtitle", {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".category-form__back", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    minHeight: "40px",
    borderRadius: "8px",
    whiteSpace: "nowrap",
  }],

  [".category-form", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 320px",
    gap: "16px",
    alignItems: "start",
  }],

  [".category-form__main,\n.category-form__side", {
    minWidth: "0",
  }],

  [".category-panel", {
    overflow: "hidden",
    background: "#fff",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".category-panel--sticky", {
    position: "sticky",
    top: "72px",
  }],

  [".category-panel__head", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px 18px",
    borderBottom: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".category-panel__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "38px",
    height: "38px",
    flex: "0 0 38px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".category-panel__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "16px",
    fontWeight: "700",
  }],

  [".category-panel__head p", {
    margin: "2px 0 0",
    color: "#64748b",
    fontSize: "12px",
  }],

  [".category-form-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
    padding: "18px",
  }],

  [".category-form-field", {
    minWidth: "0",
  }],

  [".category-form-field--wide", {
    gridColumn: "1 / -1",
  }],

  [".category-form-field .form-label", {
    marginBottom: "7px",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "700",
  }],

  [".category-form-field .form-control,\n.category-form-field .form-select", {
    minHeight: "42px",
    borderColor: "#d7dde8",
    borderRadius: "8px",
    color: "#172033",
    fontSize: "14px",
  }],

  [".category-form-field .form-control::placeholder", {
    color: "#94a3b8",
  }],

  [".category-form-field .form-control:focus,\n.category-form-field .form-select:focus", {
    borderColor: "#0d6efd",
    boxShadow: "0 0 0 3px rgba(13, 110, 253, .12)",
  }],

  [".category-choice-group", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".category-choice-group--stack", {
    flexDirection: "column",
  }],

  [".category-choice", {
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

  [".category-choice .form-check-input", {
    margin: "0",
  }],

  [".category-upload", {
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

  [".category-upload img", {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    objectFit: "contain",
    opacity: "0",
    zIndex: "1",
  }],

  ["#preview-img.category-upload #img-preview", {
    width: "100%",
    height: "100%",
    margin: "0",
    border: "0",
  }],

  [".category-upload img[src]:not([src=\"\"])", {
    opacity: "1",
  }],

  [".category-upload:has(img[src]:not([src=\"\"])) .category-upload__content", {
    opacity: "0",
  }],

  [".category-upload__content", {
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

  [".category-upload__content i", {
    color: "#0d6efd",
    fontSize: "28px",
  }],

  [".category-upload__content span", {
    color: "#334155",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".category-upload__content small", {
    fontSize: "12px",
  }],

  [".category-upload__input", {
    position: "absolute",
    inset: "0",
    zIndex: "3",
    opacity: "0",
    cursor: "pointer",
  }],

  [".category-form__side .category-form-field:not(:first-child)", {
    padding: "0 18px 16px",
  }],

  [".category-form-actions", {
    display: "grid",
    gap: "10px",
    padding: "0 18px 18px",
  }],

  [".category-form-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "42px",
    borderRadius: "8px",
    fontWeight: "700",
  }],

  // 8. Chi tiet danh muc

  [".category-detail__actions", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".category-detail__button,\n.category-detail-side__actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "40px",
    borderRadius: "8px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  }],

  [".category-detail-layout", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 320px",
    gap: "16px",
    alignItems: "start",
  }],

  [".category-detail-main", {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    minWidth: "0",
  }],

  [".category-detail-side", {
    minWidth: "0",
  }],

  [".category-detail-title", {
    padding: "18px 18px 4px",
  }],

  [".category-detail-title__label,\n.category-detail-item__label", {
    display: "block",
    marginBottom: "5px",
    color: "#64748b",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: ".03em",
  }],

  [".category-detail-title h3", {
    margin: "0",
    color: "#172033",
    fontSize: "22px",
    lineHeight: "1.3",
    fontWeight: "800",
  }],

  [".category-detail-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "12px",
    padding: "14px 18px 18px",
  }],

  [".category-detail-item", {
    minWidth: "0",
    padding: "12px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".category-detail-item strong,\n.category-detail-item code", {
    display: "block",
    color: "#172033",
    fontSize: "14px",
    lineHeight: "1.4",
    wordBreak: "break-word",
  }],

  [".category-detail-description", {
    padding: "18px",
    color: "#334155",
    fontSize: "14px",
    lineHeight: "1.7",
  }],

  [".category-detail-description p:last-child", {
    marginBottom: "0",
  }],

  [".category-detail-empty", {
    padding: "18px",
    color: "#64748b",
    fontSize: "14px",
  }],

  [".category-detail-cover", {
    aspectRatio: "16 / 10",
    overflow: "hidden",
    background: "#f8fafc",
    borderBottom: "1px solid #e2e8f0",
  }],

  [".category-detail-cover img", {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    display: "block",
  }],

  [".category-detail-side__body", {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    padding: "16px",
  }],

  [".category-detail-side__summary", {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }],

  [".category-detail-side__row", {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    padding: "10px 0",
    borderBottom: "1px solid #edf2f7",
  }],

  [".category-detail-side__row span", {
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".category-detail-side__row strong", {
    minWidth: "0",
    color: "#172033",
    fontSize: "13px",
    textAlign: "right",
    wordBreak: "break-word",
  }],

  [".category-detail-side__actions", {
    display: "grid",
    gap: "10px",
  }],

  // 9. Responsive

  ["@media (max-width: 992px)", [
    [".job-category-page__header,\n  .category-toolbar,\n  .category-toolbar__search", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".category-toolbar__search,\n  .category-search", {
      minWidth: "0",
      maxWidth: "none",
      width: "100%",
    }],

    [".job-category-page__create", {
      justifyContent: "center",
    }],

    [".category-form,\n  .category-detail-layout", {
      gridTemplateColumns: "1fr",
    }],

    [".category-panel--sticky", {
      position: "static",
    }],
  ]],

  ["@media (max-width: 576px)", [
    [".job-category-page", {
      padding: "16px 10px 24px",
    }],

    [".category-toolbar,\n  .category-table-shell__top", {
      padding: "12px",
    }],

    [".category-toolbar__search .btn", {
      width: "100%",
    }],

    [".category-pagination", {
      justifyContent: "center",
      padding: "12px",
    }],

    [".category-pagination nav,\n  .category-pagination .pagination", {
      width: "100%",
    }],

    [".category-pagination .pagination", {
      justifyContent: "center",
    }],

    [".category-pagination .page-link", {
      minWidth: "36px",
      minHeight: "36px",
      padding: "8px 10px",
      fontSize: "12px",
    }],

    [".category-form-grid,\n  .category-detail-grid", {
      gridTemplateColumns: "1fr",
      padding: "14px",
    }],

    [".category-panel__head,\n  .category-detail-title,\n  .category-detail-description,\n  .category-detail-empty,\n  .category-detail-side__body", {
      padding: "14px",
    }],

    [".category-upload", {
      margin: "0 14px 14px",
    }],

    [".category-form__side .category-form-field:not(:first-child),\n  .category-form-actions", {
      paddingLeft: "14px",
      paddingRight: "14px",
    }],

    [".category-form__back,\n  .category-detail__button,\n  .category-detail__actions", {
      width: "100%",
      justifyContent: "center",
    }],
  ]],
]);

export default categoryStyles;
