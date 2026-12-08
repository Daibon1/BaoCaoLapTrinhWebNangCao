import { defineStyles } from "../../styles/StyleSheet";

const clientStyles = defineStyles([
  ["body", {
    background: "#f6f8fb",
    color: "#172033",
    fontSize: "15px",
    fontWeight: "400",
    lineHeight: "1.6",
    letterSpacing: "0",
    textRendering: "geometricPrecision",
  }],

  [".main", {
    minHeight: "calc(100vh - 260px)",
  }],

  // Card

  [".card", {
    borderRadius: "8px",
    overflow: "hidden",
  }],

  // Ảnh job

  [".job-image", {
    height: "180px",
    objectFit: "cover",
  }],

  // Title

  [".card-title a", {
    color: "#0d6efd",
    fontWeight: "600",
  }],

  [".card-title a:hover", {
    textDecoration: "underline",
  }],

  // alert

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

  // ////////////////////

  [".job-card", {
    flex: "0 0 calc(33.333% - 20px)",
    background: "#fff",
    border: "1px solid #E2E8F0",
    borderRadius: "16px",
    padding: "20px",
    width: "360px",
    position: "relative",
    fontFamily: "inherit",
    transition: "all .2s ease",
  }],

  [".job-card:hover", {
    transform: "translateY(-3px)",
    boxShadow: "0 10px 30px rgba(0,0,0,.08)",
  }],

  // tablet

  ["@media (max-width:1199px)", [
    [".job-card", {
      flex: "0 0 calc(50% - 40px)",
    }],
  ]],

  // mobile

  ["@media (max-width:600px)", [
    [".container-header .nav-list", {
      display: "none",
    }],

    [".job-card", {
      flex: "0 0 100%",
    }],
  ]],

  // HEADER

  [".job-header", {
    display: "flex",
    gap: "14px",
  }],

  [".logo", {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    // background: #EF4444;
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
  }],

  [".title", {
    fontWeight: "600",
    fontSize: "16px",
    color: "#0F172A",
    lineHeight: "1.35",
  }],

  [".company", {
    fontSize: "13px",
    color: "#64748B",
    marginBottom: "8px",
  }],

  // TAGS

  [".tags", {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
  }],

  [".tag", {
    background: "#EEF2FF",
    color: "#6366F1",
    fontSize: "12px",
    padding: "4px 10px",
    borderRadius: "20px",
    fontWeight: "500",
  }],

  // DIVIDER

  [".divider", {
    border: "none",
    borderTop: "2px solid #E2E8F0",
    margin: "5",
  }],

  // FOOTER

  [".job-footer", {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }],

  [".meta", {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    fontSize: "13px",
    color: "#64748B",
  }],

  [".type", {
    background: "#F1F5F9",
    padding: "3px 10px",
    borderRadius: "20px",
  }],

  [".date", {
    fontSize: "12px",
    color: "#94A3B8",
  }],

  // SAVE BUTTON

  [".save-btn", {
    position: "absolute",
    top: "14px",
    right: "14px",
    border: "none",
    background: "none",
    fontSize: "18px",
    color: "#CBD5E1",
    cursor: "pointer",
  }],

  [".featured", {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "25px",
    height: "25px",
    position: "absolute",
    top: "14px",
    right: "40px",
    background: "#ff6b35",
    color: "white",
    padding: "6px 6px",
    borderRadius: "50%",
    border: "none",
  }],

  // .........header

  // HEADER

  [".client-header", {
    background: "rgba(255, 255, 255, .96)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid #E2E8F0",
    position: "sticky",
    top: "0",
    zIndex: "999",
  }],

  [".container", {
    maxWidth: "1200px",
    margin: "auto",
    padding: "14px 24px",
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "20px",
  }],

  [".container-header", {
    maxWidth: "1180px",
    margin: "auto",
    padding: "12px 18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "18px",
  }],

  // LEFT

  [".left", {
    display: "flex",
    alignItems: "center",
    gap: "32px",
    minWidth: "0",
  }],

  // LOGO

  [".logo", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    textDecoration: "none",
  }],

  [".logo-icon", {
    width: "46px",
    height: "46px",
    background: "#e9f2ff",
    color: "#fff",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    overflow: "hidden",
  }],

  [".logo-icon img", {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  }],

  [".logo-text", {
    fontSize: "19px",
    fontWeight: "700",
    color: "#0d6efd",
    lineHeight: "1",
  }],

  // NAV

  [".nav-list", {
    display: "flex",
    listStyle: "none",
    gap: "16px",
    margin: "0",
    padding: "0",
  }],

  [".nav-list > li", {
    position: "relative",
  }],

  [".nav-item", {
    textDecoration: "none",
    color: "#475569",
    fontWeight: "500",
    padding: "10px 0",
    display: "block",
    fontSize: "14px",
    lineHeight: "1.35",
  }],

  [".nav-item:hover", {
    color: "#0d6efd",
  }],

  // ===== DROPDOWN LEVEL 1 =====

  [".submenu", {
    position: "absolute",
    top: "100%",
    left: "0",
    background: "#fff",
    border: "1px solid #E2E8F0",
    borderRadius: "10px",
    minWidth: "200px",
    listStyle: "none",
    padding: "8px 0",
    margin: "0",
    opacity: "0",
    visibility: "hidden",
    transform: "translateY(8px)",
    transition: ".2s",
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
  }],

  // show dropdown

  [".nav-list > li:hover > .submenu", {
    opacity: "1",
    visibility: "visible",
    transform: "translateY(0)",
  }],

  // submenu item

  [".submenu li", {
    position: "relative",
  }],

  [".submenu a", {
    display: "block",
    padding: "8px 14px",
    textDecoration: "none",
    color: "#334155",
    fontSize: "14px",
    fontWeight: "500",
  }],

  [".submenu a:hover", {
    background: "#F1F5F9",
    color: "#6366F1",
  }],

  // ===== DROPDOWN LEVEL 2 =====

  [".submenu .submenu", {
    top: "0",
    left: "100%",
    marginLeft: "6px",
    opacity: "0",
    visibility: "hidden",
  }],

  [".submenu li:hover > .submenu", {
    opacity: "1",
    visibility: "visible",
  }],

  // RIGHT

  [".right", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    minWidth: "0",
  }],

  // SEARCH

  [".search", {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#F8FAFC",
    border: "1px solid #E2E8F0",
    padding: "7px 10px",
    borderRadius: "8px",
  }],

  [".search input", {
    border: "none",
    outline: "none",
    background: "transparent",
    width: "180px",
    color: "#172033",
    fontSize: "14px",
    fontFamily: "inherit",
  }],

  // AUTH

  [".login", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px 10px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "500",
    color: "#0d6efd",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".login:hover", {
    background: "#EFF6FF",
    color: "#0d6efd",
    transform: "translateY(-3px)",
    boxShadow: "0 10px 24px rgba(13, 110, 253, .14)",
  }],

  [".register", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0d6efd",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "14px",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".register:hover", {
    background: "#0B5ED7",
    color: "#fff",
    transform: "translateY(-3px)",
    boxShadow: "0 10px 24px rgba(13, 110, 253, .24)",
  }],

  [".logout", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#EF4444",
    color: "#fff",
    padding: "8px 16px",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "14px",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".logout:hover", {
    background: "#DC2626",
    color: "#fff",
    transform: "translateY(-3px)",
    boxShadow: "0 10px 24px rgba(239, 68, 68, .28)",
  }],

  [".save-job-header a", {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 10px",
    borderRadius: "8px",
    background: "#fff7f7",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "500",
    textDecoration: "none",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".save-job-header a:hover", {
    background: "#fff1f2",
    color: "#334155",
    transform: "translateY(-3px)",
    boxShadow: "0 10px 24px rgba(239, 68, 68, .14)",
  }],

  [".save-job-header a i", {
    color: "#EF4444",
    fontSize: "18px",
  }],

  // BOX header

  [".box-head", {
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "center",
  }],

  [".box-title", {
    fontSize: "22px",
    fontWeight: "700",
    color: "#5E5DEE",
  }],

  // avatar profile

  [".avatar-profile", {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    // làm tròn avatar
    objectFit: "cover",
    // ảnh không méo
    cursor: "pointer",
    border: "2px solid #fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    transition: "0.3s",
  }],

  [".avatar-profile:hover", {
    transform: "scale(1.08)",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  }],

  // HOME

  [".home-page", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 44px",
  }],

  [".home-hero", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 360px",
    gap: "28px",
    alignItems: "center",
    minHeight: "430px",
    marginBottom: "28px",
    padding: "38px",
    overflow: "hidden",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .12), transparent 42%),\n    linear-gradient(315deg, rgba(5, 150, 105, .14), transparent 38%),\n    #ffffff",
    boxShadow: "0 18px 46px rgba(15, 23, 42, .08)",
  }],

  [".home-hero__eyebrow,\n.home-section__eyebrow", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "28px",
    padding: "5px 10px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#047857",
    fontSize: "12px",
    fontWeight: "600",
    lineHeight: "1.35",
  }],

  [".home-hero h1", {
    maxWidth: "680px",
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "40px",
    lineHeight: "1.22",
    fontWeight: "700",
  }],

  [".home-hero p", {
    maxWidth: "620px",
    margin: "14px 0 0",
    color: "#64748b",
    fontSize: "16px",
    lineHeight: "1.7",
    fontWeight: "400",
  }],

  [".home-search", {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    maxWidth: "650px",
    marginTop: "22px",
    padding: "8px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 26px rgba(15, 23, 42, .08)",
  }],

  [".home-search__field", {
    position: "relative",
    flex: "1",
    minWidth: "0",
  }],

  [".home-search__field i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
  }],

  [".home-search input", {
    width: "100%",
    height: "44px",
    padding: "0 12px 0 40px",
    border: "0",
    outline: "0",
    color: "#172033",
    fontSize: "14px",
    fontFamily: "inherit",
    fontWeight: "400",
  }],

  [".home-search button", {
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

  [".home-search button:hover", {
    background: "#2563eb",
    transform: "translateY(-2px)",
    boxShadow: "0 18px 34px rgba(37, 99, 235, .34)",
  }],

  [".home-hero__stats", {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "22px",
  }],

  [".home-stat", {
    minWidth: "130px",
    padding: "12px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".home-stat strong,\n.home-stat span", {
    display: "block",
  }],

  [".home-stat strong", {
    color: "#172033",
    fontSize: "23px",
    lineHeight: "1",
    fontWeight: "700",
  }],

  [".home-stat span", {
    marginTop: "5px",
    color: "#64748b",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".home-hero__visual", {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  }],

  [".home-visual-card", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "rgba(255, 255, 255, .86)",
    boxShadow: "0 10px 28px rgba(15, 23, 42, .07)",
  }],

  [".home-visual-card--main", {
    alignItems: "flex-start",
    flexDirection: "column",
    minHeight: "180px",
    justifyContent: "flex-end",
    background: "#0f172a",
    color: "#fff",
  }],

  [".home-visual-card img", {
    width: "56px",
    height: "56px",
    objectFit: "contain",
    borderRadius: "8px",
    background: "#fff",
    padding: "8px",
  }],

  [".home-visual-card i", {
    width: "42px",
    height: "42px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 42px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".home-visual-card strong,\n.home-visual-card span", {
    display: "block",
  }],

  [".home-visual-card strong", {
    color: "inherit",
    fontSize: "15px",
    fontWeight: "600",
    lineHeight: "1.45",
  }],

  [".home-visual-card span", {
    color: "#64748b",
    fontSize: "13px",
    lineHeight: "1.55",
  }],

  [".home-visual-card--main span", {
    color: "#cbd5e1",
  }],

  [".home-section", {
    marginTop: "28px",
  }],

  [".home-section__head", {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "14px",
    marginBottom: "14px",
  }],

  [".home-section__head h2", {
    margin: "8px 0 0",
    color: "#172033",
    fontSize: "23px",
    fontWeight: "700",
    lineHeight: "1.35",
  }],

  [".home-section__link", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  // ABOUT

  [".about-page", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "22px 18px 46px",
  }],

  [".about-hero", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 360px",
    gap: "28px",
    alignItems: "stretch",
    padding: "38px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 45%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 40%),\n    #fff",
    boxShadow: "0 18px 46px rgba(15, 23, 42, .08)",
  }],

  [".about-hero__content", {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
  }],

  [".about-eyebrow", {
    display: "inline-flex",
    alignItems: "center",
    width: "fit-content",
    minHeight: "28px",
    padding: "5px 10px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#047857",
    fontSize: "12px",
    fontWeight: "600",
    lineHeight: "1.35",
  }],

  [".about-hero h1", {
    maxWidth: "720px",
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "40px",
    lineHeight: "1.22",
    fontWeight: "700",
  }],

  [".about-hero p", {
    maxWidth: "680px",
    margin: "14px 0 0",
    color: "#64748b",
    fontSize: "16px",
    lineHeight: "1.75",
  }],

  [".about-hero__actions", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "24px",
  }],

  [".about-btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "44px",
    padding: "0 16px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".about-btn--primary", {
    background: "#0d6efd",
    color: "#fff",
  }],

  [".about-btn--primary:hover", {
    color: "#fff",
    background: "#0b5ed7",
  }],

  [".about-btn--secondary", {
    border: "1px solid #d7dde8",
    background: "#fff",
    color: "#334155",
  }],

  [".about-btn--secondary:hover", {
    color: "#0d6efd",
    borderColor: "#bcd4ff",
  }],

  [".about-hero__panel", {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  }],

  [".about-brand-card,\n.about-mini-card,\n.about-value,\n.about-step", {
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 10px 28px rgba(15, 23, 42, .06)",
  }],

  [".about-brand-card", {
    minHeight: "210px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    gap: "14px",
    padding: "20px",
    background: "#0f172a",
    color: "#fff",
  }],

  [".about-brand-card img", {
    width: "66px",
    height: "66px",
    padding: "10px",
    borderRadius: "8px",
    background: "#fff",
    objectFit: "contain",
  }],

  [".about-brand-card strong,\n.about-brand-card span", {
    display: "block",
  }],

  [".about-brand-card strong", {
    fontSize: "20px",
    fontWeight: "700",
  }],

  [".about-brand-card span", {
    marginTop: "4px",
    color: "#cbd5e1",
    fontSize: "13px",
  }],

  [".about-mini-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "12px",
  }],

  [".about-mini-card", {
    padding: "16px",
  }],

  [".about-mini-card i", {
    width: "38px",
    height: "38px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".about-mini-card strong,\n.about-mini-card span", {
    display: "block",
  }],

  [".about-mini-card strong", {
    marginTop: "12px",
    color: "#172033",
    fontSize: "24px",
    lineHeight: "1",
    fontWeight: "700",
  }],

  [".about-mini-card span", {
    marginTop: "6px",
    color: "#64748b",
    fontSize: "13px",
  }],

  [".about-section,\n.about-band,\n.about-cta", {
    marginTop: "28px",
  }],

  [".about-section__head", {
    marginBottom: "14px",
  }],

  [".about-section__head h2,\n.about-band h2,\n.about-cta h2", {
    margin: "8px 0 0",
    color: "#172033",
    fontSize: "25px",
    lineHeight: "1.35",
    fontWeight: "700",
  }],

  [".about-values,\n.about-steps", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "14px",
  }],

  [".about-value,\n.about-step", {
    padding: "20px",
  }],

  [".about-value i", {
    width: "44px",
    height: "44px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".about-value h3,\n.about-step h3", {
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "17px",
    fontWeight: "700",
    lineHeight: "1.4",
  }],

  [".about-value p,\n.about-step p,\n.about-band p", {
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.7",
  }],

  [".about-band", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 360px",
    gap: "24px",
    alignItems: "center",
    padding: "28px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 32px rgba(15, 23, 42, .06)",
  }],

  [".about-checklist", {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  }],

  [".about-check", {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    padding: "12px",
    borderRadius: "8px",
    background: "#f8fafc",
    color: "#334155",
    fontSize: "14px",
    fontWeight: "500",
  }],

  [".about-check i", {
    marginTop: "3px",
    color: "#059669",
  }],

  [".about-step span", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#047857",
    fontWeight: "700",
  }],

  [".about-cta", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "18px",
    padding: "26px",
    borderRadius: "8px",
    background: "#0f172a",
  }],

  [".about-cta h2", {
    color: "#fff",
  }],

  // FOOTER

  [".client-footer", {
    marginTop: "36px",
    background: "#0f172a",
    color: "#cbd5e1",
  }],

  [".client-footer__inner", {
    maxWidth: "1180px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 2fr",
    gap: "34px",
    padding: "34px 18px",
  }],

  [".client-footer__brand", {
    display: "flex",
    gap: "12px",
  }],

  [".client-footer__logo", {
    width: "58px",
    height: "58px",
    flex: "0 0 58px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "8px",
    background: "#fff",
  }],

  [".client-footer__logo img", {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  }],

  [".client-footer__brand strong", {
    display: "block",
    color: "#fff",
    fontSize: "18px",
    fontWeight: "700",
    lineHeight: "1.35",
  }],

  [".client-footer__brand p", {
    maxWidth: "520px",
    margin: "6px 0 0",
    color: "#f8fafc",
    fontSize: "14px",
    lineHeight: "1.7",
  }],

  [".client-footer__socials", {
    display: "flex",
    flexWrap: "wrap",
    gap: "14px",
    marginTop: "22px",
  }],

  [".client-footer__socials a", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: "#334155",
    color: "#cbd5e1",
    fontSize: "18px",
    textDecoration: "none",
    transition: "transform .2s ease, background-color .2s ease, color .2s ease, box-shadow .2s ease",
  }],

  [".client-footer__socials a:hover", {
    background: "#0d6efd",
    color: "#fff",
    transform: "translateY(-3px)",
    boxShadow: "0 12px 24px rgba(13, 110, 253, .24)",
  }],

  [".client-footer__links", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "20px",
  }],

  [".client-footer__group", {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  }],

  [".client-footer__group h3", {
    margin: "0 0 4px",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.4",
  }],

  [".client-footer__group a,\n.client-footer__group span", {
    color: "#cbd5e1",
    fontSize: "14px",
    fontWeight: "400",
    lineHeight: "1.6",
    textDecoration: "none",
  }],

  [".client-footer__group a:hover", {
    color: "#fff",
  }],

  [".client-footer__bottom", {
    maxWidth: "1180px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    padding: "14px 18px 18px",
    borderTop: "1px solid rgba(148, 163, 184, .22)",
    color: "#94a3b8",
    fontSize: "13px",
  }],

  ["@media (max-width: 992px)", [
    [".container-header,\n  .left,\n  .right", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".container-header", {
      alignItems: "stretch",
    }],

    [".nav-list,\n  .right", {
      flexWrap: "wrap",
    }],

    [".home-hero,\n  .about-hero,\n  .about-band,\n  .client-footer__inner", {
      gridTemplateColumns: "1fr",
    }],

    [".home-hero,\n  .about-hero", {
      padding: "26px",
    }],

    [".home-hero h1,\n  .about-hero h1", {
      fontSize: "34px",
    }],

    [".about-values,\n  .about-steps", {
      gridTemplateColumns: "1fr",
    }],
  ]],

  ["@media (max-width: 576px)", [
    [".home-page,\n  .about-page", {
      padding: "16px 10px 32px",
    }],

    [".home-hero,\n  .about-hero,\n  .about-band,\n  .about-cta", {
      padding: "18px",
    }],

    [".home-hero h1,\n  .about-hero h1", {
      fontSize: "28px",
    }],

    [".home-search,\n  .home-section__head,\n  .about-cta,\n  .client-footer__bottom", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".home-search button,\n  .about-btn", {
      width: "100%",
    }],

    [".about-mini-grid", {
      gridTemplateColumns: "1fr",
    }],

    [".client-footer__links", {
      gridTemplateColumns: "1fr",
    }],
  ]],
]);

export default clientStyles;
