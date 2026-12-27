import { useState } from "react";
import FadeIn from "../ui/FadeIn";
import ProductCard from "../ui/ProductCard";
import { products, categories } from "../../constants/data";

export const Collection = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="collection"
      style={{
        background: "#F9F7F4",
        padding: "100px 24px 80px",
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
              gap: 24,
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
                <div style={{ width: 28, height: 1, background: "#0B3D2E" }} />
                <span
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.26em",
                    textTransform: "uppercase",
                    color: "#0B3D2E",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  The Atelier Catalog
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(32px, 3.8vw, 48px)",
                  fontWeight: 700,
                  color: "#0A0A0A",
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                The Collection
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              style={{
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                background: "rgba(11, 61, 46, 0.04)",
                padding: "6px",
                borderRadius: 2,
                border: "1px solid rgba(11, 61, 46, 0.08)",
              }}
            >
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      background: isActive ? "#0B3D2E" : "transparent",
                      color: isActive ? "#FFFFFF" : "#0A0A0A",
                      border: "none",
                      padding: "8px 16px",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      fontFamily: "'Jost', sans-serif",
                      fontWeight: isActive ? 600 : 400,
                      cursor: "pointer",
                      borderRadius: 2,
                      transition: "all 0.25s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.background = "rgba(11,61,46,0.08)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Product Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 480px), 1fr))",
            gap: 40,
          }}
        >
          {filteredProducts.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.08} direction="up">
              <ProductCard product={product} large />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;


