import PropTypes from "prop-types";
import "./badge.css";

export function Badge({ tone = "neutral", children }) {
  const safe =
    typeof children === "object" && children !== null
      ? (() => {
          try {
            return JSON.stringify(children);
          } catch {
            return String(children);
          }
        })()
      : children;

  return <span className={`rw-badge rw-badge--${tone}`}>{safe}</span>;
}

Badge.propTypes = {
  tone: PropTypes.oneOf(["neutral", "info", "success", "warning", "danger"]),
  children: PropTypes.node,
};


