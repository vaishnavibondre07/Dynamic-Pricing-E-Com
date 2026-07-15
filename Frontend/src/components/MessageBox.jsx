import React, { useEffect } from "react";

const variants = {
  success: {
    border: "border-l-4 border-green-500",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Success",
  },
  error: {
    border: "border-l-4 border-red-500",
    iconBg: "bg-red-100",
    iconColor: "text-red-600",
    title: "Error",
  },
  warning: {
    border: "border-l-4 border-yellow-500",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
    title: "Warning",
  },
  info: {
    border: "border-l-4 border-blue-500",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Information",
  },
};

const Icon = ({ type }) => {
  switch (type) {
    case "success":
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      );

    case "error":
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      );

    case "warning":
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v4m0 4h.01M10.29 3.86l-8 14A1 1 0 003.16 19h17.68a1 1 0 00.87-1.5l-8-14a1 1 0 00-1.74 0z"
          />
        </svg>
      );

    default:
      return (
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01"
          />
        </svg>
      );
  }
};

const MessageBox = ({
  type = "info",
  message,
  onClose,
}) => {
  useEffect(() => {
    if (!message || !onClose) return;

    const timer = setTimeout(onClose, 3000);

    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const variant = variants[type];

  return (
    <div className="fixed top-5 right-5 z-[9999] animate-toast">
      <div
        className={`bg-white rounded-xl shadow-2xl ${variant.border}
        flex items-start gap-3 w-[360px] max-w-[90vw] p-4`}
      >
        <div
          className={`h-10 w-10 rounded-full flex items-center justify-center ${variant.iconBg} ${variant.iconColor}`}
        >
          <Icon type={type} />
        </div>

        <div className="flex-1">
          <h3 className="text-sm font-semibold text-gray-900">
            {variant.title}
          </h3>

          <p className="mt-1 text-sm text-gray-600 break-words">
            {message}
          </p>
        </div>

        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default React.memo(MessageBox);

// import React, { useEffect } from "react";

// const styles = {
//   success: "bg-green-50 border-green-300 text-green-700",
//   error: "bg-red-50 border-red-300 text-red-700",
//   warning: "bg-yellow-50 border-yellow-300 text-yellow-700",
//   info: "bg-blue-50 border-blue-300 text-blue-700",
// };

// const icons = {
//   success: "✓",
//   error: "✕",
//   warning: "⚠",
//   info: "ℹ",
// };

// const MessageBox = ({
//   type = "info",
//   message,
//   onClose,
// }) => {
//   useEffect(() => {
//     if (!message || !onClose) return;

//     const timer = setTimeout(onClose, 3000);

//     return () => clearTimeout(timer);
//   }, [message, onClose]);

//   if (!message) return null;

//   return (
//     <div className="fixed top-5 right-5 z-[9999] animate-slide-in">
//       <div
//         className={`flex items-center gap-3 min-w-[320px] max-w-md rounded-xl border shadow-xl px-4 py-3 backdrop-blur-sm ${styles[type]}`}
//       >
//         <span className="text-lg">{icons[type]}</span>

//         <p className="flex-1 text-sm font-medium">
//           {message}
//         </p>

//         {onClose && (
//           <button
//             onClick={onClose}
//             className="text-lg font-semibold hover:opacity-60 transition"
//           >
//             ×
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default React.memo(MessageBox);

// import React, { useEffect } from "react";

// const styles = {
//   success: "bg-green-50 border-green-300 text-green-700",
//   error: "bg-red-50 border-red-300 text-red-700",
//   warning: "bg-yellow-50 border-yellow-300 text-yellow-700",
//   info: "bg-blue-50 border-blue-300 text-blue-700",
// };

// const MessageBox = ({
//   type = "info",
//   message,
//   onClose,
// }) => {

//   useEffect(() => {
//     if (!message || !onClose) return;

//     const timer = setTimeout(() => {
//       onClose();
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, [message, onClose]);

//   if (!message) return null;

//   return (
//     <div
//       className={`mb-2 flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium ${styles[type]}`}
//     >
//       <span>{message}</span>

//       {onClose && (
//         <button
//           onClick={onClose}
//           className="ml-2 text-lg leading-none hover:opacity-70"
//         >
//           ×
//         </button>
//       )}
//     </div>
//   );
// };

// export default React.memo(MessageBox);

// const MessageBox = ({
//   type = "info",
//   message,
//   onClose,
// }) => {
//   if (!message) return null;

//   return (
//     <div
//       className={`mb-2 flex items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium ${styles[type]}`}
//     >
//       <span>{message}</span>

//       {onClose && (
//         <button
//           onClick={onClose}
//           className="ml-2 text-lg leading-none hover:opacity-70"
//         >
//           ×
//         </button>
//       )}
//     </div>
//   );
// };

// export default React.memo(MessageBox);