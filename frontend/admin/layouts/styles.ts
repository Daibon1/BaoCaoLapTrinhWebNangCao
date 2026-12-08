import { defineStyles } from "../../styles/StyleSheet";

const adminStyles = defineStyles([
  ["body", {
    background: "#f6f8fb",
    paddingTop: "56px",
  }],

  // Layout

  [".admin-layout", {
    display: "flex",
    minHeight: "100vh",
  }],

  [".sidebar", {
    width: "248px",
    minHeight: "calc(100vh - 48px)",
    background: "#ffffff",
    borderRight: "1px solid #e2e8f0",
    flex: "0 0 248px",
  }],

  [".sidebar-inner", {
    position: "sticky",
    top: "56px",
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 56px)",
    padding: "16px 12px",
  }],

  [".sidebar-profile", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    marginBottom: "14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".sidebar-profile__avatar", {
    width: "40px",
    height: "40px",
    flex: "0 0 40px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
    overflow: "hidden",
  }],

  [".sidebar-profile__avatar img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }],

  [".sidebar-profile__meta", {
    minWidth: "0",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  }],

  [".sidebar-profile__meta strong", {
    color: "#172033",
    fontSize: "14px",
    lineHeight: "1.2",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".sidebar-profile__meta span", {
    color: "#64748b",
    fontSize: "12px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".sidebar-nav", {
    display: "flex",
    flex: "1",
    flexDirection: "column",
    gap: "14px",
    overflowY: "auto",
    paddingRight: "2px",
  }],

  [".sidebar-section__label", {
    margin: "0 10px 6px",
    color: "#94a3b8",
    fontSize: "11px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: ".04em",
  }],

  [".sidebar-item", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minHeight: "40px",
    padding: "9px 10px",
    color: "#334155",
    textDecoration: "none",
    borderRadius: "8px",
    margin: "4px 0",
    fontSize: "14px",
    fontWeight: "600",
    transition: "background .2s ease, color .2s ease, box-shadow .2s ease, transform .2s ease",
  }],

  [".sidebar-item i", {
    width: "18px",
    flex: "0 0 18px",
    color: "#64748b",
    textAlign: "center",
    transition: "color .2s ease, transform .2s ease",
  }],

  [".sidebar-item span", {
    minWidth: "0",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  // hover

  [".sidebar-item:hover", {
    background: "#eff6ff",
    color: "#0d6efd",
    transform: "translateY(-2px)",
    boxShadow: "0 10px 22px rgba(13, 110, 253, .12)",
  }],

  [".sidebar-item:hover i", {
    color: "#0d6efd",
    transform: "scale(1.08)",
  }],

  // ACTIVE - sáng hàng

  [".sidebar-item.active", {
    background: "linear-gradient(135deg, #0d6efd 0%, #2563eb 100%)",
    color: "#fff",
    fontWeight: "700",
    boxShadow: "0 12px 24px rgba(13, 110, 253, .26)",
  }],

  [".sidebar-item.active:hover", {
    color: "#fff",
    transform: "translateY(-2px)",
    boxShadow: "0 14px 28px rgba(13, 110, 253, .32)",
  }],

  [".sidebar-item.active i", {
    color: "#fff",
  }],

  [".sidebar-item.active:hover i", {
    color: "#fff",
  }],

  [".sidebar-footer", {
    paddingTop: "12px",
    marginTop: "12px",
    borderTop: "1px solid #e2e8f0",
  }],

  [".sidebar-footer__link", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minHeight: "40px",
    padding: "9px 10px",
    color: "#475569",
    textDecoration: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
  }],

  [".sidebar-footer__link:hover", {
    background: "#f1f5f9",
    color: "#0f172a",
  }],

  // Main

  [".main", {
    flex: "1",
    paddingTop: "20px",
    paddingLeft: "16px",
    paddingRight: "16px",
    minWidth: "0",
  }],

  // Header

  [".header", {
    background: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(15, 23, 42, .06)",
    zIndex: "1030",
  }],

  [".header-inner", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "56px",
    padding: "0 20px",
    maxWidth: "100%",
  }],

  [".header-logo", {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    color: "#0d6efd",
    fontSize: "20px",
    fontWeight: "800",
    textDecoration: "none",
    letterSpacing: "-0.5px",
    transition: "opacity .2s ease",
  }],

  [".header-logo__image", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "46px",
    height: "46px",
    objectFit: "contain",
    background: "#e9f2ff",
    borderRadius: "8px",
  }],

  [".header-logo:hover", {
    opacity: ".85",
    color: "#0d6efd",
  }],

  [".header-actions", {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  }],

  [".header-btn", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    height: "38px",
    padding: "0 14px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "background .2s ease, color .2s ease",
    border: "1px solid transparent",
  }],

  [".header-btn--company", {
    background: "#eef2ff",
    color: "#4f46e5",
    borderColor: "#dbe4ff",
  }],

  [".header-btn--company:hover", {
    background: "#e0e7ff",
    color: "#4338ca",
  }],

  [".header-btn--account", {
    background: "#f8fafc",
    color: "#334155",
    borderColor: "#e2e8f0",
    gap: "10px",
    paddingLeft: "10px",
  }],

  [".header-btn--account:hover", {
    background: "#f1f5f9",
    color: "#0f172a",
    borderColor: "#cbd5e1",
  }],

  [".header-avatar", {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #e2e8f0",
  }],

  [".header-avatar--fallback", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "#e2e8f0",
    color: "#64748b",
    fontSize: "12px",
    border: "2px solid #e2e8f0",
  }],

  [".header-name", {
    maxWidth: "140px",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }],

  [".header-btn--logout", {
    background: "#fff0f0",
    color: "#dc2626",
    borderColor: "#fecaca",
    width: "38px",
    padding: "0",
    justifyContent: "center",
  }],

  [".header-btn--logout:hover", {
    background: "#fee2e2",
    color: "#b91c1c",
  }],

  ["@media (max-width: 576px)", [
    [".header-inner", {
      padding: "0 12px",
    }],

    [".header-logo span", {
      display: "none",
    }],

    [".header-btn--company span,\n  .header-name", {
      display: "none",
    }],

    [".header-btn", {
      padding: "0 10px",
    }],
  ]],

  // Cards

  [".stat-card", {
    background: "white",
    borderRadius: "14px",
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,.05)",
    transition: ".2s",
  }],

  [".stat-card:hover", {
    transform: "translateY(-4px)",
  }],

  [".stat-card h2", {
    fontWeight: "700",
    color: "#2563eb",
  }],

  // Sticky header

  ["thead.sticky-top", {
    background: "white",
    zIndex: "2",
  }],

  // Hover row

  [".table tbody tr:hover", {
    background: "#f8faff",
  }],

  // Status badge custom

  [".badge", {
    fontSize: "12px",
    padding: "6px 10px",
    borderRadius: "20px",
  }],

  // Card

  [".card", {
    borderRadius: "8px",
    overflow: "hidden",
  }],

  // Ảnh job

  // Title

  [".card-title a", {
    color: "#0d6efd",
    fontWeight: "600",
  }],

  [".card-title a:hover", {
    textDecoration: "underline",
  }],

  // Badge links in job table

  ["a.badge", {
    textDecoration: "none !important",
    color: "#fff",
    fontWeight: "500",
    borderRadius: "6px",
    padding: "6px 16px",
    transition: "background 0.2s",
  }],

  ["a.badge.bg-success:hover", {
    background: "#198754",
    color: "#fff",
  }],

  ["a.badge.bg-danger:hover", {
    background: "#dc3545",
    color: "#fff",
  }],

  // Alert

  ["[show-alert]", {
    position: "fixed",
    top: "5px",
    right: "15px",
    zIndex: "9999",
  }],

  ["[show-alert].alert-hiden", {
    animationName: "alert-hiden",
    animationDuration: "0.5s",
    animationFillMode: "both",
  }],

  ["@keyframes alert-hiden", [
    ["from", {
      right: "15px",
    }],

    ["to", {
      right: "-100%",
      display: "none",
    }],
  ]],

  ["[show-alert] [close-alert]", {
    backgroundColor: "#fff",
    display: "inline-block",
    width: "24px",
    height: "24px",
    lineHeight: "24px",
    textAlign: "center",
    fontWeight: "600",
    borderRadius: "50%",
    cursor: "pointer",
  }],

  // img preview

  ["#img-preview", {
    display: "block",
    width: "400px",
    objectFit: "cover",
    marginBottom: "20px",
    border: "2px solid #0000",
  }],

  // ..................

  [".admin-profile", {
    padding: "30px",
    background: "#F8FAFC",
    minHeight: "100vh",
  }],

  [".profile-card", {
    maxWidth: "800px",
    margin: "auto",
    background: "#fff",
    borderRadius: "16px",
    padding: "28px",
    border: "1px solid #E2E8F0",
    boxShadow: "0 8px 30px rgba(0,0,0,.05)",
  }],

  // HEADER

  [".profile-header", {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  }],

  [".avatar img", {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover",
  }],

  [".name", {
    margin: "0",
    fontSize: "22px",
    fontWeight: "700",
  }],

  [".role", {
    color: "#6366F1",
    fontSize: "13px",
    margin: "3px 0",
  }],

  [".email", {
    fontSize: "13px",
    color: "#64748B",
  }],

  // BUTTON

  [".edit-btn", {
    marginLeft: "auto",
    background: "#6366F1",
    border: "none",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  }],

  [".edit-btn:hover", {
    background: "#9a97e4",
  }],

  // BODY

  [".divider", {
    margin: "20px 0",
    border: "none",
    borderTop: "1px solid #E2E8F0",
  }],

  [".profile-body", {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
  }],

  [".info-group", {
    display: "flex",
    flexDirection: "column",
  }],

  [".info-group label", {
    fontSize: "12px",
    color: "#94A3B8",
    marginBottom: "4px",
  }],

  [".info-group span", {
    fontWeight: "500",
    color: "#0F172A",
  }],

  [".status", {
    color: "#10B981",
    fontWeight: "600",
  }],

  // ..........

  [".admin-profile-edit", {
    padding: "30px",
    background: "#F8FAFC",
    minHeight: "100vh",
  }],

  [".edit-card", {
    maxWidth: "850px",
    margin: "auto",
    background: "#fff",
    padding: "30px",
    borderRadius: "16px",
    border: "1px solid #E2E8F0",
    boxShadow: "0 8px 30px rgba(0,0,0,.05)",
  }],

  [".page-title", {
    marginBottom: "25px",
    fontSize: "22px",
  }],

  // AVATAR

  [".avatar-section", {
    textAlign: "center",
    marginBottom: "25px",
  }],

  [".preview", {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
    border: "3px solid #E2E8F0",
  }],

  // FORM

  [".admin-profile-edit .form-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "20px",
  }],

  [".admin-profile-edit .form-group", {
    display: "flex",
    flexDirection: "column",
  }],

  [".admin-profile-edit .form-group.full", {
    gridColumn: "span 2",
  }],

  [".admin-profile-edit .form-group label", {
    fontSize: "13px",
    marginBottom: "5px",
    color: "#64748B",
  }],

  [".admin-profile-edit .form-group input", {
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #CBD5E1",
    outline: "none",
  }],

  [".admin-profile-edit .form-group input:focus", {
    borderColor: "#6366F1",
  }],

  // BUTTONS

  [".actions", {
    marginTop: "25px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
  }],

  [".cancel-btn", {
    padding: "10px 16px",
    borderRadius: "8px",
    background: "#E2E8F0",
    textDecoration: "none",
    color: "#334155",
  }],

  [".save-btn", {
    background: "#6366F1",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  }],

  [".save-btn:hover", {
    background: "#4F46E5",
  }],

  // Custom scrollbar for tables

  [".table-responsive::-webkit-scrollbar", {
    height: "8px",
  }],

  [".table-responsive::-webkit-scrollbar-track", {
    background: "#f1f5f9",
    borderRadius: "4px",
  }],

  [".table-responsive::-webkit-scrollbar-thumb", {
    background: "#cbd5e1",
    borderRadius: "4px",
  }],

  [".table-responsive::-webkit-scrollbar-thumb:hover", {
    background: "#94a3b8",
  }],
]);

export default adminStyles;
