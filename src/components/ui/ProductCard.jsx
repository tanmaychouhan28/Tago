import { useState } from "react";
import ShirtSVG from "./ShirtSVG";
import { useShop } from "../../context/ShopContext";

export const ProductCard = ({ product, large = false }) => {
  const [hovered, setHovered] = useState(false);
  const [selectedSwatch, setSelectedSwatch] = useState(
    product.swatches ? product.swatches[0] : { name: "Default", color: product.color, accent: product.accent }
  );
  const [sizePickerOpen, setSizePickerOpen] = useState(false);

  const { addToCart, toggleWishlist, isInWishlist, setActiveModalProduct } = useShop();
  const isSaved = isInWishlist(product.id);

  const displayColor = selectedSwatch?.color || product.color;
  const displayAccent = selectedSwatch?.accent || product.accent;

  const handleQuickAdd = (e, size) => {
    e.stopPropagation();
    addToCart(product, size, selectedSwatch);
    setSizePickerOpen(false);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setSizePickerOpen(false);
      }}
      style={{
        position: "relative",
        background: "#FFFFFF",
        borderRadius: 2,
        padding: large ? 26 : 20,
        border: "1px solid rgba(11, 61, 46, 0.08)",
        transition: "transform 0.4s var(--ease-luxury), box-shadow 0.4s var(--ease-luxury)",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered
          ? "0 20px 48px rgba(11, 61, 46, 0.1)"
          : "0 4px 20px rgba(0,0,0,0.03)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Visual Canvas Area */}
      <div
        onClick={() => setActiveModalProduct(product)}
        style={{
          background: `linear-gradient(135deg, ${displayColor} 0%, ${displayAccent}80 100%)`,
          borderRadius: 2,
          padding: large ? "44px 28px 32px" : "36px 20px 24px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          height: large ? 440 : 340,
          border: "1px solid rgba(0,0,0,0.04)",
          cursor: "pointer",
        }}
      >
        {/* Tag Badge */}
        {product.tag && (
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              background: "#0B3D2E",
              color: "#FFFFFF",
              fontSize: 9,
              letterSpacing: "0.22em",
              padding: "4px 10px",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 600,
              textTransform: "uppercase",
              borderRadius: 2,
              zIndex: 3,
            }}
          >
            {product.tag}
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          style={{
            position: "absolute",
            top: 14,
            right: 14,
            width: 34,
            height: 34,
            border: `1px solid ${isSaved ? "#0B3D2E" : "rgba(11,61,46,0.15)"}`,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: isSaved ? "#0B3D2E" : "rgba(255,255,255,0.9)",
            color: isSaved ? "#FFFFFF" : "#0B3D2E",
            cursor: "pointer",
            transition: "all 0.25s ease",
            zIndex: 4,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
          title={isSaved ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Wishlist"
        >
          <svg
            viewBox="0 0 16 16"
            width="14"
            height="14"
            fill={isSaved ? "#FFFFFF" : "none"}
            stroke={isSaved ? "#FFFFFF" : "currentColor"}
            strokeWidth="1.4"
          >
            <path d="M8 13.5S2 10 2 5.5A3.5 3.5 0 018 3a3.5 3.5 0 016 2.5C14 10 8 13.5 8 13.5z" />
          </svg>
        </button>

        {/* Quick View Floating Eye Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setActiveModalProduct(product);
          }}
          style={{
            position: "absolute",
            bottom: 14,
            left: 14,
            background: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(11,61,46,0.12)",
            color: "#0B3D2E",
            padding: "6px 12px",
            fontSize: 10,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontFamily: "'Jost', sans-serif",
            fontWeight: 600,
            borderRadius: 2,
            cursor: "pointer",
            opacity: hovered ? 1 : 0,
            transform: hovered ? "none" : "translateY(8px)",
            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            zIndex: 3,
          }}
        >
          Quick Specs
        </button>

        {/* Dynamic Shirt SVG with gentle float */}
        <div
          style={{
            transition: "transform 0.4s var(--ease-luxury)",
            transform: hovered ? "scale(1.05) translateY(-4px)" : "none",
          }}
        >
          <ShirtSVG
            color={displayColor === "#FFFFFF" ? "#FAFAFA" : displayColor}
            accent={displayAccent}
            size={large ? 245 : 190}
          />
        </div>

        {/* Quick Add Overlay & Size Picker */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: "#0B3D2E",
            padding: "12px",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
            transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            zIndex: 5,
          }}
        >
          {!sizePickerOpen ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSizePickerOpen(true);
              }}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                color: "#FFFFFF",
                fontSize: 10,
                letterSpacing: "0.2em",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                textTransform: "uppercase",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span>+ Select Size & Add</span>
            </button>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: "#A8C3B0", fontSize: 10, fontFamily: "'Jost', sans-serif", fontWeight: 600, textTransform: "uppercase" }}>
                Size:
              </span>
              <div style={{ display: "flex", gap: 6 }}>
                {(product.sizes || ["38", "39", "40", "42", "44"]).map((sz) => (
                  <button
                    key={sz}
                    onClick={(e) => handleQuickAdd(e, sz)}
                    style={{
                      background: "#FFFFFF",
                      color: "#0B3D2E",
                      border: "none",
                      width: 26,
                      height: 26,
                      fontSize: 10,
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: 700,
                      cursor: "pointer",
                      borderRadius: 2,
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#A8C3B0";
                      e.currentTarget.style.color = "#07261C";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#FFFFFF";
                      e.currentTarget.style.color = "#0B3D2E";
                    }}
                    title={`Add size ${sz}`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info & Swatches Area */}
      <div style={{ paddingTop: large ? 24 : 18 }}>
        {/* Fabric & Thread Count Meta Strip */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: large ? 10 : 6 }}>
          <span
            style={{
              fontSize: 9,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontFamily: "'Jost', sans-serif",
              color: "#0B3D2E",
              fontWeight: 700,
              background: "rgba(11,61,46,0.06)",
              padding: "2px 8px",
              borderRadius: 2,
            }}
          >
            {product.threadCount || "140s Two-Ply"}
          </span>

          <span
            style={{
              fontSize: 9,
              fontFamily: "'Jost', sans-serif",
              color: "#8A8A8A",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Archive #{String(product.id).padStart(3, "0")}
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div>
            <h3
              onClick={() => setActiveModalProduct(product)}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: large ? 24 : 18,
                fontWeight: 600,
                color: "#0A0A0A",
                margin: "0 0 4px",
                letterSpacing: "-0.01em",
                cursor: "pointer",
              }}
            >
              {product.name}
            </h3>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 11,
                color: "#6A6A6A",
                letterSpacing: "0.06em",
                margin: 0,
              }}
            >
              {product.subtitle}
            </p>
          </div>

          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: large ? 26 : 20,
              fontWeight: 700,
              color: "#0B3D2E",
              whiteSpace: "nowrap",
            }}
          >
            {product.priceFormatted || `₹${product.price.toLocaleString("en-IN")}`}
          </span>
        </div>

        {/* Interactive Color Dots */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 14 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {(product.swatches || [
              { name: "Alabaster", color: "#FFFFFF", accent: "#E8E4DF" },
              { name: "Cream", color: "#F5EFE6", accent: "#D9CDBF" },
              { name: "Sage", color: "#E8EFE8", accent: "#C8D9C8" },
            ]).map((sw, i) => {
              const isSelected = selectedSwatch?.name === sw.name;
              return (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSwatch(sw);
                  }}
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: sw.color,
                    border: `1px solid ${isSelected ? "#0B3D2E" : "rgba(0,0,0,0.18)"}`,
                    boxShadow: isSelected ? "0 0 0 2px rgba(11,61,46,0.3)" : "none",
                    cursor: "pointer",
                    padding: 0,
                    transition: "transform 0.2s ease",
                    transform: isSelected ? "scale(1.15)" : "none",
                  }}
                  title={sw.name}
                  aria-label={`Select color ${sw.name}`}
                />
              );
            })}
          </div>

          <span
            style={{
              fontSize: 10,
              fontFamily: "'Jost', sans-serif",
              color: "#8A8A8A",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {selectedSwatch?.name}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
