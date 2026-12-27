import { useState } from "react";
import { useShop } from "../../context/ShopContext";

export const CheckoutModal = () => {
  const {
    checkoutOpen,
    setCheckoutOpen,
    cart,
    cartTotal,
    discountAmount,
    appliedPromo,
    clearCart,
    addToast,
  } = useShop();

  const [step, setStep] = useState("form"); // 'form' | 'processing' | 'success'
  const [orderId, setOrderId] = useState("");
  const [formData, setFormData] = useState({
    fullName: "Tarun Sharma",
    email: "tarun.sharma@example.com",
    phone: "+91 98765 43210",
    address: "Penthouse 4B, Signature Towers",
    city: "Mumbai",
    postalCode: "400050",
    paymentMethod: "card",
  });

  if (!checkoutOpen) return null;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setStep("processing");
    const newId = `TG-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(newId);
    setTimeout(() => {
      setStep("success");
      clearCart();
      addToast("Bespoke Order confirmed! Check your email for dispatch tracking.", "success");
    }, 1800);
  };

  const handleClose = () => {
    setCheckoutOpen(false);
    setStep("form");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={step === "processing" ? undefined : handleClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10, 10, 10, 0.8)",
          backdropFilter: "blur(8px)",
          animation: "fadeIn 0.3s ease",
        }}
      />

      {/* Modal Card */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 640,
          background: "#FFFFFF",
          borderRadius: 2,
          boxShadow: "0 24px 70px rgba(0,0,0,0.4)",
          overflow: "hidden",
          animation: "scaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          zIndex: 2,
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#0B3D2E",
            padding: "24px 32px",
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#A8C3B0",
                fontFamily: "'Jost', sans-serif",
              }}
            >
              TaGo Bespoke Checkout
            </span>
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22,
                fontWeight: 700,
                margin: "4px 0 0",
              }}
            >
              {step === "success" ? "Order Confirmed" : "Private Client Order"}
            </h3>
          </div>
          {step !== "processing" && (
            <button
              onClick={handleClose}
              style={{
                background: "transparent",
                border: "none",
                color: "rgba(255,255,255,0.7)",
                fontSize: 20,
                cursor: "pointer",
                padding: 4,
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Body Content */}
        <div style={{ padding: "32px" }}>
          {step === "form" && (
            <form onSubmit={handleSubmitOrder}>
              <div
                style={{
                  marginBottom: 24,
                  padding: "16px",
                  background: "#F9F7F4",
                  borderLeft: "3px solid #0B3D2E",
                  fontSize: 12,
                  fontFamily: "'Jost', sans-serif",
                  color: "#4A4A4A",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, color: "#0A0A0A" }}>
                  <span>Order Total ({cart.length} unique items)</span>
                  <span style={{ color: "#0B3D2E", fontSize: 14 }}>₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                {appliedPromo && (
                  <div style={{ color: "#0B3D2E", marginTop: 4 }}>
                    ✦ Privilege Code {appliedPromo.code} Applied (-₹{discountAmount.toLocaleString("en-IN")})
                  </div>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'Jost', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "#4A4A4A" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      border: "1px solid rgba(11,61,46,0.2)",
                      fontSize: 13,
                      fontFamily: "'Jost', sans-serif",
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'Jost', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "#4A4A4A" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      border: "1px solid rgba(11,61,46,0.2)",
                      fontSize: 13,
                      fontFamily: "'Jost', sans-serif",
                      outline: "none",
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontSize: 11, fontFamily: "'Jost', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "#4A4A4A" }}>
                  Delivery Address & Residence
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    border: "1px solid rgba(11,61,46,0.2)",
                    fontSize: 13,
                    fontFamily: "'Jost', sans-serif",
                    outline: "none",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'Jost', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "#4A4A4A" }}>
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      border: "1px solid rgba(11,61,46,0.2)",
                      fontSize: 13,
                      fontFamily: "'Jost', sans-serif",
                      outline: "none",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, fontFamily: "'Jost', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6, color: "#4A4A4A" }}>
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      border: "1px solid rgba(11,61,46,0.2)",
                      fontSize: 13,
                      fontFamily: "'Jost', sans-serif",
                      outline: "none",
                    }}
                  />
                </div>
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "#0B3D2E",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "16px",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "background 0.3s ease",
                  boxShadow: "0 4px 14px rgba(11,61,46,0.25)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#1B5E4A")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#0B3D2E")}
              >
                Complete Bespoke Order • ₹{cartTotal.toLocaleString("en-IN")}
              </button>
            </form>
          )}

          {step === "processing" && (
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  border: "3px solid rgba(11,61,46,0.2)",
                  borderTopColor: "#0B3D2E",
                  borderRadius: "50%",
                  margin: "0 auto 24px",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#0A0A0A", margin: "0 0 8px" }}>
                Securing Your Order...
              </h4>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: 13, color: "#7A7A7A", margin: 0 }}>
                Verifying tailor reservation and packaging allocation.
              </p>
            </div>
          )}

          {step === "success" && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  background: "#0B3D2E",
                  color: "#A8C3B0",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  margin: "0 auto 20px",
                }}
              >
                ✓
              </div>
              <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#0A0A0A", margin: "0 0 8px" }}>
                Thank You, {formData.fullName.split(" ")[0]}
              </h4>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: 13, color: "#5A5A5A", lineHeight: 1.6, maxWidth: 440, margin: "0 auto 24px" }}>
                Your order <strong>#{orderId || "TG-839201"}</strong> has been commissioned. Each garment will be hand-inspected before dispatching in our signature hardbox with cedar inserts.
              </p>

              <button
                onClick={handleClose}
                style={{
                  background: "#0B3D2E",
                  color: "#FFFFFF",
                  border: "none",
                  padding: "14px 36px",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Return to Gallery
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
