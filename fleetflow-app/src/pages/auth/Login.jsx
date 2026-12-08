
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";

import {
  Truck,
  MapPin,
  ShieldCheck,
  Zap,
  Eye,
  EyeOff,
  ArrowRight,
  LockKeyhole,
  Mail,
  ChartNoAxesColumnIncreasing,
  UserRound,
  LoaderCircle,
} from "lucide-react";

import { loginUser } from "../../services/authService";
import "./Login.css";

const roles = [
  { id: "ADMIN", label: "Admin", icon: ShieldCheck },
  { id: "FLEET_MANAGER", label: "Fleet Manager", icon: Truck },
  { id: "DISPATCHER", label: "Dispatcher", icon: MapPin },
  { id: "DRIVER", label: "Driver", icon: UserRound },
];

const roleRoutes = {
  ADMIN: "/admin",
  FLEET_MANAGER: "/fleet-manager",
  DISPATCHER: "/dispatcher",
  DRIVER: "/driver",
};

function FleetFlowLogo({ mobile = false }) {
  return (
    <motion.div
      className={`login-brand ${mobile ? "login-brand-mobile" : ""}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <svg
        className="login-brand-symbol"
        viewBox="0 0 230 150"
        role="img"
        aria-label="FleetFlow truck logo"
      >
        <defs>
          <linearGradient
            id={mobile ? "mobileLogoGradient" : "desktopLogoGradient"}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#36E4FF" />
            <stop offset="45%" stopColor="#168BFF" />
            <stop offset="100%" stopColor="#0754DB" />
          </linearGradient>

          <filter id={mobile ? "mobileLogoGlow" : "desktopLogoGlow"}>
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g
          fill={`url(#${mobile ? "mobileLogoGradient" : "desktopLogoGradient"})`}
          filter={`url(#${mobile ? "mobileLogoGlow" : "desktopLogoGlow"})`}
        >
          <path d="M88 9 H213 L193 37 H115 L91 91 H58 Z" />
          <path d="M56 37 H112 L91 54 H39 Z" />
          <path d="M40 61 H101 L81 78 H20 Z" />
          <path d="M80 43 L119 43 L83 139 H43 Z" />
        </g>

        <g
          fill={`url(#${mobile ? "mobileLogoGradient" : "desktopLogoGradient"})`}
        >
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

        <circle cx="125" cy="132" r="11" fill="#0754DB" />
        <circle cx="125" cy="132" r="5" fill="#07162B" />
        <circle cx="183" cy="132" r="11" fill="#168BFF" />
        <circle cx="183" cy="132" r="5" fill="#07162B" />
      </svg>

      <div className="login-brand-wordmark">
        <h1>
          <span>Fleet</span>
          <strong>Flow</strong>
        </h1>

        <p>FLEET &amp; LOGISTICS MANAGEMENT</p>
      </div>
    </motion.div>
  );
}

function LoginRoutes() {
  const pins = [
    { className: "login-pin pin-one", delay: 0 },
    { className: "login-pin pin-two", delay: 0.7 },
    { className: "login-pin pin-three", delay: 1.3 },
    { className: "login-pin pin-four", delay: 1.8 },
  ];

  return (
    <div className="login-routes" aria-hidden="true">
      <svg viewBox="0 0 1200 350" preserveAspectRatio="none">
        <path
          className="login-route-line"
          d="M80 170 C210 15 320 300 480 140 S790 30 1120 180"
        />

        <path
          className="login-route-line route-two"
          d="M100 65 C280 310 460 20 620 170 S930 300 1110 70"
        />

        <path
          className="login-route-line route-three"
          d="M230 260 C420 100 590 280 780 90 S1010 130 1160 230"
        />
      </svg>

      {pins.map((pin) => (
        <motion.div
          key={pin.className}
          className={pin.className}
          animate={{
            y: [0, -8, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2.5,
            delay: pin.delay,
            repeat: Infinity,
          }}
        >
          <MapPin size={22} fill="#168BFF" />
        </motion.div>
      ))}
    </div>
  );
}

function LoginVisual() {
  return (
    <div className="login-visual">
      <div className="login-visual-glow" />

      <FleetFlowLogo />

      <div className="visual-copy">
        <motion.div
          className="visual-eyebrow"
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="eyebrow-dot" />
          SMART FLEET OPERATIONS
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
        >
          Moving your business
          <span> forward.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          One connected platform to manage your fleet,
          coordinate deliveries and keep every operation moving.
        </motion.p>
      </div>

      <motion.div
        className="login-truck-scene"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <div className="scene-orbit orbit-one" />
        <div className="scene-orbit orbit-two" />

        <div className="scene-map-pin scene-pin-a">
          <MapPin size={23} />
        </div>

        <div className="scene-map-pin scene-pin-b">
          <MapPin size={23} />
        </div>

        <div className="scene-truck">
          <div className="truck-glow" />
          <Truck size={112} strokeWidth={1.15} />
        </div>

        <div className="scene-road">
          <span />
          <span />
          <span />
        </div>
      </motion.div>

      <div className="login-benefits">
        <div>
          <ShieldCheck size={19} />
          <span>Reliable</span>
        </div>

        <div>
          <Zap size={19} />
          <span>Efficient</span>
        </div>

        <div>
          <ChartNoAxesColumnIncreasing size={19} />
          <span>Connected</span>
        </div>
      </div>

      <div className="visual-footer">
        <span>FLEETFLOW</span>
        <span>BUILT FOR BETTER OPERATIONS</span>
      </div>
    </div>
  );
}

export default function Login() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("DISPATCHER");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedRoleLabel =
    roles.find((role) => role.id === selectedRole)?.label;

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setMessage("");
    setMessageType("");
    setIsSubmitting(true);

    try {
      const data = await loginUser(
        identifier.trim(),
        password,
        selectedRole
      );

      if (!data?.user || !data?.token) {
        throw new Error(
          "The server returned an incomplete login response."
        );
      }

      const actualRole = String(data.user.role || "").toUpperCase();

      if (!roleRoutes[actualRole]) {
        throw new Error(
          "Your account has an invalid or unsupported role."
        );
      }

      if (actualRole !== selectedRole) {
        throw new Error(
          "The selected workspace does not match your account. Please select your assigned role."
        );
      }

      localStorage.removeItem("fleetflowUser");
      localStorage.removeItem("fleetflowToken");

      sessionStorage.removeItem("fleetflowUser");
      sessionStorage.removeItem("fleetflowToken");

      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem(
        "fleetflowUser",
        JSON.stringify(data.user)
      );

      storage.setItem("fleetflowToken", data.token);

      navigate(roleRoutes[actualRole], { replace: true });
    } catch (error) {
      setMessage(
        error.message || "Unable to sign in. Please try again."
      );

      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleForgotPassword() {
    setMessage(
      "Password recovery is not connected yet. Please contact your FleetFlow administrator."
    );

    setMessageType("info");
  }

  return (
    <main className="fleetflow-login">
      <div className="login-background-grid" />
      <div className="login-background-glow login-glow-one" />
      <div className="login-background-glow login-glow-two" />

      <LoginRoutes />

      <div className="login-layout">
        <LoginVisual />

        <section className="login-panel">
          <div className="login-panel-content">

            {/* MOBILE BRAND - FULL LOGO */}
            <div className="mobile-brand">
              <FleetFlowLogo mobile />
            </div>

            <motion.div
              className="login-heading"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
            >
              <div className="login-welcome-label">
                <span />
                YOUR WORKSPACE AWAITS
              </div>

              <h2>Welcome back</h2>

              <p>
                Select your workspace and sign in to FleetFlow.
              </p>
            </motion.div>

            <motion.form
              className="login-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="login-role-section">
                <div className="login-role-heading-row">
                  <label className="login-role-heading">
                    Select your workspace
                  </label>

                  <span className="login-role-required">
                    Required
                  </span>
                </div>

                <div className="login-role-tabs">
                  {roles.map((role) => {
                    const RoleIcon = role.icon;
                    const isActive = selectedRole === role.id;

                    return (
                      <button
                        key={role.id}
                        type="button"
                        className={`login-role-tab ${
                          isActive ? "active" : ""
                        }`}
                        onClick={() => {
                          setSelectedRole(role.id);
                          setMessage("");
                          setMessageType("");
                        }}
                        aria-pressed={isActive}
                      >
                        <RoleIcon size={18} />
                        <span>{role.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label htmlFor="login-identifier">
                Email or Staff ID
              </label>

              <div className="login-input-wrap">
                <Mail size={19} />

                <input
                  id="login-identifier"
                  type="text"
                  placeholder="Enter your email or staff ID"
                  value={identifier}
                  onChange={(event) =>
                    setIdentifier(event.target.value)
                  }
                  autoComplete="username"
                  required
                />
              </div>

              <div className="password-label-row">
                <label htmlFor="login-password">
                  Password
                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={handleForgotPassword}
                >
                  Forgot password?
                </button>
              </div>

              <div className="login-input-wrap">
                <LockKeyhole size={19} />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              <label className="remember-row">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                />

                <span className="custom-checkbox" />
                <span>Remember me</span>
              </label>

              {message && (
                <motion.div
                  key={message}
                  className={`login-message ${messageType}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                >
                  {message}
                </motion.div>
              )}

              <motion.button
                type="submit"
                className="login-submit"
                disabled={isSubmitting}
                whileHover={
                  !isSubmitting ? { scale: 1.015 } : {}
                }
                whileTap={
                  !isSubmitting ? { scale: 0.98 } : {}
                }
              >
                <span>
                  {isSubmitting
                    ? "Signing you in..."
                    : `Sign in as ${selectedRoleLabel}`}
                </span>

                {isSubmitting ? (
                  <LoaderCircle
                    size={19}
                    className="login-spinner"
                  />
                ) : (
                  <ArrowRight size={19} />
                )}
              </motion.button>
            </motion.form>

            <motion.div
              className="login-security-note"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <ShieldCheck size={18} />
              <span>
                Your workspace is protected and secure.
              </span>
            </motion.div>

            <div className="login-panel-footer">
              <span>FLEETFLOW © 2026</span>
              <span>FLEET &amp; LOGISTICS MANAGEMENT</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
