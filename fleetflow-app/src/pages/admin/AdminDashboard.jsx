
import {
  Truck,
  Users,
  Package,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  MapPin,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  Fuel,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import FleetFlowLogo from "../../components/common/FleetFlowLogo";

import "./AdminDashboard.css";

const statistics = [
  {
    title: "Total Vehicles",
    value: "248",
    change: "+12.5%",
    description: "Compared to last month",
    icon: Truck,
    color: "blue",
    trend: "up",
  },
  {
    title: "Active Drivers",
    value: "186",
    change: "+8.2%",
    description: "Compared to last month",
    icon: Users,
    color: "cyan",
    trend: "up",
  },
  {
    title: "Active Shipments",
    value: "1,284",
    change: "+18.4%",
    description: "Compared to last month",
    icon: Package,
    color: "purple",
    trend: "up",
  },
  {
    title: "Delivery Success",
    value: "96.8%",
    change: "+2.4%",
    description: "Compared to last month",
    icon: Activity,
    color: "green",
    trend: "up",
  },
];

const weeklyActivity = [
  { day: "Mon", shipments: 65, deliveries: 48 },
  { day: "Tue", shipments: 82, deliveries: 60 },
  { day: "Wed", shipments: 72, deliveries: 55 },
  { day: "Thu", shipments: 95, deliveries: 72 },
  { day: "Fri", shipments: 110, deliveries: 88 },
  { day: "Sat", shipments: 86, deliveries: 66 },
  { day: "Sun", shipments: 58, deliveries: 43 },
];

const vehicles = [
  {
    name: "Mercedes-Benz Actros",
    plate: "LAG-482-KJ",
    type: "Heavy Duty Truck",
    status: "On Trip",
    percentage: 85,
    color: "blue",
  },
  {
    name: "Toyota Hilux",
    plate: "ABC-219-DE",
    type: "Pickup Truck",
    status: "Available",
    percentage: 100,
    color: "green",
  },
  {
    name: "Ford Transit",
    plate: "LSD-731-XY",
    type: "Delivery Van",
    status: "Maintenance",
    percentage: 25,
    color: "orange",
  },
  {
    name: "Isuzu NQR",
    plate: "KJA-903-PL",
    type: "Medium Duty Truck",
    status: "On Trip",
    percentage: 68,
    color: "blue",
  },
];

const shipments = [
  {
    id: "FF-2026-001",
    destination: "Victoria Island, Lagos",
    driver: "Daniel Okafor",
    vehicle: "LAG-482-KJ",
    date: "06 Dec, 2026",
    status: "In Transit",
    color: "transit",
  },
  {
    id: "FF-2026-002",
    destination: "Ikeja, Lagos",
    driver: "Michael James",
    vehicle: "ABC-219-DE",
    date: "06 Dec, 2026",
    status: "Delivered",
    color: "delivered",
  },
  {
    id: "FF-2026-003",
    destination: "Ibadan, Oyo",
    driver: "Samuel Adeyemi",
    vehicle: "KJA-903-PL",
    date: "06 Dec, 2026",
    status: "Pending",
    color: "pending",
  },
  {
    id: "FF-2026-004",
    destination: "Abuja, FCT",
    driver: "David Emmanuel",
    vehicle: "LSD-731-XY",
    date: "05 Dec, 2026",
    status: "Delayed",
    color: "delayed",
  },
];

const maintenanceAlerts = [
  {
    title: "Ford Transit",
    detail: "Scheduled servicing required",
    time: "Due today",
    icon: Wrench,
    color: "orange",
  },
  {
    title: "Mercedes-Benz Actros",
    detail: "Vehicle document renewal approaching",
    time: "Due in 3 days",
    icon: AlertTriangle,
    color: "red",
  },
  {
    title: "Fuel monitoring",
    detail: "Vehicle KJA-903-PL needs fuel review",
    time: "Needs attention",
    icon: Fuel,
    color: "blue",
  },
];

function StatCard({ item }) {
  const Icon = item.icon;
  const TrendIcon =
    item.trend === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <article className="admin-stat-card">
      <div className="admin-stat-top">
        <div className={`admin-stat-icon ${item.color}`}>
          <Icon size={21} />
        </div>

        <button
          className="admin-more-button"
          aria-label={`More options for ${item.title}`}
          title={item.title}
        >
          <MoreHorizontal size={19} />
        </button>
      </div>

      <p className="admin-stat-title">{item.title}</p>

      <div className="admin-stat-value-row">
        <h3>{item.value}</h3>

        <span className={`admin-stat-change ${item.trend}`}>
          <TrendIcon size={13} />
          {item.change}
        </span>
      </div>

      <p className="admin-stat-description">
        {item.description}
      </p>
    </article>
  );
}

