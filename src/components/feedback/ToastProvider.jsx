import PropTypes from "prop-types";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import "./toast.css";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((toast) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const next = { id, tone: "info", title: "Notice", message: "", ...toast };
    setToasts((t) => [...t, next]);
    window.setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id));
    }, next.durationMs ?? 2500);
  }, []);

  const api = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="rw-toasts" aria-live="polite" aria-relevant="additions">
        {toasts.map((t) => (
          <div key={t.id} className={`rw-toast rw-toast--${t.tone}`}>
            <div className="rw-toast__title">{t.title}</div>
            {t.message ? <div className="rw-toast__msg">{t.message}</div> : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

ToastProvider.propTypes = { children: PropTypes.node };

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}


