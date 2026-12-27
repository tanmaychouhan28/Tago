import { useId } from "react";

export const TagoEmblem = ({ size = 36, className = "" }) => {
  const reactId = useId();
  const id = `tago-shirt-emblem-${reactId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 100 112"
      width={size}
      height={size * 1.12}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <defs>
        {/* Rich Champagne Gold Gradient */}
        <linearGradient id={`${id}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7E7C4" />
          <stop offset="25%" stopColor="#DEBE84" />
          <stop offset="60%" stopColor="#C49B58" />
          <stop offset="100%" stopColor="#8C6628" />
        </linearGradient>

        {/* Specular Highlight */}
        <linearGradient id={`${id}-highlight`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9C7736" />
          <stop offset="50%" stopColor="#FFF7E6" />
          <stop offset="100%" stopColor="#B38D48" />
        </linearGradient>

        {/* Depth Shadow */}
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#000000" floodOpacity="0.25" />
        </filter>
      </defs>

      <g filter={`url(#${id}-shadow)`}>
        {/* Proud Shield / Crest Contour */}
        <path
          d="M50 4 
             C70 4, 86 10, 88 26 
             C88 54, 78 82, 50 104 
             C22 82, 12 54, 12 26 
             C14 10, 30 4, 50 4 Z"
          fill="none"
          stroke={`url(#${id}-gold)`}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />

        {/* Inner Sartorial Border Accent */}
        <path
          d="M50 11 
             C66 11, 79 16, 80 29 
             C80 50, 71 74, 50 94 
             C29 74, 20 50, 20 29 
             C21 16, 34 11, 50 11 Z"
          fill="none"
          stroke={`url(#${id}-highlight)`}
          strokeWidth="1"
          opacity="0.45"
        />

        {/* Royal Crest Apex Crown / Tailor's Chevron */}
        <path
          d="M50 15 L53 20 L50 19 L47 20 Z"
          fill={`url(#${id}-highlight)`}
        />

        {/* === SARTORIAL SHIRT COLLAR & REGAL 'T' MONOGRAM === */}
        
        {/* Left Collar Wing (Crisp Tailored Spread Lapel) */}
        <path
          d="M50 25 
             L25 38 
             L36 54 
             L45 42 
             Z"
          fill={`url(#${id}-gold)`}
          stroke={`url(#${id}-highlight)`}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Right Collar Wing (Crisp Tailored Spread Lapel) */}
        <path
          d="M50 25 
             L75 38 
             L64 54 
             L55 42 
             Z"
          fill={`url(#${id}-gold)`}
          stroke={`url(#${id}-highlight)`}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />

        {/* Center Collar Notch / Band */}
        <path
          d="M44 26 L50 23 L56 26 L53 32 L47 32 Z"
          fill={`url(#${id}-highlight)`}
        />

        {/* Central Shirt Placket & Stem of the 'T' */}
        <path
          d="M46 38 
             L54 38 
             L53 82 
             C53 85, 56 87, 60 88 
             L60 90 
             L40 90 
             L40 88 
             C44 87, 47 85, 47 82 
             Z"
          fill={`url(#${id}-gold)`}
          stroke={`url(#${id}-highlight)`}
          strokeWidth="0.6"
        />

        {/* Shirt Placket Center Stitch Crease */}
        <line
          x1="50"
          y1="40"
          x2="50"
          y2="82"
          stroke={`url(#${id}-highlight)`}
          strokeWidth="1"
          strokeDasharray="2 2"
          opacity="0.8"
        />

        {/* Mother-of-Pearl Button 1 (Top Button Collar Stance) */}
        <circle cx="50" cy="46" r="3.2" fill="#FFFFFF" stroke={`url(#${id}-gold)`} strokeWidth="1" />
        <circle cx="50" cy="46" r="1.2" fill="#8C6628" />

        {/* Mother-of-Pearl Button 2 (Mid Placket) */}
        <circle cx="50" cy="62" r="3.2" fill="#FFFFFF" stroke={`url(#${id}-gold)`} strokeWidth="1" />
        <circle cx="50" cy="62" r="1.2" fill="#8C6628" />

        {/* Mother-of-Pearl Button 3 (Lower Placket) */}
        <circle cx="50" cy="76" r="2.8" fill="#FFFFFF" stroke={`url(#${id}-gold)`} strokeWidth="1" />
        <circle cx="50" cy="76" r="1" fill="#8C6628" />
      </g>
    </svg>
  );
};

export default TagoEmblem;
