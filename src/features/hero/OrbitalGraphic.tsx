
import { motion } from "motion/react";

export default function OrbitalGraphic() {
  return (
    <div className="pointer-events-none absolute right-[-5%] top-[-25%] z-0 h-100 w-100 opacity-70 sm:right-[-2%] sm:top-[-30%] sm:h-125 sm:w-125">
      <motion.svg
        viewBox="0 0 500 500"
        fill="none"
        className="h-full w-full"
        animate={{ rotate: 360 }}
        transition={{
          duration: 70,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <defs>
          <linearGradient id="orbitGradient" x1="0" y1="0" x2="500" y2="500">
            <stop offset="0%" stopColor="#C6FF48" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#10B981" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C6FF48" stopOpacity="0.1" />
          </linearGradient>

          <filter id="greenGlow">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer orbit */}
        <circle
          cx="250"
          cy="250"
          r="205"
          stroke="url(#orbitGradient)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />

        {/* Inner orbit */}
        <circle
          cx="250"
          cy="250"
          r="150"
          stroke="#C6FF48"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Rotated geometric shape */}
        <path
          d="M250 105 L385 250 L250 395 L115 250 Z"
          stroke="#10B981"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        <path
          d="M250 165 L335 250 L250 335 L165 250 Z"
          stroke="#C6FF48"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Accent dots */}
        <circle
          cx="250"
          cy="45"
          r="4"
          fill="#C6FF48"
          filter="url(#greenGlow)"
        />

        <circle
          cx="455"
          cy="250"
          r="4"
          fill="#10B981"
          filter="url(#greenGlow)"
        />

        <circle
          cx="250"
          cy="250"
          r="6"
          fill="#C6FF48"
          filter="url(#greenGlow)"
        />
      </motion.svg>

      {/* Center glow */}
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[70px]" />
    </div>
  );
}
