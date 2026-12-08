
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";

import { AnimatePresence, motion } from "motion/react";

import LoadingScreen from "./components/common/LoadingScreen";
import ProtectedRoute from "./components/common/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";

import Login from "./pages/auth/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import FleetManagement from "./pages/admin/FleetManagement";

// ========================================
// TEMPORARY ROLE DASHBOARDS
// ========================================

function DashboardPlaceholder({ title }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("fleetflowUser");
    localStorage.removeItem("fleetflowToken");
    sessionStorage.removeItem("fleetflowUser");
    sessionStorage.removeItem("fleetflowToken");

    navigate("/login", { replace: true });
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#07162B",
        color: "#F5F8FF",
        fontFamily: "Manrope, sans-serif",
      }}
    >
      <h1>{title}</h1>
      <p>Welcome to your FleetFlow workspace.</p>
      <button type="button" onClick={handleLogout}>
        Sign out
      </button>
    </main>
  );
}

function FleetManagerDashboard() {
  return <DashboardPlaceholder title="Fleet Manager Dashboard" />;
}

function DispatcherDashboard() {
  return <DashboardPlaceholder title="Dispatcher Dashboard" />;
}

function DriverDashboard() {
  return <DashboardPlaceholder title="Driver Dashboard" />;
}

// ========================================
// ADMIN FLEET MANAGEMENT
// ========================================

function AdminFleetManagementPage() {
  return (
    <DashboardLayout
      title="Fleet Management"
      subtitle="Manage your vehicles, monitor availability and keep your fleet moving."
    >
      <FleetManagement />
    </DashboardLayout>
  );
}

// ========================================
// ADMIN PLACEHOLDER SECTIONS
// ========================================

function AdminSectionPlaceholder() {
  const { section } = useParams();

  const sectionNames = {
    drivers: "Drivers",
    shipments: "Shipments",
    tracking: "Live Tracking",
    maintenance: "Maintenance",
    reports: "Reports & Analytics",
    staff: "Staff Management",
    settings: "Settings",
  };

  const title = sectionNames[section] || "Admin Workspace";

  return (
    <DashboardLayout
      title={title}
      subtitle={`Manage your FleetFlow ${title.toLowerCase()} workspace.`}
    >
      <div
        style={{
          minHeight: "350px",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          padding: "30px",
          background: "rgba(16, 43, 80, 0.55)",
          border: "1px solid rgba(50, 213, 255, 0.12)",
          borderRadius: "18px",
        }}
      >
        <div>
          <h2 style={{ color: "#F5F8FF" }}>{title}</h2>
          <p style={{ color: "#A9B8CC", lineHeight: 1.7 }}>
            This section is being prepared.
            <br />
            Its management features will be added as we build
            the FleetFlow platform.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

// ========================================
// UNAUTHORIZED PAGE
// ========================================

function Unauthorized() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#07162B",
        color: "#F5F8FF",
        textAlign: "center",
        padding: "25px",
        fontFamily: "Manrope, sans-serif",
      }}
    >
      <div>
        <h1>Access Denied</h1>
        <p>You do not have permission to access this workspace.</p>
        <Link to="/login" style={{ color: "#32D5FF" }}>
          Return to login
        </Link>
      </div>
    </main>
  );
}

// ========================================
// ROUTES
// ========================================

function AppRoutes() {
  return (
    <Routes>
      {/* PUBLIC LOGIN */}
      <Route path="/login" element={<Login />} />

      {/* ADMIN */}
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />

        <Route
          path="/admin/fleet"
          element={<AdminFleetManagementPage />}
        />

        <Route
          path="/admin/:section"
          element={<AdminSectionPlaceholder />}
        />
      </Route>

      {/* FLEET MANAGER */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["FLEET_MANAGER"]} />
        }
      >
        <Route
          path="/fleet-manager"
          element={<FleetManagerDashboard />}
        />
      </Route>

      {/* DISPATCHER */}
      <Route
        element={<ProtectedRoute allowedRoles={["DISPATCHER"]} />}
      >
        <Route
          path="/dispatcher"
          element={<DispatcherDashboard />}
        />
      </Route>

      {/* DRIVER */}
      <Route
        element={<ProtectedRoute allowedRoles={["DRIVER"]} />}
      >
        <Route path="/driver" element={<DriverDashboard />} />
      </Route>

      {/* UNAUTHORIZED */}
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* DEFAULT */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

// ========================================
// LOADING SCREEN
// ========================================

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 7000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            filter: "blur(5px)",
          }}
          transition={{
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ minHeight: "100vh" }}
        >
          <LoadingScreen />
        </motion.div>
      ) : (
        <motion.div
          key="fleetflow-app"
          initial={{
            opacity: 0,
            y: 18,
            scale: 0.99,
            filter: "blur(5px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ minHeight: "100vh" }}
        >
          <AppRoutes />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ========================================
// MAIN APP
// ========================================

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
