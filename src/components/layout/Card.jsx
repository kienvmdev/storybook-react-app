import PropTypes from "prop-types";
import "./card.css";

function safeNode(node) {
  if (node == null) return null;
  if (typeof node === "object") {
    try {
      return JSON.stringify(node);
    } catch {
      return String(node);
    }
  }
  return node;
}

export function Card({ title, subtitle, actions, children, footer }) {
  return (
    <section className="rw-card">
      {title || subtitle || actions ? (
        <header className="rw-card__header">
          <div className="rw-card__titles">
            {title ? <div className="rw-card__title">{safeNode(title)}</div> : null}
            {subtitle ? <div className="rw-card__subtitle">{safeNode(subtitle)}</div> : null}
          </div>
          {actions ? <div className="rw-card__actions">{safeNode(actions)}</div> : null}
        </header>
      ) : null}
      <div className="rw-card__body">{children}</div>
      {footer ? <footer className="rw-card__footer">{safeNode(footer)}</footer> : null}
    </section>
  );
}

Card.propTypes = {
  title: PropTypes.node,
  subtitle: PropTypes.node,
  actions: PropTypes.node,
  children: PropTypes.node,
  footer: PropTypes.node,
};


