import TagoEmblem from "./TagoEmblem";

export const TagoLogo = ({
  layout = "horizontal", // 'horizontal' | 'stacked' | 'emblem-only'
  theme = "dark", // 'dark' (on dark bg) | 'light' (on white bg) | 'gold'
  size = 36,
  showSubtext = true,
  className = "",
}) => {
  const isDark = theme === "dark";
  const primaryTextColor = theme === "gold" ? "#D8BA84" : isDark ? "#FFFFFF" : "#0B3D2E";
  const subtextColor = theme === "gold" ? "#C49B58" : isDark ? "#A8C3B0" : "#5A7264";

  if (layout === "emblem-only") {
    return <TagoEmblem size={size} className={className} />;
  }

  if (layout === "stacked") {
    return (
      <div
        className={className}
        style={{
          display: "inline-flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          textDecoration: "none",
        }}
      >
        <TagoEmblem size={size * 1.5} />
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: size * 0.7,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: primaryTextColor,
            textTransform: "uppercase",
            marginTop: 8,
            lineHeight: 1,
          }}
        >
          TAGO
        </span>
        {showSubtext && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              marginTop: 4,
            }}
          >
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: Math.max(9, size * 0.22),
                letterSpacing: "0.28em",
                color: subtextColor,
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              EST. 2026
            </span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: Math.max(8, size * 0.19),
                letterSpacing: "0.24em",
                color: subtextColor,
                textTransform: "uppercase",
                fontWeight: 400,
                opacity: 0.85,
              }}
            >
              MUMBAI | INDIA
            </span>
          </div>
        )}
      </div>
    );
  }

  // Horizontal layout (default for Navigation and Headers)
  return (
    <div
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        textDecoration: "none",
      }}
    >
      <TagoEmblem size={size} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <span
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: size * 0.62,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: primaryTextColor,
            textTransform: "uppercase",
            lineHeight: 1,
            transition: "color 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          TAGO
        </span>
        {showSubtext && (
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: Math.max(8, size * 0.21),
                letterSpacing: "0.2em",
                color: subtextColor,
                textTransform: "uppercase",
                fontWeight: 500,
                lineHeight: 1,
                transition: "color 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              EST. 2026
            </span>
            <span style={{ fontSize: 7, color: subtextColor, opacity: 0.6, transition: "color 0.6s ease" }}>•</span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: Math.max(7.5, size * 0.19),
                letterSpacing: "0.16em",
                color: subtextColor,
                textTransform: "uppercase",
                fontWeight: 400,
                opacity: 0.85,
                lineHeight: 1,
                transition: "color 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              MUMBAI
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TagoLogo;
