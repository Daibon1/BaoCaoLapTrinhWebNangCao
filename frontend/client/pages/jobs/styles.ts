import { defineStyles } from "../../../styles/StyleSheet";

const jobStyles = defineStyles([
  [".client-job-detail", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".job-detail-hero", {
    display: "grid",
    gridTemplateColumns: "96px minmax(0, 1fr) auto",
    gap: "22px",
    alignItems: "center",
    padding: "32px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 44%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 40%),\n    #fff",
    boxShadow: "0 16px 40px rgba(15, 23, 42, .07)",
  }],

  [".job-detail-hero__logo", {
    width: "96px",
    height: "96px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".job-detail-hero__logo img", {
    width: "70px",
    height: "70px",
    objectFit: "contain",
  }],

  [".job-detail-hero__back,\n.job-detail-link", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".job-detail-hero h1", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "34px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".job-detail-company", {
    marginTop: "8px",
  }],

  [".job-detail-company a,\n.job-detail-company span", {
    color: "#475569",
    fontSize: "15px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".job-detail-meta", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "16px",
    color: "#0d6efd",
  }],

  [".job-detail-meta span", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    minHeight: "32px",
    padding: "0 11px",
    borderRadius: "8px",
    background: "#e9f2ff",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".job-detail-hero__actions", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  }],

  [".job-detail-apply,\n.job-detail-save", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "42px",
    padding: "0 15px",
    borderRadius: "8px",
    fontFamily: "inherit",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".job-detail-apply", {
    border: "0",
    background: "#0d6efd",
    color: "#fff",
  }],

  [".job-detail-save", {
    border: "1px solid #fecdd3",
    background: "#fff7f7",
    color: "#dc2626",
  }],

  [".job-detail-save--active", {
    background: "#dc2626",
    color: "#fff",
  }],

  [".job-detail-layout", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 330px",
    gap: "22px",
    alignItems: "start",
    marginTop: "24px",
  }],

  [".job-detail-main", {
    display: "flex",
    minWidth: "0",
    flexDirection: "column",
    gap: "18px",
  }],

  [".job-detail-box", {
    padding: "22px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
  }],

  [".job-detail-box--sticky", {
    position: "sticky",
    top: "88px",
  }],

  [".job-detail-box__head", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "16px",
  }],

  [".job-detail-box__head i", {
    width: "36px",
    height: "36px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 36px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".job-detail-box__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "19px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".job-detail-description,\n.job-detail-text", {
    color: "#475569",
    fontSize: "15px",
    lineHeight: "1.8",
  }],

  [".job-detail-description p,\n.job-detail-text", {
    margin: "0",
  }],

  [".job-detail-description ul,\n.job-detail-description ol", {
    paddingLeft: "20px",
  }],

  [".job-detail-skills", {
    display: "flex",
    flexWrap: "wrap",
    gap: "9px",
  }],

  [".job-detail-skills span", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "30px",
    padding: "0 10px",
    borderRadius: "8px",
    background: "#eef2ff",
    color: "#4f46e5",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".job-detail-empty", {
    margin: "0",
    color: "#94a3b8",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  [".job-detail-link", {
    marginTop: "16px",
  }],

  [".job-detail-info", {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    margin: "0 0 18px",
    padding: "0",
  }],

  [".job-detail-info li", {
    paddingBottom: "14px",
    borderBottom: "1px solid #eef2f7",
    color: "#172033",
  }],

  [".job-detail-info span", {
    display: "block",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".job-detail-info strong,\n.job-detail-info a", {
    display: "block",
    marginTop: "4px",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.5",
    textDecoration: "none",
  }],

  [".job-detail-info a", {
    color: "#0d6efd",
  }],

  [".job-detail-apply--full", {
    width: "100%",
  }],

  [".job-related-list", {
    display: "grid",
    gap: "10px",
  }],

  [".job-related-item", {
    display: "block",
    padding: "14px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#172033",
    textDecoration: "none",
    transition: "transform .2s ease, border-color .2s ease, background .2s ease",
  }],

  [".job-related-item:hover", {
    transform: "translateY(-2px)",
    borderColor: "#b9d6ff",
    background: "#fff",
  }],

  [".job-related-item strong", {
    display: "block",
    color: "#172033",
    fontSize: "14px",
    lineHeight: "1.4",
  }],

  [".job-related-item span", {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginTop: "7px",
    color: "#64748b",
    fontSize: "13px",
  }],

  [".job-related-item i", {
    color: "#0d6efd",
  }],

  ["@media (max-width: 980px)", [
    [".job-detail-hero,\n  .job-detail-layout", {
      gridTemplateColumns: "1fr",
    }],

    [".job-detail-box--sticky", {
      position: "static",
    }],

    [".job-detail-hero__actions", {
      justifyContent: "flex-start",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".client-job-detail", {
      padding: "16px 10px 34px",
    }],

    [".job-detail-hero", {
      padding: "18px",
    }],

    [".job-detail-hero h1", {
      fontSize: "28px",
    }],

    [".job-detail-hero__actions", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".job-detail-apply,\n  .job-detail-save", {
      width: "100%",
    }],
  ]],

  // Saved jobs

  [".saved-job-item", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  }],

  [".saved-job-item .left img", {
    width: "80px",
    height: "80px",
    objectFit: "contain",
    border: "1px solid #eee",
    borderRadius: "8px",
  }],

  [".saved-job-item .center", {
    flex: "1",
    padding: "0 24px",
  }],

  [".saved-job-item .center h3", {
    fontSize: "22px",
    marginBottom: "10px",
  }],

  [".saved-job-item .company", {
    color: "#555",
    marginBottom: "6px",
  }],

  [".saved-job-item .location", {
    color: "#eb1a1a",
  }],

  [".saved-job-item .salary", {
    color: "#777",
  }],

  [".saved-job-item .type", {
    color: "#777",
  }],

  [".saved-job-item .right", {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  }],

  [".apply-btn", {
    padding: "12px 26px",
    border: "1px solid #ff4d4f",
    borderRadius: "8px",
    color: "#ff4d4f",
    textDecoration: "none",
    fontWeight: "600",
    transition: "0.2s",
  }],

  [".apply-btn:hover", {
    background: "#ff4d4f",
    color: "#fff",
  }],

  [".save-btn-1", {
    width: "48px",
    height: "48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#fff0f0",
    color: "#ff4d4f",
    fontSize: "22px",
    textDecoration: "none",
  }],
]);

export default jobStyles;
