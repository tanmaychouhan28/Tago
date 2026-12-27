import FadeIn from "../ui/FadeIn";
import ShirtSVG from "../ui/ShirtSVG";
import { useShop } from "../../context/ShopContext";

export const StudioTeaser = () => {
  const { navigateTo } = useShop();

  return (
    <section
      id="studio"
      style={{
        background: "linear-gradient(180deg, #04140D 0%, #07261C 50%, #051912 100%)",
        padding: "110px 24px",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(216, 186, 132, 0.15)",
        borderBottom: "1px solid rgba(216, 186, 132, 0.15)",
      }}
    >
      {/* Ambient Gold Glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 350,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(216,186,132,0.12) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <FadeIn>
          <div
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(216, 186, 132, 0.25)",
              borderRadius: 4,
              padding: "60px 48px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 48,
              alignItems: "center",
              boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
            }}
          >
            {/* Left Content */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 18,
                  background: "rgba(216, 186, 132, 0.12)",
                  padding: "6px 16px",
                  borderRadius: 2,
                  border: "1px solid rgba(216, 186, 132, 0.3)",
                }}
              >
                <span style={{ color: "#D8BA84", fontSize: 13 }}>✦</span>
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    color: "#D8BA84",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Dedicated Bespoke Suite
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(32px, 3.8vw, 46px)",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  margin: "0 0 16px",
                }}
              >
                Design Your Signature Shirt
              </h2>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.75)",
                  lineHeight: 1.7,
                  margin: "0 0 28px",
                  fontWeight: 300,
                }}
              >
                Step into our dedicated digital design studio. Choose rare Egyptian and Swiss fabrics, customize contrast collars, select 4mm carved Australian mother-of-pearl buttons, and personalize your chest monogram in live 3D view.
              </p>

              {/* Feature Highlights */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  marginBottom: 36,
                }}
              >
                {[
                  "✦ 100% Bespoke Tailoring",
                  "✦ Live Color & Collar Studio",
                  "✦ Personal Monogram Included",
                  "✦ 22 Stitches Per Inch",
                ].map((feat) => (
                  <div
                    key={feat}
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(216,186,132,0.2)",
                      color: "#A8C3B0",
                      fontSize: 11,
                      fontFamily: "'Jost', sans-serif",
                      padding: "6px 14px",
                      borderRadius: 2,
                    }}
                  >
                    {feat}
                  </div>
                ))}
              </div>

              {/* Main Action Button */}
              <button
                onClick={() => navigateTo("studio")}
                className="btn-magnetic"
                style={{
                  background: "linear-gradient(135deg, #F5E4BE 0%, #D8BA84 50%, #9C7736 100%)",
                  color: "#07261C",
                  border: "none",
                  padding: "16px 36px",
                  fontSize: 12,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 700,
                  cursor: "pointer",
                  borderRadius: 2,
                  boxShadow: "0 8px 24px rgba(216,186,132,0.3)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(216,186,132,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(216,186,132,0.3)";
                }}
              >
                <span>Enter Bespoke Studio</span>
                <span style={{ fontSize: 16 }}>→</span>
              </button>
            </div>

            {/* Right Interactive Shirt Preview Showcase */}
            <div
              onClick={() => navigateTo("studio")}
              style={{
                background: "radial-gradient(circle at 50% 50%, rgba(216,186,132,0.08) 0%, transparent 70%)",
                border: "1px dashed rgba(216,186,132,0.3)",
                borderRadius: 4,
                padding: "40px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                position: "relative",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#D8BA84";
                e.currentTarget.style.background = "radial-gradient(circle at 50% 50%, rgba(216,186,132,0.15) 0%, transparent 70%)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(216,186,132,0.3)";
                e.currentTarget.style.background = "radial-gradient(circle at 50% 50%, rgba(216,186,132,0.08) 0%, transparent 70%)";
              }}
            >
              <div style={{ animation: "gentleDrift 10s ease-in-out infinite" }}>
                <ShirtSVG color="#0B3D2E" accent="#1B5E4A" size={200} />
              </div>

              <div
                style={{
                  marginTop: 20,
                  fontSize: 11,
                  fontFamily: "'Jost', sans-serif",
                  color: "#D8BA84",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span>Click to Open Studio</span>
                <span>↗</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default StudioTeaser;
