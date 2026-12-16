import { useState } from "react";

export function validatePasswords(event) {
  const { password, confirmPassword } = event.currentTarget.elements;
  const mismatch = confirmPassword.value && password.value !== confirmPassword.value;
  confirmPassword.setCustomValidity(mismatch ? "Mật khẩu xác nhận không khớp." : "");
}

export default function PasswordInput({ id, admin = false, ...props }) {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <input {...props} id={id} type={visible ? "text" : "password"} />
      <button
        id={admin ? "toggle-password" : undefined}
        className={admin
          ? "auth-password-toggle tw:absolute tw:right-[9px] tw:w-8 tw:h-8 tw:inline-flex tw:items-center tw:justify-center tw:rounded-[8px] tw:text-muted tw:cursor-pointer"
          : "client-auth__password-toggle tw:absolute tw:right-[9px] tw:inline-flex tw:items-center tw:justify-center tw:w-8.5 tw:h-8.5 tw:rounded-[8px] tw:text-muted tw:cursor-pointer"}
        type="button"
        aria-controls={id}
        aria-label={visible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        onClick={() => setVisible(!visible)}
      >
        <i className={visible ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"} />
      </button>
    </>
  );
}
