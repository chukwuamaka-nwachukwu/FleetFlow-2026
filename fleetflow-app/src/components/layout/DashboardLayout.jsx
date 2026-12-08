
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./DashboardLayout.css";

function DashboardLayout({ children, title, subtitle }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("fleetflowToken");
    localStorage.removeItem("fleetflowUser");

    sessionStorage.removeItem("fleetflowToken");
    sessionStorage.removeItem("fleetflowUser");

    navigate("/login", { replace: true });
  };

  return (
    <div className="dashboard-layout">
      {mobileOpen && (
        <button
          className="dashboard-mobile-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <Sidebar
        activePath={location.pathname}
        collapsed={collapsed}
        onToggle={() => setCollapsed((previous) => !previous)}
        onNavigate={handleNavigation}
        onLogout={handleLogout}
      />

      <div
        className={`dashboard-main ${
          collapsed ? "dashboard-main-collapsed" : ""
        }`}
      >
        <div className="dashboard-mobile-header">
          <button
            className="dashboard-mobile-menu"
            onClick={() => setMobileOpen((previous) => !previous)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <span className="dashboard-mobile-brand">
            Fleet<span>Flow</span>
          </span>
        </div>

        <Topbar title={title} subtitle={subtitle} />

        <main className="dashboard-content">
          {children}
        </main>
      </div>

      {mobileOpen && (
        <div className="dashboard-mobile-sidebar">
          <Sidebar
            activePath={location.pathname}
            collapsed={false}
            onToggle={() => setMobileOpen(false)}
            onNavigate={handleNavigation}
            onLogout={handleLogout}
          />
        </div>
      )}
    </div>
  );
}

export default DashboardLayout;
