import React, { useEffect } from "react";
import "./PopupMessage.css";

export default function PopupMessage({ message, type = "info", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2500); // auto close in 2.5s
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`popup-message ${type}`}>
      <p>{message}</p>
    </div>
  );
}
