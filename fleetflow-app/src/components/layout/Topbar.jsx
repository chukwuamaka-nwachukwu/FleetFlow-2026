
import { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
  CalendarDays,
  Menu,
} from "lucide-react";

import "./Topbar.css";

function Topbar({ title = "Dashboard", subtitle = "Welcome back" }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const storedUser =
    localStorage.getItem("fleetflowUser") ||
    sessionStorage.getItem("fleetflowUser");

  let user = {};

  try {
    user = storedUser ? JSON.parse(storedUser) : {};
  } catch {
    user = {};
  }

  const displayName = user.name || "Administrator";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const currentDate = new Intl.DateTimeFormat("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const handleLogout = () => {
    localStorage.removeItem("fleetflowToken");
    localStorage.removeItem("fleetflowUser");
    sessionStorage.removeItem("fleetflowToken");
    sessionStorage.removeItem("fleetflowUser");

    window.location.href = "/login";
  };

  return (
    <header className="topbar">
      <div className="topbar-heading">
        <div>
          <p className="topbar-eyebrow">FLEETFLOW WORKSPACE</p>
          <h1>{title}</h1>
          <p className="topbar-subtitle">{subtitle}</p>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="topbar-date">
          <CalendarDays size={16} />
          <span>{currentDate}</span>
        </div>

        <div className="topbar-search">
          <Search size={17} />
          <input
            type="search"
            placeholder="Search anything..."
            aria-label="Search dashboard"
          />
          <span className="topbar-shortcut">⌘ K</span>
        </div>

        <div className="topbar-dropdown-wrapper">
          <button
            className="topbar-icon-button"
            onClick={() =>
              setNotificationsOpen((previous) => !previous)
            }
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
          >
            <Bell size={19} />
            <span className="topbar-notification-dot" />
          </button>

          {notificationsOpen && (
            <div className="topbar-dropdown notification-dropdown">
              <div className="topbar-dropdown-heading">
                <div>
                  <h3>Notifications</h3>
                  <p>Stay updated with FleetFlow</p>
                </div>
                <span className="notification-count">2</span>
              </div>

              <div className="notification-item">
                <span className="notification-indicator blue" />
                <div>
                  <strong>Fleet overview</strong>
                  <p>Check your latest fleet activity.</p>
                  <small>Just now</small>
                </div>
              </div>

              <div className="notification-item">
                <span className="notification-indicator orange" />
                <div>
                  <strong>Maintenance reminder</strong>
                  <p>A vehicle requires maintenance review.</p>
                  <small>Today</small>
                </div>
              </div>

              <div className="notification-footer">
                Notifications are currently sample data.
              </div>
            </div>
          )}
        </div>

        <div className="topbar-profile-wrapper">
          <button
            className="topbar-profile"
            onClick={() => setProfileOpen((previous) => !previous)}
            aria-expanded={profileOpen}
          >
            <div className="topbar-avatar">
              {initials || "AD"}
            </div>

            <div className="topbar-profile-info">
              <strong>{displayName}</strong>
              <span>Administrator</span>
            </div>

            <ChevronDown size={16} className="topbar-profile-chevron" />
          </button>

          {profileOpen && (
            <div className="topbar-dropdown profile-dropdown">
              <div className="profile-dropdown-header">
                <div className="topbar-avatar">
                  {initials || "AD"}
                </div>
                <div>
                  <strong>{displayName}</strong>
                  <span>{user.email || "Admin account"}</span>
                </div>
              </div>

              <button
                className="profile-dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  window.location.href = "/admin/settings";
                }}
              >
                <UserRound size={17} />
                My Profile
              </button>

              <button
                className="profile-dropdown-item"
                onClick={() => {
                  setProfileOpen(false);
                  window.location.href = "/admin/settings";
                }}
              >
                <Settings size={17} />
                Account Settings
              </button>

              <button
                className="profile-dropdown-item logout-item"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
