import { defineStyles } from "../../../styles/StyleSheet";

const companyStyles = defineStyles([
  [".client-company-page", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".company-hero", {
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

  [".company-hero__eyebrow", {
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

  [".company-hero h1", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "32px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".company-hero p", {
    maxWidth: "620px",
    margin: "10px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.7",
  }],

  [".company-search", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 26px rgba(15, 23, 42, .08)",
  }],

  [".company-search__field", {
    position: "relative",
    flex: "1",
    minWidth: "0",
  }],

  [".company-search__field i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
  }],

  [".company-search input", {
    width: "100%",
    height: "44px",
    padding: "0 12px 0 40px",
    border: "0",
    outline: "0",
    color: "#172033",
    fontFamily: "inherit",
    fontSize: "14px",
  }],

  [".company-search button", {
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

  [".company-search button:hover", {
    background: "#2563eb",
    transform: "translateY(-2px)",
    boxShadow: "0 18px 34px rgba(37, 99, 235, .34)",
  }],

  [".company-section", {
    marginTop: "28px",
  }],

  [".company-section__head", {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "16px",
    marginBottom: "16px",
  }],

  [".company-section__count", {
    color: "#047857",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".company-section__head h2", {
    margin: "6px 0 0",
    color: "#172033",
    fontSize: "23px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".company-section__link", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".company-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "18px",
  }],

  [".company-card", {
    display: "flex",
    minHeight: "230px",
    flexDirection: "column",
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    color: "#172033",
    textDecoration: "none",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
    transition: "transform .2s ease, box-shadow .2s ease, border-color .2s ease",
  }],

  [".company-card:hover", {
    transform: "translateY(-3px)",
    borderColor: "#b9d6ff",
    boxShadow: "0 16px 34px rgba(15, 23, 42, .1)",
  }],

  [".company-card__top", {
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
  }],

  [".company-card__logo-wrap", {
    width: "60px",
    height: "60px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 60px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".company-card__logo", {
    width: "46px",
    height: "46px",
    objectFit: "contain",
  }],

  [".company-card__info", {
    minWidth: "0",
  }],

  [".company-card__info h3", {
    margin: "0",
    color: "#172033",
    fontSize: "17px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".company-card__info p", {
    display: "flex",
    alignItems: "flex-start",
    gap: "6px",
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "13px",
    lineHeight: "1.5",
  }],

  [".company-card__info i", {
    marginTop: "3px",
    color: "#0d6efd",
  }],

  [".company-card__desc", {
    flex: "1",
    marginTop: "16px",
  }],

  [".company-card__desc p", {
    margin: "0",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  [".company-card__meta", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginTop: "18px",
    paddingTop: "14px",
    borderTop: "1px solid #eef2f7",
  }],

  [".company-card__meta span", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    minHeight: "30px",
    padding: "0 10px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".company-card__meta > i", {
    color: "#94a3b8",
  }],

  [".company-empty", {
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

  [".company-empty > i", {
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

  [".company-empty h2", {
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "22px",
    fontWeight: "700",
  }],

  [".company-empty p", {
    maxWidth: "420px",
    margin: "8px 0 18px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  [".company-empty a", {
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
    [".company-hero", {
      gridTemplateColumns: "1fr",
      padding: "24px",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".client-company-page", {
      padding: "16px 10px 34px",
    }],

    [".company-hero", {
      padding: "18px",
    }],

    [".company-hero h1", {
      fontSize: "27px",
    }],

    [".company-search,\n  .company-section__head", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".company-search button", {
      width: "100%",
    }],
  ]],

  // COMPANY DETAIL ----------------------------------------

  [".company-detail", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".company-detail__hero", {
    display: "grid",
    gridTemplateColumns: "116px minmax(0, 1fr)",
    gap: "22px",
    alignItems: "center",
    padding: "32px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 44%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 40%),\n    #fff",
    boxShadow: "0 16px 40px rgba(15, 23, 42, .07)",
  }],

  [".company-detail__logo", {
    width: "116px",
    height: "116px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".company-detail__logo img", {
    width: "84px",
    height: "84px",
    objectFit: "contain",
  }],

  [".company-detail__back", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".company-detail__name", {
    margin: "12px 0 0",
    color: "#172033",
    fontSize: "34px",
    lineHeight: "1.25",
    fontWeight: "700",
  }],

  [".company-detail__address", {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    maxWidth: "760px",
    margin: "10px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.65",
  }],

  [".company-detail__address i", {
    marginTop: "4px",
    color: "#0d6efd",
  }],

  [".company-detail__meta", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "16px",
  }],

  [".company-detail__meta span", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    minHeight: "32px",
    padding: "0 11px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".company-detail__body", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 330px",
    gap: "22px",
    alignItems: "start",
    marginTop: "24px",
  }],

  [".company-detail__main", {
    display: "flex",
    minWidth: "0",
    flexDirection: "column",
    gap: "18px",
  }],

  [".company-box", {
    padding: "22px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
  }],

  [".company-box--sticky", {
    position: "sticky",
    top: "88px",
  }],

  [".company-box__head", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "16px",
  }],

  [".company-box__head i", {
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

  [".company-box__head h2", {
    margin: "0",
    color: "#172033",
    fontSize: "19px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".company-box__content", {
    margin: "0",
    color: "#475569",
    fontSize: "15px",
    lineHeight: "1.8",
  }],

  [".company-box__empty", {
    margin: "0",
    color: "#94a3b8",
    fontSize: "14px",
    lineHeight: "1.65",
  }],

  [".company-info", {
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    margin: "0",
    padding: "0",
  }],

  [".company-info li", {
    paddingBottom: "14px",
    borderBottom: "1px solid #eef2f7",
  }],

  [".company-info li:last-child", {
    paddingBottom: "0",
    borderBottom: "0",
  }],

  [".company-info span", {
    display: "block",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".company-info strong,\n.company-info a", {
    display: "block",
    marginTop: "4px",
    color: "#172033",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.5",
    textDecoration: "none",
    wordBreak: "break-word",
  }],

  [".company-info a", {
    color: "#0d6efd",
  }],

  [".company-detail-jobs", {
    display: "grid",
    gap: "12px",
  }],

  [".company-detail-job", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "14px",
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#172033",
    textDecoration: "none",
    transition: "transform .2s ease, border-color .2s ease, background .2s ease",
  }],

  [".company-detail-job:hover", {
    transform: "translateY(-2px)",
    borderColor: "#b9d6ff",
    background: "#fff",
  }],

  [".company-detail-job h3", {
    margin: "0",
    color: "#172033",
    fontSize: "16px",
    lineHeight: "1.4",
    fontWeight: "700",
  }],

  [".company-detail-job p", {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "13px",
  }],

  [".company-detail-job p i", {
    color: "#0d6efd",
  }],

  [".company-detail-job__salary", {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    flex: "0 0 auto",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  }],

  [".company-detail-job__salary i", {
    color: "#94a3b8",
  }],

  ["@media (max-width: 900px)", [
    [".company-detail__hero,\n  .company-detail__body", {
      gridTemplateColumns: "1fr",
    }],

    [".company-box--sticky", {
      position: "static",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".company-detail", {
      padding: "16px 10px 34px",
    }],

    [".company-detail__hero", {
      padding: "18px",
    }],

    [".company-detail__name", {
      fontSize: "28px",
    }],

    [".company-detail-job", {
      alignItems: "flex-start",
      flexDirection: "column",
    }],
  ]],
]);

export default companyStyles;
