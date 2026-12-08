import React from 'react';

interface ChapterArtworkBackdropProps {
  chapterNumber: number;
  className?: string;
  opacityClass?: string;
}

const CHAPTER_PALETTES: Record<number, { primary: string; secondary: string }> = {
  1: { primary: '#B58A45', secondary: '#3B5998' },
  2: { primary: '#D4A85C', secondary: '#18253A' },
  3: { primary: '#C47E35', secondary: '#2E6F7E' },
  4: { primary: '#D97706', secondary: '#7C2D12' },
  5: { primary: '#2E6F7E', secondary: '#B58A45' },
  6: { primary: '#52796F', secondary: '#D4A85C' },
  7: { primary: '#3D5A80', secondary: '#B58A45' },
  8: { primary: '#6D597A', secondary: '#D4A85C' },
  9: { primary: '#B56576', secondary: '#D4A85C' },
  10: { primary: '#D4A85C', secondary: '#92400E' },
  11: { primary: '#4F46E5', secondary: '#D4A85C' },
  12: { primary: '#9E4770', secondary: '#D4A85C' },
  13: { primary: '#4A6FA5', secondary: '#B58A45' },
  14: { primary: '#6B705C', secondary: '#B58A45' },
  15: { primary: '#3F6212', secondary: '#D4A85C' },
  16: { primary: '#B58A45', secondary: '#4B4E6D' },
  17: { primary: '#8E672B', secondary: '#52796F' },
  18: { primary: '#D4A85C', secondary: '#1E3A8A' },
};

