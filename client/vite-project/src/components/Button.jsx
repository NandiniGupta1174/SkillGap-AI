
function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
}) {
  const styles = {
    primary:
      "text-white shadow-lg hover:scale-105 transition-all duration-300",

    secondary:
      "border hover:scale-105 transition-all duration-300",

    ghost:
      "text-white hover:scale-105 transition-all duration-300",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 rounded-2xl font-semibold ${styles[variant] || styles.primary}`}
      style={{
        background:
          variant === "primary"
            ? "linear-gradient(135deg,#7C3AED,#06B6D4)"
            : "transparent",

        border:
          variant === "secondary"
            ? "1px solid var(--border)"
            : "none",

        color:
          variant === "secondary"
            ? "var(--text)"
            : "#fff",

        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
      }}
    >
      {children}
    </button>
  );
}

export default Button;
