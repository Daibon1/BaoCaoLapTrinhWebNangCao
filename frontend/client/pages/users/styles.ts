import { defineStyles } from "../../../styles/StyleSheet";

const userStyles = defineStyles([
  [".users-page", {
    alignItems: "stretch",
    gap: "16px",
    paddingTop: "22px",
    paddingBottom: "36px",
  }],

  [".users-page > .row", {
    width: "100%",
  }],

  [".users-tabs", {
    margin: "0",
    padding: "10px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 30px rgba(15, 23, 42, .06)",
  }],

  [".users-tabs__inner", {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    padding: "0",
  }],

  [".users-tabs__link", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "40px",
    padding: "9px 14px",
    border: "1px solid transparent",
    borderRadius: "8px",
    background: "#eef6ff",
    color: "#1d4ed8",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.35",
    textDecoration: "none",
    transition: "transform .2s ease, background-color .2s ease, color .2s ease, box-shadow .2s ease",
  }],

  [".users-tabs__link:hover", {
    background: "#2563eb",
    color: "#fff",
    transform: "translateY(-2px)",
    boxShadow: "0 10px 22px rgba(37, 99, 235, .18)",
  }],

  [".users-page .box-head", {
    justifyContent: "flex-start",
    width: "100%",
    padding: "4px 0 0",
  }],

  [".users-page .box-title", {
    margin: "0",
    color: "#172033",
    fontSize: "26px",
    lineHeight: "1.3",
  }],

  [".users-page .row:has(.box-user)", {
    rowGap: "18px",
  }],

  [".box-user", {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    height: "100%",
    padding: "18px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 12px 30px rgba(15, 23, 42, .07)",
    transition: "transform .2s ease, border-color .2s ease, box-shadow .2s ease",
  }],

  [".box-user:hover", {
    borderColor: "#bfdbfe",
    transform: "translateY(-3px)",
    boxShadow: "0 18px 38px rgba(15, 23, 42, .1)",
  }],

  [".box-user .inner-avatar", {
    width: "76px",
    height: "76px",
    flex: "0 0 76px",
    overflow: "hidden",
    border: "3px solid #e9f2ff",
    borderRadius: "50%",
    background: "#f8fafc",
  }],

  [".box-user .inner-avatar img", {
    width: "100%",
    height: "100%",
    display: "block",
    objectFit: "cover",
  }],

  [".box-user .inner-info", {
    flex: "1",
    minWidth: "0",
  }],

  [".box-user .inner-name", {
    marginBottom: "10px",
    overflow: "hidden",
    color: "#172033",
    fontSize: "17px",
    fontWeight: "700",
    lineHeight: "1.35",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".box-user .inner-buttons", {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  }],

  [".box-user .inner-buttons .btn", {
    minHeight: "38px",
    margin: "0 !important",
    padding: "8px 13px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: "600",
    lineHeight: "1.35",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".box-user .inner-buttons .btn:hover", {
    transform: "translateY(-2px)",
  }],

  [".box-user .inner-buttons .btn-primary", {
    background: "#0d6efd",
    boxShadow: "0 10px 22px rgba(13, 110, 253, .2)",
  }],

  [".box-user .inner-buttons .btn-danger", {
    background: "#fff1f2",
    borderColor: "#fecdd3",
    color: "#dc2626",
  }],

  [".box-user .inner-buttons .btn-danger:hover", {
    background: "#dc2626",
    borderColor: "#dc2626",
    color: "#fff",
    boxShadow: "0 10px 22px rgba(220, 38, 38, .18)",
  }],

  ["@media (max-width: 576px)", [
    [".users-page", {
      padding: "16px 12px 30px",
    }],

    [".users-tabs__inner,\n  .box-user,\n  .box-user .inner-buttons", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".box-user", {
      textAlign: "center",
    }],

    [".box-user .inner-avatar", {
      margin: "0 auto",
    }],

    [".users-tabs__link,\n  .box-user .inner-buttons .btn", {
      width: "100%",
    }],
  ]],

  [".box-user [btn-cancel-friend]", {
    display: "none",
  }],

  [".box-user.add [btn-add-friend]", {
    display: "none",
  }],

  [".box-user.add [btn-cancel-friend]", {
    display: "inline-block",
  }],

  [".box-user [btn-deleted-friend]", {
    display: "none",
  }],

  [".box-user.refuse [btn-accept-friend]", {
    display: "none",
  }],

  [".box-user.refuse [btn-refuse-friend]", {
    display: "none",
  }],

  [".box-user.refuse [btn-deleted-friend]", {
    display: "inline-block",
  }],

  [".box-user [btn-accepted-friend]", {
    display: "none",
  }],

  [".box-user.accepted [btn-accept-friend]", {
    display: "none",
  }],

  [".box-user.accepted [btn-refuse-friend]", {
    display: "none",
  }],

  [".box-user.accepted [btn-accepted-friend]", {
    display: "inline-block",
  }],

  // STATUS

  [".inner-status", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    background: "#f1f5f9",
    color: "#00d800",
    fontSize: "16px",
    fontWeight: "600",
    lineHeight: "1.35",
    textAlign: "center",
    opacity: "0",
  }],

  [".inner-status[status=\"online\"]", {
    animation: "status-online 1s ease-in-out infinite",
    opacity: "1",
  }],
]);

export default userStyles;
