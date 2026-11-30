import React from "react";
import type { ProcessStep } from "../../data/homepage";

export function EyebrowBlossom({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <g fill="#f4b63f" stroke="#d97f17" strokeWidth="0.9">
        <circle cx="12" cy="5.8" r="3.4" />
        <circle cx="17.8" cy="10" r="3.4" />
        <circle cx="15.6" cy="16.8" r="3.4" />
        <circle cx="8.4" cy="16.8" r="3.4" />
        <circle cx="6.2" cy="10" r="3.4" />
      </g>
      <circle cx="12" cy="12" r="2.7" fill="#d97114" />
    </svg>
  );
}

export function HoneycombCluster({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 170" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nh-hc" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde08d" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#f5a730" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {[
        { x: 64, y: 12 },
        { x: 120, y: 12 },
        { x: 36, y: 60 },
        { x: 92, y: 60 },
        { x: 148, y: 60 },
        { x: 64, y: 108 },
      ].map((pos, idx) => (
        <polygon
          key={idx}
          points="26,0 52,15 52,45 26,60 0,45 0,15"
          transform={`translate(${pos.x}, ${pos.y})`}
          fill="url(#nh-hc)"
          stroke="#efaa35"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}

export function BeehiveLineArt({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 340 130" fill="none" aria-hidden="true">
      <path d="M8 118 C80 108, 175 102, 332 118" stroke="#c87a2b" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M40 113 C120 103, 210 107, 290 114" stroke="#c87a2b" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
      {/* Left small skep */}
      <g stroke="#c87a2b" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="34" y="88" width="26" height="22" rx="2" />
        <path d="M31 88 L47 80 L63 88" />
        <line x1="39" y1="95" x2="55" y2="95" />
        <line x1="39" y1="101" x2="55" y2="101" />
        <rect x="44" y="104" width="6" height="6" />
      </g>
      {/* Center Langstroth hive */}
      <g stroke="#b8661d" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="176" y="42" width="54" height="64" rx="2" />
        <path d="M170 42 L203 31 L236 42 Z" />
        <line x1="176" y1="58" x2="230" y2="58" />
        <line x1="176" y1="74" x2="230" y2="74" />
        <line x1="176" y1="90" x2="230" y2="90" />
        <rect x="195" y="99" width="16" height="7" rx="1" />
      </g>
      {/* Right smaller hive */}
      <g stroke="#c87a2b" strokeOpacity="0.58" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="248" y="66" width="38" height="42" rx="2" />
        <path d="M244 66 L267 58 L290 66 Z" />
        <line x1="248" y1="80" x2="286" y2="80" />
        <line x1="248" y1="94" x2="286" y2="94" />
      </g>
      {/* Meadow grass tufts */}
      <path d="M98 111 L95 103 M101 111 L101 101 M104 111 L108 104" stroke="#c87a2b" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M142 108 L139 101 M145 108 L146 99 M148 108 L152 102" stroke="#c87a2b" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function BotanicalCorner({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={`nh-corner nh-corner--${side}`}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <path d="M12 18 C48 34, 72 68, 86 112" stroke="#6d8f3b" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M26 26 C18 48, 30 68, 52 72 C56 50, 44 30, 26 26 Z" fill="#8eb448" opacity="0.88" />
      <path d="M52 54 C76 42, 98 54, 102 74 C78 82, 58 72, 52 54 Z" fill="#6f9739" opacity="0.82" />
      <path d="M62 84 C44 102, 54 126, 76 130 C82 108, 76 92, 62 84 Z" fill="#9bc052" opacity="0.78" />
      <g transform="translate(88, 34)">
        <circle cx="0" cy="-10" r="7.5" fill="#fff7e6" stroke="#efc27a" strokeWidth="1" />
        <circle cx="9.5" cy="-3" r="7.5" fill="#fff7e6" stroke="#efc27a" strokeWidth="1" />
        <circle cx="6" cy="8" r="7.5" fill="#fff7e6" stroke="#efc27a" strokeWidth="1" />
        <circle cx="-6" cy="8" r="7.5" fill="#fff7e6" stroke="#efc27a" strokeWidth="1" />
        <circle cx="-9.5" cy="-3" r="7.5" fill="#fff7e6" stroke="#efc27a" strokeWidth="1" />
        <circle cx="0" cy="0" r="5" fill="#f39c25" />
      </g>
      <g transform="translate(124, 92) scale(0.8)">
        <circle cx="0" cy="-10" r="7.5" fill="#fde3ea" stroke="#f0a8ba" strokeWidth="1" />
        <circle cx="9.5" cy="-3" r="7.5" fill="#fde3ea" stroke="#f0a8ba" strokeWidth="1" />
        <circle cx="6" cy="8" r="7.5" fill="#fde3ea" stroke="#f0a8ba" strokeWidth="1" />
        <circle cx="-6" cy="8" r="7.5" fill="#fde3ea" stroke="#f0a8ba" strokeWidth="1" />
        <circle cx="-9.5" cy="-3" r="7.5" fill="#fde3ea" stroke="#f0a8ba" strokeWidth="1" />
        <circle cx="0" cy="0" r="5" fill="#f2b22c" />
      </g>
    </svg>
  );
}

export function ProcessHexIcon({ icon }: { icon: ProcessStep["icon"] }) {
  return (
    <div className="nh-hex-badge" aria-hidden="true">
      <svg className="nh-hex-frame" viewBox="0 0 116 128" fill="none">
        <defs>
          <linearGradient id="nh-hex-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffdf6" />
            <stop offset="55%" stopColor="#fdeec9" />
            <stop offset="100%" stopColor="#fbd98d" />
          </linearGradient>
        </defs>
        <polygon
          points="58,4 110,34 110,94 58,124 6,94 6,34"
          fill="url(#nh-hex-bg)"
          stroke="#ffffff"
          strokeWidth="4"
        />
      </svg>
      <svg className="nh-hex-glyph" viewBox="0 0 64 64" fill="none">
        {icon === "hive" && (
          <g>
            <ellipse cx="32" cy="48" rx="18" ry="5" fill="#e9a03b" />
            <ellipse cx="32" cy="40" rx="16" ry="5" fill="#f3b64f" stroke="#b96418" strokeWidth="1.4" />
            <ellipse cx="32" cy="32" rx="15" ry="5" fill="#f7c865" stroke="#b96418" strokeWidth="1.4" />
            <ellipse cx="32" cy="24" rx="13" ry="4.5" fill="#fbd77e" stroke="#b96418" strokeWidth="1.4" />
            <path d="M22 20 C22 13, 42 13, 42 20 Z" fill="#f4b349" stroke="#b96418" strokeWidth="1.4" />
            <path d="M28 48 V41 C28 38.5, 36 38.5, 36 41 V48 Z" fill="#703512" />
            <circle cx="47" cy="21" r="2.6" fill="#3c2214" />
            <ellipse cx="45.5" cy="18.5" rx="2.5" ry="1.4" fill="#ffffff" opacity="0.85" />
          </g>
        )}
        {icon === "blossom" && (
          <g>
            <path d="M16 46 C22 39, 30 34, 34 32" stroke="#5c8a2f" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M23 41 C14 39, 12 31, 19 28 C25 27, 27 35, 23 41 Z" fill="#77a742" />
            <path d="M40 38 C49 36, 53 43, 46 47 C40 49, 36 43, 40 38 Z" fill="#689836" />
            <g transform="translate(33, 28)">
              <circle cx="0" cy="-12" r="7.5" fill="#ffffff" stroke="#e4c995" strokeWidth="1.1" />
              <circle cx="11.5" cy="-3.5" r="7.5" fill="#ffffff" stroke="#e4c995" strokeWidth="1.1" />
              <circle cx="7" cy="9.5" r="7.5" fill="#ffffff" stroke="#e4c995" strokeWidth="1.1" />
              <circle cx="-7" cy="9.5" r="7.5" fill="#ffffff" stroke="#e4c995" strokeWidth="1.1" />
              <circle cx="-11.5" cy="-3.5" r="7.5" fill="#ffffff" stroke="#e4c995" strokeWidth="1.1" />
              <circle cx="0" cy="0" r="5" fill="#f3a826" />
            </g>
          </g>
        )}
        {icon === "drop" && (
          <g>
            <defs>
              <linearGradient id="nh-drop" x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#ffe57f" />
                <stop offset="55%" stopColor="#f59e1d" />
                <stop offset="100%" stopColor="#c7600c" />
              </linearGradient>
            </defs>
            <path
              d="M32 10 C32 10, 48 29, 48 40 C48 49, 41 55, 32 55 C23 55, 16 49, 16 40 C16 29, 32 10, 32 10 Z"
              fill="url(#nh-drop)"
              stroke="#b45309"
              strokeWidth="1.3"
            />
            <path d="M24 38 C24 33, 27 26, 30 22" stroke="#fff7d6" strokeWidth="2.6" strokeLinecap="round" opacity="0.8" />
          </g>
        )}
        {icon === "jar" && (
          <g>
            <rect x="20" y="21" width="24" height="29" rx="5" fill="#f3a122" stroke="#a6520e" strokeWidth="1.4" />
            <rect x="19" y="15" width="26" height="6.5" rx="2.5" fill="#be6d2a" stroke="#783e12" strokeWidth="1.2" />
            <path d="M23 25 V44" stroke="#ffe79e" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
            <circle cx="32" cy="36" r="6.5" fill="#fff7e5" stroke="#d8963e" strokeWidth="1" />
            <circle cx="32" cy="36" r="2.2" fill="#e5861b" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function StepArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 38 18" width="38" height="18" fill="none" aria-hidden="true">
      <path d="M2 9 H33" stroke="#f09a2b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M27 3 L34 9 L27 15" stroke="#f09a2b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
