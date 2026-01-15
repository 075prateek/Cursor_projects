"use client";

const Toast = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40"
        aria-hidden="true"
      />
      <div
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
          toast.type === "success"
            ? "bg-green-500 text-white"
            : "bg-red-500 text-white"
        } transition-all duration-300`}
        role="alert"
        aria-live="polite"
      >
        <span>{toast.message}</span>
        <button
          type="button"
          className="ml-2 hover:opacity-75 focus:outline-none"
          tabIndex={0}
          aria-label="Close notification"
          onClick={onClose}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onClose();
            }
          }}
        >
          ×
        </button>
      </div>
    </>
  );
};

export default Toast;
