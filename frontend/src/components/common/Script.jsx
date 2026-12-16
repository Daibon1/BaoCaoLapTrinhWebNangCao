import { useEffect } from "react";

// Các script cũ cần DOM của trang và phải chạy đúng thứ tự (Socket.IO trước chat).
export default function Script({ src, type, crossOrigin, referrerPolicy }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.async = false;
    if (type) script.type = type;
    if (crossOrigin) script.crossOrigin = crossOrigin;
    if (referrerPolicy) script.referrerPolicy = referrerPolicy;
    script.src = src;
    document.body.appendChild(script);
    return () => script.remove();
  }, [src, type, crossOrigin, referrerPolicy]);

  return null;
}