function renderChapterMotif(chapter: number, primary: string, secondary: string) {
  switch (chapter) {
    case 1:
      // Gandiva Bow & Conch lines
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <path d="M520 40 Q610 150 520 260" strokeWidth="2.2" />
          <line x1="520" y1="40" x2="520" y2="260" strokeOpacity="0.45" />
          <line x1="470" y1="150" x2="620" y2="150" strokeWidth="1.8" />
          <circle cx="620" cy="150" r="42" stroke={secondary} strokeOpacity="0.45" strokeDasharray="4 4" />
        </g>
      );
    case 2:
      // Eternal Sun & Atman Rings
      return (
        <g stroke={primary} fill="none">
          <circle cx="580" cy="140" r="95" strokeOpacity="0.35" strokeWidth="1.4" />
          <circle cx="580" cy="140" r="62" strokeOpacity="0.55" strokeWidth="1.8" />
          <circle cx="580" cy="140" r="26" fill={primary} fillOpacity="0.16" strokeWidth="1.5" />
        </g>
      );
    case 3:
      // Karma Yoga Wheel
      return (
        <g stroke={primary} fill="none">
          <circle cx="585" cy="145" r="88" strokeWidth="2" />
          <circle cx="585" cy="145" r="22" strokeWidth="1.5" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={585 + Math.cos(a) * 22}
                y1={145 + Math.sin(a) * 22}
                x2={585 + Math.cos(a) * 88}
                y2={145 + Math.sin(a) * 88}
                strokeWidth="1.4"
              />
            );
          })}
        </g>
      );
    case 4:
      // Sacred Knowledge Flame & Lotus
      return (
        <g stroke={primary} fill="none" strokeWidth="1.6">
          <path d="M580 55 C615 110 620 155 580 195 C540 155 545 110 580 55 Z" fill={primary} fillOpacity="0.14" />
          <path d="M510 210 Q580 170 650 210 Q580 245 510 210 Z" stroke={secondary} />
        </g>
      );
    case 5:
      // Lotus Leaf on Water Ripples
      return (
        <g stroke={primary} fill="none" strokeWidth="1.4">
          <ellipse cx="580" cy="165" rx="95" ry="38" strokeOpacity="0.35" />
          <ellipse cx="580" cy="165" rx="60" ry="22" strokeOpacity="0.55" />
          <path d="M580 75 C608 115 608 145 580 165 C552 145 552 115 580 75 Z" fill={primary} fillOpacity="0.15" />
        </g>
      );
    case 6:
      // Still Lamp Flame (Dhyana)
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <path d="M580 70 C598 105 598 130 580 150 C562 130 562 105 580 70 Z" fill={primary} fillOpacity="0.22" />
          <path d="M540 165 L620 165 L605 195 L555 195 Z" />
          <circle cx="580" cy="115" r="76" strokeOpacity="0.28" strokeDasharray="3 5" />
        </g>
      );
    case 7:
      // Pearls on a Thread (Sutre Manigana Iva)
      return (
        <g stroke={primary} fill="none" strokeWidth="1.4">
          <path d="M450 90 Q580 215 710 90" strokeOpacity="0.6" />
          {[0.18, 0.34, 0.5, 0.66, 0.82].map((t, idx) => {
            const x = 450 + t * 260;
            const y = 90 + Math.sin(t * Math.PI) * 65;
            return <circle key={idx} cx={x} cy={y} r="10" fill={primary} fillOpacity="0.18" />;
          })}
        </g>
      );
    case 8:
      // Cosmic Orbits & Imperishable Bindu
      return (
        <g stroke={primary} fill="none" strokeWidth="1.3">
          <ellipse cx="580" cy="145" rx="105" ry="42" transform="rotate(-20 580 145)" />
          <ellipse cx="580" cy="145" rx="105" ry="42" transform="rotate(20 580 145)" stroke={secondary} />
          <circle cx="580" cy="145" r="12" fill={primary} fillOpacity="0.25" />
        </g>
      );
    case 9:
      // Sovereign 8-Petal Lotus
      return (
        <g stroke={primary} fill="none" strokeWidth="1.4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={i}
              cx="580"
              cy="145"
              rx="22"
              ry="74"
              transform={`rotate(${i * 22.5} 580 145)`}
              strokeOpacity="0.45"
            />
          ))}
          <circle cx="580" cy="145" r="16" fill={primary} fillOpacity="0.2" />
        </g>
      );
    case 10:
      // Vibhuti Sunburst
      return (
        <g stroke={primary} fill="none">
          <circle cx="580" cy="145" r="45" fill={primary} fillOpacity="0.12" strokeWidth="1.6" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i * 22.5 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={580 + Math.cos(a) * 52}
                y1={145 + Math.sin(a) * 52}
                x2={580 + Math.cos(a) * 105}
                y2={145 + Math.sin(a) * 105}
                strokeWidth="1.2"
                strokeOpacity="0.55"
              />
            );
          })}
        </g>
      );
    case 11:
      // Vishwarupa Concentric Mandala
      return (
        <g stroke={primary} fill="none" strokeWidth="1.2">
          <circle cx="580" cy="145" r="105" strokeDasharray="5 4" />
          <circle cx="580" cy="145" r="80" stroke={secondary} />
          <circle cx="580" cy="145" r="55" />
          <circle cx="580" cy="145" r="30" fill={primary} fillOpacity="0.18" />
        </g>
      );
    case 12:
      // Flowing Waves of Bhakti
      return (
        <g stroke={primary} fill="none" strokeWidth="1.6">
          <path d="M430 120 Q505 80 580 120 T730 120" strokeOpacity="0.55" />
          <path d="M430 155 Q505 115 580 155 T730 155" strokeOpacity="0.4" />
          <path d="M430 190 Q505 150 580 190 T730 190" stroke={secondary} strokeOpacity="0.45" />
        </g>
      );
    case 13:
      // Kshetra Temple Geometry & Witness Star
      return (
        <g stroke={primary} fill="none" strokeWidth="1.4">
          <rect x="505" y="70" width="150" height="150" rx="4" strokeOpacity="0.4" />
          <rect x="528" y="93" width="104" height="104" transform="rotate(45 580 145)" strokeOpacity="0.6" />
          <circle cx="580" cy="145" r="14" fill={primary} fillOpacity="0.22" />
        </g>
      );
    case 14:
      // Three Gunas Interlocking Triangles
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <polygon points="580,55 660,195 500,195" strokeOpacity="0.6" />
          <polygon points="580,225 660,85 500,85" stroke={secondary} strokeOpacity="0.45" />
          <circle cx="580" cy="140" r="18" fill={primary} fillOpacity="0.16" />
        </g>
      );
    case 15:
      // Inverted Cosmic Ashvattha Tree
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <line x1="580" y1="60" x2="580" y2="215" strokeWidth="2.2" />
          <path d="M580 95 Q540 125 505 160" />
          <path d="M580 95 Q620 125 655 160" />
          <path d="M580 135 Q545 170 520 210" />
          <path d="M580 135 Q615 170 640 210" />
          <circle cx="580" cy="58" r="14" fill={primary} fillOpacity="0.22" />
        </g>
      );
    case 16:
      // Beacon of Virtues
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <polygon points="580,55 605,130 680,145 605,160 580,235 555,160 480,145 555,130" fill={primary} fillOpacity="0.12" />
        </g>
      );
    case 17:
      // Threefold Faith Pillars
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <path d="M510 210 L510 100 Q510 75 535 75" />
          <path d="M580 210 L580 75" strokeWidth="2" />
          <path d="M650 210 L650 100 Q650 75 625 75" />
          <circle cx="580" cy="70" r="14" fill={primary} fillOpacity="0.2" />
        </g>
      );
    case 18:
    default:
      // Dawn of Moksha & Conch Horizon
      return (
        <g stroke={primary} fill="none" strokeWidth="1.5">
          <path d="M460 195 A120 120 0 0 1 700 195" fill={primary} fillOpacity="0.12" />
          <circle cx="580" cy="195" r="72" strokeOpacity="0.5" />
          <line x1="430" y1="195" x2="730" y2="195" strokeOpacity="0.45" />
        </g>
      );
  }
}

export const ChapterArtworkBackdrop: React.FC<ChapterArtworkBackdropProps> = ({
  chapterNumber,
  className = '',
  opacityClass = 'opacity-30 dark:opacity-25',
}) => {
  const safeChapter = Math.min(18, Math.max(1, chapterNumber));
  const palette = CHAPTER_PALETTES[safeChapter] ?? CHAPTER_PALETTES[1];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-20 dark:opacity-25"
        style={{
          background: `radial-gradient(circle, ${palette.primary}, transparent 70%)`,
        }}
      />
      <svg
        viewBox="0 0 800 280"
        preserveAspectRatio="xMaxYMid slice"
        className={`h-full w-full ${opacityClass}`}
      >
        {renderChapterMotif(safeChapter, palette.primary, palette.secondary)}
      </svg>
    </div>
  );
};
