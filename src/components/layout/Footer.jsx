import { useShop } from "../../context/ShopContext";
import TagoLogo from "../ui/TagoLogo";

export const Footer = () => {
  const { addToast, navigateTo } = useShop();

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    if (link.isStudio) {
      navigateTo("studio");
    } else if (link.id) {
      navigateTo("home", link.id);
    } else {
      addToast(`Opening ${link.label}...`, "info");
    }
  };

  return (
    <footer
      style={{
        background: "#080808",
        padding: "90px 24px 40px",
        color: "rgba(255,255,255,0.6)",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 48,
            marginBottom: 72,
          }}
        >
          {/* Brand Col */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <TagoLogo size={36} theme="dark" showSubtext={true} />
            </div>
            <p
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 13,
                lineHeight: 1.8,
                fontWeight: 300,
                color: "rgba(255,255,255,0.45)",
                maxWidth: 280,
                marginBottom: 28,
              }}
            >
              Artisanal luxury shirts engineered with single-needle 22 SPI construction, floating interlinings, and Australian mother-of-pearl buttons.
            </p>

            {/* Social Icons */}
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { name: "Instagram", label: "Ig" },
                { name: "LinkedIn", label: "In" },
                { name: "Twitter / X", label: "X" },
              ].map((s) => (
                <button
                  key={s.label}
                  onClick={() => addToast(`Opening ${s.name}...`, "info")}
                  style={{
                    width: 36,
                    height: 36,
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 11,
                    color: "rgba(255,255,255,0.6)",
                    background: "transparent",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#A8C3B0";
                    e.currentTarget.style.color = "#A8C3B0";
                    e.currentTarget.style.background = "rgba(168,195,176,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                    e.currentTarget.style.color = "rgba(255,255,255,0.6)";
                    e.currentTarget.style.background = "transparent";
                  }}
                  aria-label={s.name}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Nav Columns */}
          {[
            {
              title: "Atelier Creations",
              links: [
                { label: "The Collection", id: "collection" },
                { label: "Best Sellers", id: "bestsellers" },
                { label: "Bespoke Design Studio", isStudio: true },
                { label: "Craftsmanship & 22 SPI", id: "craftsmanship" },
                { label: "Our Story", id: "story" },
              ],
            },
            {
              title: "Atelier",
              links: [
                { label: "Tanmay Chouhan's Vision", id: "story" },
                { label: "Fabric Origins", id: "craftsmanship" },
                { label: "Private Client Register", id: "vip" },
                { label: "Patron Testimonials", id: "testimonials" },
              ],
            },
            {
              title: "Client Care",
              links: [
                { label: "Fit & Collar Guide", id: "collection" },
                { label: "Complimentary Delivery", id: "vip" },
                { label: "Garment Maintenance", id: "craftsmanship" },
                { label: "Direct Concierge", id: "vip" },
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 10,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#A8C3B0",
                  marginBottom: 20,
                  fontWeight: 600,
                }}
              >
                {col.title}
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.isStudio ? "#studio" : `#${link.id || ""}`}
                      onClick={(e) => handleLinkClick(e, link)}
                      className="link-underline"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: 13,
                        color: "rgba(255,255,255,0.45)",
                        textDecoration: "none",
                        fontWeight: 300,
                        transition: "color 0.25s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 32,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 11,
              color: "rgba(255,255,255,0.3)",
              fontWeight: 300,
              margin: 0,
            }}
          >
            © 2026 TaGo Luxury Atelier. All rights reserved. Crafted with single-needle precision in Mumbai, India.
          </p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Charter", "Terms of Bespoke Service", "Cookie Protocol"].map((item) => (
              <a
                key={item}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  addToast(`Opening ${item}...`, "info");
                }}
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.3)",
                  textDecoration: "none",
                  fontWeight: 300,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#A8C3B0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
