import { defineStyles } from "../../../styles/StyleSheet";

const applicationStyles = defineStyles([
  [".apply-page", {
    background: "#f5f7fb",
    padding: "40px 0",
  }],

  [".apply-page .apply-container", {
    maxWidth: "900px",
    margin: "auto",
  }],

  [".apply-page .apply-job-card", {
    display: "flex",
    gap: "20px",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, .08)",
  }],

  [".apply-page .job-logo", {
    width: "90px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "10px",
  }],

  [".apply-page .job-title", {
    margin: "0",
    fontSize: "22px",
    fontWeight: "600",
  }],

  [".apply-page .job-company", {
    color: "#666",
    marginTop: "5px",
  }],

  [".apply-page .job-meta", {
    color: "#444",
  }],

  [".apply-page .job-meta span", {
    marginRight: "15px",
  }],

  [".apply-page .apply-form", {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, .08)",
  }],

  [".apply-page .form-group", {
    marginBottom: "20px",
  }],

  [".apply-page label", {
    display: "block",
    marginBottom: "8px",
    fontWeight: "500",
  }],

  [".apply-page input[type=\"file\"],\n.apply-page textarea", {
    width: "100%",
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px",
  }],

  [".apply-page textarea", {
    resize: "vertical",
  }],

  [".apply-page .apply-btn", {
    background: "#2563eb",
    color: "#fff",
    padding: "12px 25px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    transition: ".3s",
  }],

  [".apply-page .apply-btn:hover", {
    background: "#1e4fd6",
  }],

  // Applied jobs

  [".applied", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".applied__hero", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 180px",
    gap: "24px",
    alignItems: "center",
    padding: "32px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 44%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 40%),\n    #fff",
    boxShadow: "0 16px 40px rgba(15, 23, 42, .07)",
  }],

  [".applied__eyebrow", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "28px",
    padding: "5px 10px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#047857",
    fontSize: "12px",
    fontWeight: "600",
  }],

  [".applied__hero h1", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "32px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".applied__hero p", {
    maxWidth: "620px",
    margin: "10px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.7",
  }],

  [".applied__summary", {
    display: "flex",
    minHeight: "120px",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".applied__summary strong", {
    color: "#172033",
    fontSize: "34px",
    lineHeight: "1",
    fontWeight: "700",
  }],

  [".applied__summary span", {
    marginTop: "8px",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".applied__section", {
    marginTop: "28px",
  }],

  [".applied__head", {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "16px",
  }],

  [".applied__count", {
    color: "#047857",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".applied__head h2", {
    margin: "6px 0 0",
    color: "#172033",
    fontSize: "23px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".applied__browse,\n.applied__view,\n.applied__empty a", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "40px",
    padding: "0 14px",
    borderRadius: "8px",
    background: "#0d6efd",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".applied__remove", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "38px",
    padding: "0 13px",
    border: "1px solid #fecaca",
    borderRadius: "8px",
    background: "#fff",
    color: "#b91c1c",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
    transition: "background .2s ease, border-color .2s ease, color .2s ease",
  }],

  [".applied__remove:hover", {
    borderColor: "#fca5a5",
    background: "#fef2f2",
    color: "#991b1b",
  }],

  [".applied__list", {
    display: "grid",
    gap: "14px",
  }],

  [".applied__job", {
    display: "grid",
    gridTemplateColumns: "72px minmax(0, 1fr) auto",
    gap: "16px",
    alignItems: "center",
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
    transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
  }],

  [".applied__job:hover", {
    transform: "translateY(-2px)",
    borderColor: "#b9d6ff",
    boxShadow: "0 16px 34px rgba(15, 23, 42, .1)",
  }],

  [".applied__logo", {
    width: "72px",
    height: "72px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".applied__logo img", {
    width: "54px",
    height: "54px",
    objectFit: "contain",
  }],

  [".applied__info", {
    minWidth: "0",
  }],

  [".applied__jobTitle", {
    margin: "0",
    color: "#172033",
    fontSize: "17px",
    lineHeight: "1.35",
    fontWeight: "700",
    textDecoration: "none",
  }],

  [".applied__jobTitle:hover", {
    color: "#0d6efd",
  }],

  [".applied__company", {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "14px",
  }],

  [".applied__company i,\n.applied__meta i", {
    color: "#0d6efd",
  }],

  [".applied__meta", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "12px",
    color: "#64748b",
  }],

  [".applied__meta span", {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
  }],

  [".applied__right", {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "10px",
  }],

  [".applied__status", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "30px",
    padding: "0 10px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".applied__status--pending", {
    background: "#fff7ed",
    color: "#c2410c",
  }],

  [".applied__status--reviewing", {
    background: "#e0f2fe",
    color: "#0369a1",
  }],

  [".applied__status--interview", {
    background: "#eef2ff",
    color: "#4f46e5",
  }],

  [".applied__status--accepted", {
    background: "#ecfdf5",
    color: "#047857",
  }],

  [".applied__status--rejected", {
    background: "#fef2f2",
    color: "#b91c1c",
  }],

  [".applied__empty", {
    display: "flex",
    minHeight: "280px",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "34px 18px",
    border: "1px dashed #cbd5e1",
    borderRadius: "8px",
    background: "#fff",
    textAlign: "center",
  }],

  [".applied__empty > i", {
    width: "48px",
    height: "48px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
    fontSize: "18px",
  }],

  [".applied__empty h2", {
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "22px",
    fontWeight: "700",
  }],

  [".applied__empty p", {
    maxWidth: "430px",
    margin: "8px 0 18px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  ["@media (max-width: 860px)", [
    [".applied__hero,\n  .applied__job", {
      gridTemplateColumns: "1fr",
    }],

    [".applied__summary", {
      alignItems: "flex-start",
      padding: "18px",
    }],

    [".applied__right", {
      alignItems: "flex-start",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".applied", {
      padding: "16px 10px 34px",
    }],

    [".applied__hero", {
      padding: "18px",
    }],

    [".applied__hero h1", {
      fontSize: "27px",
    }],

    [".applied__head", {
      alignItems: "stretch",
      flexDirection: "column",
    }],
  ]],
]);

export default applicationStyles;
