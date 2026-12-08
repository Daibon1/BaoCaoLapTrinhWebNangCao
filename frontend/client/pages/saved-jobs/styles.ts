import { defineStyles } from "../../../styles/StyleSheet";

const savedJobStyles = defineStyles([
  [".saved-page", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".saved-hero", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 180px",
    gap: "24px",
    alignItems: "center",
    padding: "32px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 44%),\n    linear-gradient(315deg, rgba(244, 63, 94, .10), transparent 40%),\n    #fff",
    boxShadow: "0 16px 40px rgba(15, 23, 42, .07)",
  }],

  [".saved-hero__eyebrow", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "28px",
    padding: "5px 10px",
    borderRadius: "8px",
    background: "#fff1f2",
    color: "#be123c",
    fontSize: "12px",
    fontWeight: "600",
  }],

  [".saved-hero h1", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "32px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".saved-hero p", {
    maxWidth: "620px",
    margin: "10px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.7",
  }],

  [".saved-hero__summary", {
    display: "flex",
    minHeight: "120px",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".saved-hero__summary strong", {
    color: "#172033",
    fontSize: "34px",
    lineHeight: "1",
    fontWeight: "700",
  }],

  [".saved-hero__summary span", {
    marginTop: "8px",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".saved-section", {
    marginTop: "28px",
  }],

  [".saved-section__head", {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "16px",
  }],

  [".saved-section__count", {
    color: "#047857",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".saved-section__head h2", {
    margin: "6px 0 0",
    color: "#172033",
    fontSize: "23px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".saved-section__browse,\n.saved-empty a,\n.saved-card__apply,\n.saved-card__remove", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    minHeight: "40px",
    padding: "0 14px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".saved-section__browse,\n.saved-empty a,\n.saved-card__apply", {
    background: "#0d6efd",
    color: "#fff",
  }],

  [".saved-list", {
    display: "grid",
    gap: "14px",
  }],

  [".saved-card", {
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

  [".saved-card:hover", {
    transform: "translateY(-2px)",
    borderColor: "#b9d6ff",
    boxShadow: "0 16px 34px rgba(15, 23, 42, .1)",
  }],

  [".saved-card__logo", {
    width: "72px",
    height: "72px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".saved-card__logo img", {
    width: "54px",
    height: "54px",
    objectFit: "contain",
  }],

  [".saved-card__info", {
    minWidth: "0",
  }],

  [".saved-card__title", {
    color: "#172033",
    fontSize: "17px",
    lineHeight: "1.35",
    fontWeight: "700",
    textDecoration: "none",
  }],

  [".saved-card__title:hover", {
    color: "#0d6efd",
  }],

  [".saved-card__company", {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "14px",
  }],

  [".saved-card__company i,\n.saved-card__meta i", {
    color: "#0d6efd",
  }],

  [".saved-card__meta", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "12px",
  }],

  [".saved-card__meta span", {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    color: "#64748b",
    fontSize: "13px",
  }],

  [".saved-card__actions", {
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    gap: "10px",
  }],

  [".saved-card__remove", {
    border: "1px solid #fecdd3",
    background: "#fff7f7",
    color: "#dc2626",
  }],

  [".saved-empty", {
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

  [".saved-empty > i", {
    width: "48px",
    height: "48px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#fff1f2",
    color: "#be123c",
    fontSize: "18px",
  }],

  [".saved-empty h2", {
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "22px",
    fontWeight: "700",
  }],

  [".saved-empty p", {
    maxWidth: "430px",
    margin: "8px 0 18px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  ["@media (max-width: 860px)", [
    [".saved-hero,\n  .saved-card", {
      gridTemplateColumns: "1fr",
    }],

    [".saved-hero__summary", {
      alignItems: "flex-start",
      padding: "18px",
    }],

    [".saved-card__actions", {
      alignItems: "flex-start",
      flexDirection: "row",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".saved-page", {
      padding: "16px 10px 34px",
    }],

    [".saved-hero", {
      padding: "18px",
    }],

    [".saved-hero h1", {
      fontSize: "27px",
    }],

    [".saved-section__head,\n  .saved-card__actions", {
      alignItems: "stretch",
      flexDirection: "column",
    }],
  ]],
]);

export default savedJobStyles;
