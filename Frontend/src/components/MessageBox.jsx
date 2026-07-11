import React from "react"

const styles = {
  success: "bg-green-50 border-green-300 text-green-700",
  error: "bg-red-50 border-red-300 text-red-700",
  warning: "bg-yellow-50 border-yellow-300 text-yellow-700",
  info: "bg-blue-50 border-blue-300 text-blue-700",
};

const MessageBox = ({
  type = "info",
  message,
  onClose,
}) => {
  if (!message) return null;

  return (
    <div
      className={`mb-4 flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium ${styles[type]}`}
    >
      <span>{message}</span>

      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-lg leading-none hover:opacity-70"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default React.memo(MessageBox);