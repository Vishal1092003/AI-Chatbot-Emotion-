import React, { useEffect } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";

const icons = {
  success: <CheckCircle className="h-5 w-5" />,
  error: <XCircle className="h-5 w-5" />,
  info: <Info className="h-5 w-5" />,
};

const alertStyles = {
  success: {
    shell: "border-emerald-300/40 bg-emerald-950/80 shadow-emerald-900/30",
    glow: "from-emerald-300/30 via-teal-300/10 to-transparent",
    text: "text-emerald-50",
    subText: "text-emerald-100/70",
    icon: "text-emerald-300 bg-emerald-400/15 border-emerald-300/30",
    close: "text-emerald-100/70 hover:text-white hover:bg-white/10",
  },
  error: {
    shell: "border-rose-300/40 bg-rose-950/80 shadow-rose-900/30",
    glow: "from-rose-300/30 via-pink-300/10 to-transparent",
    text: "text-rose-50",
    subText: "text-rose-100/70",
    icon: "text-rose-300 bg-rose-400/15 border-rose-300/30",
    close: "text-rose-100/70 hover:text-white hover:bg-white/10",
  },
  info: {
    shell: "border-sky-300/40 bg-slate-950/80 shadow-blue-950/30",
    glow: "from-sky-300/30 via-blue-300/10 to-transparent",
    text: "text-sky-50",
    subText: "text-sky-100/70",
    icon: "text-sky-300 bg-sky-400/15 border-sky-300/30",
    close: "text-sky-100/70 hover:text-white hover:bg-white/10",
  },
};

function CustomAlert({ message, type = "info", onClose, duration = 3500, title }) {
  const styles = alertStyles[type] || alertStyles.info;

  useEffect(() => {
    if (message && duration && onClose) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div
      className={`fixed top-6 right-6 z-[9999] w-[min(92vw,390px)] overflow-hidden rounded-2xl border px-4 py-4 shadow-2xl backdrop-blur-xl ${styles.shell}`}
      role="alert"
    >
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${styles.glow}`} />
      <div className="relative flex items-start gap-3">
        <div className={`mt-0.5 grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl border ${styles.icon}`}>
          {icons[type] || icons.info}
        </div>
        <div className="min-w-0 flex-1">
          <p className={`text-sm font-semibold ${styles.text}`}>
            {title || (type === "success" ? "Success" : type === "error" ? "Something went wrong" : "Notice")}
          </p>
          <p className={`mt-0.5 text-sm leading-5 ${styles.subText}`}>{message}</p>
        </div>
        <button
          type="button"
          className={`rounded-lg p-1.5 transition-colors ${styles.close}`}
          onClick={onClose}
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default CustomAlert;
