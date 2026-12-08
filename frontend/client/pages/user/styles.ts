import { defineStyles } from "../../../styles/StyleSheet";

const profileStyles = defineStyles([
  [".profile-container", {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
  }],

  [".profile-card", {
    width: "420px",
    background: "#fff",
    borderRadius: "14px",
    padding: "30px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
  }],

  [".profile-header", {
    marginBottom: "25px",
  }],

  [".profile-avatar", {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #4CAF50",
    marginBottom: "15px",
  }],

  [".profile-name", {
    fontSize: "22px",
    fontWeight: "600",
  }],

  [".profile-email", {
    color: "#777",
    fontSize: "14px",
  }],

  [".profile-info", {
    textAlign: "left",
    marginTop: "20px",
  }],

  [".info-item", {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  }],

  [".label", {
    fontWeight: "600",
  }],

  [".value", {
    color: "#444",
  }],

  [".status", {
    color: "#4CAF50",
    fontWeight: "bold",
  }],

  [".cv-link", {
    color: "#2196F3",
    textDecoration: "none",
  }],

  [".cv-link:hover", {
    textDecoration: "underline",
  }],

  [".profile-actions", {
    marginTop: "25px",
  }],

  [".btn-edit,\n.btn-logout", {
    display: "inline-block",
    padding: "10px 18px",
    borderRadius: "6px",
    textDecoration: "none",
    margin: "5px",
    fontWeight: "500",
  }],

  [".btn-edit", {
    background: "#4CAF50",
    color: "white",
  }],

  [".btn-edit:hover", {
    background: "#43a047",
  }],

  [".btn-logout", {
    background: "#f44336",
    color: "white",
  }],

  [".btn-logout:hover", {
    background: "#e53935",
  }],

  // EDIT PROFILE

  [".profile-edit-page", {
    maxWidth: "1100px",
    margin: "auto",
    padding: "30px",
    background: "#f6f8fc",
  }],

  // TITLE

  [".profile-edit-page .page-title", {
    marginBottom: "25px",
    fontSize: "26px",
    fontWeight: "700",
  }],

  // LAYOUT

  [".profile-edit-page .profile-layout", {
    display: "flex",
    gap: "30px",
  }],

  // LEFT

  [".profile-edit-page .profile-left", {
    width: "260px",
  }],

  [".profile-edit-page .avatar-card", {
    background: "#fff",
    padding: "25px",
    borderRadius: "14px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,.05)",
  }],

  [".profile-edit-page .avatar", {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "12px",
  }],

  [".profile-edit-page .change-avatar", {
    display: "block",
    fontWeight: "600",
    marginBottom: "8px",
  }],

  // RIGHT

  [".profile-edit-page .profile-right", {
    flex: "1",
  }],

  [".profile-edit-page .form-box", {
    background: "#fff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 4px 15px rgba(0,0,0,.05)",
  }],

  // FORM

  [".profile-edit-page .form-group", {
    display: "flex",
    flexDirection: "column",
    marginBottom: "18px",
  }],

  [".profile-edit-page label", {
    fontWeight: "600",
    marginBottom: "6px",
  }],

  [".profile-edit-page input", {
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "15px",
  }],

  // CV

  [".profile-edit-page .cv-link", {
    marginTop: "6px",
    color: "#2563eb",
    fontWeight: "500",
  }],

  // BUTTON

  [".profile-edit-page .form-action", {
    marginTop: "20px",
    textAlign: "right",
  }],

  [".profile-edit-page .btn-save", {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "14px 28px",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  }],

  [".profile-edit-page .btn-save:hover", {
    background: "#1e40af",
  }],

  // MOBILE

  ["@media (max-width:768px)", [
    [".profile-edit-page .profile-layout", {
      flexDirection: "column",
    }],

    [".profile-edit-page .profile-left", {
      width: "100%",
    }],

    [".profile-edit-page .form-action", {
      textAlign: "center",
    }],
  ]],
]);

export default profileStyles;
