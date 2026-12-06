// AlertService.js
interface AlertHandler {
  (msg: string, severity: "info" | "warning" | "error" | "success"): void;
}

let alertHandler: AlertHandler | null = null;

export const setAlertHandler = (fn: AlertHandler) => {
  alertHandler = fn;
};

export const alert = (
  msg: string,
  severity: "info" | "warning" | "error" | "success" = "info",
) => {
  if (alertHandler) {
    alertHandler(msg, severity);
  } else {
    console.warn("Alert handler not set yet!");
  }
};
