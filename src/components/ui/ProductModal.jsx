import { useState } from "react";
import { useShop } from "../../context/ShopContext";
import ShirtSVG from "./ShirtSVG";

const ProductModalContent = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  const [selectedSize, setSelectedSize] = useState(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : "40"
  );
  const [selectedSwatch, setSelectedSwatch] = useState(
    product.swatches && product.swatches.length > 0
      ? product.swatches[0]
      : { name: "Default", color: product.color, accent: product.accent }
  );
  const [activeTab, setActiveTab] = useState("specs"); // 'specs' | 'sizeGuide' | 'care'

  const isSaved = isInWishlist(product.id);
  const displayColor = selectedSwatch?.color || product.color;
  const displayAccent = selectedSwatch?.accent || product.accent;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9997,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10, 10, 10, 0.75)",
          backdropFilter: "blur(8px)",
          animation: "fadeIn 0.3s ease",
        }}
      />

      {/* Modal Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 900,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#FFFFFF",
          borderRadius: 2,
          boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          animation: "scaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          zIndex: 2,
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            zIndex: 10,
            background: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(11,61,46,0.15)",
            width: 36,
            height: 36,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            cursor: "pointer",
            color: "#0B3D2E",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#0B3D2E";
            e.currentTarget.style.color = "#FFF";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.9)";
            e.currentTarget.style.color = "#0B3D2E";
          }}
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Left: Interactive Visual Area */}
        <div
          style={{
            background: `linear-gradient(135deg, ${displayColor} 0%, ${displayAccent}80 100%)`,
            padding: "60px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            minHeight: 380,
          }}
        >
          {product.tag && (
            <div
              style={{
                position: "absolute",
                top: 20,
                left: 20,
                background: "#0B3D2E",
                color: "#FFFFFF",
                fontSize: 9,
                letterSpacing: "0.25em",
                padding: "6px 12px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
                textTransform: "uppercase",
              }}
            >
              {product.tag}
            </div>
          )}

          <div
            style={{
              transition: "transform 0.5s ease",
              animation: "gentleDrift 10s ease-in-out infinite",
            }}
          >
            <ShirtSVG
              color={displayColor === "#FFFFFF" ? "#FAFAFA" : displayColor}
              accent={displayAccent}
              size={240}
            />
          </div>

          <div
            style={{
              marginTop: 20,
              fontSize: 11,
              fontFamily: "'Jost', sans-serif",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#0B3D2E",
              fontWeight: 600,
            }}
          >
            {selectedSwatch ? selectedSwatch.name : "Pure Edition"}
          </div>
        </div>

        {/* Right: Product Details & Controls */}
        <div style={{ padding: "40px 36px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "#0B3D2E",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Bespoke Craftsmanship
                </span>
                <h2
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: 28,
                    fontWeight: 700,
                    color: "#0A0A0A",
                    margin: "4px 0 0",
                  }}
                >
                  {product.name}
                </h2>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 13,
                    color: "#7A7A7A",
                    margin: "4px 0 16px",
                  }}
                >
                  {product.subtitle}
                </p>
              </div>

              <div style={{ textAlign: "right" }}>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#0B3D2E",
                  }}
                >
                  {product.priceFormatted || `₹${product.price.toLocaleString("en-IN")}`}
                </span>
                <div style={{ fontSize: 10, color: "#8A8A8A", fontFamily: "'Jost', sans-serif" }}>
                  Inclusive of all taxes
                </div>
              </div>
            </div>

            {/* Description */}
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 13,
                color: "#4A4A4A",
                lineHeight: 1.7,
                marginBottom: 24,
              }}
            >
              {product.description ||
                "Exquisitely tailored with single-needle construction, floating interlining, and carved Australian mother-of-pearl buttons."}
            </p>

            {/* Swatches */}
            {product.swatches && (
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 11,
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                    marginBottom: 8,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  <span>Select Hue:</span>
                  <span style={{ color: "#0B3D2E" }}>{selectedSwatch?.name}</span>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  {product.swatches.map((sw) => {
                    const isSelected = selectedSwatch?.name === sw.name;
                    return (
                      <button
                        key={sw.name}
                        onClick={() => setSelectedSwatch(sw)}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          background: sw.color,
                          border: `2px solid ${isSelected ? "#0B3D2E" : "rgba(0,0,0,0.15)"}`,
                          boxShadow: isSelected ? "0 0 0 2px rgba(11,61,46,0.25)" : "none",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                        title={sw.name}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes */}
            <div style={{ marginBottom: 24 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 11,
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  marginBottom: 8,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                <span>Select Collar / Chest Size:</span>
                <span style={{ color: "#0B3D2E" }}>Size {selectedSize}</span>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {(product.sizes || ["38", "39", "40", "42", "44"]).map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      style={{
                        padding: "10px 18px",
                        background: isSelected ? "#0B3D2E" : "#F9F7F4",
                        color: isSelected ? "#FFFFFF" : "#0A0A0A",
                        border: `1px solid ${isSelected ? "#0B3D2E" : "rgba(0,0,0,0.1)"}`,
                        fontSize: 12,
                        fontFamily: "'Jost', sans-serif",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.2s",
                      }}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tabs */}
            <div style={{ borderBottom: "1px solid rgba(0,0,0,0.08)", marginBottom: 16 }}>
              <div style={{ display: "flex", gap: 20 }}>
                {[
                  { id: "specs", label: "Artisanal Specs" },
                  { id: "sizeGuide", label: "Fit Guide" },
                  { id: "care", label: "Garment Care" },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    style={{
                      background: "none",
                      border: "none",
                      borderBottom: activeTab === t.id ? "2px solid #0B3D2E" : "2px solid transparent",
                      paddingBottom: 8,
                      fontSize: 11,
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: activeTab === t.id ? 600 : 400,
                      color: activeTab === t.id ? "#0B3D2E" : "#7A7A7A",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      transition: "all 0.2s",
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <div style={{ fontSize: 12, fontFamily: "'Jost', sans-serif", color: "#5A5A5A", minHeight: 70 }}>
              {activeTab === "specs" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 16px" }}>
                  <div>• Thread Count: <strong>{product.threadCount || "140s 2-Ply"}</strong></div>
                  <div>• Collar Style: <strong>{product.collar || "Cutaway Semi-Spread"}</strong></div>
                  <div>• Buttons: <strong>Australian Mother-of-Pearl</strong></div>
                  <div>• Seam: <strong>22 Stitches per Inch</strong></div>
                </div>
              )}
              {activeTab === "sizeGuide" && (
                <div>
                  <p style={{ margin: 0 }}>
                    Size 38 (38" chest, 15" collar) · Size 40 (40" chest, 15.5" collar) · Size 42 (42" chest, 16.5" collar) · Size 44 (44" chest, 17.5" collar).
                  </p>
                </div>
              )}
              {activeTab === "care" && (
                <div>
                  <p style={{ margin: 0 }}>
                    Delicate machine wash at 30°C or professional dry clean. Hang dry away from direct sunlight. Warm iron while slightly damp for crisp lustre.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button
              onClick={() => {
                addToCart(product, selectedSize, selectedSwatch);
                onClose();
              }}
              style={{
                flex: 1,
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
                transition: "all 0.3s ease",
                boxShadow: "0 4px 14px rgba(11, 61, 46, 0.25)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#1B5E4A")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#0B3D2E")}
            >
              Add to Bag • {product.priceFormatted || `₹${product.price.toLocaleString("en-IN")}`}
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              style={{
                width: 52,
                border: "1px solid rgba(11,61,46,0.2)",
                background: isSaved ? "#0B3D2E" : "#FFFFFF",
                color: isSaved ? "#FFFFFF" : "#0B3D2E",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
              }}
              title={isSaved ? "Saved to wishlist" : "Add to wishlist"}
            >
              <svg
                viewBox="0 0 16 16"
                width="18"
                height="18"
                fill={isSaved ? "#FFFFFF" : "none"}
                stroke={isSaved ? "#FFFFFF" : "#0B3D2E"}
                strokeWidth="1.3"
              >
                <path d="M8 13.5S2 10 2 5.5A3.5 3.5 0 018 3a3.5 3.5 0 016 2.5C14 10 8 13.5 8 13.5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProductModal = () => {
  const { activeModalProduct, setActiveModalProduct } = useShop();

  if (!activeModalProduct) return null;

  return (
    <ProductModalContent
      key={activeModalProduct.id}
      product={activeModalProduct}
      onClose={() => setActiveModalProduct(null)}
    />
  );
};

export default ProductModal;
