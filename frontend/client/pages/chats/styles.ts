import { defineStyles } from "../../../styles/StyleSheet";

const chatStyles = defineStyles([
  [".chat", {
    width: "600px",
    height: "500px",
    margin: "30px auto",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.12)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  }],

  [".inner-body", {
    flex: "1",
    minHeight: "0",
    padding: "20px",
    background: "#f5f6f8",
    overflowY: "auto",
    maxHeight: "400px",
  }],

  [".inner-incomeing,\n.inner-outgoing", {
    marginBottom: "16px",
    maxWidth: "70%",
  }],

  [".inner-incomeing", {
    marginRight: "auto",
  }],

  [".inner-outgoing", {
    marginLeft: "auto",
    textAlign: "right",
  }],

  [".inner-name", {
    fontSize: "13px",
    fontWeight: "600",
    color: "#555",
    marginBottom: "5px",
  }],

  [".inner-content", {
    display: "inline-block",
    padding: "11px 15px",
    borderRadius: "18px",
    fontSize: "15px",
    lineHeight: "1.4",
  }],

  [".inner-outgoing .inner-content", {
    background: "#2563eb",
    color: "white",
    borderBottomRightRadius: "5px",
  }],

  [".chat .inner-body .inner-images img", {
    width: "80px",
    height: "80px",
    objectFit: "contain",
    background: "#c8cacf",
    padding: "5px",
    margin: "0 5px 5px 0",
    borderRadius: "5px",
  }],

  [".chat .inner-body .inner-outgoing .inner-images", {
    marginLeft: "auto",
    textAlign: "right",
  }],

  [".chat .inner-body .inner-outgoing .inner-images img", {
    margin: "0 0 5px 5px",
  }],

  [".inner-foot", {
    padding: "14px",
    background: "white",
    borderTop: "1px solid #e5e7eb",
  }],

  [".inner-form", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    alignItems: "center",
    justifyContent: "space-between",
  }],

  [".inner-form input[name=\"content\"]", {
    flex: "1",
    minWidth: "0",
    height: "44px",
    padding: "0 16px",
    border: "1px solid #d1d5db",
    borderRadius: "22px",
    outline: "none",
    fontSize: "15px",
  }],

  [".inner-form input[name=\"content\"]:focus", {
    borderColor: "#2563eb",
  }],

  [".chat .inner-preview-images", {
    position: "relative",
  }],

  [".chat .inner-preview-images .label-container", {
    display: "none",
  }],

  [".chat .inner-preview-images .input-container", {
    display: "none",
  }],

  [".chat .inner-preview-images .image-preview", {
    height: "auto",
    padding: "0",
    borderRadius: "0",
  }],

  [".chat .inner-preview-images .image-preview-item", {
    width: "90px",
    backgroundSize: "contain",
  }],

  [".inner-form button", {
    width: "48px",
    height: "44px",
    border: "none",
    borderRadius: "50%",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
    fontSize: "18px",
  }],

  [".inner-form button:hover", {
    background: "#1d4ed8",
  }],

  // tooltip showw

  [".tooltip", {
    visibility: "hidden",
    width: "120px",
  }],

  [".tooltip.shown", {
    visibility: "visible",
    opacity: "1",
    transition: "opacity 0.3s ease-in-out",
  }],

  // end tooltip showw

  // typing

  [".inner-list-typing", {
    display: "flex",
    flexDirection: "column",
    padding: "0",
    background: "#f5f6f8",
  }],

  [".box-typing", {
    display: "inline-block",
    maxWidth: "180px",
  }],

  [".box-typing .inner-name", {
    fontSize: "13px",
    fontWeight: "600",
    color: "#555",
    marginBottom: "5px",
  }],

  [".inner-dots", {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    padding: "10px 14px",
    background: "#e5e7eb",
    borderRadius: "18px",
    borderBottomLeftRadius: "5px",
  }],

  [".inner-dots span", {
    width: "7px",
    height: "7px",
    background: "#6b7280",
    borderRadius: "50%",
    display: "block",
    animation: "typingDot 1.2s infinite ease-in-out",
  }],

  [".inner-dots span:nth-child(2)", {
    animationDelay: "0.2s",
  }],

  [".inner-dots span:nth-child(3)", {
    animationDelay: "0.4s",
  }],

  ["@keyframes typingDot", [
    ["0%, 80%, 100%", {
      transform: "translateY(0)",
      opacity: "0.4",
    }],

    ["40%", {
      transform: "translateY(-5px)",
      opacity: "1",
    }],
  ]],

  // end typing
]);

export default chatStyles;
