
import { motion } from "motion/react";
import { useId } from "react";

import "./FleetFlowLogo.css";

export default function FleetFlowLogo({
  className = "",
  showTagline = true,
  animated = true,
}) {
  const uniqueId = useId().replace(/:/g, "");
  const gradientId = `ffLogoGradient-${uniqueId}`;
  const glowId = `ffLogoGlow-${uniqueId}`;

  const logo = (
    <>
      <svg
        className="fleetflow-symbol"
        viewBox="0 0 230 150"
        role="img"
        aria-label="FleetFlow logo"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#36E4FF" />
            <stop offset="45%" stopColor="#168BFF" />
            <stop offset="100%" stopColor="#0754DB" />
          </linearGradient>

          <filter id={glowId}>
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Signature aerodynamic F */}
        <g
          fill={`url(#${gradientId})`}
          filter={`url(#${glowId})`}
        >
          <path d="M88 9 H213 L193 37 H115 L91 91 H58 Z" />
          <path d="M56 37 H112 L91 54 H39 Z" />
          <path d="M40 61 H101 L81 78 H20 Z" />
          <path d="M80 43 L119 43 L83 139 H43 Z" />
        </g>

        {/* Integrated delivery truck */}
        <g fill={`url(#${gradientId})`}>
          <path d="M103 84 H166 V126 H103 Z" />
          <path d="M166 96 H187 L208 115 V126 H166 Z" />

          <path
            d="M174 102 H185 L198 115 H174 Z"
            fill="#D9F5FF"
          />
        </g>

        <path
          d="M110 91 H160"
          stroke="#8CEBFF"
          strokeWidth="2"
        />

        {/* Truck wheels */}
        <circle cx="125" cy="132" r="11" fill="#0754DB" />
        <circle cx="125" cy="132" r="5" fill="#07162B" />

        <circle cx="183" cy="132" r="11" fill="#168BFF" />
        <circle cx="183" cy="132" r="5" fill="#07162B" />
      </svg>

      <div className="fleetflow-wordmark">
        <h1>
          <span className="fleet-word">Fleet</span>
          <span className="flow-word">Flow</span>
        </h1>

        {showTagline && (
          <p>FLEET &amp; LOGISTICS MANAGEMENT</p>
        )}
      </div>
    </>
  );

  if (!animated) {
    return (
      <div className={`fleetflow-brand ${className}`}>
        {logo}
      </div>
    );
  }

  return (
    <motion.div
      className={`fleetflow-brand ${className}`}
      initial={{ opacity: 0, scale: 0.85, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {logo}
    </motion.div>
  );
}
