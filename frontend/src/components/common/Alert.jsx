import { useEffect, useState } from "react";

function Alert({ messages, time, type, variant }) {
  const message = messages?.[type];
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!message) return;
    setHidden(false);
    const timer = setTimeout(() => setHidden(true), time);
    return () => clearTimeout(timer);
  }, [message, time]);

  if (!message) return null;

  return (
    <div className={`message ${type}`}>
      <div className={`alert alert-${variant}${hidden ? " alert-hiden" : ""}`} show-alert="" data-time={time}>
        {String(message)}<span close-alert="" onClick={() => setHidden(true)}>x</span>
      </div>
    </div>
  );
}

function AlertSuccess(props) {
  return <Alert {...props} type="success" variant="success" />;
}

function AlertError(props) {
  return <Alert {...props} type="error" variant="danger" />;
}

export { AlertSuccess, AlertError };
