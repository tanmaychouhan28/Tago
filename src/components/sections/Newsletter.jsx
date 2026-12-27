import { useState } from "react";
import FadeIn from "../ui/FadeIn";
import { useShop } from "../../context/ShopContext";

export const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const { applyPromo, addToast } = useShop();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setSubscribed(true);
        addToast("Welcome to the TaGo Private Circle. 10% privilege unlocked!", "success");
      }, 700);
    }
  };

  const handleApplyPrivilege = () => {
    applyPromo("WELCOME10");
  };

  return (
    <section
      id="vip"
      style={{
        background: "linear-gradient(135deg, #0B3D2E 0%, #154D3C 100%)",
        padding: "110px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
        <FadeIn>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              marginBottom: 20,
            }}
          >
            <div style={{ width: 32, height: 1, background: "rgba(168,195,176,0.5)" }} />
            <span
              style={{
                fontSize: 10,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#A8C3B0",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
              }}
            >
              Private Client Register
            </span>
            <div style={{ width: 32, height: 1, background: "rgba(168,195,176,0.5)" }} />
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 3.5vw, 48px)",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.2,
              marginBottom: 16,
              letterSpacing: "-0.02em",
            }}
          >
            First Access.<br />
            <em style={{ fontStyle: "italic", color: "#A8C3B0" }}>Private Privileges.</em>
          </h2>

          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 14,
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.7,
              marginBottom: 40,
              fontWeight: 300,
              maxWidth: 520,
              margin: "0 auto 40px",
            }}
          >
            Join our inner circle for bespoke announcements, private limited runs, and immediate 10% welcome privilege.
          </p>

          {!subscribed ? (
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                maxWidth: 480,
                margin: "0 auto",
                boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your preferred email address"
                required
                style={{
                  flex: 1,
                  padding: "16px 20px",
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(168,195,176,0.3)",
                  borderRight: "none",
                  color: "#FFFFFF",
                  fontSize: 13,
                  fontFamily: "'Jost', sans-serif",
                  outline: "none",
                  borderRadius: 0,
                }}
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-magnetic"
                style={{
                  background: "#FFFFFF",
                  color: "#0B3D2E",
                  border: "none",
                  padding: "16px 28px",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  borderRadius: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#A8C3B0";
                  e.currentTarget.style.color = "#07261C";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#FFFFFF";
                  e.currentTarget.style.color = "#0B3D2E";
                }}
              >
                {loading ? "Joining..." : "Request Access"}
              </button>
            </form>
          ) : (
            <div
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(168,195,176,0.4)",
                padding: "24px",
                maxWidth: 480,
                margin: "0 auto",
                animation: "scaleIn 0.35s ease",
              }}
            >
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 22,
                  color: "#A8C3B0",
                  fontStyle: "italic",
                  marginBottom: 10,
                }}
              >
                Welcome to the TaGo Atelier circle.
              </div>
              <p
                style={{
                  fontSize: 12,
                  fontFamily: "'Jost', sans-serif",
                  color: "rgba(255,255,255,0.85)",
                  marginBottom: 14,
                }}
              >
                Use code <strong>WELCOME10</strong> at checkout for 10% off your order.
              </p>
              <button
                onClick={handleApplyPrivilege}
                style={{
                  background: "#A8C3B0",
                  color: "#07261C",
                  border: "none",
                  padding: "10px 20px",
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Apply Code to Bag Now
              </button>
            </div>
          )}

          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 11,
              color: "rgba(255,255,255,0.35)",
              marginTop: 20,
              letterSpacing: "0.05em",
            }}
          >
            Discreet correspondence only. Zero spam. Unsubscribe at any time.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

export default Newsletter;
