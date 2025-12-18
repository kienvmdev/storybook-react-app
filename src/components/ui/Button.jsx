import PropTypes from "prop-types";
import "./button.css";

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  onClick,
  type = "button",
}) {
  return (
    <button
      type={type}
      className={`rw-btn rw-btn--${variant} rw-btn--${size}`}
      disabled={disabled || isLoading}
      onClick={onClick}
    >
      {leftIcon ? <span className="rw-btn__icon">{leftIcon}</span> : null}
      <span className="rw-btn__label">{children}</span>
      {isLoading ? <span className="rw-btn__spinner" aria-hidden="true" /> : null}
      {rightIcon ? <span className="rw-btn__icon">{rightIcon}</span> : null}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary", "danger", "ghost"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  disabled: PropTypes.bool,
  isLoading: PropTypes.bool,
  leftIcon: PropTypes.node,
  rightIcon: PropTypes.node,
  children: PropTypes.node,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
};


