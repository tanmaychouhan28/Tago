import { useState, useEffect } from "react";
import FadeIn from "../ui/FadeIn";
import { craftHighlights } from "../../constants/data";

export const WhyTago = () => {
  const [activeHighlight, setActiveHighlight] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Soft auto-cycle when not hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveHighlight((prev) => (prev + 1) % craftHighlights.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeCraft = craftHighlights[activeHighlight];

  // Silky smooth, eye-pleasing architectural visuals
  const renderCraftVisual = (index) => {
    switch (index) {
      case 0:
        return (
          <svg viewBox="0 0 340 230" width="100%" height="230" fill="none" style={{ transition: "all 0.6s ease" }}>
            <rect width="340" height="230" rx="6" fill="#061C14" />
            {/* Subtle grid background */}
            <defs>
              <pattern id="craft-grid-1" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(168,195,176,0.05)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="340" height="230" fill="url(#craft-grid-1)" />

            {/* Glowing Seam Path */}
            <path d="M 30 115 L 310 115" stroke="rgba(216,186,132,0.3)" strokeWidth="8" filter="blur(4px)" />
            <path d="M 30 115 L 310 115" stroke="#D8BA84" strokeWidth="2.5" />

            {/* 22 Stitches with soft breathing light */}
            {Array.from({ length: 22 }).map((_, i) => (
              <g key={i}>
                <line
                  x1={40 + i * 12}
                  y1="106"
                  x2={47 + i * 12}
                  y2="124"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity={0.9}
                />
                <circle cx={43.5 + i * 12} cy="115" r="1.5" fill="#D8BA84" />
              </g>
            ))}

            {/* Floating Info Tag */}
            <rect x="180" y="32" width="125" height="34" rx="3" fill="rgba(216,186,132,0.12)" stroke="#D8BA84" strokeWidth="1" />
            <text x="242" y="53" fill="#D8BA84" fontSize="10" fontFamily="'Jost', sans-serif" fontWeight="600" textAnchor="middle" letterSpacing="0.12em">
              22 STITCHES / INCH
            </text>
            <path d="M 242 66 L 242 102" stroke="#D8BA84" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
            <circle cx="242" cy="104" r="3" fill="#D8BA84" />

            <text x="36" y="170" fill="rgba(255,255,255,0.85)" fontSize="12" fontFamily="'Playfair Display', serif" fontWeight="600">
              Single-Needle French Seam
            </text>
            <text x="36" y="190" fill="#A8C3B0" fontSize="11" fontFamily="'Jost', sans-serif" fontWeight="300">
              Continuous lock-stitch ensuring seams never curl, pucker or fray.
            </text>
          </svg>
        );
      case 1:
        return (
          <svg viewBox="0 0 340 230" width="100%" height="230" fill="none" style={{ transition: "all 0.6s ease" }}>
            <rect width="340" height="230" rx="6" fill="#061C14" />
            {/* Button Ambient Glow */}
            <circle cx="170" cy="115" r="70" fill="rgba(216,186,132,0.08)" filter="blur(10px)" />
            {/* 4mm Pearl Button */}
            <circle cx="170" cy="115" r="62" fill="url(#pearl-grad-soft)" stroke="#D8BA84" strokeWidth="2.5" />
            <circle cx="170" cy="115" r="50" fill="none" stroke="rgba(216,186,132,0.4)" strokeWidth="1" strokeDasharray="4 4" />

            {/* 4 Thread Anchors */}
            <circle cx="156" cy="101" r="5" fill="#061C14" />
            <circle cx="184" cy="101" r="5" fill="#061C14" />
            <circle cx="156" cy="129" r="5" fill="#061C14" />
            <circle cx="184" cy="129" r="5" fill="#061C14" />

            {/* Lock Stitch Crossed Threads */}
            <line x1="156" y1="101" x2="184" y2="129" stroke="#D8BA84" strokeWidth="3" strokeLinecap="round" />
            <line x1="184" y1="101" x2="156" y2="129" stroke="#D8BA84" strokeWidth="3" strokeLinecap="round" />

            <defs>
              <radialGradient id="pearl-grad-soft" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#F7F3EC" />
                <stop offset="80%" stopColor="#D9CDBF" />
                <stop offset="100%" stopColor="#BFAF9B" />
              </radialGradient>
            </defs>

            <text x="170" y="34" fill="#D8BA84" fontSize="10" fontFamily="'Jost', sans-serif" fontWeight="600" textAnchor="middle" letterSpacing="0.2em">
              4MM AUSTRALIAN MOTHER-OF-PEARL
            </text>
            <text x="170" y="200" fill="#A8C3B0" fontSize="11" fontFamily="'Jost', sans-serif" textAnchor="middle">
              Carved from Pinctada Maxima oyster shells with lock-stitched shank.
            </text>
          </svg>
        );
      case 2:
        return (
          <svg viewBox="0 0 340 230" width="100%" height="230" fill="none" style={{ transition: "all 0.6s ease" }}>
            <rect width="340" height="230" rx="6" fill="#061C14" />
            {/* Exploded 3-Layer Floating Canvas Anatomy */}
            <g transform="translate(10, 5)">
              {/* Layer 1: Face Fabric */}
              <path d="M 40 45 L 280 45 L 260 75 L 60 75 Z" fill="rgba(255,255,255,0.12)" stroke="#FFFFFF" strokeWidth="1.2" />
              <text x="160" y="63" fill="#FFFFFF" fontSize="10" fontFamily="'Jost', sans-serif" textAnchor="middle" fontWeight="500">
                1. Egyptian Giza Long-Staple Face Fabric
              </text>

              {/* Layer 2: Floating Canvas Interlining */}
              <path d="M 40 85 L 280 85 L 260 115 L 60 115 Z" fill="rgba(216,186,132,0.22)" stroke="#D8BA84" strokeWidth="2" strokeDasharray="4 2" />
              <text x="160" y="103" fill="#D8BA84" fontSize="10" fontFamily="'Jost', sans-serif" textAnchor="middle" fontWeight="600">
                2. Floating Brushed Cotton Canvas (Non-Fused)
              </text>

              {/* Layer 3: Inner Comfort Lining */}
              <path d="M 40 125 L 280 125 L 260 155 L 60 155 Z" fill="rgba(168,195,176,0.12)" stroke="#A8C3B0" strokeWidth="1.2" />
              <text x="160" y="143" fill="#A8C3B0" fontSize="10" fontFamily="'Jost', sans-serif" textAnchor="middle" fontWeight="500">
                3. Breathable Skin-Facing Poplin
              </text>
            </g>

            <text x="170" y="195" fill="#D8BA84" fontSize="11" fontFamily="'Jost', sans-serif" textAnchor="middle">
              ✦ Zero chemical adhesives · Naturally molds to your neck temperature
            </text>
          </svg>
        );
      case 3:
        return (
          <svg viewBox="0 0 340 230" width="100%" height="230" fill="none" style={{ transition: "all 0.6s ease" }}>
            <rect width="340" height="230" rx="6" fill="#061C14" />
            {/* Split-Yoke Shoulder Contour */}
            <path d="M 30 145 L 90 75 L 170 90 L 250 75 L 310 145 L 255 165 L 170 145 L 85 165 Z" fill="rgba(255,255,255,0.06)" stroke="#A8C3B0" strokeWidth="1.5" />
            {/* 45 Degree Bias Split Seam */}
            <line x1="170" y1="90" x2="170" y2="145" stroke="#D8BA84" strokeWidth="3" strokeDasharray="5 3" />

            {/* Diagonal Left Weave */}
            <line x1="110" y1="95" x2="160" y2="135" stroke="#D8BA84" strokeWidth="1.2" opacity="0.6" />
            <line x1="130" y1="85" x2="170" y2="120" stroke="#D8BA84" strokeWidth="1.2" opacity="0.6" />

            {/* Diagonal Right Weave */}
            <line x1="230" y1="95" x2="180" y2="135" stroke="#D8BA84" strokeWidth="1.2" opacity="0.6" />
            <line x1="210" y1="85" x2="170" y2="120" stroke="#D8BA84" strokeWidth="1.2" opacity="0.6" />

            <circle cx="170" cy="118" r="5" fill="#D8BA84" />

            <text x="170" y="44" fill="#D8BA84" fontSize="10" fontFamily="'Jost', sans-serif" fontWeight="600" textAnchor="middle" letterSpacing="0.18em">
              TWO-PIECE 45° BIAS-CUT YOKE
            </text>
            <text x="170" y="196" fill="#A8C3B0" fontSize="11" fontFamily="'Jost', sans-serif" textAnchor="middle">
              Dynamic bilateral elasticity across upper back and shoulders.
            </text>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section
      id="craftsmanship"
      style={{
        background: "#F9F7F4",
        padding: "130px 24px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Section Heading */}
        <FadeIn>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
                background: "rgba(11, 61, 46, 0.06)",
                padding: "6px 20px",
                borderRadius: 2,
                border: "1px solid rgba(11, 61, 46, 0.15)",
              }}
            >
              <span style={{ color: "#0B3D2E", fontSize: 13 }}>❖</span>
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#0B3D2E",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                }}
              >
                The Architecture of Perfection
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(34px, 3.8vw, 54px)",
                fontWeight: 700,
                color: "#0A0A0A",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Mastery in Every<br />
              <em style={{ fontStyle: "italic", color: "#1B5E4A" }}>Single Stitched Line</em>
            </h2>

            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "#6A6A6A",
                maxWidth: 580,
                margin: "16px auto 0",
                lineHeight: 1.75,
                fontWeight: 300,
              }}
            >
              Inspect the four uncompromising engineering hallmarks that make a TaGo shirt feel like second skin from the moment it is buttoned.
            </p>
          </div>
        </FadeIn>

        {/* Master Showcase Stage with Soft Lighting */}
        <FadeIn delay={0.15}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            style={{
              background: "#081F17",
              borderRadius: 4,
              padding: "44px",
              boxShadow: "0 24px 60px rgba(11, 61, 46, 0.12)",
              border: "1px solid rgba(216, 186, 132, 0.25)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 48,
              alignItems: "center",
              marginBottom: 44,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Left Detail Panel */}
            <div style={{ color: "#FFFFFF", zIndex: 2 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <span
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 38,
                    fontWeight: 700,
                    color: "#D8BA84",
                    lineHeight: 1,
                  }}
                >
                  {activeCraft.num}
                </span>
                <div style={{ height: 22, width: 1, background: "rgba(216, 186, 132, 0.4)" }} />
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "#A8C3B0",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Hallmark {activeHighlight + 1} of 4
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(26px, 2.5vw, 36px)",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginBottom: 16,
                  letterSpacing: "-0.01em",
                }}
              >
                {activeCraft.title}
              </h3>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.85,
                  color: "rgba(255,255,255,0.85)",
                  fontWeight: 300,
                  marginBottom: 24,
                }}
              >
                {activeCraft.desc}
              </p>

              <div
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderLeft: "3px solid #D8BA84",
                  padding: "14px 20px",
                  borderRadius: 2,
                  fontSize: 13,
                  fontFamily: "'Jost', sans-serif",
                  color: "#D8BA84",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span>✦</span>
                <span>{activeCraft.detail}</span>
              </div>
            </div>

            {/* Right Architectural Visual */}
            <div
              style={{
                zIndex: 2,
                borderRadius: 6,
                overflow: "hidden",
                boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
              }}
            >
              {renderCraftVisual(activeHighlight)}
            </div>
          </div>
        </FadeIn>

        {/* 4 Interactive Selector Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          {craftHighlights.map((craft, i) => {
            const isActive = activeHighlight === i;
            return (
              <div
                key={craft.num}
                onClick={() => {
                  setActiveHighlight(i);
                  setIsPaused(true);
                }}
                onMouseEnter={() => {
                  setActiveHighlight(i);
                  setIsPaused(true);
                }}
                style={{
                  background: isActive ? "#0B3D2E" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "#0A0A0A",
                  padding: "32px 28px",
                  borderRadius: 2,
                  border: `2px solid ${isActive ? "#D8BA84" : "rgba(11,61,46,0.08)"}`,
                  cursor: "pointer",
                  transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                  transform: isActive ? "translateY(-6px)" : "none",
                  boxShadow: isActive
                    ? "0 16px 36px rgba(11,61,46,0.16)"
                    : "0 2px 10px rgba(0,0,0,0.03)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Active Progress Gold Line */}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      background: "linear-gradient(90deg, #F5E4BE, #D8BA84, #9C7736)",
                    }}
                  />
                )}

                <div>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: isActive ? "#D8BA84" : "#A8C3B0",
                      marginBottom: 14,
                      transition: "color 0.3s",
                    }}
                  >
                    {craft.num}
                  </div>

                  <h4
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 18,
                      fontWeight: 600,
                      marginBottom: 10,
                      color: isActive ? "#FFFFFF" : "#0A0A0A",
                    }}
                  >
                    {craft.title}
                  </h4>

                  <p
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 12,
                      lineHeight: 1.6,
                      color: isActive ? "rgba(255,255,255,0.75)" : "#6A6A6A",
                      fontWeight: 300,
                      margin: 0,
                    }}
                  >
                    {craft.desc.substring(0, 95)}...
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 14,
                    borderTop: `1px solid ${isActive ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.06)"}`,
                    fontSize: 10,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    color: isActive ? "#D8BA84" : "#0B3D2E",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span>{isActive ? "✦ Viewing Architecture" : "Inspect Craft"}</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyTago;
