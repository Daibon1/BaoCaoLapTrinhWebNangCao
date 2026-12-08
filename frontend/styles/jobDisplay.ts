import { defineStyles } from "./StyleSheet";

const jobDisplayStyles = defineStyles([
  [".salary-value", { color: "#000" }],
  ["a.detail-action", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "4px 10px",
    border: "1px solid #243b71",
    borderRadius: "8px",
    backgroundColor: "#243b71",
    color: "#fff",
    fontWeight: "650",
    textDecoration: "none",
    whiteSpace: "nowrap",
  }],
  ["a.detail-action:is(:hover, :focus-visible)", {
    borderColor: "#b42343",
    backgroundColor: "#fff1f3",
    color: "#a61e3a",
  }],
  ["a.detail-action:focus-visible", {
    outline: "2px solid #b42343",
    outlineOffset: "2px",
  }],
]);

export default jobDisplayStyles;
