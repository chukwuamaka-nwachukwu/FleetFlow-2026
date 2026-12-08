
import {
  LayoutDashboard,
  Truck,
  Users,
  Package,
  MapPinned,
  Wrench,
  BarChart3,
  ShieldCheck,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import FleetFlowLogo from "../common/FleetFlowLogo";
import "./Sidebar.css";

const navigationItems = [
  {
    label: "OVERVIEW",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { name: "Fleet Management", icon: Truck, path: "/admin/fleet" },
      { name: "Drivers", icon: Users, path: "/admin/drivers" },
      { name: "Shipments", icon: Package, path: "/admin/shipments" },
      { name: "Live Tracking", icon: MapPinned, path: "/admin/tracking" },
      { name: "Maintenance", icon: Wrench, path: "/admin/maintenance" },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      { name: "Reports & Analytics", icon: BarChart3, path: "/admin/reports" },
      { name: "Staff Management", icon: ShieldCheck, path: "/admin/staff" },
      { name: "Settings", icon: Settings, path: "/admin/settings" },
    ],
  },
];

function Sidebar({
  activePath = "/admin",
  collapsed = false,
  onToggle,
  onNavigate,
  onLogout,
}) {
  return (
    <aside className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
      {/* BRANDING */}
      <div className="sidebar-brand">
        <FleetFlowLogo
          className="sidebar-brand-logo"
          showTagline={false}
          animated={false}
        />

        {!collapsed && (
          <div className="sidebar-brand-copy">
            <p className="sidebar-brand-motto">
              Moving your business forward.
            </p>

            <span className="sidebar-brand-description">
              Your fleet. Your deliveries. Your operations.
            </span>
          </div>
        )}
      </div>

      {/* COLLAPSE BUTTON */}
      <button
        className="sidebar-collapse"
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        type="button"
      >
        {collapsed ? (
          <ChevronRight size={17} />
        ) : (
          <ChevronLeft size={17} />
        )}
      </button>

      {/* NAVIGATION */}
      <div className="sidebar-navigation">
        {navigationItems.map((section) => (
          <div className="sidebar-section" key={section.label}>
            {!collapsed && (
              <p className="sidebar-section-label">{section.label}</p>
            )}

            {section.items.map((item) => {
              const Icon = item.icon;
              const active = activePath === item.path;

              return (
                <button
                  key={item.name}
                  type="button"
                  className={`sidebar-link ${active ? "active" : ""}`}
                  onClick={() => onNavigate?.(item.path)}
                  title={collapsed ? item.name : ""}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={19} strokeWidth={1.9} />

                  {!collapsed && <span>{item.name}</span>}

                  {active && (
                    <span className="sidebar-active-indicator" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">
        <div className="sidebar-status">
          <span className="sidebar-status-dot" />

          {!collapsed && <span>System operational</span>}
        </div>

        <button
          type="button"
          className="sidebar-link sidebar-logout"
          onClick={onLogout}
          title={collapsed ? "Sign out" : ""}
        >
          <LogOut size={19} />
          {!collapsed && <span>Sign out</span>}
        </button>

        {!collapsed && (
          <div className="sidebar-version">
            <span>FleetFlow</span>
            <span>Admin Workspace</span>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
