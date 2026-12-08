import { defineStyles } from "./StyleSheet";

const jobDisplayStyles = defineStyles([
  [".salary-value", { color: "#b42343" }],
  ["a.detail-action", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: "4px 10px",
    border: "1px solid transparent",
    borderRadius: "9px",
    backgroundColor: "#CFEDFF",
    color: "#163654",
    fontWeight: "650",
    textDecoration: "none",
    whiteSpace: "nowrap",
  }],
  ["a.detail-action:is(:hover, :focus-visible)", {
    backgroundColor: "#B9E3FF",
  }],
  ["a.detail-action:focus-visible", {
    outline: "2px solid #5a75ea",
    outlineOffset: "2px",
  }],
]);

export default jobDisplayStyles;
