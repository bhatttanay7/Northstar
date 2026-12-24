import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from "lucide-react";

const AlertContext = createContext(null);

const icons = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
};

export function AlertProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [confirmation, setConfirmation] = useState(null);
  const confirmResolve = useRef(null);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const alert = useCallback((message, type = "info", duration = 4200) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => dismiss(id), duration);
  }, [dismiss]);

  const confirm = useCallback((message, title = "Are you sure?", confirmLabel = "Confirm") => new Promise((resolve) => {
    confirmResolve.current = resolve;
    setConfirmation({ message, title, confirmLabel });
  }), []);

  function resolveConfirmation(value) {
    confirmResolve.current?.(value);
    confirmResolve.current = null;
    setConfirmation(null);
  }

  return (
    <AlertContext.Provider value={{ alert, confirm }}>
      {children}
      <div className="alert-stack" aria-live="polite" aria-label="Notifications">
        {toasts.map((toast) => {
          const Icon = icons[toast.type] || Info;
          return (
            <div className={`alert-toast alert-toast-${toast.type}`} role={toast.type === "error" ? "alert" : "status"} key={toast.id}>
              <Icon size={18} />
              <span>{toast.message}</span>
              <button type="button" onClick={() => dismiss(toast.id)} aria-label="Dismiss notification"><X size={15} /></button>
            </div>
          );
        })}
      </div>
      {confirmation && (
        <div className="alert-confirm-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) resolveConfirmation(false);
        }}>
          <section className="alert-confirm" role="alertdialog" aria-modal="true" aria-labelledby="alert-confirm-title">
            <span className="alert-confirm-icon"><AlertTriangle size={22} /></span>
            <h2 id="alert-confirm-title">{confirmation.title}</h2>
            <p>{confirmation.message}</p>
            <div>
              <button type="button" className="button button-outline" onClick={() => resolveConfirmation(false)}>Cancel</button>
              <button type="button" className="button button-dark" onClick={() => resolveConfirmation(true)}>{confirmation.confirmLabel}</button>
            </div>
          </section>
        </div>
      )}
    </AlertContext.Provider>
  );
}

export function useAlerts() {
  const context = useContext(AlertContext);
  if (!context) throw new Error("useAlerts must be used within AlertProvider");
  return context;
}
