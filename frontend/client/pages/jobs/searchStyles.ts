import { defineStyles } from "../../../styles/StyleSheet";

const searchStyles = defineStyles([
  [".jobpro-page", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".jobpro-hero", {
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

  [".jobpro-hero__eyebrow", {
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

  [".jobpro-hero h1", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "32px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".jobpro-hero p", {
    maxWidth: "620px",
    margin: "10px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.7",
  }],

  [".jobpro-search", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 26px rgba(15, 23, 42, .08)",
  }],

  [".jobpro-search__field", {
    position: "relative",
    flex: "1",
    minWidth: "0",
  }],

  [".jobpro-search__field i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
  }],

  [".jobpro-search input", {
    width: "100%",
    height: "44px",
    padding: "0 12px 0 40px",
    border: "0",
    outline: "0",
    color: "#172033",
    fontFamily: "inherit",
    fontSize: "14px",
  }],

  [".jobpro-search button", {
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

  [".jobpro-search button:hover", {
    background: "#2563eb",
    transform: "translateY(-2px)",
    boxShadow: "0 18px 34px rgba(37, 99, 235, .34)",
  }],

  [".jobpro-wrapper", {
    display: "grid",
    gridTemplateColumns: "260px minmax(0, 1fr)",
    gap: "22px",
    alignItems: "start",
    marginTop: "24px",
  }],

  [".jobpro-filter", {
    position: "sticky",
    top: "88px",
    padding: "20px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
  }],

  [".jobpro-filter__head", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "16px",
  }],

  [".jobpro-filter__head i", {
    width: "36px",
    height: "36px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".jobpro-filter__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "18px",
    fontWeight: "700",
  }],

  [".jobpro-filter label", {
    display: "block",
    margin: "14px 0 7px",
    color: "#475569",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".jobpro-filter select,\n.jobpro-sort select", {
    width: "100%",
    height: "42px",
    padding: "0 12px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    color: "#172033",
    fontFamily: "inherit",
    fontSize: "14px",
    outline: "none",
  }],

  [".jobpro-filter__actions", {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "10px",
    marginTop: "18px",
  }],

  [".jobpro-filter__actions button", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "40px",
    border: "0",
    borderRadius: "8px",
    fontFamily: "inherit",
    fontSize: "14px",
    fontWeight: "600",
  }],

  [".jobpro-filter__actions button[type=\"submit\"]", {
    background: "#0d6efd",
    color: "#fff",
  }],

  [".jobpro-filter__actions button[type=\"reset\"]", {
    background: "#f1f5f9",
    color: "#475569",
  }],

  [".jobpro-content", {
    minWidth: "0",
  }],

  [".jobpro-toolbar", {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "16px",
  }],

  [".jobpro-result-count", {
    color: "#047857",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".jobpro-toolbar h2", {
    margin: "6px 0 0",
    color: "#172033",
    fontSize: "23px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".jobpro-sort", {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  }],

  [".jobpro-sort select", {
    minWidth: "170px",
  }],

  [".jobpro-sort button", {
    width: "42px",
    height: "42px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    color: "#64748b",
  }],

  [".jobpro-content .container", {
    maxWidth: "none",
    margin: "0",
    padding: "0",
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "18px",
  }],

  [".jobpro-content .job-card", {
    width: "auto",
    minWidth: "0",
    flex: "none",
    borderRadius: "8px",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
  }],

  [".jobpro-content .pagination", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    margin: "24px 0 0",
    padding: "0",
  }],

  [".jobpro-content .page-link", {
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    color: "#475569",
    fontSize: "14px",
    fontWeight: "600",
  }],

  [".jobpro-content .page-link.active,\n.jobpro-content .page-link:hover", {
    background: "#0d6efd",
    borderColor: "#0d6efd",
    color: "#fff",
  }],

  [".jobpro-empty", {
    display: "flex",
    minHeight: "260px",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "34px 18px",
    border: "1px dashed #cbd5e1",
    borderRadius: "8px",
    background: "#fff",
    textAlign: "center",
  }],

  [".jobpro-empty i", {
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

  [".jobpro-empty h2", {
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "22px",
    fontWeight: "700",
  }],

  [".jobpro-empty p", {
    maxWidth: "420px",
    margin: "8px 0 18px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  [".jobpro-empty a", {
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

  ["@media (max-width: 1050px)", [
    [".jobpro-wrapper,\n  .jobpro-hero", {
      gridTemplateColumns: "1fr",
    }],

    [".jobpro-filter", {
      position: "static",
    }],
  ]],

  ["@media (max-width: 760px)", [
    [".jobpro-content .container", {
      gridTemplateColumns: "1fr",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".jobpro-page", {
      padding: "16px 10px 34px",
    }],

    [".jobpro-hero", {
      padding: "18px",
    }],

    [".jobpro-hero h1", {
      fontSize: "27px",
    }],

    [".jobpro-search,\n  .jobpro-toolbar", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".jobpro-search button,\n  .jobpro-sort,\n  .jobpro-sort select", {
      width: "100%",
    }],
  ]],
]);

export default searchStyles;
