import "./ErrorMessage.css";

function ErrorMessage({ children, className = "" }) {
  if (!children) return null;

  return <span className={`error-message ${className}`.trim()}>{children}</span>;
}

export default ErrorMessage;
