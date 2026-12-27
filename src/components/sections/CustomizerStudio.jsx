import { useState } from "react";
import FadeIn from "../ui/FadeIn";
import { useShop } from "../../context/ShopContext";

const PALETTES = {
  body: [
    { name: "Alabaster White", color: "#FFFFFF", accent: "#E5E2DC", weave: "Egyptian Giza 87" },
    { name: "Royal Emerald", color: "#0B3D2E", accent: "#1B5E4A", weave: "Swiss Poplin" },
    { name: "Cashmere Cream", color: "#F7F3EC", accent: "#DFD7CA", weave: "Sea Island Cotton" },
    { name: "Celeste Blue", color: "#E3EEF7", accent: "#BFD4E6", weave: "French Twill" },
    { name: "Midnight Obsidian", color: "#141816", accent: "#232A26", weave: "Dual-Ply Oxford" },
    { name: "Tuscan Sand", color: "#EFE8DC", accent: "#D1C4B0", weave: "Pima Cotton" },
  ],
  collar: [
    { name: "Matching Body", color: "match", accent: "match" },
    { name: "Crisp Alabaster", color: "#FFFFFF", accent: "#E5E2DC" },
    { name: "Cream Cashmere", color: "#F7F3EC", accent: "#DFD7CA" },
    { name: "Emerald Contrast", color: "#0B3D2E", accent: "#1B5E4A" },
  ],
  buttons: [
    { name: "Australian Pearl (White)", color: "#FFFDF9", border: "#D8BA84" },
    { name: "Smoked Mother-of-Pearl", color: "#4A463F", border: "#8C6E3D" },
    { name: "Gold-Rimmed Pearl", color: "#F4EDE1", border: "#C49B58" },
  ],
  thread: [
    { name: "Tonal Matching", color: "#A8C3B0" },
    { name: "Champagne Gold", color: "#D8BA84" },
    { name: "Pure Silk White", color: "#FFFFFF" },
  ],
};

const PRESETS = [
  {
    name: "The Diplomat",
    body: PALETTES.body[0], // White
    collar: PALETTES.collar[0], // Matching
    button: PALETTES.buttons[0], // Pearl
    thread: PALETTES.thread[1], // Gold
  },
  {
    name: "The Sovereign Emerald",
    body: PALETTES.body[1], // Royal Emerald
    collar: PALETTES.collar[0], // Matching
    button: PALETTES.buttons[2], // Gold-Rimmed
    thread: PALETTES.thread[1], // Gold
  },
  {
    name: "The Riviera Cashmere",
    body: PALETTES.body[2], // Cream
    collar: PALETTES.collar[1], // White
    button: PALETTES.buttons[0], // Pearl
    thread: PALETTES.thread[0], // Sage
  },
  {
    name: "The Milan Celeste",
    body: PALETTES.body[3], // Celeste
    collar: PALETTES.collar[1], // White
    button: PALETTES.buttons[1], // Smoked
    thread: PALETTES.thread[2], // Silk White
  },
];

