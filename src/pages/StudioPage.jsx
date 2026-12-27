import { useState } from "react";
import FadeIn from "../components/ui/FadeIn";
import TagoLogo from "../components/ui/TagoLogo";
import { useShop } from "../context/ShopContext";

const PALETTES = {
  body: [
    { name: "Alabaster White", color: "#FFFFFF", accent: "#E5E2DC", weave: "Egyptian Giza 87 • 140/2" },
    { name: "Royal Emerald", color: "#0B3D2E", accent: "#1B5E4A", weave: "Swiss Alpine Poplin" },
    { name: "Cashmere Cream", color: "#F7F3EC", accent: "#DFD7CA", weave: "West Indian Sea Island" },
    { name: "Celeste Blue", color: "#E3EEF7", accent: "#BFD4E6", weave: "French Diagonal Twill" },
    { name: "Midnight Obsidian", color: "#141816", accent: "#232A26", weave: "Dual-Ply Oxford Pinpoint" },
    { name: "Tuscan Sand", color: "#EFE8DC", accent: "#D1C4B0", weave: "American Supima Cotton" },
  ],
  collar: [
    { name: "Matching Body Fabric", color: "match", accent: "match" },
    { name: "Crisp Alabaster Contrast", color: "#FFFFFF", accent: "#E5E2DC" },
    { name: "Cream Cashmere Contrast", color: "#F7F3EC", accent: "#DFD7CA" },
    { name: "Emerald Contrast Leaf", color: "#0B3D2E", accent: "#1B5E4A" },
  ],
  buttons: [
    { name: "Australian Mother-of-Pearl (White)", color: "#FFFDF9", border: "#D8BA84" },
    { name: "Smoked Mother-of-Pearl (Charcoal)", color: "#4A463F", border: "#8C6E3D" },
    { name: "Gold-Rimmed Pearl (Signature)", color: "#F4EDE1", border: "#C49B58" },
  ],
  thread: [
    { name: "Champagne Gold Stitch", color: "#D8BA84" },
    { name: "Tonal Matching Stitch", color: "#A8C3B0" },
    { name: "Pure Silk White Stitch", color: "#FFFFFF" },
  ],
};

const PRESETS = [
  {
    name: "The Diplomat",
    body: PALETTES.body[0],
    collar: PALETTES.collar[0],
    button: PALETTES.buttons[0],
    thread: PALETTES.thread[0],
  },
  {
    name: "The Sovereign Emerald",
    body: PALETTES.body[1],
    collar: PALETTES.collar[0],
    button: PALETTES.buttons[2],
    thread: PALETTES.thread[0],
  },
  {
    name: "The Riviera Cashmere",
    body: PALETTES.body[2],
    collar: PALETTES.collar[1],
    button: PALETTES.buttons[0],
    thread: PALETTES.thread[1],
  },
  {
    name: "The Milan Celeste",
    body: PALETTES.body[3],
    collar: PALETTES.collar[1],
    button: PALETTES.buttons[1],
    thread: PALETTES.thread[2],
  },
];

