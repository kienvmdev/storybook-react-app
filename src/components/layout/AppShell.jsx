import PropTypes from "prop-types";
import "./appShell.css";

export function AppShell({ brand = "Acme Admin", userSlot, navItems, active, onNavigate, children }) {
  return (
    <div className="rw-shell">
      <aside className="rw-shell__sidebar">
        <div className="rw-shell__brand">{brand}</div>
        <nav className="rw-shell__nav">
          {navItems.map((it) => {
            const isActive = it.key === active;
            return (
              <button
                key={it.key}
                type="button"
                className={`rw-shell__navItem ${isActive ? "rw-shell__navItem--active" : ""}`}
                onClick={() => onNavigate?.(it.key)}
              >
                <span className="rw-shell__navIcon">{it.icon}</span>
                <span>{it.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
      <main className="rw-shell__main">
        <header className="rw-shell__topbar">
          <div className="rw-shell__crumb rw-muted">Home / {active}</div>
          <div className="rw-shell__user">{userSlot}</div>
        </header>
        <div className="rw-shell__content">{children}</div>
      </main>
    </div>
  );
}

AppShell.propTypes = {
  brand: PropTypes.node,
  userSlot: PropTypes.node,
  navItems: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      icon: PropTypes.node,
    })
  ).isRequired,
  active: PropTypes.string.isRequired,
  onNavigate: PropTypes.func,
  children: PropTypes.node,
};