export const CustomizerStudio = () => {
  const [activeTab, setActiveTab] = useState("body"); // 'body' | 'collar' | 'buttons' | 'thread'
  const [selectedBody, setSelectedBody] = useState(PALETTES.body[0]);
  const [selectedCollar, setSelectedCollar] = useState(PALETTES.collar[0]);
  const [selectedButton, setSelectedButton] = useState(PALETTES.buttons[0]);
  const [selectedThread, setSelectedThread] = useState(PALETTES.thread[1]);
  const [monogram, setMonogram] = useState("TC");
  const [selectedSize, setSelectedSize] = useState("40");
  const [collarStyle, setCollarStyle] = useState("Semi-Spread");

  const { addToCart, addToast } = useShop();

  // Resolved colors
  const resolvedBodyColor = selectedBody.color;
  const resolvedBodyAccent = selectedBody.accent;
  const resolvedCollarColor = selectedCollar.color === "match" ? resolvedBodyColor : selectedCollar.color;
  const resolvedCollarAccent = selectedCollar.accent === "match" ? resolvedBodyAccent : selectedCollar.accent;

  const handleApplyPreset = (preset) => {
    setSelectedBody(preset.body);
    setSelectedCollar(preset.collar);
    setSelectedButton(preset.button);
    setSelectedThread(preset.thread);
    addToast(`Applied preset: ${preset.name}`, "info");
  };

  const handleAddCustomToBag = () => {
    const customProduct = {
      id: 999,
      name: `Bespoke Shirt · ${selectedBody.name}`,
      subtitle: `${selectedBody.weave} with ${selectedButton.name}`,
      price: 8900,
      priceFormatted: "₹8,900",
      color: resolvedBodyColor,
      accent: resolvedBodyAccent,
      swatches: [{ name: selectedBody.name, color: resolvedBodyColor, accent: resolvedBodyAccent }],
    };

    addToCart(customProduct, selectedSize, {
      name: `${selectedBody.name} (${collarStyle})`,
      color: resolvedBodyColor,
      accent: resolvedBodyAccent,
    });

    addToast(`Your bespoke commissioned shirt (${monogram ? `Monogram: ${monogram}` : "No Monogram"}) has been placed in your bag.`, "success");
  };

  return (
    <section
      id="customizer"
      style={{
        background: "#081F17",
        padding: "130px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient glowing radial lights for eye comfort */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "20%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(27,94,74,0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "15%",
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(216,186,132,0.12) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 2 }}>
        {/* Header */}
        <FadeIn>
          <div style={{ textAlign: "center", maxWidth: 780, margin: "0 auto 56px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 16,
                background: "rgba(216, 186, 132, 0.1)",
                padding: "6px 20px",
                borderRadius: 2,
                border: "1px solid rgba(216, 186, 132, 0.3)",
              }}
            >
              <span style={{ color: "#D8BA84", fontSize: 14 }}>✦</span>
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#D8BA84",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                }}
              >
                The Bespoke Studio
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(34px, 4vw, 54px)",
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                margin: "0 0 16px",
              }}
            >
              Tailor Your Signature Silhouette
            </h2>

            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 14,
                color: "rgba(255,255,255,0.72)",
                lineHeight: 1.75,
                fontWeight: 300,
                margin: 0,
              }}
            >
              Explore our interactive fabric &amp; color atelier. Effortlessly customize fabrics, contrast collars, Australian mother-of-pearl buttons, and personalized monograms in real-time.
            </p>
          </div>
        </FadeIn>

        {/* Quick Presets Bar */}
        <FadeIn delay={0.1}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              flexWrap: "wrap",
              marginBottom: 44,
            }}
          >
            <span
              style={{
                fontSize: 11,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.5)",
                fontFamily: "'Jost', sans-serif",
                marginRight: 8,
              }}
            >
              Curated Harmonies:
            </span>
            {PRESETS.map((p) => {
              const isSelected = selectedBody.name === p.body.name && selectedCollar.name === p.collar.name;
              return (
                <button
                  key={p.name}
                  onClick={() => handleApplyPreset(p)}
                  className="btn-magnetic"
                  style={{
                    background: isSelected ? "rgba(216, 186, 132, 0.2)" : "rgba(255,255,255,0.05)",
                    border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.12)"}`,
                    color: isSelected ? "#D8BA84" : "rgba(255,255,255,0.85)",
                    padding: "8px 18px",
                    borderRadius: 2,
                    fontSize: 11,
                    letterSpacing: "0.1em",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: isSelected ? 600 : 400,
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Studio Grid (Left: Dynamic Reactive Shirt Canvas, Right: Customizer Control Console) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: 40,
            alignItems: "center",
          }}
        >
          {/* Left: Dynamic Live Shirt Visual Canvas */}
          <FadeIn direction="right" delay={0.15}>
            <div
              style={{
                background: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(216, 186, 132, 0.3)",
                borderRadius: 4,
                padding: "50px 30px 40px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
                minHeight: 480,
              }}
            >
              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  background: "#0B3D2E",
                  border: "1px solid #D8BA84",
                  color: "#D8BA84",
                  fontSize: 9,
                  letterSpacing: "0.22em",
                  padding: "5px 12px",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  borderRadius: 2,
                }}
              >
                Live Atelier Preview
              </div>

              {/* Dynamic SVG with smooth color transitions */}
              <div
                style={{
                  transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                  animation: "gentleDrift 12s ease-in-out infinite",
                }}
              >
                <svg
                  viewBox="0 0 280 320"
                  width={290}
                  height={330}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    {/* Dynamic Body Gradient */}
                    <linearGradient id="studio-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={resolvedBodyColor} />
                      <stop offset="100%" stopColor={resolvedBodyAccent} />
                    </linearGradient>

                    {/* Dynamic Collar Gradient */}
                    <linearGradient id="studio-collar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor={resolvedCollarColor} />
                      <stop offset="100%" stopColor={resolvedCollarAccent} />
                    </linearGradient>

                    <filter id="studio-shadow">
                      <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#000" floodOpacity="0.4" />
                    </filter>
                  </defs>

                  {/* Shirt Body */}
                  <path
                    d="M70 45 L20 90 L50 110 L50 290 L230 290 L230 110 L260 90 L210 45"
                    fill="url(#studio-body-grad)"
                    filter="url(#studio-shadow)"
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
                    fill="url(#studio-collar-grad)"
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
                    fill="url(#studio-collar-grad)"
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
                    fill="url(#studio-body-grad)"
                    stroke={selectedThread.color}
                    strokeWidth="1"
                  />

                  {/* Right Sleeve */}
                  <path
                    d="M210 45 L260 90 L230 110 L195 75 Z"
                    fill="url(#studio-body-grad)"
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

                  {/* Interactive Mother of Pearl Buttons */}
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
                      {/* 4 button hole dots */}
                      <circle cx="138.8" cy={y - 1.2} r="0.6" fill="#07261C" />
                      <circle cx="141.2" cy={y - 1.2} r="0.6" fill="#07261C" />
                      <circle cx="138.8" cy={y + 1.2} r="0.6" fill="#07261C" />
                      <circle cx="141.2" cy={y + 1.2} r="0.6" fill="#07261C" />
                    </g>
                  ))}

                  {/* Monogram on Left Chest / Pocket Area */}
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

              {/* Spec Summary Strip */}
              <div
                style={{
                  marginTop: 20,
                  display: "flex",
                  gap: 16,
                  fontSize: 11,
                  fontFamily: "'Jost', sans-serif",
                  color: "rgba(255,255,255,0.7)",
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

          {/* Right: Customizer Control Console */}
          <FadeIn direction="left" delay={0.2}>
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(216, 186, 132, 0.2)",
                borderRadius: 4,
                padding: "36px 32px",
                color: "#FFFFFF",
              }}
            >
              {/* Part Tabs (Body, Collar, Buttons, Thread) */}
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
                  { id: "body", label: "1. Body Fabric" },
                  { id: "collar", label: "2. Collar Architecture" },
                  { id: "buttons", label: "3. Pearl Buttons" },
                  { id: "thread", label: "4. Stitch & Monogram" },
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

              {/* Tab 1: Body Fabric Palette */}
              {activeTab === "body" && (
                <div>
                  <div style={{ fontSize: 12, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Select Rare Weave &amp; Hue:
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 24 }}>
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

              {/* Tab 2: Collar Contrast & Architecture */}
              {activeTab === "collar" && (
                <div>
                  <div style={{ fontSize: 12, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Collar Cut &amp; Tone:
                  </div>
                  <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                    {["Semi-Spread", "Cutaway", "Windsor Wide"].map((style) => (
                      <button
                        key={style}
                        onClick={() => setCollarStyle(style)}
                        style={{
                          flex: 1,
                          padding: "10px",
                          background: collarStyle === style ? "#0B3D2E" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${collarStyle === style ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                          color: collarStyle === style ? "#D8BA84" : "rgba(255,255,255,0.7)",
                          fontSize: 11,
                          fontFamily: "'Jost', sans-serif",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {style}
                      </button>
                    ))}
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 24 }}>
                    {PALETTES.collar.map((c) => {
                      const isSelected = selectedCollar.name === c.name;
                      return (
                        <div
                          key={c.name}
                          onClick={() => setSelectedCollar(c)}
                          style={{
                            padding: "12px",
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
                              width: 18,
                              height: 18,
                              borderRadius: "50%",
                              background: c.color === "match" ? selectedBody.color : c.color,
                              border: "1px solid rgba(0,0,0,0.2)",
                            }}
                          />
                          <span style={{ fontSize: 12, fontFamily: "'Jost', sans-serif" }}>{c.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 3: Buttons Selection */}
              {activeTab === "buttons" && (
                <div>
                  <div style={{ fontSize: 12, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    4mm Thick Carved Pearl Buttons:
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
                    {PALETTES.buttons.map((btn) => {
                      const isSelected = selectedButton.name === btn.name;
                      return (
                        <div
                          key={btn.name}
                          onClick={() => setSelectedButton(btn)}
                          style={{
                            padding: "14px 18px",
                            background: isSelected ? "rgba(216,186,132,0.15)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                            borderRadius: 2,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                            <div
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: "50%",
                                background: btn.color,
                                border: `2px solid ${btn.border}`,
                                boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
                              }}
                            />
                            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 14 }}>{btn.name}</span>
                          </div>
                          {isSelected && <span style={{ color: "#D8BA84", fontSize: 12 }}>✦ Selected</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tab 4: Thread & Monogram */}
              {activeTab === "thread" && (
                <div>
                  <div style={{ fontSize: 12, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 600 }}>
                    Silk Thread Accents &amp; Monogram:
                  </div>

                  <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                    {PALETTES.thread.map((th) => {
                      const isSelected = selectedThread.name === th.name;
                      return (
                        <button
                          key={th.name}
                          onClick={() => setSelectedThread(th)}
                          style={{
                            flex: 1,
                            padding: "10px",
                            background: isSelected ? "rgba(216,186,132,0.2)" : "rgba(255,255,255,0.04)",
                            border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.1)"}`,
                            color: isSelected ? "#D8BA84" : "rgba(255,255,255,0.7)",
                            fontSize: 11,
                            fontFamily: "'Jost', sans-serif",
                            cursor: "pointer",
                          }}
                        >
                          {th.name}
                        </button>
                      );
                    })}
                  </div>

                  <div style={{ marginBottom: 24 }}>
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

              {/* Size Selector Strip */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, fontFamily: "'Jost', sans-serif", color: "#A8C3B0", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  <span>Select Size:</span>
                  <span style={{ color: "#D8BA84" }}>Size {selectedSize}</span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {["38", "39", "40", "42", "44"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        flex: 1,
                        padding: "8px",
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

              {/* Price & Action Button */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 20 }}>
                <div>
                  <div style={{ fontSize: 10, fontFamily: "'Jost', sans-serif", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.15em" }}>
                    Bespoke Commission
                  </div>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: "#D8BA84" }}>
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
                    padding: "16px 32px",
                    fontSize: 11,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 700,
                    cursor: "pointer",
                    borderRadius: 2,
                    boxShadow: "0 8px 24px rgba(216,186,132,0.3)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.filter = "brightness(1.1)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.filter = "none";
                    e.currentTarget.style.transform = "none";
                  }}
                >
                  Commission This Creation →
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default CustomizerStudio;
