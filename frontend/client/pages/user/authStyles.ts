import { defineStyles } from "../../../styles/StyleSheet";

const authStyles = defineStyles([
  [".client-auth", {
    maxWidth: "1180px",
    margin: "0 auto",
    padding: "38px 18px 56px",
  }],

  [".client-auth__panel", {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) 430px",
    gap: "28px",
    alignItems: "center",
    padding: "34px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "linear-gradient(135deg, rgba(13, 110, 253, .11), transparent 44%),\n    linear-gradient(315deg, rgba(5, 150, 105, .12), transparent 40%),\n    #fff",
    boxShadow: "0 16px 40px rgba(15, 23, 42, .07)",
  }],

  [".client-auth__eyebrow", {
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

  [".client-auth__intro h1", {
    maxWidth: "620px",
    margin: "14px 0 0",
    color: "#172033",
    fontSize: "38px",
    lineHeight: "1.22",
    fontWeight: "700",
  }],

  [".client-auth__intro p", {
    maxWidth: "590px",
    margin: "12px 0 0",
    color: "#64748b",
    fontSize: "15px",
    lineHeight: "1.7",
  }],

  [".client-auth__switch", {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "24px",
    padding: "12px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#f8fafc",
  }],

  [".client-auth__switch span", {
    color: "#64748b",
    fontSize: "14px",
    fontWeight: "500",
  }],

  [".client-auth__switch a", {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".client-auth__card", {
    padding: "24px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
  }],

  [".client-auth__form", {
    display: "grid",
    gap: "16px",
  }],

  [".client-auth__field label", {
    display: "block",
    marginBottom: "7px",
    color: "#475569",
    fontSize: "13px",
    fontWeight: "600",
  }],

  [".client-auth__required", {
    marginLeft: "4px",
    color: "#ef4444",
  }],

  [".client-auth__input", {
    position: "relative",
  }],

  [".client-auth__input i", {
    position: "absolute",
    top: "50%",
    left: "13px",
    transform: "translateY(-50%)",
    color: "#94a3b8",
  }],

  [".client-auth__input input", {
    width: "100%",
    height: "44px",
    padding: "0 12px 0 40px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    outline: "0",
    color: "#172033",
    fontFamily: "inherit",
    fontSize: "14px",
  }],

  [".client-auth__input--password input", {
    paddingRight: "48px",
  }],

  [".client-auth__input input:focus", {
    borderColor: "#0d6efd",
    boxShadow: "0 0 0 3px rgba(13, 110, 253, .12)",
  }],

  [".client-auth__password-toggle", {
    position: "absolute",
    top: "50%",
    right: "9px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "34px",
    height: "34px",
    border: "0",
    borderRadius: "8px",
    background: "transparent",
    color: "#64748b",
    transform: "translateY(-50%)",
    cursor: "pointer",
    transition: "background-color .2s ease, color .2s ease",
  }],

  [".client-auth__password-toggle:hover", {
    background: "#eff6ff",
    color: "#0d6efd",
  }],

  [".client-auth__password-toggle i", {
    position: "static",
    transform: "none",
    color: "inherit",
  }],

  [".client-auth__hint", {
    margin: "7px 0 0",
    color: "#64748b",
    fontSize: "13px",
    lineHeight: "1.45",
  }],

  [".client-auth__options", {
    display: "flex",
    justifyContent: "flex-end",
  }],

  [".client-auth__options a,\n.client-auth__register a", {
    color: "#0d6efd",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".client-auth__submit", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "44px",
    border: "0",
    borderRadius: "8px",
    background: "#0d6efd",
    color: "#fff",
    fontFamily: "inherit",
    fontSize: "14px",
    fontWeight: "600",
  }],

  [".client-auth__submit--register", {
    background: "#CFEDFF",
    color: "#163654",
  }],

  [".client-auth__submit--register:hover", { background: "#B9E3FF" }],

  [".client-auth__terms label", {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    margin: "0",
    color: "#334155",
    fontSize: "14px",
    lineHeight: "1.55",
    cursor: "pointer",
  }],

  [".client-auth__terms input", {
    width: "18px",
    height: "18px",
    flex: "0 0 18px",
    marginTop: "2px",
    border: "1px solid #cbd5e1",
    borderRadius: "4px",
    accentColor: "#0d6efd",
    cursor: "pointer",
  }],

  [".client-auth__terms span", {
    minWidth: "0",
  }],

  [".client-auth__notice", {
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    padding: "11px 12px",
    border: "1px solid #bfdbfe",
    borderRadius: "8px",
    background: "#eff6ff",
    color: "#1d4ed8",
    fontSize: "13px",
    lineHeight: "1.55",
  }],

  [".client-auth__notice i", {
    marginTop: "3px",
  }],

  [".client-auth__divider", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "20px 0 14px",
    color: "#94a3b8",
    fontSize: "13px",
  }],

  [".client-auth__divider::before,\n.client-auth__divider::after", {
    content: "\"\"",
    height: "1px",
    flex: "1",
    background: "#e2e8f0",
  }],

  [".client-auth__socials", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  }],

  [".client-auth__socials a", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "42px",
    border: "1px solid #d7dde8",
    borderRadius: "8px",
    background: "#fff",
    color: "#334155",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
  }],

  [".client-auth__socials img", {
    display: "block",
    flex: "0 0 20px",
    objectFit: "contain",
  }],

  [".client-auth__register", {
    margin: "18px 0 0",
    color: "#64748b",
    fontSize: "14px",
    textAlign: "center",
  }],

  [".client-auth__register a", {
    marginLeft: "5px",
  }],

  ["@media (max-width: 900px)", [
    [".client-auth__panel", {
      gridTemplateColumns: "1fr",
    }],
  ]],

  ["@media (max-width: 600px)", [
    [".client-auth", {
      padding: "16px 10px 34px",
    }],

    [".client-auth__panel,\n  .client-auth__card", {
      padding: "18px",
    }],

    [".client-auth__intro h1", {
      fontSize: "29px",
    }],

    [".client-auth__socials", {
      gridTemplateColumns: "1fr",
    }],
  ]],
]);

export default authStyles;
