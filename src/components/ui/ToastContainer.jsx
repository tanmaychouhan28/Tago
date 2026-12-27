import { useShop } from "../../context/ShopContext";

export const ToastContainer = () => {
  const { toasts, removeToast } = useShop();

  if (!toasts.length) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: 380,
        pointerEvents: "none",
      }}
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          style={{
            pointerEvents: "auto",
            background: toast.type === "error" ? "#3D1111" : "#0B3D2E",
            color: "#FFFFFF",
            padding: "14px 20px",
            borderRadius: 2,
            border: `1px solid ${
              toast.type === "error"
                ? "rgba(255, 100, 100, 0.3)"
                : "rgba(168, 195, 176, 0.3)"
            }`,
            boxShadow: "0 12px 36px rgba(0,0,0,0.35)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            animation: "toastSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {toast.type === "success" && (
              <span style={{ color: "#A8C3B0", fontSize: 14 }}>✦</span>
            )}
            {toast.type === "error" && (
              <span style={{ color: "#FF8E8E", fontSize: 14 }}>⚠</span>
            )}
            {toast.type === "info" && (
              <span style={{ color: "#C8D9C8", fontSize: 14 }}>❖</span>
            )}
            <p
              style={{
                margin: 0,
                fontSize: 12,
                fontFamily: "'Jost', sans-serif",
                letterSpacing: "0.02em",
                lineHeight: 1.4,
              }}
            >
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(255,255,255,0.6)",
              cursor: "pointer",
              fontSize: 14,
              padding: 4,
              lineHeight: 1,
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
            aria-label="Close"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
