import PropTypes from "prop-types";
import "./tabs.css";

export function Tabs({ items, value, onChange }) {
  return (
    <div className="rw-tabs" role="tablist">
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            className={`rw-tab ${active ? "rw-tab--active" : ""}`}
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(it.value)}
          >
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

Tabs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.node.isRequired })
  ).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func,
};


