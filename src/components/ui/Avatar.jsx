import PropTypes from "prop-types";
import "./avatar.css";

function initials(name) {
  const parts = String(name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase()).join("");
}

export function Avatar({ name, src, size = 36 }) {
  const style = { width: size, height: size };
  return (
    <span className="rw-avatar" style={style} aria-label={name}>
      {src ? (
        <img className="rw-avatar__img" src={src} alt={name} />
      ) : (
        <span className="rw-avatar__fallback">{initials(name)}</span>
      )}
    </span>
  );
}

Avatar.propTypes = {
  name: PropTypes.string,
  src: PropTypes.string,
  size: PropTypes.number,
};


