
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import {
  Truck,
  Plus,
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  Check,
  ChevronDown,
  Fuel,
  Gauge,
  CalendarDays,
  MapPin,
  CircleDot,
  ArrowUpRight,
  CarFront,
  Wrench,
  Clock3,
  FileText,
} from "lucide-react";

import "./FleetManagement.css";

const initialVehicles = [
  {
    id: "FF-VH-001",
    name: "Mercedes-Benz Actros",
    plate: "LAG-482-KJ",
    type: "Heavy Duty Truck",
    model: "2024",
    driver: "Michael Johnson",
    location: "Lagos, Nigeria",
    status: "In Use",
    fuel: "78%",
    mileage: "42,850 km",
    lastService: "12 Nov 2026",
    color: "blue",
  },
  {
    id: "FF-VH-002",
    name: "Toyota Hilux",
    plate: "ABJ-291-RT",
    type: "Pickup Truck",
    model: "2023",
    driver: "Daniel Williams",
    location: "Abuja, Nigeria",
    status: "Available",
    fuel: "92%",
    mileage: "28,400 km",
    lastService: "24 Nov 2026",
    color: "cyan",
  },
  {
    id: "FF-VH-003",
    name: "Ford Transit",
    plate: "LAG-673-MN",
    type: "Delivery Van",
    model: "2022",
    driver: "Not Assigned",
    location: "Ikeja, Lagos",
    status: "Maintenance",
    fuel: "35%",
    mileage: "65,120 km",
    lastService: "02 Dec 2026",
    color: "orange",
  },
  {
    id: "FF-VH-004",
    name: "Isuzu NQR",
    plate: "OGN-184-LK",
    type: "Medium Duty Truck",
    model: "2024",
    driver: "Samuel Brown",
    location: "Ogun State, Nigeria",
    status: "In Use",
    fuel: "64%",
    mileage: "19,760 km",
    lastService: "18 Nov 2026",
    color: "purple",
  },
  {
    id: "FF-VH-005",
    name: "Mitsubishi Canter",
    plate: "LAG-839-XY",
    type: "Light Duty Truck",
    model: "2021",
    driver: "Not Assigned",
    location: "Lekki, Lagos",
    status: "Available",
    fuel: "86%",
    mileage: "71,300 km",
    lastService: "28 Nov 2026",
    color: "green",
  },
  {
    id: "FF-VH-006",
    name: "Hyundai H100",
    plate: "KAD-502-PL",
    type: "Delivery Pickup",
    model: "2023",
    driver: "Peter Adams",
    location: "Kaduna, Nigeria",
    status: "In Use",
    fuel: "51%",
    mileage: "34,600 km",
    lastService: "15 Nov 2026",
    color: "blue",
  },
];

const emptyVehicle = {
  name: "",
  plate: "",
  type: "Heavy Duty Truck",
  model: "",
  driver: "",
  location: "",
  status: "Available",
  fuel: "100%",
  mileage: "0 km",
  lastService: "Not serviced",
  color: "blue",
};

function StatCard({ icon: Icon, label, value, detail, color }) {
  return (
    <motion.div
      className="fleet-stat-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <div className="fleet-stat-top">
        <div className={`fleet-stat-icon ${color}`}>
          <Icon size={21} />
        </div>

        <span className="fleet-stat-detail">
          <ArrowUpRight size={14} />
          {detail}
        </span>
      </div>

      <div className="fleet-stat-value">{value}</div>
      <div className="fleet-stat-label">{label}</div>
    </motion.div>
  );
}

function StatusBadge({ status }) {
  const statusClass = status
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <span className={`fleet-status-badge ${statusClass}`}>
      <span />
      {status}
    </span>
  );
}

