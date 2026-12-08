import { defineStyles } from "../../styles/StyleSheet";

const dashboardStyles = defineStyles([
  [".dashboard-page", {
    padding: "16px",
    color: "#172033",
  }],

  [".dashboard-hero", {
    display: "flex",
    alignItems: "stretch",
    justifyContent: "space-between",
    gap: "20px",
    padding: "24px",
    marginBottom: "18px",
    borderRadius: "16px",
    background: "linear-gradient(135deg, #0d6efd, #4f46e5)",
    color: "#fff",
    boxShadow: "0 18px 35px rgba(79, 70, 229, .22)",
  }],

  [".dashboard-hero__content h1", {
    margin: "10px 0 8px",
    fontSize: "24px",
    lineHeight: "1.2",
    fontWeight: "700",
  }],

  [".dashboard-hero__content p", {
    margin: "0",
    maxWidth: "620px",
    color: "rgba(255,255,255,.92)",
    fontSize: "14px",
    fontWeight: "500",
  }],

  [".dashboard-hero__badge", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "7px 10px",
    borderRadius: "999px",
    background: "rgba(255,255,255,.16)",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".dashboard-hero__summary", {
    minWidth: "240px",
    padding: "18px",
    border: "1px solid rgba(255,255,255,.18)",
    borderRadius: "14px",
    background: "rgba(255,255,255,.12)",
  }],

  [".dashboard-hero__summary span", {
    display: "block",
    color: "rgba(255,255,255,.9)",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".dashboard-hero__summary strong", {
    display: "block",
    margin: "8px 0 12px",
    fontSize: "34px",
    lineHeight: "1",
  }],

  [".dashboard-progress,\n.dashboard-status-line", {
    height: "8px",
    overflow: "hidden",
    borderRadius: "999px",
    background: "rgba(255,255,255,.24)",
  }],

  [".dashboard-progress__bar", {
    height: "100%",
    borderRadius: "inherit",
    background: "#fff",
  }],

  [".dashboard-stats", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
    marginBottom: "18px",
  }],

  [".dashboard-card", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
    transition: "transform .2s ease, box-shadow .2s ease",
  }],

  [".dashboard-card:hover", {
    transform: "translateY(-3px)",
    boxShadow: "0 14px 30px rgba(15, 23, 42, .08)",
  }],

  [".dashboard-card__icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "46px",
    height: "46px",
    flex: "0 0 46px",
    borderRadius: "12px",
    fontSize: "18px",
  }],

  [".dashboard-card__content", {
    display: "flex",
    flexDirection: "column",
    minWidth: "0",
  }],

  [".dashboard-card__content span", {
    color: "#475569",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".dashboard-card__content strong", {
    color: "#172033",
    fontSize: "28px",
    lineHeight: "1.15",
    fontWeight: "700",
  }],

  [".dashboard-card__content small", {
    color: "#64748b",
    fontSize: "12px",
    fontWeight: "500",
  }],

  [".dashboard-card--blue .dashboard-card__icon", {
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".dashboard-card--green .dashboard-card__icon", {
    background: "#eaf7ef",
    color: "#198754",
  }],

  [".dashboard-card--red .dashboard-card__icon", {
    background: "#fff0f0",
    color: "#dc2626",
  }],

  [".dashboard-card--purple .dashboard-card__icon", {
    background: "#eef2ff",
    color: "#4f46e5",
  }],

  [".dashboard-card--orange .dashboard-card__icon", {
    background: "#fff7ed",
    color: "#f97316",
  }],

  [".dashboard-card--cyan .dashboard-card__icon", {
    background: "#ecfeff",
    color: "#0891b2",
  }],

  [".dashboard-grid", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.1fr) minmax(320px, .9fr)",
    gap: "18px",
  }],

  [".dashboard-panel", {
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    background: "#fff",
    boxShadow: "0 10px 24px rgba(15, 23, 42, .05)",
  }],

  [".dashboard-panel__head", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "18px",
  }],

  [".dashboard-panel__label", {
    color: "#475569",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: ".05em",
  }],

  [".dashboard-panel__head h2", {
    margin: "4px 0 0",
    color: "#172033",
    fontSize: "18px",
    fontWeight: "700",
  }],

  [".dashboard-panel__head > i", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "42px",
    height: "42px",
    borderRadius: "12px",
    background: "#f8fafc",
    color: "#0d6efd",
  }],

  [".dashboard-status-list", {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  }],

  [".dashboard-status-item__text", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "8px",
  }],

  [".dashboard-status-item__text span", {
    color: "#475569",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".dashboard-status-item__text strong", {
    color: "#172033",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".dashboard-status-line", {
    background: "#eef2f7",
  }],

  [".dashboard-status-line__bar", {
    height: "100%",
    borderRadius: "inherit",
  }],

  [".dashboard-status-line__bar--green", {
    background: "#22c55e",
  }],

  [".dashboard-status-line__bar--red", {
    background: "#ef4444",
  }],

  [".dashboard-status-line__bar--blue", {
    background: "#0d6efd",
  }],

  [".dashboard-actions", {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }],

  [".dashboard-action", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "13px",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    color: "#172033",
    background: "#f8fafc",
    textDecoration: "none",
    transition: "background .2s ease, border-color .2s ease, transform .2s ease",
  }],

  [".dashboard-action:hover", {
    transform: "translateX(3px)",
    borderColor: "#cbd5e1",
    background: "#fff",
    color: "#172033",
  }],

  [".dashboard-action > i", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "38px",
    height: "38px",
    flex: "0 0 38px",
    borderRadius: "10px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".dashboard-action strong,\n.dashboard-action span", {
    display: "block",
  }],

  [".dashboard-action strong", {
    color: "#172033",
    fontSize: "14px",
    fontWeight: "700",
  }],

  [".dashboard-action span", {
    color: "#475569",
    fontSize: "12px",
    fontWeight: "500",
  }],

  ["@media (max-width: 1200px)", [
    [".dashboard-stats,\n  .dashboard-grid", {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    }],
  ]],

  ["@media (max-width: 768px)", [
    [".dashboard-page", {
      padding: "12px",
    }],

    [".dashboard-hero,\n  .dashboard-grid", {
      gridTemplateColumns: "1fr",
    }],

    [".dashboard-hero", {
      flexDirection: "column",
      padding: "18px",
    }],

    [".dashboard-stats", {
      gridTemplateColumns: "1fr",
    }],
  ]],
]);

export default dashboardStyles;
