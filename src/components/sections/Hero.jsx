import { useState, useEffect } from "react";
import ShirtSVG from "../ui/ShirtSVG";
import Counter from "../ui/Counter";
import { stats } from "../../constants/data";

export const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "linear-gradient(165deg, #07261C 0%, #0B3D2E 50%, #061F17 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "130px 24px 60px",
        overflow: "hidden",
      }}
    >
      {/* Texture overlay with subtle ambient light */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 25% 45%, rgba(27,94,74,0.7) 0%, transparent 60%), radial-gradient(circle at 85% 25%, rgba(168,195,176,0.15) 0%, transparent 45%), radial-gradient(circle at 75% 85%, rgba(197,168,128,0.08) 0%, transparent 50%)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Grain texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.035,
          zIndex: 2,
          pointerEvents: "none",
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative vertical lines */}
      <div
        style={{
          position: "absolute",
          left: "4%",
          top: "10%",
          width: 1,
          height: "80%",
          background: "linear-gradient(to bottom, transparent, rgba(168,195,176,0.25), transparent)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: "4%",
          top: "10%",
          width: 1,
          height: "80%",
          background: "linear-gradient(to bottom, transparent, rgba(168,195,176,0.25), transparent)",
          zIndex: 3,
          pointerEvents: "none",
        }}
      />

      {/* Large luxury shirt silhouette floating on right */}
      <div
        className="hero-shirt-container"
        style={{
          position: "absolute",
          right: "5%",
          top: "46%",
          transform: "translateY(-50%)",
          opacity: loaded ? 0.28 : 0,
          transition: "opacity 1.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
          zIndex: 3,
          pointerEvents: "none",
          animation: loaded ? "floatSlow 12s ease-in-out infinite" : "none",
        }}
      >
        <ShirtSVG color="#FFFFFF" accent="#A8C3B0" size={440} />
      </div>

      {/* Secondary layered shirt silhouette for depth */}
      <div
        className="hero-shirt-bg"
        style={{
          position: "absolute",
          right: "18%",
          top: "42%",
          transform: "translateY(-50%) scale(0.65)",
          opacity: loaded ? 0.12 : 0,
          transition: "opacity 2s ease 0.6s",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <ShirtSVG color="#A8C3B0" accent="#FFFFFF" size={400} />
      </div>

      {/* Main Content Area */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 1400,
          margin: "0 auto",
          width: "100%",
          padding: "0 24px",
          flex: 1,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div style={{ maxWidth: 700 }}>
          {/* Eyebrow badge */}
          <div
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(16px)",
              transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 32,
              background: "rgba(168,195,176,0.08)",
              padding: "6px 16px",
              borderRadius: 2,
              border: "1px solid rgba(168,195,176,0.2)",
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#A8C3B0",
                boxShadow: "0 0 8px #A8C3B0",
              }}
            />
            <span
              style={{
                fontSize: 10,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#A8C3B0",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 500,
              }}
            >
              Artisanal Luxury Men's Shirts · Est. 2026
            </span>
          </div>

          {/* Main Heading */}
          <h1
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(24px)",
              transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.3s",
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(38px, 5.8vw, 76px)",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.1,
              letterSpacing: "-0.015em",
              marginBottom: 24,
            }}
          >
            Crafted for Men<br />
            <em style={{ fontStyle: "italic", color: "#A8C3B0", fontWeight: 400 }}>Who Command</em><br />
            Respect.
          </h1>

          {/* Subheading */}
          <p
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(20px)",
              transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.5s",
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(18px, 1.8vw, 23px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.72)",
              lineHeight: 1.7,
              marginBottom: 44,
              maxWidth: 520,
            }}
          >
            Individually crafted shirts woven from rare long-staple cottons with single-needle precision and mother-of-pearl buttons.
          </p>

          {/* CTAs */}
          <div
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "none" : "translateY(20px)",
              transition: "all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.7s",
              display: "flex",
              flexWrap: "wrap",
              gap: 20,
              alignItems: "center",
            }}
          >
            <button
              onClick={() => handleScrollTo("collection")}
              className="btn-magnetic"
              style={{
                background: "#FFFFFF",
                color: "#0B3D2E",
                border: "none",
                padding: "16px 40px",
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                borderRadius: 2,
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
              Shop Collection
            </button>

            <button
              onClick={() => handleScrollTo("story")}
              className="btn-magnetic"
              style={{
                background: "transparent",
                border: "1px solid rgba(168,195,176,0.4)",
                padding: "15px 32px",
                fontSize: 11,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#FFFFFF",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 400,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 12,
                borderRadius: 2,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#A8C3B0";
                e.currentTarget.style.background = "rgba(168,195,176,0.1)";
                e.currentTarget.style.color = "#A8C3B0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(168,195,176,0.4)";
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#FFFFFF";
              }}
            >
              Our Atelier Story
              <svg viewBox="0 0 20 10" width="22" height="10" fill="none">
                <line x1="0" y1="5" x2="16" y2="5" stroke="currentColor" strokeWidth="1.2" />
                <path d="M12 1 L16 5 L12 9" stroke="currentColor" strokeWidth="1.2" fill="none" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Non-Overlapping Stats Dock */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: 1400,
          margin: "48px auto 0",
          width: "100%",
          padding: "0 24px",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "none" : "translateY(24px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.9s",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(168,195,176,0.18)",
            borderRadius: 2,
            boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              style={{
                padding: "24px 28px",
                borderRight: i < stats.length - 1 ? "1px solid rgba(168,195,176,0.12)" : "none",
                textAlign: "center",
                transition: "background 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(168,195,176,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginBottom: 4,
                }}
              >
                <Counter
                  target={s.val}
                  prefix={s.prefix}
                  suffix={s.suffix}
                  decimals={s.val === 4.9 ? 1 : 0}
                />
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#A8C3B0",
                  fontWeight: 600,
                  marginBottom: 2,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: 300,
                }}
              >
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <div
        onClick={() => handleScrollTo("collection")}
        style={{
          position: "relative",
          zIndex: 10,
          margin: "24px auto 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          cursor: "pointer",
          opacity: loaded ? 0.7 : 0,
          transition: "opacity 1s ease 1.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = 0.7)}
      >
        <span
          style={{
            fontSize: 9,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#A8C3B0",
            fontFamily: "'Jost', sans-serif",
            fontWeight: 500,
          }}
        >
          Explore
        </span>
        <div
          style={{
            width: 1,
            height: 24,
            background: "linear-gradient(to bottom, #A8C3B0, transparent)",
            animation: "scrollPulse 2s ease infinite",
          }}
        />
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-shirt-container {
            right: -10% !important;
            opacity: 0.15 !important;
            transform: translateY(-50%) scale(0.7) !important;
          }
          .hero-shirt-bg {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
