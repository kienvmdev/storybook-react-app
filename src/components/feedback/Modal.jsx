import PropTypes from "prop-types";
import "./modal.css";

export function Modal({ open, title, children, footer, onClose }) {
  if (!open) return null;
  return (
    <div className="rw-modal__overlay" role="dialog" aria-modal="true">
      <div className="rw-modal__backdrop" onClick={onClose} />
      <div className="rw-modal">
        <div className="rw-modal__header">
          <div className="rw-modal__title">{title}</div>
          <button className="rw-modal__close" type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="rw-modal__body">{children}</div>
        {footer ? <div className="rw-modal__footer">{footer}</div> : null}
      </div>
    </div>
  );
}

Modal.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.node,
  children: PropTypes.node,
  footer: PropTypes.node,
  onClose: PropTypes.func,
};


