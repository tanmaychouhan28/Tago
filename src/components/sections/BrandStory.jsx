import FadeIn from "../ui/FadeIn";
import ShirtSVG from "../ui/ShirtSVG";
import Counter from "../ui/Counter";
import TagoEmblem from "../ui/TagoEmblem";
import { brandMetrics } from "../../constants/data";

export const BrandStory = () => (
  <section
    id="story"
    style={{
      background: "linear-gradient(175deg, #07261C 0%, #0B3D2E 50%, #051A13 100%)",
      padding: "140px 24px",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* Subtle Decorative Background Silhouette */}
    <div
      style={{
        position: "absolute",
        right: "-4%",
        top: "50%",
        transform: "translateY(-50%)",
        opacity: 0.04,
        pointerEvents: "none",
      }}
    >
      <ShirtSVG color="#FFFFFF" accent="#A8C3B0" size={560} />
    </div>

    <div style={{ maxWidth: 1400, margin: "0 auto", position: "relative", zIndex: 2 }}>
      {/* Header Eyebrow & Title */}
      <FadeIn>
        <div style={{ textAlign: "center", maxWidth: 840, margin: "0 auto 80px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 20,
              background: "rgba(216, 186, 132, 0.08)",
              padding: "6px 20px",
              borderRadius: 2,
              border: "1px solid rgba(216, 186, 132, 0.25)",
            }}
          >
            <TagoEmblem size={18} />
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
              The Atelier Origin & Vision
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 4.2vw, 58px)",
              fontWeight: 700,
              color: "#FFFFFF",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              margin: "0 0 20px",
            }}
          >
            A Man&apos;s True Stature is Revealed<br />
            <em style={{ fontStyle: "italic", color: "#D8BA84" }}>In the Shirt He Wears.</em>
          </h2>

          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(20px, 2vw, 26px)",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.85)",
              lineHeight: 1.6,
              fontWeight: 300,
              margin: 0,
            }}
          >
            &ldquo;An ordinary observer who saw past the noise of modern fashion and realized a timeless truth: suits and timepieces can be borrowed, but the shirt touching a man&apos;s skin is the definitive proof of his standard.&rdquo;
          </p>
        </div>
      </FadeIn>

      {/* Narrative & Philosophy Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 48,
          alignItems: "stretch",
          marginBottom: 64,
        }}
      >
        {/* Left Column: The Founder's Genesis */}
        <FadeIn direction="right">
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(168,195,176,0.18)",
              padding: "48px 40px",
              borderRadius: 2,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#A8C3B0",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  display: "block",
                  marginBottom: 16,
                }}
              >
                Chapter I · The Realization
              </span>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginBottom: 20,
                  lineHeight: 1.3,
                }}
              >
                Born from an Uncompromising Eye for Distinction
              </h3>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  lineHeight: 1.85,
                  color: "rgba(255,255,255,0.72)",
                  fontWeight: 300,
                  marginBottom: 20,
                }}
              >
                TaGo was not conceived in boardroom marketing decks or inherited fashion dynasties. It began through the eyes of an ordinary man, <strong>Tanmay Chouhan</strong>, who watched how modern gentlemen carry themselves through corridors of power, ambition, and everyday life.
              </p>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  lineHeight: 1.85,
                  color: "rgba(255,255,255,0.72)",
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                He noticed something profound that mass brands completely ignored: while anyone can put on a branded jacket, a man&apos;s true richness—his discipline, self-worth, and dignity—is exposed the moment the jacket comes off. The integrity of the collar, the weight of the weave, and the silent lustre of the fabric speak louder than any boast.
              </p>
            </div>

            <div
              style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: "1px solid rgba(168,195,176,0.15)",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "rgba(216,186,132,0.15)",
                  border: "1px solid #D8BA84",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <TagoEmblem size={26} />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#FFFFFF", fontWeight: 700 }}>
                  Tanmay Chouhan
                </div>
                <div style={{ fontFamily: "'Jost', sans-serif", fontSize: 10, color: "#D8BA84", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Founder & Master Curator, TaGo
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Right Column: The Standard of Richness */}
        <FadeIn direction="left" delay={0.2}>
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(216,186,132,0.22)",
              padding: "48px 40px",
              borderRadius: 2,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#D8BA84",
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  display: "block",
                  marginBottom: 16,
                }}
              >
                Chapter II · The Creed
              </span>

              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  marginBottom: 20,
                  lineHeight: 1.3,
                }}
              >
                Quiet Opulence vs. Superficial Glamour
              </h3>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  lineHeight: 1.85,
                  color: "rgba(255,255,255,0.72)",
                  fontWeight: 300,
                  marginBottom: 20,
                }}
              >
                &ldquo;True richness is not about flashy logos. It is about how the fabric feels when you button your collar at 7 AM, how crisp you remain after a 12-hour flight, and how naturally you command respect without needing to say a word.&rdquo;
              </p>

              <p
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14,
                  lineHeight: 1.85,
                  color: "rgba(255,255,255,0.72)",
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                Tanmay spent months visiting heritage mills across Egypt, Switzerland, and Mumbai&apos;s artisanal tailors, refusing every synthetic shortcut. At TaGo, every garment is finished with 22 stitches per inch, carved Australian mother-of-pearl buttons, and zero compromise.
              </p>
            </div>

            {/* Live Metrics Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 20,
                marginTop: 32,
                borderTop: "1px solid rgba(216,186,132,0.2)",
                paddingTop: 24,
              }}
            >
              {brandMetrics.map((m) => (
                <div key={m.label}>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    <Counter target={m.val} prefix={m.prefix} suffix={m.suffix} />
                  </div>
                  <div
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 10,
                      color: "#D8BA84",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      marginTop: 4,
                    }}
                  >
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Quote Banner */}
      <FadeIn delay={0.3}>
        <div
          style={{
            background: "linear-gradient(90deg, rgba(216,186,132,0.1) 0%, rgba(216,186,132,0.03) 100%)",
            border: "1px solid rgba(216, 186, 132, 0.3)",
            padding: "32px 40px",
            borderRadius: 2,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 800 }}>
            <span style={{ color: "#D8BA84", fontSize: 11, fontFamily: "'Jost', sans-serif", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 600 }}>
              The TaGo Promise
            </span>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "#FFFFFF", fontStyle: "italic", margin: "6px 0 0", lineHeight: 1.5 }}>
              &ldquo;When a man wears TaGo, he doesn&apos;t just wear a shirt. He wears his ambition, his pride, and his quiet standard of excellence.&rdquo;
            </p>
          </div>

          <button
            onClick={() => {
              document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-magnetic"
            style={{
              background: "#D8BA84",
              color: "#07261C",
              border: "none",
              padding: "14px 32px",
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontFamily: "'Jost', sans-serif",
              fontWeight: 700,
              cursor: "pointer",
              borderRadius: 2,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#FFFFFF";
              e.currentTarget.style.color = "#0B3D2E";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#D8BA84";
              e.currentTarget.style.color = "#07261C";
            }}
          >
            Commission Your Shirt
          </button>
        </div>
      </FadeIn>
    </div>
  </section>
);

export default BrandStory;
