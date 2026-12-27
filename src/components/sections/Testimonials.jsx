import FadeIn from "../ui/FadeIn";
import { testimonials } from "../../constants/data";

export const Testimonials = () => (
  <section id="testimonials" style={{ background: "#FFFFFF", padding: "120px 24px" }}>
    <div style={{ maxWidth: 1400, margin: "0 auto" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              marginBottom: 16,
            }}
          >
            <div style={{ width: 32, height: 1, background: "#0B3D2E" }} />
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
              Patron Testimonials
            </span>
            <div style={{ width: 32, height: 1, background: "#0B3D2E" }} />
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(32px, 3.5vw, 50px)",
              fontWeight: 700,
              color: "#0A0A0A",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Worn by Men Who<br />
            <em style={{ fontStyle: "italic", color: "#1B5E4A" }}>Set the Benchmark</em>
          </h2>
        </div>
      </FadeIn>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: 36,
        }}
      >
        {testimonials.map((t, i) => (
          <FadeIn key={t.id || i} delay={i * 0.12}>
            <div
              style={{
                padding: "52px 42px",
                background: "#F9F7F4",
                borderTop: "3px solid #0B3D2E",
                borderRadius: 2,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 36px rgba(11,61,46,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div>
                {/* 5 Stars */}
                <div style={{ display: "flex", gap: 4, color: "#C5A880", marginBottom: 20 }}>
                  {"★★★★★".split("").map((star, idx) => (
                    <span key={idx} style={{ fontSize: 16 }}>{star}</span>
                  ))}
                </div>

                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 19,
                    lineHeight: 1.75,
                    color: "#2A2A2A",
                    fontStyle: "italic",
                    marginBottom: 28,
                    fontWeight: 400,
                  }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div style={{ borderTop: "1px solid rgba(11,61,46,0.08)", paddingTop: 20 }}>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#0A0A0A",
                    marginBottom: 2,
                  }}
                >
                  {t.name}
                </div>
                <div
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 11,
                    color: "#7A7A7A",
                    letterSpacing: "0.04em",
                    marginBottom: 6,
                  }}
                >
                  {t.title} · {t.city}
                </div>
                {t.shirtBought && (
                  <div
                    style={{
                      fontSize: 10,
                      fontFamily: "'Jost', sans-serif",
                      color: "#0B3D2E",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    ✦ Verified Patron ({t.shirtBought})
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
