
import { motion } from "motion/react";
import {
  Truck,
  MapPin,
  ShieldCheck,
  Zap,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

import FleetFlowLogo from "./FleetFlowLogo";
import "./LoadingScreen.css";

const features = [
  { icon: ShieldCheck, label: "Reliable" },
  { icon: Zap, label: "Efficient" },
  { icon: ChartNoAxesColumnIncreasing, label: "Connected" },
];

// Animated world route network
function WorldRoutes() {
  const pins = [
    { className: "world-pin pin-a", delay: 0 },
    { className: "world-pin pin-b", delay: 0.7 },
    { className: "world-pin pin-c", delay: 1.2 },
    { className: "world-pin pin-d", delay: 1.8 },
  ];

  return (
    <div className="world-routes" aria-hidden="true">
      <svg viewBox="0 0 1200 350" preserveAspectRatio="none">
        <path
          className="world-route"
          d="M80 170 C210 15 320 300 480 140 S790 30 1120 180"
        />

        <path
          className="world-route second-route"
          d="M100 65 C280 310 460 20 620 170 S930 300 1110 70"
        />

        <path
          className="world-route third-route"
          d="M230 260 C420 100 590 280 780 90 S1010 130 1160 230"
        />
      </svg>

      {pins.map((pin) => (
        <motion.div
          key={pin.className}
          className={pin.className}
          animate={{
            y: [0, -9, 0],
            opacity: [0.55, 1, 0.55],
          }}
          transition={{
            duration: 2.5,
            delay: pin.delay,
            repeat: Infinity,
          }}
        >
          <MapPin size={23} fill="#168BFF" />
        </motion.div>
      ))}
    </div>
  );
}

// Central circular truck loading animation
function TruckSpinner() {
  return (
    <div className="truck-spinner">
      <div className="spinner-orbit orbit-outer" />
      <div className="spinner-orbit orbit-inner" />

      <div className="spinner-circle">
        <div className="spinner-glowing-ring" />

        <motion.div
          className="spinner-truck"
          animate={{
            x: [0, 5, 0],
            y: [0, -4, 0],
          }}
          transition={{
            duration: 1.1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Truck size={43} strokeWidth={2} />
        </motion.div>

        <motion.div
          className="truck-speed-lines"
          animate={{
            opacity: [0.2, 1, 0.2],
            x: [-4, 0, -4],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
        />
      </div>
    </div>
  );
}

// Animated city and road
function CityRoad() {
  return (
    <div className="city-road" aria-hidden="true">
      <div className="city-skyline">
        {Array.from({ length: 25 }).map((_, index) => (
          <div
            key={index}
            className="city-building"
            style={{
              "--building-height": `${45 + ((index * 37) % 85)}px`,
              "--building-width": `${20 + ((index * 13) % 22)}px`,
            }}
          />
        ))}
      </div>

      <div className="road-surface">
        <div className="road-light road-light-one" />
        <div className="road-light road-light-two" />

        <motion.div
          className="road-truck"
          animate={{ x: ["-15%", "110%"] }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Truck size={55} />
        </motion.div>
      </div>
    </div>
  );
}

export default function LoadingScreen() {
  return (
    <main className="fleetflow-loading">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="background-grid" />

      <WorldRoutes />

      <motion.div
        className="loading-main"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Official shared FleetFlow logo */}
        <FleetFlowLogo />

        <motion.div
          className="loading-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
          }}
        >
          <h2>
            Moving your business
            <span> forward.</span>
          </h2>

          <div className="heading-underline" />

          <p>
            Your fleet. Your deliveries. Your operations.
          </p>
        </motion.div>

        <TruckSpinner />

        <motion.p
          className="loading-message"
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        >
          Loading your workspace...
        </motion.p>

        <div className="loading-progress">
          <motion.div
            className="loading-progress-fill"
            animate={{ x: ["-100%", "220%"] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="loading-features">
          {features.map(({ icon: Icon, label }, index) => (
            <motion.div
              className="loading-feature"
              key={label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1 + index * 0.2,
              }}
            >
              <Icon size={21} />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <CityRoad />

      <div className="loading-bottom-footer">
        FLEETFLOW © 2026
      </div>
    </main>
  );
}
