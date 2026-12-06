// AlertProvider.js
import { useState, useCallback, useEffect } from "react";
import { setAlertHandler } from "./AlertService";
import { message } from "antd";

export const AlertProvider = ({ children }: { children: React.ReactNode }) => {
  const [messageApi, contextHolder] = message.useMessage();

  const [alertState, setAlertState] = useState<{
    open: boolean;
    message: string;
    severity: "info" | "warning" | "error" | "success";
  }>({
    open: false,
    message: "",
    severity: "info",
  });

  const alert = useCallback(
    (
      message: string,
      severity: "info" | "warning" | "error" | "success" = "info",
    ) => {
      setAlertState({ open: true, message, severity });
    },
    [],
  );

  useEffect(() => {
    setAlertHandler(alert); // Gán hàm alert toàn cục
  }, [alert]);

  useEffect(() => {
    if (!alertState.open) {
      return;
    }

    messageApi.open({
      type: alertState.severity,
      content: alertState.message,
      duration: 3,
      onClose: () => {
        setAlertState((prev) => ({ ...prev, open: false }));
      },
    });
  }, [alertState.open, alertState.message, alertState.severity, messageApi]);

  return (
    <>
      {children}
      {contextHolder}
    </>
  );
};
