export const ShirtSVG = ({ color = "#FFFFFF", accent = "#E8E4DF", size = 280 }) => {
  const colorKey = String(color).replace("#", "");

  return (
    <svg
      viewBox="0 0 280 320"
      width={size}
      height={size * 1.14}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={`fabric-${colorKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="1" />
        </linearGradient>
        <filter id="fabric-shadow">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Shirt body */}
      <path
        d="M70 45 L20 90 L50 110 L50 290 L230 290 L230 110 L260 90 L210 45"
        fill={`url(#fabric-${colorKey})`}
        filter="url(#fabric-shadow)"
        stroke={accent}
        strokeWidth="1"
      />

      {/* Collar left */}
      <path d="M140 30 L70 45 L110 75 Z" fill={color} stroke={accent} strokeWidth="1.5" />

      {/* Collar right */}
      <path d="M140 30 L210 45 L170 75 Z" fill={color} stroke={accent} strokeWidth="1.5" />

      {/* Collar center */}
      <path d="M110 75 L140 55 L170 75 L140 95 Z" fill={accent} stroke={accent} strokeWidth="1" />

      {/* Sleeve left */}
      <path
        d="M70 45 L20 90 L50 110 L85 75 Z"
        fill={`url(#fabric-${colorKey})`}
        stroke={accent}
        strokeWidth="1"
      />

      {/* Sleeve right */}
      <path
        d="M210 45 L260 90 L230 110 L195 75 Z"
        fill={`url(#fabric-${colorKey})`}
        stroke={accent}
        strokeWidth="1"
      />

      {/* Button placket */}
      <line x1="140" y1="90" x2="140" y2="285" stroke={accent} strokeWidth="1.5" />

      {/* Buttons */}
      {[120, 150, 180, 210, 240].map((y, i) => (
        <circle key={i} cx="140" cy={y} r="4" fill={accent} stroke={color} strokeWidth="1" />
      ))}

      {/* Chest pocket */}
      <rect x="85" y="130" width="40" height="32" rx="2" fill="none" stroke={accent} strokeWidth="1.2" />

      {/* Subtle fold lines */}
      <path d="M80 180 Q100 195 90 220" stroke={accent} strokeWidth="0.8" strokeDasharray="4 3" opacity="0.5" />
      <path d="M200 170 Q185 190 195 215" stroke={accent} strokeWidth="0.8" strokeDasharray="4 3" opacity="0.5" />
    </svg>
  );
};

export default ShirtSVG;