function VehicleForm({
  vehicle,
  onClose,
  onSave,
  isEditing,
}) {
  const [formData, setFormData] = useState(
    vehicle || emptyVehicle
  );

  const updateField = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  function handleSubmit(event) {
    event.preventDefault();

    onSave({
      ...formData,
      plate: formData.plate.trim().toUpperCase(),
    });
  }

  return (
    <motion.div
      className="fleet-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        className="fleet-modal"
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.25 }}
      >
        <div className="fleet-modal-header">
          <div>
            <span className="fleet-modal-eyebrow">
              VEHICLE INFORMATION
            </span>

            <h2>
              {isEditing ? "Edit vehicle" : "Add new vehicle"}
            </h2>

            <p>
              {isEditing
                ? "Update the vehicle's information."
                : "Enter the details of the vehicle you want to register."}
            </p>
          </div>

          <button
            type="button"
            className="fleet-icon-button"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={19} />
          </button>
        </div>

        <form className="fleet-vehicle-form" onSubmit={handleSubmit}>
          <div className="fleet-form-grid">
            <div className="fleet-form-field full">
              <label htmlFor="vehicle-name">Vehicle name *</label>

              <input
                id="vehicle-name"
                value={formData.name}
                onChange={(event) =>
                  updateField("name", event.target.value)
                }
                placeholder="e.g. Mercedes-Benz Actros"
                required
              />
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-plate">
                Registration number *
              </label>

              <input
                id="vehicle-plate"
                value={formData.plate}
                onChange={(event) =>
                  updateField("plate", event.target.value)
                }
                placeholder="e.g. LAG-482-KJ"
                required
              />
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-model">Model year *</label>

              <input
                id="vehicle-model"
                type="number"
                min="1980"
                max="2035"
                value={formData.model}
                onChange={(event) =>
                  updateField("model", event.target.value)
                }
                placeholder="e.g. 2024"
                required
              />
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-type">Vehicle type *</label>

              <select
                id="vehicle-type"
                value={formData.type}
                onChange={(event) =>
                  updateField("type", event.target.value)
                }
              >
                <option>Heavy Duty Truck</option>
                <option>Medium Duty Truck</option>
                <option>Light Duty Truck</option>
                <option>Pickup Truck</option>
                <option>Delivery Van</option>
                <option>Delivery Pickup</option>
                <option>Other</option>
              </select>
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-status">Vehicle status</label>

              <select
                id="vehicle-status"
                value={formData.status}
                onChange={(event) =>
                  updateField("status", event.target.value)
                }
              >
                <option>Available</option>
                <option>In Use</option>
                <option>Maintenance</option>
              </select>
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-driver">Assigned driver</label>

              <input
                id="vehicle-driver"
                value={formData.driver}
                onChange={(event) =>
                  updateField("driver", event.target.value)
                }
                placeholder="Enter driver name"
              />
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-location">Current location</label>

              <input
                id="vehicle-location"
                value={formData.location}
                onChange={(event) =>
                  updateField("location", event.target.value)
                }
                placeholder="e.g. Lagos, Nigeria"
              />
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-fuel">Fuel level</label>

              <input
                id="vehicle-fuel"
                value={formData.fuel}
                onChange={(event) =>
                  updateField("fuel", event.target.value)
                }
                placeholder="e.g. 80%"
              />
            </div>

            <div className="fleet-form-field">
              <label htmlFor="vehicle-mileage">Mileage</label>

              <input
                id="vehicle-mileage"
                value={formData.mileage}
                onChange={(event) =>
                  updateField("mileage", event.target.value)
                }
                placeholder="e.g. 25,000 km"
              />
            </div>
          </div>

          <div className="fleet-form-actions">
            <button
              type="button"
              className="fleet-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="fleet-primary-button"
            >
              <Check size={17} />
              {isEditing ? "Save changes" : "Register vehicle"}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