function ActivityChart() {
  const maximum = Math.max(
    ...weeklyActivity.map((item) => item.shipments)
  );

  return (
    <section className="admin-panel admin-activity-panel">
      <div className="admin-panel-heading">
        <div>
          <h3>Shipment Activity</h3>
          <p>Weekly shipment and delivery performance</p>
        </div>

        <button className="admin-period-button">
          This Week
          <ArrowRight size={14} />
        </button>
      </div>

      <div className="admin-chart-summary">
        <div>
          <span className="chart-summary-label">
            Total Shipments
          </span>
          <strong>568</strong>
          <span className="chart-summary-positive">
            <TrendingUp size={13} />
            12.8%
          </span>
        </div>

        <div>
          <span className="chart-summary-label">
            Successful Deliveries
          </span>
          <strong>432</strong>
        </div>
      </div>

      <div className="admin-chart">
        <div className="admin-chart-grid">
          <span>120</span>
          <span>90</span>
          <span>60</span>
          <span>30</span>
          <span>0</span>
        </div>

        <div className="admin-chart-bars">
          {weeklyActivity.map((item) => (
            <div className="admin-chart-column" key={item.day}>
              <div className="admin-chart-bar-group">
                <div
                  className="admin-chart-bar shipments-bar"
                  style={{
                    height: `${(item.shipments / maximum) * 100}%`,
                  }}
                  title={`${item.shipments} shipments`}
                />

                <div
                  className="admin-chart-bar deliveries-bar"
                  style={{
                    height: `${(item.deliveries / maximum) * 100}%`,
                  }}
                  title={`${item.deliveries} deliveries`}
                />
              </div>

              <span>{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="admin-chart-legend">
        <span>
          <i className="legend-blue" />
          Shipments
        </span>

        <span>
          <i className="legend-cyan" />
          Deliveries
        </span>
      </div>
    </section>
  );
}

function VehicleOverview() {
  return (
    <section className="admin-panel admin-vehicle-panel">
      <div className="admin-panel-heading">
        <div>
          <h3>Vehicle Overview</h3>
          <p>Current fleet availability</p>
        </div>

        <button
          className="admin-text-link"
          onClick={() => window.location.assign("/admin/fleet")}
        >
          View fleet <ArrowRight size={14} />
        </button>
      </div>

      <div className="admin-vehicle-summary">
        <div>
          <strong>248</strong>
          <span>Total vehicles</span>
        </div>

        <div>
          <strong>174</strong>
          <span>Operational</span>
        </div>

        <div>
          <strong>12</strong>
          <span>Unavailable</span>
        </div>
      </div>

      <div className="admin-vehicle-list">
        {vehicles.map((vehicle) => (
          <div className="admin-vehicle-item" key={vehicle.plate}>
            <div className="admin-vehicle-icon">
              <Truck size={19} />
            </div>

            <div className="admin-vehicle-info">
              <strong>{vehicle.name}</strong>
              <span>
                {vehicle.plate} · {vehicle.type}
              </span>

              <div className="admin-vehicle-progress">
                <div
                  className={`admin-vehicle-progress-fill ${vehicle.color}`}
                  style={{ width: `${vehicle.percentage}%` }}
                />
              </div>
            </div>

            <span className={`admin-vehicle-status ${vehicle.color}`}>
              {vehicle.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecentShipments() {
  return (
    <section className="admin-panel admin-shipments-panel">
      <div className="admin-panel-heading">
        <div>
          <h3>Recent Shipments</h3>
          <p>Keep track of your latest deliveries</p>
        </div>

        <button
          className="admin-text-link"
          onClick={() => window.location.assign("/admin/shipments")}
        >
          View all <ArrowRight size={14} />
        </button>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-shipments-table">
          <thead>
            <tr>
              <th>Shipment ID</th>
              <th>Destination</th>
              <th>Driver</th>
              <th>Vehicle</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.id}>
                <td>
                  <strong className="admin-shipment-id">
                    {shipment.id}
                  </strong>
                </td>

                <td>
                  <span className="admin-destination">
                    <MapPin size={13} />
                    {shipment.destination}
                  </span>
                </td>

                <td>{shipment.driver}</td>
                <td>{shipment.vehicle}</td>
                <td>{shipment.date}</td>

                <td>
                  <span
                    className={`admin-shipment-status ${shipment.color}`}
                  >
                    <i />
                    {shipment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-mobile-shipments">
        {shipments.map((shipment) => (
          <article
            className="admin-mobile-shipment-card"
            key={shipment.id}
          >
            <div className="admin-mobile-shipment-top">
              <strong>{shipment.id}</strong>

              <span
                className={`admin-shipment-status ${shipment.color}`}
              >
                <i />
                {shipment.status}
              </span>
            </div>

            <p>
              <MapPin size={13} />
              {shipment.destination}
            </p>

            <div>
              <span>{shipment.driver}</span>
              <span>{shipment.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function MaintenancePanel() {
  return (
    <section className="admin-panel admin-maintenance-panel">
      <div className="admin-panel-heading">
        <div>
          <h3>Operational Alerts</h3>
          <p>Items that may need your attention</p>
        </div>

        <span className="admin-alert-count">03</span>
      </div>

      <div className="admin-alert-list">
        {maintenanceAlerts.map((alert) => {
          const Icon = alert.icon;

          return (
            <div className="admin-alert-item" key={alert.title}>
              <div className={`admin-alert-icon ${alert.color}`}>
                <Icon size={17} />
              </div>

              <div className="admin-alert-content">
                <strong>{alert.title}</strong>
                <p>{alert.detail}</p>

                <span>
                  <Clock3 size={12} />
                  {alert.time}
                </span>
              </div>

              <button
                className="admin-alert-more"
                aria-label={`View ${alert.title} alert`}
              >
                <MoreHorizontal size={18} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="admin-alert-footer">
        <CheckCircle2 size={15} />
        Stay on top of your fleet operations.
      </div>
    </section>
  );
}

function AdminDashboard() {
  return (
    <DashboardLayout
      title="Dashboard Overview"
      subtitle="Here's what's happening across your fleet today."
    >
      <div className="admin-dashboard">
        <div className="admin-welcome-banner">
          <div className="admin-welcome-content">
            <span>FLEET OPERATIONS</span>

            <h2>Good to see you again!</h2>

            <p>
              Monitor your vehicles, drivers and deliveries
              from one central workspace.
            </p>
          </div>

          {/* Official FleetFlow brand logo */}
          <div className="admin-welcome-art">
            <div className="admin-welcome-glow" />

            <FleetFlowLogo
              className="admin-dashboard-logo"
              showTagline={false}
              animated={false}
            />
          </div>

          <div className="admin-welcome-decoration one" />
          <div className="admin-welcome-decoration two" />
        </div>

        <div className="admin-section-heading">
          <div>
            <h2>Performance Overview</h2>
            <p>Your fleet performance at a glance</p>
          </div>

          <span className="admin-live-indicator">
            <i />
            Live overview
          </span>
        </div>

        <div className="admin-stats-grid">
          {statistics.map((item) => (
            <StatCard item={item} key={item.title} />
          ))}
        </div>

        <div className="admin-primary-grid">
          <ActivityChart />
          <VehicleOverview />
        </div>

        <div className="admin-secondary-grid">
          <RecentShipments />
          <MaintenancePanel />
        </div>

        <footer className="admin-dashboard-footer">
          <span>© 2026 FleetFlow. All rights reserved.</span>
          <span>FLEET & LOGISTICS MANAGEMENT</span>
        </footer>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;
