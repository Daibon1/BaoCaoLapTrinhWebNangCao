import { defineStyles } from "../../../styles/StyleSheet";

const roomStyles = defineStyles([
  // box-room

  [".room-chat-page", {
    width: "min(1180px, calc(100% - 36px))",
    margin: "0 auto",
    padding: "28px 0 44px",
  }],

  [".rooms-chat-header", {
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: "18px",
    marginBottom: "20px",
  }],

  [".rooms-chat-title .box-head", {
    justifyContent: "flex-start",
  }],

  [".rooms-chat-title .box-title", {
    color: "#172033",
    fontSize: "28px",
    lineHeight: "1.25",
  }],

  [".rooms-chat-title p", {
    maxWidth: "620px",
    margin: "8px 0 0",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.7",
  }],

  [".rooms-create-btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "42px",
    padding: "0 16px",
    border: "0",
    borderRadius: "8px",
    background: "#0d6efd",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "700",
    lineHeight: "1.35",
    textDecoration: "none",
    whiteSpace: "nowrap",
    boxShadow: "0 12px 24px rgba(13, 110, 253, .22)",
    transition: "transform .2s ease, box-shadow .2s ease, background-color .2s ease",
  }],

  [".rooms-create-btn:hover", {
    background: "#0b5ed7",
    color: "#fff",
    transform: "translateY(-2px)",
    boxShadow: "0 16px 28px rgba(13, 110, 253, .28)",
  }],

  [".rooms-chat-grid", {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "16px",
  }],

  [".room-chat-page .box-room", {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    minHeight: "112px",
    padding: "16px",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    background: "#fff",
    color: "inherit",
    textDecoration: "none",
    boxShadow: "0 10px 26px rgba(15, 23, 42, .06)",
    transition: "transform .2s ease, border-color .2s ease, box-shadow .2s ease",
  }],

  [".room-chat-page .box-room:hover", {
    borderColor: "#bfdbfe",
    color: "inherit",
    transform: "translateY(-3px)",
    boxShadow: "0 16px 34px rgba(15, 23, 42, .1)",
  }],

  [".room-chat-page .box-room .inner-avatar", {
    flex: "0 0 58px",
    width: "58px",
    height: "58px",
    borderRadius: "50%",
    overflow: "hidden",
    backgroundColor: "#eef2f7",
    boxShadow: "inset 0 0 0 1px #e2e8f0",
  }],

  [".room-chat-page .box-room .inner-avatar img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }],

  [".room-chat-page .box-room .inner-info", {
    flex: "1",
    minWidth: "0",
  }],

  [".room-chat-page .box-room .inner-info .inner-name", {
    marginBottom: "6px",
    overflow: "hidden",
    color: "#172033",
    fontSize: "16px",
    fontWeight: "700",
    lineHeight: "1.35",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".room-chat-page .box-room .inner-meta,\n.room-chat-page .box-room .inner-status", {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    color: "#64748b",
    fontSize: "13px",
    lineHeight: "1.45",
  }],

  [".room-chat-page .box-room .inner-meta", {
    marginBottom: "5px",
  }],

  [".room-chat-page .box-room .inner-meta i", {
    color: "#0d6efd",
    fontSize: "12px",
  }],

  [".status-dot", {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#22c55e",
    boxShadow: "0 0 0 4px rgba(34, 197, 94, .14)",
  }],

  [".room-chat-page .box-room .inner-action", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 40px",
    width: "40px",
    height: "40px",
    borderRadius: "8px",
    background: "#e9f2ff",
    color: "#0d6efd",
  }],

  [".rooms-empty", {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: "360px",
    padding: "36px 20px",
    border: "1px dashed #cbd5e1",
    borderRadius: "8px",
    background: "#fff",
    textAlign: "center",
  }],

  [".rooms-empty-icon", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "#e9f2ff",
    color: "#0d6efd",
    fontSize: "30px",
  }],

  [".rooms-empty h2", {
    margin: "18px 0 0",
    color: "#172033",
    fontSize: "24px",
    fontWeight: "700",
    lineHeight: "1.35",
  }],

  [".rooms-empty p", {
    maxWidth: "420px",
    margin: "8px 0 20px",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.7",
  }],

  [".room-chat-create", {
    maxWidth: "860px",
    margin: "0 auto 40px",
  }],

  [".room-chat-create .create-header", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    marginBottom: "22px",
  }],

  [".room-chat-create .create-header .btn", {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    whiteSpace: "nowrap",
  }],

  [".create-room-form", {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    padding: "24px",
    boxShadow: "0 12px 30px rgba(15, 23, 42, 0.08)",
  }],

  [".create-room-form .form-group", {
    marginBottom: "24px",
  }],

  [".create-room-form .form-label", {
    color: "#111827",
    fontSize: "15px",
    fontWeight: "600",
    marginBottom: "10px",
  }],

  [".create-room-form .form-control", {
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    color: "#111827",
    fontSize: "15px",
    minHeight: "46px",
    padding: "10px 14px",
  }],

  [".create-room-form .form-control:focus", {
    borderColor: "#22c55e",
    boxShadow: "0 0 0 4px rgba(34, 197, 94, 0.14)",
  }],

  [".friends-heading", {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    marginBottom: "12px",
  }],

  [".friends-heading .form-label", {
    marginBottom: "0",
  }],

  [".friends-count", {
    color: "#6b7280",
    fontSize: "13px",
    fontWeight: "500",
  }],

  [".friends-list", {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "12px",
  }],

  [".friend-option", {
    cursor: "pointer",
    margin: "0",
  }],

  [".friend-option input", {
    position: "absolute",
    opacity: "0",
    pointerEvents: "none",
  }],

  [".friend-card", {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    minHeight: "78px",
    border: "1px solid #e5e7eb",
    borderRadius: "8px",
    background: "#f9fafb",
    padding: "12px",
    transition: "border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease",
  }],

  [".friend-option:hover .friend-card", {
    borderColor: "#86efac",
    background: "#f0fdf4",
  }],

  [".friend-option input:focus-visible + .friend-card", {
    outline: "3px solid rgba(34, 197, 94, 0.24)",
    outlineOffset: "2px",
  }],

  [".friend-option input:checked + .friend-card", {
    borderColor: "#22c55e",
    background: "#ecfdf5",
    boxShadow: "inset 0 0 0 1px #22c55e",
  }],

  [".friend-avatar", {
    position: "relative",
    flex: "0 0 48px",
    width: "48px",
    height: "48px",
    overflow: "hidden",
    borderRadius: "50%",
    background: "#e5e7eb",
  }],

  [".friend-avatar img", {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  }],

  [".friend-info", {
    display: "flex",
    flex: "1",
    minWidth: "0",
    flexDirection: "column",
  }],

  [".friend-name", {
    color: "#111827",
    fontSize: "14px",
    fontWeight: "600",
    lineHeight: "1.35",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  }],

  [".friend-status", {
    color: "#6b7280",
    fontSize: "12px",
    lineHeight: "1.5",
  }],

  [".friend-check", {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "0 0 24px",
    width: "24px",
    height: "24px",
    border: "1px solid #d1d5db",
    borderRadius: "50%",
    color: "transparent",
    fontSize: "12px",
    background: "#fff",
  }],

  [".friend-option input:checked + .friend-card .friend-check", {
    borderColor: "#16a34a",
    background: "#16a34a",
    color: "#fff",
  }],

  [".form-actions", {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "10px",
    paddingTop: "4px",
  }],

  [".form-actions .btn", {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    minHeight: "40px",
    minWidth: "108px",
    fontWeight: "600",
  }],

  ["@media (max-width:1199.98px)", [
    [".room-chat-page", {
      width: "min(100% - 28px, 940px)",
    }],

    [".rooms-chat-grid", {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    }],
  ]],

  ["@media (max-width: 767.98px)", [
    [".room-chat-page", {
      width: "min(100% - 20px, 560px)",
      paddingTop: "20px",
    }],

    [".rooms-chat-header", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".rooms-chat-title .box-title", {
      fontSize: "24px",
    }],

    [".rooms-create-btn", {
      width: "100%",
    }],

    [".rooms-chat-grid", {
      gridTemplateColumns: "1fr",
    }],

    [".room-chat-create .create-header", {
      alignItems: "flex-start",
      flexDirection: "column",
    }],

    [".create-room-form", {
      padding: "18px",
    }],

    [".friends-list", {
      gridTemplateColumns: "1fr",
    }],
  ]],

  ["@media (max-width: 575.98px)", [
    [".room-chat-create", {
      marginBottom: "28px",
    }],

    [".room-chat-page .box-room", {
      alignItems: "flex-start",
      minHeight: "104px",
      padding: "14px",
    }],

    [".room-chat-page .box-room .inner-avatar", {
      flexBasis: "52px",
      width: "52px",
      height: "52px",
    }],

    [".room-chat-page .box-room .inner-action", {
      flexBasis: "36px",
      width: "36px",
      height: "36px",
    }],

    [".friends-heading,\n    .form-actions", {
      alignItems: "stretch",
      flexDirection: "column",
    }],

    [".form-actions .btn", {
      width: "100%",
    }],
  ]],

  // end box-room
]);

export default roomStyles;
