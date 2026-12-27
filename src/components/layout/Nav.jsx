import { useState, useEffect, useCallback } from "react";
import { useShop } from "../../context/ShopContext";
import TagoLogo from "../ui/TagoLogo";

// Master Section Definitions with tuned luxury color palettes
export const SECTIONS = [
  {
    id: "hero",
    label: "The Atelier",
    theme: "dark",
    navBg: "rgba(6, 18, 13, 0.88)",
    navBorder: "rgba(216, 186, 132, 0.18)",
    accent: "#D8BA84",
    accentHover: "#F0DFC0",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255, 255, 255, 0.82)",
    btnBg: "linear-gradient(135deg, #D8BA84 0%, #C49B58 100%)",
    btnText: "#0A1F16",
    glowColor: "rgba(216, 186, 132, 0.22)",
  },
  {
    id: "collection",
    label: "Collection",
    theme: "light",
    navBg: "rgba(255, 255, 255, 0.95)",
    navBorder: "rgba(11, 61, 46, 0.12)",
    accent: "#0B3D2E",
    accentHover: "#1B5E4A",
    textColor: "#151E19",
    mutedColor: "#4B5E55",
    btnBg: "#0B3D2E",
    btnText: "#FFFFFF",
    glowColor: "rgba(11, 61, 46, 0.15)",
  },
  {
    id: "bestsellers",
    label: "Bestsellers",
    theme: "dark",
    navBg: "rgba(5, 26, 19, 0.92)",
    navBorder: "rgba(82, 183, 136, 0.24)",
    accent: "#52B788",
    accentHover: "#A8E5C3",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255, 255, 255, 0.82)",
    btnBg: "linear-gradient(135deg, #1B5E4A 0%, #0B3D2E 100%)",
    btnText: "#FFFFFF",
    glowColor: "rgba(82, 183, 136, 0.25)",
  },
  {
    id: "studio",
    label: "Bespoke Studio",
    theme: "dark",
    navBg: "rgba(4, 20, 13, 0.95)",
    navBorder: "rgba(216, 186, 132, 0.3)",
    accent: "#E8D09E",
    accentHover: "#FFF1D6",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255, 255, 255, 0.85)",
    btnBg: "linear-gradient(135deg, #E8D09E 0%, #C49B58 100%)",
    btnText: "#04140D",
    glowColor: "rgba(216, 186, 132, 0.35)",
  },
  {
    id: "craftsmanship",
    label: "Craftsmanship",
    theme: "light",
    navBg: "rgba(249, 247, 244, 0.96)",
    navBorder: "rgba(11, 61, 46, 0.12)",
    accent: "#0B3D2E",
    accentHover: "#1B5E4A",
    textColor: "#151E19",
    mutedColor: "#4B5E55",
    btnBg: "#0B3D2E",
    btnText: "#FFFFFF",
    glowColor: "rgba(11, 61, 46, 0.15)",
  },
  {
    id: "story",
    label: "Our Story",
    theme: "dark",
    navBg: "rgba(7, 38, 28, 0.94)",
    navBorder: "rgba(216, 186, 132, 0.25)",
    accent: "#D8BA84",
    accentHover: "#F0DFC0",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255, 255, 255, 0.82)",
    btnBg: "linear-gradient(135deg, #D8BA84 0%, #B88E4B 100%)",
    btnText: "#07261C",
    glowColor: "rgba(216, 186, 132, 0.3)",
  },
  {
    id: "testimonials",
    label: "Patrons",
    theme: "light",
    navBg: "rgba(255, 255, 255, 0.96)",
    navBorder: "rgba(0, 0, 0, 0.08)",
    accent: "#0B3D2E",
    accentHover: "#1B5E4A",
    textColor: "#111111",
    mutedColor: "#4B5E55",
    btnBg: "#0B3D2E",
    btnText: "#FFFFFF",
    glowColor: "rgba(11, 61, 46, 0.15)",
  },
  {
    id: "vip",
    label: "VIP Salon",
    theme: "dark",
    navBg: "rgba(4, 18, 12, 0.96)",
    navBorder: "rgba(216, 186, 132, 0.3)",
    accent: "#D8BA84",
    accentHover: "#FFF1D6",
    textColor: "#FFFFFF",
    mutedColor: "rgba(255, 255, 255, 0.82)",
    btnBg: "linear-gradient(135deg, #D8BA84 0%, #C49B58 100%)",
    btnText: "#0A1F16",
    glowColor: "rgba(216, 186, 132, 0.3)",
  },
];

