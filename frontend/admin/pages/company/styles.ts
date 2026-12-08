import { defineStyles } from "../../../styles/StyleSheet";

const companyStyles = defineStyles([
  // PAGE ROOT

  [".company-create-page", {
    background: "#f5f7fb",
    minHeight: "100vh",
    padding: "40px",
  }],

  // CONTAINER

  [".company-create-page .company-container", {
    maxWidth: "900px",
    margin: "auto",
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,.06)",
  }],

  // HEADER

  [".company-create-page .company-header", {
    marginBottom: "30px",
  }],

  [".company-create-page h2", {
    fontSize: "26px",
    marginBottom: "6px",
  }],

  [".company-create-page p", {
    color: "#777",
  }],

  // FORM GRID

  [".company-create-page .form-grid", {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  }],

  // FORM GROUP

  [".company-create-page .form-group", {
    display: "flex",
    flexDirection: "column",
  }],

  [".company-create-page .form-group.full", {
    gridColumn: "1 / -1",
  }],

  [".company-create-page label", {
    fontWeight: "600",
    marginBottom: "6px",
  }],

  // INPUT

  [".company-create-page input,\n.company-create-page select,\n.company-create-page textarea", {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "15px",
    transition: ".2s",
  }],

  [".company-create-page input:focus,\n.company-create-page select:focus,\n.company-create-page textarea:focus", {
    outline: "none",
    borderColor: "#2563eb",
    boxShadow: "0 0 0 2px rgba(37,99,235,.15)",
  }],

  // BUTTON

  [".company-create-page .form-actions", {
    marginTop: "30px",
    textAlign: "right",
  }],

  [".company-create-page .btn-create", {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "14px 28px",
    borderRadius: "10px",
    fontWeight: "600",
    cursor: "pointer",
    transition: ".25s",
  }],

  [".company-create-page .btn-create:hover", {
    background: "#1d4ed8",
    transform: "translateY(-1px)",
  }],

  // RESPONSIVE

  ["@media (max-width:768px)", [
    [".company-create-page .form-grid", {
      gridTemplateColumns: "1fr",
    }],
  ]],

  // COMPANY DETAIL ----------------------------------------

  [".my-company", {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
  }],

  // HEADER

  [".my-company__header", {
    display: "flex",
    gap: "20px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    alignItems: "center",
  }],

  [".my-company__logo", {
    width: "110px",
    height: "110px",
    objectFit: "cover",
    borderRadius: "10px",
    border: "1px solid #ddd",
  }],

  [".my-company__info h1", {
    marginBottom: "6px",
  }],

  [".btn-edit", {
    display: "inline-block",
    marginTop: "10px",
    background: "#1677ff",
    color: "white",
    padding: "8px 14px",
    borderRadius: "6px",
    textDecoration: "none",
  }],

  // BODY

  [".company-box", {
    background: "white",
    padding: "18px",
    borderRadius: "10px",
    marginBottom: "15px",
  }],

  [".company-box h3", {
    marginBottom: "10px",
  }],

  // NO COMPANY

  [".no-company", {
    textAlign: "center",
    background: "white",
    padding: "40px",
    borderRadius: "10px",
  }],

  [".create-btn", {
    display: "inline-block",
    marginTop: "15px",
    background: "#52c41a",
    color: "white",
    padding: "10px 18px",
    borderRadius: "6px",
    textDecoration: "none",
  }],

  // EDIT ----------------------------------------

  [".company-edit", {
    maxWidth: "800px",
    margin: "auto",
    padding: "25px",
  }],

  [".company-edit h1", {
    marginBottom: "20px",
  }],

  [".company-edit form", {
    background: "white",
    padding: "25px",
    borderRadius: "10px",
  }],

  // FORM

  [".company-edit .form-group", {
    marginBottom: "16px",
    display: "flex",
    flexDirection: "column",
  }],

  [".company-edit label", {
    fontWeight: "600",
    marginBottom: "6px",
  }],

  [".company-edit input,\n.company-edit select,\n.company-edit textarea", {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "14px",
  }],

  [".company-edit textarea", {
    minHeight: "120px",
    resize: "vertical",
  }],

  // LOGO PREVIEW

  [".company-edit .preview", {
    width: "90px",
    marginTop: "10px",
    borderRadius: "6px",
    border: "1px solid #eee",
  }],

  // BUTTON

  [".company-edit .save-btn", {
    background: "#1677ff",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer",
  }],

  [".company-edit .save-btn:hover", {
    background: "#0958d9",
  }],
]);

export default companyStyles;
