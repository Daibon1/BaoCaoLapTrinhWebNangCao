import type { FlashMessages } from "../../view-types";
type AlertProps = {
  messages?: FlashMessages;
  time: number;
};

type AlertPresentationProps = AlertProps & {
  type: "success" | "error";
  variant: "success" | "danger";
};

function Alert({ messages, time, type, variant }: AlertPresentationProps) {
  const message = messages?.[type];
  if (!message) return null;

  return (
    <div className={`message ${type}`}>
      <div className={`alert alert-${variant}`} show-alert="" data-time={time}>
        {String(message)}<span close-alert="">x</span>
      </div>
    </div>
  );
}

function AlertSuccess(props: AlertProps) {
  return <Alert {...props} type="success" variant="success" />;
}

function AlertError(props: AlertProps) {
  return <Alert {...props} type="error" variant="danger" />;
}

export { AlertSuccess, AlertError };
