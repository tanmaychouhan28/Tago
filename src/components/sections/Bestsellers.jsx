import { useState } from "react";
import FadeIn from "../ui/FadeIn";
import ShirtSVG from "../ui/ShirtSVG";
import { bestsellers } from "../../constants/data";
import { useShop } from "../../context/ShopContext";

const RANKS = ["No. 01 · Most Popular", "No. 02 · Patron Choice", "No. 03 · Limited Edition"];

export const Bestsellers = () => {
  const { addToCart, toggleWishlist, isInWishlist, setActiveModalProduct } = useShop();
  const [selectedSwatches, setSelectedSwatches] = useState({
    5: bestsellers[0]?.swatches?.[0] || { color: "#F9F5F0", accent: "#E0D5C7", name: "Champagne Twill" },
    6: bestsellers[1]?.swatches?.[0] || { color: "#F0F5F0", accent: "#CADACA", name: "Mint Pinpoint" },
    7: bestsellers[2]?.swatches?.[0] || { color: "#F5F0F5", accent: "#DDD0DD", name: "Heather Mauve" },
  });
  const [selectedSizes, setSelectedSizes] = useState({ 5: "40", 6: "40", 7: "40" });

  const handleSwatchSelect = (productId, swatch) => {
    setSelectedSwatches((prev) => ({ ...prev, [productId]: swatch }));
  };

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  return (
    <section
      id="bestsellers"
      style={{
        background: "#081F17",
        padding: "100px 24px 90px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        {/* Section Header */}
        <FadeIn>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 20,
              marginBottom: 44,
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <div style={{ width: 28, height: 1, background: "#D8BA84" }} />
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
                  Patron Favorites
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(32px, 3.8vw, 48px)",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "-0.02em",
                  margin: "0 0 8px",
                  lineHeight: 1.15,
                }}
              >
                Best Sellers
              </h2>
              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.7)",
                  margin: 0,
                }}
              >
                Our 3 most repeatedly chosen silhouettes, tailored with signature single-needle craft.
              </p>
            </div>

            <div
              style={{
                fontSize: 11,
                fontFamily: "'Jost', sans-serif",
                color: "#D8BA84",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                border: "1px solid rgba(216, 186, 132, 0.3)",
                padding: "8px 16px",
                borderRadius: 2,
              }}
            >
              ★ Top 3 Silhouettes
            </div>
          </div>
        </FadeIn>

        {/* 3 Bestseller Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
            gap: 36,
          }}
        >
          {bestsellers.map((product, i) => {
            const currentSwatch = selectedSwatches[product.id] || {
              color: product.color,
              accent: product.accent,
              name: "Standard",
            };
            const currentSize = selectedSizes[product.id] || "40";
            const isSaved = isInWishlist(product.id);
            const rankLabel = RANKS[i] || `No. 0${i + 1}`;

            return (
              <FadeIn key={product.id} delay={i * 0.1}>
                <div
                  style={{
                    background: "#0D2E23",
                    borderRadius: 3,
                    border: "1px solid rgba(216, 186, 132, 0.22)",
                    padding: 24,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.borderColor = "#D8BA84";
                    e.currentTarget.style.boxShadow = "0 16px 36px rgba(0,0,0,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.borderColor = "rgba(216, 186, 132, 0.22)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Top Rank Strip */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 12,
                      paddingBottom: 8,
                      borderBottom: "1px solid rgba(216, 186, 132, 0.15)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "#D8BA84",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 600,
                      }}
                    >
                      {rankLabel}
                    </span>

                    <button
                      onClick={() => toggleWishlist(product)}
                      style={{
                        background: isSaved ? "#D8BA84" : "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(216,186,132,0.3)",
                        borderRadius: "50%",
                        width: 28,
                        height: 28,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: isSaved ? "#07261C" : "#D8BA84",
                        transition: "all 0.2s",
                      }}
                      title={isSaved ? "Saved to wishlist" : "Add to wishlist"}
                      aria-label="Wishlist"
                    >
                      <svg viewBox="0 0 16 16" width="12" height="12" fill={isSaved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.4">
                        <path d="M8 13.5S2 10 2 5.5A3.5 3.5 0 018 3a3.5 3.5 0 016 2.5C14 10 8 13.5 8 13.5z" />
                      </svg>
                    </button>
                  </div>

                  {/* Visual Shirt Area */}
                  <div
                    onClick={() => setActiveModalProduct(product)}
                    style={{
                      background: `linear-gradient(135deg, ${currentSwatch.color} 0%, ${currentSwatch.accent}80 100%)`,
                      borderRadius: 2,
                      padding: "40px 20px 28px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      cursor: "pointer",
                      height: 360,
                      position: "relative",
                    }}
                  >
                    <ShirtSVG
                      color={currentSwatch.color === "#FFFFFF" ? "#FAFAFA" : currentSwatch.color}
                      accent={currentSwatch.accent}
                      size={220}
                    />
                  </div>

                  {/* Body Info & Actions */}
                  <div style={{ paddingTop: 22 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div>
                        <h3
                          onClick={() => setActiveModalProduct(product)}
                          style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: 22,
                            fontWeight: 600,
                            color: "#FFFFFF",
                            margin: 0,
                            cursor: "pointer",
                          }}
                        >
                          {product.name}
                        </h3>
                        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.7)", margin: "4px 0 0" }}>
                          {product.subtitle}
                        </p>
                      </div>

                      <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 700, color: "#D8BA84" }}>
                        {product.priceFormatted}
                      </span>
                    </div>

                    {/* Swatches Selector */}
                    {product.swatches && (
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 12, marginBottom: 12 }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          {product.swatches.map((sw) => {
                            const isSelected = currentSwatch.name === sw.name;
                            return (
                              <button
                                key={sw.name}
                                onClick={() => handleSwatchSelect(product.id, sw)}
                                style={{
                                  width: 16,
                                  height: 16,
                                  borderRadius: "50%",
                                  background: sw.color,
                                  border: `1.5px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.2)"}`,
                                  cursor: "pointer",
                                  padding: 0,
                                }}
                                title={sw.name}
                              />
                            );
                          })}
                        </div>
                        <span style={{ fontSize: 10, fontFamily: "'Jost', sans-serif", color: "#A8C3B0" }}>
                          {currentSwatch.name}
                        </span>
                      </div>
                    )}

                    {/* Size Selector */}
                    <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
                      {(product.sizes || ["38", "39", "40", "42", "44"]).map((sz) => {
                        const isSelected = currentSize === sz;
                        return (
                          <button
                            key={sz}
                            onClick={() => handleSizeSelect(product.id, sz)}
                            style={{
                              flex: 1,
                              padding: "6px 0",
                              background: isSelected ? "#D8BA84" : "rgba(255,255,255,0.06)",
                              color: isSelected ? "#07261C" : "#FFFFFF",
                              border: `1px solid ${isSelected ? "#D8BA84" : "rgba(255,255,255,0.12)"}`,
                              fontSize: 10,
                              fontFamily: "'Jost', sans-serif",
                              fontWeight: isSelected ? 700 : 500,
                              cursor: "pointer",
                              borderRadius: 2,
                            }}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>

                    {/* Add to Bag Button */}
                    <button
                      onClick={() => addToCart(product, currentSize, currentSwatch)}
                      className="btn-magnetic"
                      style={{
                        width: "100%",
                        background: "#D8BA84",
                        color: "#07261C",
                        border: "none",
                        padding: "12px",
                        fontSize: 10,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 700,
                        cursor: "pointer",
                        borderRadius: 2,
                      }}
                    >
                      Add to Bag · {product.priceFormatted}
                    </button>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;


