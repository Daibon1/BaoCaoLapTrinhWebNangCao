import { defineStyles } from "../../styles/StyleSheet";

const authStyles = defineStyles([
  [".auth-body", {
    minHeight: "100vh",
    margin: "0",
    padding: "0",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .12), transparent 38%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 36%),\n    #f6f8fb",
    color: "#172033",
  }],

  [".auth-page", {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "28px 14px",
  }],

  [".auth-panel", {
    width: "min(100%, 440px)",
    overflow: "hidden",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#ffffff",
    boxShadow: "0 24px 60px rgba(15, 23, 42, .14)",
  }],

  [".auth-brand", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "18px 20px",
    borderBottom: "1px solid #e2e8f0",
    background: "#f8fafc",
  }],

  [".auth-brand__mark", {
    width: "44px",
    height: "44px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 44px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
    fontSize: "20px",
  }],

  [".auth-brand__text", {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  }],

  [".auth-brand__text span", {
    color: "#64748b",
    fontSize: "12px",
    fontWeight: "700",
    textTransform: "uppercase",
  }],

  [".auth-brand__text strong", {
    color: "#172033",
    fontSize: "18px",
    lineHeight: "1.2",
  }],

  [".auth-content", {
    padding: "24px 22px 22px",
  }],

  [".auth-heading", {
    marginBottom: "20px",
  }],

  [".auth-heading__eyebrow", {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "28px",
    marginBottom: "10px",
    padding: "5px 9px",
    borderRadius: "8px",
    background: "#ecfdf5",
    color: "#047857",
    fontSize: "12px",
    fontWeight: "800",
  }],

  [".auth-heading h1", {
    margin: "0",
    color: "#172033",
    fontSize: "26px",
    lineHeight: "1.2",
    fontWeight: "800",
  }],

  [".auth-heading p", {
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.55",
  }],

  [".auth-form", {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  }],

  [".auth-field .form-label", {
    marginBottom: "7px",
    color: "#334155",
    fontSize: "13px",
    fontWeight: "800",
  }],

  [".auth-input", {
    position: "relative",
  }],

  [".auth-input > i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    zIndex: "2",
    transform: "translateY(-50%)",
    color: "#94a3b8",
    fontSize: "14px",
  }],

  [".auth-input .form-control", {
    minHeight: "44px",
    paddingLeft: "40px",
    paddingRight: "44px",
    borderColor: "#d7dde8",
    borderRadius: "8px",
    color: "#172033",
    fontSize: "14px",
  }],

  [".auth-input .form-control::placeholder", {
    color: "#94a3b8",
  }],

  [".auth-input .form-control:focus", {
    borderColor: "#0d6efd",
    boxShadow: "0 0 0 3px rgba(13, 110, 253, .12)",
  }],

  [".auth-password-toggle", {
    position: "absolute",
    top: "50%",
    right: "9px",
    zIndex: "3",
    width: "32px",
    height: "32px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transform: "translateY(-50%)",
    border: "0",
    borderRadius: "8px",
    background: "transparent",
    color: "#64748b",
    cursor: "pointer",
  }],

  [".auth-password-toggle:hover", {
    background: "#f1f5f9",
    color: "#172033",
  }],

  [".auth-submit", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "44px",
    marginTop: "4px",
    borderRadius: "8px",
    fontWeight: "800",
  }],

  ["@media (max-width: 576px)", [
    [".auth-page", {
      alignItems: "stretch",
      padding: "14px",
    }],

    [".auth-panel", {
      margin: "auto 0",
    }],

    [".auth-content", {
      padding: "20px 16px 18px",
    }],
  ]],
]);

export default authStyles;