function VehicleDetails({ vehicle, onClose, onEdit }) {
  return (
    <motion.div
      className="fleet-modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <motion.div
        className="fleet-modal fleet-details-modal"
        initial={{ opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
      >
        <div className="fleet-modal-header">
          <div>
            <span className="fleet-modal-eyebrow">
              VEHICLE PROFILE
            </span>
            <h2>{vehicle.name}</h2>
            <p>{vehicle.id}</p>
          </div>

          <button
            type="button"
            className="fleet-icon-button"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={19} />
          </button>
        </div>

        <div className="fleet-details-hero">
          <div className="fleet-details-truck">
            <Truck size={48} />
          </div>

          <div>
            <h3>{vehicle.plate}</h3>
            <p>{vehicle.type} · {vehicle.model}</p>
          </div>

          <StatusBadge status={vehicle.status} />
        </div>

        <div className="fleet-details-grid">
          <div>
            <span>Assigned driver</span>
            <strong>{vehicle.driver || "Not Assigned"}</strong>
          </div>

          <div>
            <span>Current location</span>
            <strong>{vehicle.location || "Not recorded"}</strong>
          </div>

          <div>
            <span>Fuel level</span>
            <strong>{vehicle.fuel}</strong>
          </div>

          <div>
            <span>Total mileage</span>
            <strong>{vehicle.mileage}</strong>
          </div>

          <div>
            <span>Last service</span>
            <strong>{vehicle.lastService}</strong>
          </div>

          <div>
            <span>Vehicle ID</span>
            <strong>{vehicle.id}</strong>
          </div>
        </div>

        <div className="fleet-form-actions">
          <button
            type="button"
            className="fleet-cancel-button"
            onClick={onClose}
          >
            Close
          </button>

          <button
            type="button"
            className="fleet-primary-button"
            onClick={() => onEdit(vehicle)}
          >
            <Pencil size={16} />
            Edit vehicle
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function VehicleMenu({ vehicle, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fleet-menu-wrapper">
      <button
        type="button"
        className="fleet-icon-button fleet-menu-trigger"
        onClick={() => setOpen((current) => !current)}
        aria-label={`Actions for ${vehicle.name}`}
        aria-expanded={open}
      >
        <MoreHorizontal size={19} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fleet-action-menu"
            initial={{ opacity: 0, y: -5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.96 }}
          >
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onView(vehicle);
              }}
            >
              <Eye size={15} />
              View details
            </button>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onEdit(vehicle);
              }}
            >
              <Pencil size={15} />
              Edit vehicle
            </button>

            <button
              type="button"
              className="delete-action"
              onClick={() => {
                setOpen(false);
                onDelete(vehicle);
              }}
            >
              <Trash2 size={15} />
              Delete vehicle
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FleetManagement() {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const searchValue = search.toLowerCase();

      const matchesSearch = [
        vehicle.name,
        vehicle.plate,
        vehicle.id,
        vehicle.driver,
        vehicle.location,
        vehicle.type,
      ].some((value) =>
        String(value || "").toLowerCase().includes(searchValue)
      );

      const matchesFilter =
        activeFilter === "All" ||
        vehicle.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [vehicles, search, activeFilter]);

  const totalVehicles = vehicles.length;
  const availableVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Available"
  ).length;

  const inUseVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "In Use"
  ).length;

  const maintenanceVehicles = vehicles.filter(
    (vehicle) => vehicle.status === "Maintenance"
  ).length;

  function handleAddVehicle(vehicleData) {
    const newVehicle = {
      ...vehicleData,
      id: `FF-VH-${String(Date.now()).slice(-6)}`,
    };

    setVehicles((current) => [newVehicle, ...current]);
    setModal(null);
  }

  function handleEditVehicle(vehicleData) {
    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle.id === vehicleData.id
          ? { ...vehicleData }
          : vehicle
      )
    );

    setModal(null);
    setSelectedVehicle(null);
  }

  function handleDeleteVehicle(vehicle) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${vehicle.name} (${vehicle.plate})?`
    );

    if (!confirmed) return;

    setVehicles((current) =>
      current.filter((item) => item.id !== vehicle.id)
    );
  }

  function openEditModal(vehicle) {
    setSelectedVehicle(vehicle);
    setModal("edit");
  }

  function handleSaveVehicle(vehicleData) {
    if (modal === "edit") {
      handleEditVehicle(vehicleData);
    } else {
      handleAddVehicle(vehicleData);
    }
  }

  return (
    <motion.div
      className="fleet-management-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="fleet-page-header">
        <div>
          <div className="fleet-breadcrumb">
            <span>Admin</span>
            <span>/</span>
            <strong>Fleet Management</strong>
          </div>

          <h1>Fleet Management</h1>

          <p>
            Monitor, manage and maintain all vehicles across your
            operations.
          </p>
        </div>

        <button
          type="button"
          className="fleet-primary-button fleet-add-button"
          onClick={() => {
            setSelectedVehicle(null);
            setModal("add");
          }}
        >
          <Plus size={18} />
          Add vehicle
        </button>
      </div>

      <div className="fleet-stats-grid">
        <StatCard
          icon={Truck}
          label="Total vehicles"
          value={totalVehicles}
          detail="Fleet size"
          color="blue"
        />

        <StatCard
          icon={Check}
          label="Available"
          value={availableVehicles}
          detail="Ready for use"
          color="green"
        />

        <StatCard
          icon={Gauge}
          label="Currently in use"
          value={inUseVehicles}
          detail="On the road"
          color="cyan"
        />

        <StatCard
          icon={Wrench}
          label="Under maintenance"
          value={maintenanceVehicles}
          detail="Service required"
          color="orange"
        />
      </div>

      <section className="fleet-content-card">
        <div className="fleet-content-heading">
          <div>
            <h2>Vehicle inventory</h2>
            <p>
              View and manage all registered fleet vehicles.
            </p>
          </div>

          <span className="fleet-record-count">
            {filteredVehicles.length} vehicles
          </span>
        </div>

        <div className="fleet-toolbar">
          <div className="fleet-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search vehicles, registration or driver..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="fleet-filter-control">
            <SlidersHorizontal size={16} />

            <select
              value={activeFilter}
              onChange={(event) =>
                setActiveFilter(event.target.value)
              }
              aria-label="Filter vehicles by status"
            >
              <option value="All">All statuses</option>
              <option value="Available">Available</option>
              <option value="In Use">In Use</option>
              <option value="Maintenance">Maintenance</option>
            </select>

            <ChevronDown size={15} />
          </div>
        </div>

        <div className="fleet-table-container">
          <table className="fleet-table">
            <thead>
              <tr>
                <th>VEHICLE</th>
                <th>REGISTRATION</th>
                <th>DRIVER</th>
                <th>LOCATION</th>
                <th>STATUS</th>
                <th>FUEL</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>
                    <div className="fleet-vehicle-cell">
                      <div
                        className={`fleet-vehicle-avatar ${vehicle.color}`}
                      >
                        <Truck size={21} />
                      </div>

                      <div>
                        <strong>{vehicle.name}</strong>
                        <span>{vehicle.type}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="fleet-plate">
                      {vehicle.plate}
                    </span>
                    <span className="fleet-id">
                      {vehicle.id}
                    </span>
                  </td>

                  <td>
                    <span className="fleet-driver-name">
                      {vehicle.driver}
                    </span>
                  </td>

                  <td>
                    <span className="fleet-location">
                      <MapPin size={13} />
                      {vehicle.location}
                    </span>
                  </td>

                  <td>
                    <StatusBadge status={vehicle.status} />
                  </td>

                  <td>
                    <div className="fleet-fuel">
                      <div className="fleet-fuel-bar">
                        <span
                          style={{
                            width: vehicle.fuel,
                          }}
                        />
                      </div>

                      <span>{vehicle.fuel}</span>
                    </div>
                  </td>

                  <td>
                    <VehicleMenu
                      vehicle={vehicle}
                      onView={(item) => {
                        setSelectedVehicle(item);
                        setModal("details");
                      }}
                      onEdit={openEditModal}
                      onDelete={handleDeleteVehicle}
                    />
                  </td>
                </tr>
              ))}

              {filteredVehicles.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="fleet-empty-state">
                      <Truck size={35} />
                      <h3>No vehicles found</h3>
                      <p>
                        Try another search or change your status filter.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearch("");
                          setActiveFilter("All");
                        }}
                      >
                        Clear filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="fleet-table-footer">
          <span>
            Showing {filteredVehicles.length} of {totalVehicles} vehicles
          </span>

          <span>
            <CircleDot size={11} />
            Demo inventory
          </span>
        </div>
      </section>

      <div className="fleet-bottom-grid">
        <div className="fleet-info-card">
          <div className="fleet-info-icon">
            <CalendarDays size={20} />
          </div>

          <div>
            <h3>Service records</h3>
            <p>
              Keep vehicle maintenance schedules and service
              history organised.
            </p>
          </div>

          <FileText size={18} className="fleet-info-arrow" />
        </div>

        <div className="fleet-info-card">
          <div className="fleet-info-icon">
            <Fuel size={20} />
          </div>

          <div>
            <h3>Fuel monitoring</h3>
            <p>
              Review fuel levels and identify vehicles that may
              need refuelling.
            </p>
          </div>

          <ArrowUpRight size={18} className="fleet-info-arrow" />
        </div>

        <div className="fleet-info-card">
          <div className="fleet-info-icon">
            <Clock3 size={20} />
          </div>

          <div>
            <h3>Fleet availability</h3>
            <p>
              Monitor vehicle readiness before assigning new
              deliveries.
            </p>
          </div>

          <CarFront size={18} className="fleet-info-arrow" />
        </div>
      </div>

      <AnimatePresence>
        {(modal === "add" || modal === "edit") && (
          <VehicleForm
            vehicle={selectedVehicle || emptyVehicle}
            isEditing={modal === "edit"}
            onClose={() => {
              setModal(null);
              setSelectedVehicle(null);
            }}
            onSave={handleSaveVehicle}
          />
        )}

        {modal === "details" && selectedVehicle && (
          <VehicleDetails
            vehicle={selectedVehicle}
            onClose={() => {
              setModal(null);
              setSelectedVehicle(null);
            }}
            onEdit={(vehicle) => openEditModal(vehicle)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
