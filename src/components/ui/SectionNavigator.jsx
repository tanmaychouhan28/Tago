import { useState, useEffect, useCallback } from "react";

const SECTIONS = [
  { id: "hero", label: "01 • Atelier Entrance" },
  { id: "collection", label: "02 • Collection" },
  { id: "bestsellers", label: "03 • Bestsellers" },
  { id: "studio", label: "04 • Bespoke Studio" },
  { id: "craftsmanship", label: "05 • Craftsmanship" },
  { id: "story", label: "06 • Brand Story" },
  { id: "testimonials", label: "07 • Patrons" },
  { id: "vip", label: "08 • VIP Circle" },
];

export const SectionNavigator = () => {
  const [activeId, setActiveId] = useState("hero");
  const [hoveredId, setHoveredId] = useState(null);

  // Smooth jump to specific section
  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  // Update active section cleanly via rAF-throttled scroll spy
  useEffect(() => {
    let animId;

    const checkActive = () => {
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      let currentActive = SECTIONS[0].id;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportHeight * 0.42 && rect.bottom >= 70) {
            currentActive = sec.id;
          }
        }
      }

      const vipEl = document.getElementById("vip");
      const isPastVIP = vipEl && vipEl.getBoundingClientRect().bottom <= viewportHeight * 0.4;
      const isNearBottom = window.innerHeight + window.scrollY >= documentHeight - 120;

      if (isNearBottom || isPastVIP) {
        currentActive = "vip";
      }

      setActiveId((prev) => (prev !== currentActive ? currentActive : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(checkActive);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    animId = requestAnimationFrame(checkActive);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Section Quick Navigator"
      className="section-side-nav"
      style={{
        position: "fixed",
        right: 20,
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 900,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        padding: "10px 6px",
        background: "rgba(6, 20, 15, 0.45)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderRadius: 30,
        border: "1px solid rgba(216, 186, 132, 0.15)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        transition: "opacity 0.3s ease",
      }}
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        const isHovered = hoveredId === sec.id;

        return (
          <div
            key={sec.id}
            style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={() => setHoveredId(sec.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Tooltip on hover */}
            {isHovered && (
              <div
                style={{
                  position: "absolute",
                  right: 28,
                  whiteSpace: "nowrap",
                  background: "rgba(6, 20, 15, 0.95)",
                  color: "#D8BA84",
                  border: "1px solid rgba(216, 186, 132, 0.3)",
                  borderRadius: 4,
                  padding: "4px 10px",
                  fontSize: 10,
                  fontFamily: "'Jost', sans-serif",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
                  pointerEvents: "none",
                  animation: "fadeIn 0.2s ease",
                }}
              >
                {sec.label}
              </div>
            )}

            <button
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Jump to ${sec.label}`}
              style={{
                width: isActive ? 10 : 6,
                height: isActive ? 10 : 6,
                borderRadius: "50%",
                background: isActive ? "#D8BA84" : isHovered ? "#FFFFFF" : "rgba(255, 255, 255, 0.35)",
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                boxShadow: isActive ? "0 0 10px #D8BA84" : "none",
                transform: isHovered ? "scale(1.4)" : "scale(1)",
              }}
            />
          </div>
        );
      })}

      <style>{`
        @media (max-width: 900px) {
          .section-side-nav {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default SectionNavigator;
