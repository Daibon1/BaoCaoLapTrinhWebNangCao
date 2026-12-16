import { useEffect, useState } from "react";

export function useImagePreview(original) {
  const [preview, setPreview] = useState(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  function onChange(event) {
    const file = event.target.files[0];
    setPreview(file ? URL.createObjectURL(file) : null);
  }

  return { src: preview || original, onChange };
}