export const Nav = ({ scrollY = 0 }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [hoveredLink, setHoveredLink] = useState(null);

  const { totalCartCount, setCartOpen, wishlist, setActiveModalProduct, navigateTo } = useShop();

  const isScrolled = scrollY > 20;

  // Main Desktop Navigation Items
  const navLinks = [
    { label: "Collection", id: "collection", isStudio: false },
    { label: "Bestsellers", id: "bestsellers", isStudio: false },
    { label: "Bespoke Studio", id: "studio", isStudio: false },
    { label: "Craftsmanship", id: "craftsmanship", isStudio: false },
    { label: "Our Story", id: "story", isStudio: false },
  ];

  // Silky-Smooth Dynamic Scroll Spy
  const handleScroll = useCallback(() => {
    const viewportHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    let currentActive = SECTIONS[0];
    
    // Check all tracked sections
    for (let i = 0; i < SECTIONS.length; i++) {
      const section = SECTIONS[i];
      const el = document.getElementById(section.id);
      if (el) {
        const rect = el.getBoundingClientRect();
        // Section is active when its top is within the focal reading zone (40% viewport height)
        if (rect.top <= viewportHeight * 0.40 && rect.bottom >= 70) {
          currentActive = section;
        }
      }
    }

    // Smooth boundary check for page bottom
    if (window.innerHeight + window.scrollY >= documentHeight - 120) {
      currentActive = SECTIONS[SECTIONS.length - 1];
    }

    setActiveSection((prev) => (prev.id !== currentActive.id ? currentActive : prev));
  }, []);

  useEffect(() => {
    let animId;
    const onScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    animId = requestAnimationFrame(handleScroll);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [handleScroll]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (link.isStudio) {
      navigateTo("studio");
    } else {
      navigateTo("home", link.id);
    }
  };

  const isDark = activeSection.theme === "dark";

  return (
    <>
      <nav
        id="tago-main-navbar"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backgroundColor: isScrolled
            ? activeSection.navBg
            : "transparent",
          backdropFilter: isScrolled ? "blur(24px) saturate(180%)" : "none",
          WebkitBackdropFilter: isScrolled ? "blur(24px) saturate(180%)" : "none",
          borderBottom: isScrolled
            ? `1px solid ${activeSection.navBorder}`
            : "1px solid rgba(255, 255, 255, 0.06)",
          boxShadow: isScrolled
            ? isDark
              ? "0 10px 30px -10px rgba(0,0,0,0.45), 0 0 20px -5px " + activeSection.glowColor
              : "0 10px 30px -10px rgba(0,0,0,0.05), 0 0 15px -3px " + activeSection.glowColor
            : "none",
          transition:
            "background-color 0.65s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.65s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.65s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.5s ease, height 0.35s ease",
          padding: "0 28px",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: isScrolled ? 70 : 84,
            transition: "height 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Logo with Smooth Theme Morphing */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("home");
            }}
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              transition: "transform 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            title="TaGo Atelier · Scroll to Top"
          >
            <TagoLogo
              size={isScrolled ? 34 : 38}
              theme={isScrolled ? (isDark ? "dark" : "light") : "dark"}
              showSubtext={true}
            />
          </a>

          {/* Desktop Navigation Links with Smooth Color Transitions */}
          <div
            style={{
              display: "none",
              gap: 32,
              alignItems: "center",
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => {
              const isActive = activeSection.id === link.id;
              const isHovered = hoveredLink === link.id;

              return (
                <a
                  key={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onMouseLeave={() => setHoveredLink(null)}
                  style={{
                    position: "relative",
                    textDecoration: "none",
                    fontSize: 11,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    fontFamily: "'Jost', sans-serif",
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? activeSection.accent
                      : isHovered
                      ? isDark
                        ? "#FFFFFF"
                        : "#0B3D2E"
                      : isDark
                      ? isScrolled
                        ? "rgba(255,255,255,0.85)"
                        : "rgba(255,255,255,0.85)"
                      : "#2B3831",
                    transition: "color 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s ease",
                    padding: "6px 0",
                    display: "inline-block",
                  }}
                >
                  <span>{link.label}</span>

                  {/* Silky-smooth Active Underline */}
                  <span
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: 1.5,
                      backgroundColor: activeSection.accent,
                      borderRadius: 1,
                      transform: isActive ? "scaleX(1)" : isHovered ? "scaleX(0.5)" : "scaleX(0)",
                      transformOrigin: "center",
                      opacity: isActive ? 1 : isHovered ? 0.6 : 0,
                      transition:
                        "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease, background-color 0.65s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.65s ease",
                      boxShadow: isActive ? `0 0 8px ${activeSection.accent}` : "none",
                    }}
                  />
                </a>
              );
            })}

            {/* Customizer / Studio Commission CTA Button */}
            <button
              onClick={() => {
                navigateTo("home", "studio");
              }}
              style={{
                marginLeft: 10,
                fontSize: 11,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                background: activeSection.btnBg,
                color: activeSection.btnText,
                border: "none",
                padding: "9px 22px",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 2,
                boxShadow: `0 4px 14px -3px ${activeSection.glowColor}`,
                transition:
                  "background 0.6s cubic-bezier(0.16, 1, 0.3, 1), color 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease, transform 0.25s ease, filter 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-1px) scale(1.02)";
                e.currentTarget.style.filter = "brightness(1.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.filter = "none";
              }}
            >
              Shop Now
            </button>
          </div>

          {/* Right Action Icons (Wishlist, Cart & Mobile Menu Toggle) */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Wishlist Quick Indicator */}
            {wishlist.length > 0 && (
              <button
                onClick={() => {
                  setActiveModalProduct(wishlist[0]);
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  cursor: "pointer",
                  color: activeSection.accent,
                  padding: "6px",
                  transition: "transform 0.25s ease, color 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                title={`${wishlist.length} item(s) in wishlist - click to view`}
              >
                <svg
                  viewBox="0 0 16 16"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M8 13.5S2 10 2 5.5A3.5 3.5 0 018 3a3.5 3.5 0 016 2.5C14 10 8 13.5 8 13.5z" />
                </svg>
                <span style={{ fontSize: 11, fontWeight: 700, fontFamily: "'Jost', sans-serif" }}>
                  {wishlist.length}
                </span>
              </button>
            )}

            {/* Cart Button with Count Badge */}
            <button
              onClick={() => setCartOpen(true)}
              style={{
                position: "relative",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: isScrolled ? (isDark ? "#FFFFFF" : "#111111") : "#FFFFFF",
                transition: "transform 0.2s ease, color 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              aria-label="Open Shopping Bag"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                style={{ transition: "stroke 0.6s ease" }}
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>

              {totalCartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: 2,
                    right: 2,
                    backgroundColor: activeSection.accent,
                    color: isDark ? "#04140D" : "#FFFFFF",
                    fontSize: 10,
                    fontWeight: 700,
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: isDark ? "2px solid #06150E" : "2px solid #FFFFFF",
                    fontFamily: "'Jost', sans-serif",
                    animation: "heartBeat 0.4s ease",
                    transition:
                      "background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), color 0.6s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.6s ease",
                  }}
                >
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-toggle"
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                flexDirection: "column",
                gap: 5,
                zIndex: 1001,
              }}
              aria-label="Toggle navigation menu"
            >
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: mobileMenuOpen
                    ? "#0A0A0A"
                    : isScrolled
                    ? isDark
                      ? "#FFFFFF"
                      : "#111111"
                    : "#FFFFFF",
                  transition:
                    "background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s ease",
                  transform: mobileMenuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: mobileMenuOpen
                    ? "#0A0A0A"
                    : isScrolled
                    ? isDark
                      ? "#FFFFFF"
                      : "#111111"
                    : "#FFFFFF",
                  transition:
                    "background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease",
                  opacity: mobileMenuOpen ? 0 : 1,
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: mobileMenuOpen
                    ? "#0A0A0A"
                    : isScrolled
                    ? isDark
                      ? "#FFFFFF"
                      : "#111111"
                    : "#FFFFFF",
                  transition:
                    "background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s ease",
                  transform: mobileMenuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999,
            backgroundColor: isDark ? "#06150E" : "#FFFFFF",
            padding: "100px 36px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            animation: "fadeIn 0.3s ease",
            color: isDark ? "#FFFFFF" : "#151E19",
            transition:
              "background-color 0.6s cubic-bezier(0.16, 1, 0.3, 1), color 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {navLinks.map((link, idx) => {
              const isSelected = activeSection.id === link.id;
              return (
                <a
                  key={link.label}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link)}
                  style={{
                    fontSize: 24,
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected
                      ? activeSection.accent
                      : isDark
                      ? "#FFFFFF"
                      : "#0A0A0A",
                    textDecoration: "none",
                    borderBottom: isDark
                      ? "1px solid rgba(255,255,255,0.08)"
                      : "1px solid rgba(0,0,0,0.06)",
                    paddingBottom: 12,
                    animation: `fadeUp 0.4s ease ${idx * 0.08}s both`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    transition: "color 0.5s ease",
                  }}
                >
                  <span>{link.label}</span>
                  {isSelected && (
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: activeSection.accent,
                        boxShadow: `0 0 10px ${activeSection.accent}`,
                        transition: "background-color 0.6s ease",
                      }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                navigateTo("home", "collection");
              }}
              style={{
                width: "100%",
                background: activeSection.btnBg,
                color: activeSection.btnText,
                border: "none",
                padding: "16px",
                fontSize: 12,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                fontFamily: "'Jost', sans-serif",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 2,
                marginBottom: 16,
                boxShadow: `0 6px 20px -4px ${activeSection.glowColor}`,
                transition: "all 0.5s ease",
              }}
            >
              Shop The Full Collection
            </button>
            <p
              style={{
                fontSize: 11,
                color: isDark ? "rgba(255,255,255,0.5)" : "#8A8A8A",
                textAlign: "center",
                margin: 0,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              TaGo Bespoke Atelier · Mumbai
            </p>
          </div>
        </div>
      )}

      {/* Responsive Styles */}
      <style>{`
        @media (min-width: 860px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Nav;
