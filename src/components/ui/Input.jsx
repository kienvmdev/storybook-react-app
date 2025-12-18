import PropTypes from "prop-types";
import "./input.css";

export function Input({
  label,
  hint,
  error,
  leftAddon,
  rightAddon,
  id,
  ...props
}) {
  const inputId = id || props.name || undefined;
  const hasError = Boolean(error);
  return (
    <div className="rw-field">
      {label ? (
        <label className="rw-field__label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <div className={`rw-input ${hasError ? "rw-input--error" : ""}`}>
        {leftAddon ? <span className="rw-input__addon">{leftAddon}</span> : null}
        <input id={inputId} className="rw-input__control" {...props} />
        {rightAddon ? <span className="rw-input__addon">{rightAddon}</span> : null}
      </div>
      {error ? <div className="rw-field__error">{error}</div> : null}
      {hint && !error ? <div className="rw-field__hint">{hint}</div> : null}
    </div>
  );
}

Input.propTypes = {
  label: PropTypes.string,
  hint: PropTypes.string,
  error: PropTypes.string,
  leftAddon: PropTypes.node,
  rightAddon: PropTypes.node,
  id: PropTypes.string,
  name: PropTypes.string,
};


