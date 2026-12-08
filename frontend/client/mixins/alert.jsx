function Alert({ messages, time, type, variant }) {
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

function AlertSuccess(props) {
  return <Alert {...props} type="success" variant="success" />;
}

function AlertError(props) {
  return <Alert {...props} type="error" variant="danger" />;
}

module.exports = { AlertSuccess, AlertError };
