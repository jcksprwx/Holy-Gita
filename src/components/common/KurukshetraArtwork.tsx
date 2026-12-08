import React from 'react';
import { motion } from 'framer-motion';

export const KurukshetraArtwork: React.FC<{ className?: string }> = ({ className = '' }) => {
  const particles = [
    { cx: 120, cy: 110, r: 2, delay: 0 },
    { cx: 240, cy: 70, r: 1.5, delay: 0.6 },
    { cx: 420, cy: 90, r: 2.5, delay: 1.2 },
    { cx: 580, cy: 140, r: 1.8, delay: 0.4 },
    { cx: 680, cy: 85, r: 2.2, delay: 1.5 },
    { cx: 310, cy: 165, r: 1.4, delay: 0.9 },
    { cx: 495, cy: 55, r: 1.8, delay: 1.8 },
    { cx: 180, cy: 220, r: 1.6, delay: 1.1 },
    { cx: 630, cy: 230, r: 2, delay: 0.3 },
    { cx: 145, cy: 290, r: 1.5, delay: 0.7 },
    { cx: 690, cy: 310, r: 1.7, delay: 1.4 },
  ];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[#B58A45]/25 bg-gradient-to-br from-[#18253A] via-[#131E30] to-[#0B111A] shadow-2xl ${className}`}
    >
      <svg
        viewBox="0 0 800 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role="img"
        aria-label="Animated classical Indian miniature-inspired illustration of Lord Krishna and Arjuna on the chariot at Kurukshetra"
      >
        <defs>
          <radialGradient id="cosmicSun" cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#E6C37A" stopOpacity="0.52" />
            <stop offset="35%" stopColor="#B58A45" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#18253A" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F0D79A" />
            <stop offset="50%" stopColor="#B58A45" />
            <stop offset="100%" stopColor="#8E672B" />
          </linearGradient>
          <linearGradient id="horizonGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B58A45" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0B111A" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Sky & Breathing Cosmic Aura */}
        <rect width="800" height="500" fill="#101827" />
        <motion.circle
          cx="400"
          cy="210"
          r="240"
          fill="url(#cosmicSun)"
          style={{ transformOrigin: '400px 210px' }}
          animate={{ scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Slowly Rotating Sacred Mandala Rings & Rays */}
        <motion.g
          style={{ transformOrigin: '400px 210px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        >
          <circle
            cx="400"
            cy="210"
            r="145"
            stroke="#B58A45"
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="400" cy="210" r="175" stroke="#B58A45" strokeOpacity="0.2" strokeWidth="0.75" />
        </motion.g>

        <motion.g
          style={{ transformOrigin: '400px 210px' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="400" cy="210" r="112" stroke="#E6C37A" strokeOpacity="0.45" strokeWidth="1.2" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = (idx * 22.5 * Math.PI) / 180;
            const x1 = 400 + Math.cos(angle) * 116;
            const y1 = 210 + Math.sin(angle) * 116;
            const x2 = 400 + Math.cos(angle) * 168;
            const y2 = 210 + Math.sin(angle) * 168;
            return (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#B58A45"
                strokeOpacity="0.24"
                strokeWidth="1"
              />
            );
          })}
        </motion.g>

        {/* Floating Golden Particles */}
        {particles.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.cx}
            cy={p.cy}
            r={p.r}
            fill="#F0D79A"
            initial={{ opacity: 0.25, y: 0 }}
            animate={{ opacity: [0.2, 0.9, 0.2], y: [-8, 6, -8], scale: [1, 1.25, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}

        {/* Distant Kurukshetra Hills & Horizon */}
        <path
          d="M0 375 Q140 340 280 368 T560 355 T800 372 L800 500 L0 500 Z"
          fill="url(#horizonGlow)"
        />
        <path d="M0 398 L800 398" stroke="#B58A45" strokeOpacity="0.3" strokeWidth="1" />

        {/* Gently Moving Chariot Assembly */}
        <motion.g
          animate={{ y: [0, -2.2, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Chariot Flagstaff (Kapi Dhwaja) + Fluttering Banner */}
          <line x1="335" y1="310" x2="335" y2="95" stroke="url(#goldLine)" strokeWidth="2.5" />
          <motion.path
            d="M335 100 C375 94 398 112 428 106 C405 125 375 130 335 128 Z"
            fill="#B58A45"
            fillOpacity="0.5"
            stroke="#E6C37A"
            strokeWidth="1.2"
            style={{ transformOrigin: '335px 114px' }}
            animate={{ skewY: [-2, 3, -2], scaleX: [1, 0.96, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Stylized Chariot Body */}
          <path
            d="M270 355 L465 355 L495 290 L420 290 L395 315 L295 315 Z"
            fill="#1B2A42"
            stroke="url(#goldLine)"
            strokeWidth="2"
          />
          <path d="M295 332 L475 332" stroke="#B58A45" strokeOpacity="0.55" strokeWidth="1" />

          {/* Silhouette of Four White-Gold Steeds with Subtle Stride */}
          <motion.g
            style={{ transformOrigin: '500px 335px' }}
            animate={{ rotate: [-0.8, 0.8, -0.8] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M485 335 C525 322 555 280 582 272 C598 267 615 276 620 290 C606 293 595 298 588 310 C608 320 622 342 630 375 M545 330 C565 352 570 370 572 390 M515 335 C520 358 518 375 516 392"
              stroke="url(#goldLine)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M500 322 C540 308 572 266 602 258 C618 253 636 262 642 278"
              stroke="#FAF7F0"
              strokeOpacity="0.55"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Reins */}
            <path
              d="M432 235 Q505 272 585 278"
              stroke="#E6C37A"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              fill="none"
            />
          </motion.g>

          {/* Lord Krishna (Charioteer & Cosmic Guide) */}
          <g>
            {/* Pulsing Halo */}
            <motion.circle
              cx="426"
              cy="196"
              r="24"
              fill="#E6C37A"
              fillOpacity="0.16"
              stroke="#E6C37A"
              strokeOpacity="0.7"
              strokeWidth="1.2"
              style={{ transformOrigin: '426px 196px' }}
              animate={{ scale: [1, 1.09, 1], fillOpacity: [0.14, 0.28, 0.14] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Crown & Swaying Peacock Feather */}
            <path d="M417 177 L426 162 L435 177 Z" fill="#B58A45" stroke="#F0D79A" strokeWidth="1" />
            <motion.path
              d="M426 162 Q438 148 444 156"
              stroke="#4CC9B0"
              strokeWidth="1.8"
              strokeLinecap="round"
              style={{ transformOrigin: '426px 162px' }}
              animate={{ rotate: [-4, 4, -4] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            />
            {/* Head & Torso */}
            <circle cx="426" cy="192" r="11" fill="#1F3557" stroke="#E6C37A" strokeWidth="1.4" />
            <path
              d="M408 258 C408 220 416 208 426 208 C438 208 446 222 446 262 L442 292 L410 292 Z"
              fill="#1F3557"
              stroke="#E6C37A"
              strokeWidth="1.5"
            />
            {/* Pitambara (Golden Uttariya) */}
            <path d="M412 222 Q430 245 446 264" stroke="#F0D79A" strokeWidth="3" strokeLinecap="round" />
            {/* Upadesha Mudra Arm */}
            <path d="M412 224 L388 214" stroke="#E6C37A" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Arjuna (Kneeling/Listening Warrior) */}
          <g>
            <path d="M342 204 L350 189 L358 204 Z" fill="#B58A45" stroke="#F0D79A" strokeWidth="1" />
            <circle cx="350" cy="217" r="10.5" fill="#2A3447" stroke="#E6C37A" strokeWidth="1.3" />
            <path
              d="M332 278 C334 242 341 232 350 232 C361 232 369 244 370 282 L366 315 L330 315 Z"
              fill="#2A3447"
              stroke="#B58A45"
              strokeWidth="1.5"
            />
            <path d="M322 212 Q305 262 324 312" stroke="#E6C37A" strokeWidth="2.2" fill="none" />
            <line x1="322" y1="212" x2="324" y2="312" stroke="#FAF7F0" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M364 244 L378 232" stroke="#E6C37A" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </motion.g>

        {/* Smoothly Rotating Ornate Chariot Wheel (Dharma Chakra) */}
        <motion.g
          style={{ transformOrigin: '365px 378px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="365" cy="378" r="46" fill="#101827" stroke="url(#goldLine)" strokeWidth="3" />
          <circle cx="365" cy="378" r="35" stroke="#B58A45" strokeOpacity="0.5" strokeWidth="1" />
          <circle cx="365" cy="378" r="9" fill="#B58A45" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={365 + Math.cos(a) * 9}
                y1={378 + Math.sin(a) * 9}
                x2={365 + Math.cos(a) * 44}
                y2={378 + Math.sin(a) * 44}
                stroke="#E6C37A"
                strokeOpacity="0.7"
                strokeWidth="1.4"
              />
            );
          })}
        </motion.g>

        {/* Classical Manuscript Frame */}
        <rect x="18" y="18" width="764" height="464" rx="12" stroke="#B58A45" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="24" y="24" width="752" height="452" rx="9" stroke="#B58A45" strokeOpacity="0.16" strokeWidth="0.75" />
      </svg>

      {/* Clean caption plaque below illustration */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B58A45]/20 bg-[#0B111A]/90 px-4 py-2.5 text-[10px] tracking-widest uppercase text-[#F0D79A]/85 sm:text-[11px]">
        <span>Kurukṣetra · Yoga-Upadeśa</span>
        <span>18 Chapters · 701 Verses</span>
      </div>
    </div>
  );
};
