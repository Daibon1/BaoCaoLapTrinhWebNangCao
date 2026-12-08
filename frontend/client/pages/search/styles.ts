import { defineStyles } from "../../../styles/StyleSheet";

const searchStyles = defineStyles([
  [".client-search-page", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".client-search-hero", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(320px, 430px)",
    gap: "24px",
    alignItems: "center",
    padding: "32px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 44%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 40%),\n    #fff",
    boxShadow: "0 16px 40px rgba(15, 23, 42, .07)",
  }],

  [".client-search-hero__eyebrow", {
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

  [".client-search-hero h1", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "32px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".client-search-hero p", {
    maxWidth: "620px",
    margin: "10px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.7",
  }],

  [".client-search-form", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 26px rgba(15, 23, 42, .08)",
  }],

  [".client-search-form__field", {
    position: "relative",
    flex: "1",
    minWidth: "0",
  }],

  [".client-search-form__field i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
  }],

  [".client-search-form input", {
    width: "100%",
    height: "44px",
    padding: "0 12px 0 40px",
    border: "0",
    outline: "0",
    color: "#172033",
    fontFamily: "inherit",
    fontSize: "14px",
  }],

  [".client-search-form button", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "50px",
    padding: "0 22px",
    border: "0",
    borderRadius: "8px",
    background: "#3b82f6",
    color: "#fff",
    fontFamily: "inherit",
    fontSize: "15px",
    fontWeight: "700",
    boxShadow: "0 14px 28px rgba(59, 130, 246, .28)",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".client-search-form button:hover", {
    background: "#2563eb",
    transform: "translateY(-2px)",
    boxShadow: "0 18px 34px rgba(37, 99, 235, .34)",
  }],

  [".client-search-results", {
    marginTop: "28px",
  }],

  [".client-search-results__head", {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "16px",
    marginBottom: "16px",
  }],

  [".client-search-results__count", {
    color: "#047857",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".client-search-results__head h2", {
    margin: "6px 0 0",
    color: "#172033",
    fontSize: "23px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".client-search-results__link", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".client-search-empty", {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "260px",
    padding: "34px 18px",
    border: "1px dashed #cbd5e1",
    borderRadius: "8px",
    background: "#fff",
    textAlign: "center",
  }],

  [".client-search-empty i", {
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

  [".client-search-empty h2", {
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "22px",
    fontWeight: "700",
  }],

  [".client-search-empty p", {
    maxWidth: "420px",
    margin: "8px 0 18px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  [".client-search-empty a", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "40px",
    padding: "0 14px",
    borderRadius: "8px",
    background: "#0d6efd",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  ["@media (max-width: 900px)", [
    [".client-search-hero", {
      gridTemplateColumns: "1fr",
      padding: "24px",
    }],
  ]],

  ["@media (max-width: 576px)", [
    [".client-search-page", {
      padding: "16px 10px 34px",
    }],

    [".client-search-hero", {
      padding: "18px",
    }],

    [".client-search-hero h1", {
      fontSize: "27px",
    }],

    [".client-search-form,\n  .client-search-results__head", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".client-search-form button", {
      width: "100%",
    }],
  ]],
]);

export default searchStyles;