export const StudioPage = () => {
  const [activeTab, setActiveTab] = useState("body");
  const [selectedBody, setSelectedBody] = useState(PALETTES.body[0]);
  const [selectedCollar, setSelectedCollar] = useState(PALETTES.collar[0]);
  const [selectedButton, setSelectedButton] = useState(PALETTES.buttons[0]);
  const [selectedThread, setSelectedThread] = useState(PALETTES.thread[0]);
  const [monogram, setMonogram] = useState("TC");
  const [selectedSize, setSelectedSize] = useState("40");
  const [collarStyle, setCollarStyle] = useState("Semi-Spread");
  const [cuffStyle, setCuffStyle] = useState("French Cuff");

  const { addToCart, addToast, navigateTo, totalCartCount, setCartOpen } = useShop();

  const resolvedBodyColor = selectedBody.color;
  const resolvedBodyAccent = selectedBody.accent;
  const resolvedCollarColor = selectedCollar.color === "match" ? resolvedBodyColor : selectedCollar.color;
  const resolvedCollarAccent = selectedCollar.accent === "match" ? resolvedBodyAccent : selectedCollar.accent;

  const handleApplyPreset = (preset) => {
    setSelectedBody(preset.body);
    setSelectedCollar(preset.collar);
    setSelectedButton(preset.button);
    setSelectedThread(preset.thread);
    addToast(`Applied harmony: ${preset.name}`, "info");
  };

  const handleAddCustomToBag = () => {
    const customProduct = {
      id: 999,
      name: `Bespoke Shirt · ${selectedBody.name}`,
      subtitle: `${selectedBody.weave} • ${collarStyle} & ${cuffStyle}`,
      price: 8900,
      priceFormatted: "₹8,900",
      color: resolvedBodyColor,
      accent: resolvedBodyAccent,
      swatches: [{ name: selectedBody.name, color: resolvedBodyColor, accent: resolvedBodyAccent }],
    };

    addToCart(customProduct, selectedSize, {
      name: `${selectedBody.name} (Monogram: ${monogram || "None"})`,
      color: resolvedBodyColor,
      accent: resolvedBodyAccent,
    });

    addToast(`Your bespoke shirt commission has been placed in your bag.`, "success");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #04140D 0%, #07261C 40%, #030E09 100%)",
        color: "#FFFFFF",
        position: "relative",
        paddingBottom: 80,
      }}
    >
      {/* Studio Top Navigation Bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(4, 20, 13, 0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(216, 186, 132, 0.2)",
          padding: "16px 28px",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Back to Store Button */}
          <button
            onClick={() => navigateTo("home")}
            style={{
              background: "transparent",
              border: "1px solid rgba(216, 186, 132, 0.3)",
              color: "#D8BA84",
              padding: "8px 18px",
              borderRadius: 2,
              fontSize: 11,
              fontFamily: "'Jost', sans-serif",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              fontWeight: 600,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(216, 186, 132, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <span>←</span>
            <span>Back to Store</span>
          </button>

          {/* Logo */}
          <div
            onClick={() => navigateTo("home")}
            style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
          >
            <TagoLogo size={32} theme="dark" showSubtext={true} />
          </div>

          {/* Right: Cart Button */}
          <button
            onClick={() => setCartOpen(true)}
            style={{
              background: "rgba(216, 186, 132, 0.15)",
              border: "1px solid rgba(216, 186, 132, 0.35)",
              color: "#F5E4BE",
              padding: "8px 16px",
              borderRadius: 2,
              fontSize: 11,
              fontFamily: "'Jost', sans-serif",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Bag</span>
            <span
              style={{
                background: "#D8BA84",
                color: "#07261C",
                borderRadius: "50%",
                width: 18,
                height: 18,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              {totalCartCount}
            </span>
          </button>
        </div>
      </header>

      {/* Main Studio Work Area */}
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "40px 24px" }}>
        {/* Top Header */}
        <FadeIn>
          <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 36px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
                background: "rgba(216, 186, 132, 0.12)",
                padding: "5px 16px",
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
                Bespoke Atelier Suite
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(32px, 4vw, 50px)",
                fontWeight: 700,
                color: "#FFFFFF",
                margin: "0 0 10px",
                lineHeight: 1.15,
              }}
            >
              Tailor Your Signature Silhouette
            </h1>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.72)",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Customize fabric weave, contrast collar architecture, Australian mother-of-pearl buttons, and personalized monograms in real-time.
            </p>
          </div>
        </FadeIn>

        {/* Preset Harmonies Strip */}
        <FadeIn delay={0.08}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 36,
            }}
          >
            <span
              style={{
                fontSize: 11,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                fontFamily: "'Jost', sans-serif",
              }}
            >
              Curated Harmonies:
            </span>
            {PRESETS.map((p) => {
              const isSelected =
                selectedBody.name === p.body.name && selectedCollar.name === p.collar.name;
              return (
                <button
                  key={p.name}
                  onClick={() => handleApplyPreset(p)}
                  style={{
                    background: isSelected ? "rgba(216, 186, 132, 0.22)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.12)"}`,
                    color: isSelected ? "#D8BA84" : "rgba(255,255,255,0.85)",
                    padding: "8px 16px",
                    borderRadius: 2,
                    fontSize: 11,
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: isSelected ? 600 : 400,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Studio Layout: 2 Columns */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: 40,
            alignItems: "start",
          }}
        >
          {/* Left Column: Live SVG Visualizer Canvas */}
          <FadeIn direction="right" delay={0.12}>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.035)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(216, 186, 132, 0.3)",
                borderRadius: 4,
                padding: "48px 24px 36px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
                minHeight: 520,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: 18,
                  background: "#0B3D2E",
                  border: "1px solid #D8BA84",
                  color: "#D8BA84",
                  fontSize: 9,
                  letterSpacing: "0.2em",
                  padding: "4px 12px",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  borderRadius: 2,
                }}
              >
                Interactive Atelier Canvas
              </div>

              {/* Dynamic SVG Visualizer */}
              <div style={{ animation: "gentleDrift 10s ease-in-out infinite" }}>
                <svg
                  viewBox="0 0 280 320"
                  width={300}
                  height={340}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="page-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={resolvedBodyColor} />
                      <stop offset="100%" stopColor={resolvedBodyAccent} />
                    </linearGradient>

                    <linearGradient id="page-collar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={resolvedCollarColor} />
                      <stop offset="100%" stopColor={resolvedCollarAccent} />
                    </linearGradient>

                    <filter id="page-shadow">
                      <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000" floodOpacity="0.4" />
                    </filter>
                  </defs>

                  {/* Shirt Body */}
                  <path
                    d="M70 45 L20 90 L50 110 L50 290 L230 290 L230 110 L260 90 L210 45"
                    fill="url(#page-body-grad)"
                    filter="url(#page-shadow)"
                    stroke={selectedThread.color}
                    strokeWidth="1.2"
                    style={{ transition: "fill 0.4s ease, stroke 0.4s ease" }}
                  />

                  {/* Left Collar Leaf */}
                  <path
                    d={
                      collarStyle === "Cutaway"
                        ? "M140 30 L60 48 L105 82 Z"
                        : "M140 30 L70 45 L110 75 Z"
                    }
                    fill="url(#page-collar-grad)"
                    stroke={selectedThread.color}
                    strokeWidth="1.5"
                    style={{ transition: "all 0.4s ease" }}
                  />

                  {/* Right Collar Leaf */}
                  <path
                    d={
                      collarStyle === "Cutaway"
                        ? "M140 30 L220 48 L175 82 Z"
                        : "M140 30 L210 45 L170 75 Z"
                    }
                    fill="url(#page-collar-grad)"
                    stroke={selectedThread.color}
                    strokeWidth="1.5"
                    style={{ transition: "all 0.4s ease" }}
                  />

                  {/* Collar Center Tab */}
                  <path
                    d="M110 75 L140 55 L170 75 L140 95 Z"
                    fill={resolvedCollarAccent}
                    stroke={selectedThread.color}
                    strokeWidth="1"
                    style={{ transition: "fill 0.4s ease" }}
                  />

                  {/* Left Sleeve */}
                  <path
                    d="M70 45 L20 90 L50 110 L85 75 Z"
                    fill="url(#page-body-grad)"
                    stroke={selectedThread.color}
                    strokeWidth="1"
                  />

                  {/* Right Sleeve */}
                  <path
                    d="M210 45 L260 90 L230 110 L195 75 Z"
                    fill="url(#page-body-grad)"
                    stroke={selectedThread.color}
                    strokeWidth="1"
                  />

                  {/* Button Placket Line */}
                  <line
                    x1="140"
                    y1="90"
                    x2="140"
                    y2="285"
                    stroke={selectedThread.color}
                    strokeWidth="1.8"
                    strokeDasharray="4 2"
                  />

                  {/* Pearl Buttons */}
                  {[120, 150, 180, 210, 240].map((y, i) => (
                    <g key={i}>
                      <circle
                        cx="140"
                        cy={y}
                        r="4.5"
                        fill={selectedButton.color}
                        stroke={selectedButton.border}
                        strokeWidth="1.2"
                        style={{ transition: "fill 0.3s ease, stroke 0.3s ease" }}
                      />
                      <circle cx="138.8" cy={y - 1.2} r="0.6" fill="#07261C" />
                      <circle cx="141.2" cy={y - 1.2} r="0.6" fill="#07261C" />
                      <circle cx="138.8" cy={y + 1.2} r="0.6" fill="#07261C" />
                      <circle cx="141.2" cy={y + 1.2} r="0.6" fill="#07261C" />
                    </g>
                  ))}

                  {/* Chest Monogram */}
                  {monogram && (
                    <g>
                      <rect
                        x="85"
                        y="130"
                        width="40"
                        height="32"
                        rx="2"
                        fill="none"
                        stroke={selectedThread.color}
                        strokeWidth="1"
                        strokeDasharray="3 2"
                        opacity="0.6"
                      />
                      <text
                        x="105"
                        y="150"
                        fill={selectedThread.color}
                        fontSize="9"
                        fontFamily="'Playfair Display', serif"
                        fontWeight="700"
                        letterSpacing="1"
                        textAnchor="middle"
                        style={{ transition: "fill 0.3s ease" }}
                      >
                        {monogram.toUpperCase()}
                      </text>
                    </g>
                  )}
                </svg>
              </div>

              {/* Real-time Config Details */}
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  gap: 16,
                  fontSize: 11,
                  fontFamily: "'Jost', sans-serif",
                  color: "rgba(255,255,255,0.75)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                <span>Fabric: <strong style={{ color: "#D8BA84" }}>{selectedBody.name}</strong></span>
                <span>•</span>
                <span>Buttons: <strong style={{ color: "#FFFFFF" }}>{selectedButton.name.split(" ")[0]}</strong></span>
              </div>
            </div>
          </FadeIn>

          {/* Right Column: Customizer Controls Panel */}
          <FadeIn direction="left" delay={0.16}>
            <div
              style={{
                background: "rgba(255,255,255,0.035)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(216, 186, 132, 0.25)",
                borderRadius: 4,
                padding: "36px 32px",
                color: "#FFFFFF",
                boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
              }}
            >
              {/* Category Tab Bar */}
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  borderBottom: "1px solid rgba(255,255,255,0.1)",
                  paddingBottom: 16,
                  marginBottom: 28,
                  overflowX: "auto",
                }}
              >
                {[
                  { id: "body", label: "1. Fabric" },
                  { id: "collar", label: "2. Collar & Cuff" },
                  { id: "buttons", label: "3. MOP Buttons" },
                  { id: "thread", label: "4. Monogram" },
                  { id: "size", label: "5. Fit Size" },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      style={{
                        background: isActive ? "#0B3D2E" : "transparent",
                        border: `1px solid ${isActive ? "#D8BA84" : "transparent"}`,
                        color: isActive ? "#D8BA84" : "rgba(255,255,255,0.6)",
                        padding: "8px 14px",
                        fontSize: 11,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: isActive ? 600 : 400,
                        cursor: "pointer",
                        borderRadius: 2,
                        whiteSpace: "nowrap",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab 1: Fabric Selection */}
              {activeTab === "body" && (
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontFamily: "'Jost', sans-serif",
                      color: "#A8C3B0",
                      marginBottom: 14,
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                      fontWeight: 600,
                    }}
                  >
                    Select Body Fabric &amp; Weave:
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                    {PALETTES.body.map((b) => {
                      const isSelected = selectedBody.name === b.name;
                      return (
                        <div
                          key={b.name}
                          onClick={() => setSelectedBody(b)}
                          style={{
                            padding: "12px 14px",
                            background: isSelected ? "rgba(216,186,132,0.15)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                            borderRadius: 2,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            transition: "all 0.2s ease",
                          }}
                        >
                          <div
                            style={{
                              width: 20,
                              height: 20,
                              borderRadius: "50%",
                              background: b.color,
                              border: "1px solid rgba(0,0,0,0.2)",
                              boxShadow: isSelected ? "0 0 0 2px #D8BA84" : "none",
                              flexShrink: 0,
                            }}
                          />
                          <div>
                            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, fontWeight: 600, color: "#FFFFFF" }}>
                              {b.name}
                            </div>
                            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: 10, color: "#A8C3B0" }}>
                              {b.weave}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 2: Collar & Cuff */}
              {activeTab === "collar" && (
                <div>
                  <div style={{ fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Collar Architecture:
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                    {["Semi-Spread", "Cutaway", "Windsor Wide"].map((style) => (
                      <button
                        key={style}
                        onClick={() => setCollarStyle(style)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          background: collarStyle === style ? "#0B3D2E" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${collarStyle === style ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                          color: collarStyle === style ? "#D8BA84" : "rgba(255,255,255,0.7)",
                          fontSize: 10,
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {style}
                      </button>
                    ))}
                  </div>

                  <div style={{ fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Cuff Architecture:
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                    {["French Cuff", "Two-Button Rounded", "Mitered Single"].map((cuff) => (
                      <button
                        key={cuff}
                        onClick={() => setCuffStyle(cuff)}
                        style={{
                          flex: 1,
                          padding: "8px",
                          background: cuffStyle === cuff ? "#0B3D2E" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${cuffStyle === cuff ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                          color: cuffStyle === cuff ? "#D8BA84" : "rgba(255,255,255,0.7)",
                          fontSize: 10,
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {cuff}
                      </button>
                    ))}
                  </div>

                  <div style={{ fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Collar Contrast Tone:
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
                    {PALETTES.collar.map((c) => {
                      const isSelected = selectedCollar.name === c.name;
                      return (
                        <div
                          key={c.name}
                          onClick={() => setSelectedCollar(c)}
                          style={{
                            padding: "10px",
                            background: isSelected ? "rgba(216,186,132,0.15)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                            borderRadius: 2,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          }}
                        >
                          <div
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: "50%",
                              background: c.color === "match" ? selectedBody.color : c.color,
                              border: "1px solid rgba(0,0,0,0.2)",
                            }}
                          />
                          <span style={{ fontSize: 11, fontFamily: "'Jost', sans-serif" }}>{c.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 3: Buttons */}
              {activeTab === "buttons" && (
                <div>
                  <div style={{ fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    4mm Thick Carved Pearl Buttons:
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
                    {PALETTES.buttons.map((btn) => {
                      const isSelected = selectedButton.name === btn.name;
                      return (
                        <div
                          key={btn.name}
                          onClick={() => setSelectedButton(btn)}
                          style={{
                            padding: "12px 16px",
                            background: isSelected ? "rgba(216,186,132,0.15)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                            borderRadius: 2,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div
                              style={{
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                background: btn.color,
                                border: `2px solid ${btn.border}`,
                              }}
                            />
                            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 13 }}>{btn.name}</span>
                          </div>
                          {isSelected && <span style={{ color: "#D8BA84", fontSize: 11 }}>✦ Selected</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 4: Monogram & Thread */}
              {activeTab === "thread" && (
                <div>
                  <div style={{ fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Silk Thread Accents:
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                    {PALETTES.thread.map((th) => {
                      const isSelected = selectedThread.name === th.name;
                      return (
                        <button
                          key={th.name}
                          onClick={() => setSelectedThread(th)}
                          style={{
                            flex: 1,
                            padding: "8px",
                            background: isSelected ? "rgba(216,186,132,0.2)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                            color: isSelected ? "#D8BA84" : "rgba(255,255,255,0.7)",
                            fontSize: 10,
                            fontFamily: "'Jost', sans-serif",
                            cursor: "pointer",
                          }}
                        >
                          {th.name.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 11, fontFamily: "'Jost', sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6, color: "rgba(255,255,255,0.7)" }}>
                      Chest Monogram Initials (2–3 Letters):
                    </label>
                    <input
                      type="text"
                      maxLength={3}
                      value={monogram}
                      onChange={(e) => setMonogram(e.target.value)}
                      placeholder="e.g. TC"
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        background: "rgba(255,255,255,0.08)",
                        border: "1px solid rgba(216,186,132,0.3)",
                        color: "#D8BA84",
                        fontSize: 14,
                        fontFamily: "'Playfair Display', serif",
                        fontWeight: 700,
                        outline: "none",
                        borderRadius: 2,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Tab 5: Sizing */}
              {activeTab === "size" && (
                <div>
                  <div style={{ fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Choose Collar / Chest Size:
                  </div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                    {["38", "39", "40", "42", "44"].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        style={{
                          flex: 1,
                          padding: "10px 0",
                          background: selectedSize === sz ? "#D8BA84" : "rgba(255,255,255,0.06)",
                          color: selectedSize === sz ? "#07261C" : "#FFFFFF",
                          border: `1px solid ${selectedSize === sz ? "#D8BA84" : "rgba(255,255,255,0.12)"}`,
                          fontSize: 12,
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Bottom Price & Add to Bag */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderTop: "1px solid rgba(255,255,255,0.12)",
                  paddingTop: 20,
                  marginTop: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      fontFamily: "'Jost', sans-serif",
                      color: "rgba(255,255,255,0.6)",
                      textTransform: "uppercase",
                      letterSpacing: "0.15em",
                    }}
                  >
                    Bespoke Commission Price
                  </div>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#D8BA84",
                    }}
                  >
                    ₹8,900
                  </div>
                </div>

                <button
                  onClick={handleAddCustomToBag}
                  className="btn-magnetic"
                  style={{
                    background: "linear-gradient(135deg, #F5E4BE 0%, #D8BA84 50%, #9C7736 100%)",
                    color: "#07261C",
                    border: "none",
                    padding: "14px 28px",
                    fontSize: 11,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 700,
                    cursor: "pointer",
                    borderRadius: 2,
                    boxShadow: "0 6px 20px rgba(216,186,132,0.3)",
                  }}
                >
                  Commission Shirt →
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default StudioPage;
