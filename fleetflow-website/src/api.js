/* =====================================================================
   FleetFlow API layer
   ---------------------------------------------------------------------
   ONE place that connects the website to the Spring Boot + PostgreSQL
   backend. Set VITE_API_URL in .env and every screen switches from sample
   data to your teammates' real endpoints. Change the paths in PATHS if
   their routes are different. See API_CONTRACT.md for the JSON shapes.
   ===================================================================== */

const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

export const API_URL = String(env.VITE_API_URL || "").replace(/\/$/, "");
export const WS_URL = env.VITE_WS_URL || (API_URL ? `${API_URL.replace(/^http/, "ws")}/ws/locations` : "");
/* Sample data is used until VITE_API_URL is set (or if VITE_USE_MOCK=true). */
export const USE_MOCK = !API_URL || env.VITE_USE_MOCK === "true";

export const PATHS = {
  login: "/api/auth/login",
  vehicles: "/api/vehicles",
  drivers: "/api/drivers",
  deliveries: "/api/deliveries",
  shipments: "/api/shipments",
  alerts: "/api/alerts",
  summary: "/api/dashboard/summary",
  locations: "/api/locations/latest",
};

/* ---------- Status vocabulary shared with the backend (enum names) ---------- */
export const STATUS = {
  ASSIGNED: { label: "Assigned", n: 0 },
  PICKED_UP: { label: "Picked up", n: 1 },
  IN_TRANSIT: { label: "In transit", n: 2 },
  DELAYED: { label: "Delayed", n: 3 },
  DELIVERED: { label: "Delivered", n: 4 },
  AVAILABLE: { label: "Available", n: 4 },
  ON_TRIP: { label: "On trip", n: 2 },
  OFF_DUTY: { label: "Off duty", n: 5 },
  MAINTENANCE_DUE: { label: "Service due", n: 6 },
  IN_SERVICE: { label: "In service", n: 1 },
};
export const ROLES = { ADMIN: "Administrator", FLEET_MANAGER: "Fleet manager", DISPATCHER: "Dispatcher", DRIVER: "Driver" };
export const normaliseRole = (r) => String(r || "").replace(/^ROLE_/, "").toUpperCase();

/* ---------- Session (JWT) ---------- */
const KEY = "fleetflow-session";
export function getSession() {
  try { return JSON.parse(sessionStorage.getItem(KEY) || localStorage.getItem(KEY) || "null"); } catch { return null; }
}
export function saveSession(session, remember) {
  try {
    (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(session));
  } catch { /* storage unavailable */ }
}
export function clearSession() {
  try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch { /* ignore */ }
}

export class ApiError extends Error {
  constructor(message, status = 0) { super(message); this.status = status; }
}

async function http(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  const s = getSession();
  if (auth && s && s.token) headers.Authorization = `Bearer ${s.token}`;
  let res;
  try {
    res = await fetch(API_URL + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new ApiError("Cannot reach the server. Please check that the backend is running.", 0);
  }
  if (res.status === 401 || res.status === 403) {
    if (!auth) throw new ApiError("Incorrect email or password.", res.status);
    clearSession();
    throw new ApiError(res.status === 401 ? "Your session has ended. Please sign in again." : "You do not have access to this.", res.status);
  }
  if (!res.ok) {
    let msg = `Something went wrong (${res.status}).`;
    try { const j = await res.json(); msg = j.message || j.error || msg; } catch { /* no body */ }
    throw new ApiError(msg, res.status);
  }
  return res.status === 204 ? null : res.json();
}

/* =====================================================================
   SAMPLE DATA: same shape the Spring Boot API should return
   ===================================================================== */
const CITY = {
  Lagos: [6.5244, 3.3792], Ibadan: [7.3775, 3.947], Abeokuta: [7.1475, 3.3619], "Benin City": [6.335, 5.6037],
  "Port Harcourt": [4.8156, 7.0498], Enugu: [6.4584, 7.4976], Abuja: [9.0765, 7.3986], Kaduna: [10.5105, 7.4165],
  Jos: [9.8965, 8.8583], Kano: [12.0022, 8.592],
};
export const CITIES = CITY;
const T = (t) => `2026-12-11T${t}:00`;

export const MOCK = {
  vehicles: [
    { id: 1, plateNumber: "LAG-104-XA", type: "Truck", model: "Isuzu NPR", status: "IN_TRANSIT", nextServiceDate: "2027-01-12", driverId: 1 },
    { id: 2, plateNumber: "ABJ-310-KD", type: "Truck", model: "Hino 300", status: "IN_TRANSIT", nextServiceDate: "2027-02-03", driverId: 2 },
    { id: 3, plateNumber: "PHC-452-RV", type: "Van", model: "Toyota HiAce", status: "IN_TRANSIT", nextServiceDate: "2027-01-28", driverId: 3 },
    { id: 4, plateNumber: "LAG-221-MN", type: "Truck", model: "MAN TGL", status: "MAINTENANCE_DUE", nextServiceDate: "2026-12-14", driverId: null },
    { id: 5, plateNumber: "KAD-087-TT", type: "Van", model: "Ford Transit", status: "IN_TRANSIT", nextServiceDate: "2027-03-09", driverId: 4 },
    { id: 6, plateNumber: "IBD-019-QP", type: "Truck", model: "Mitsubishi Canter", status: "AVAILABLE", nextServiceDate: "2027-02-21", driverId: null },
    { id: 7, plateNumber: "KAN-340-FG", type: "Van", model: "Ford Transit", status: "AVAILABLE", nextServiceDate: "2027-04-02", driverId: 6 },
  ],
  drivers: [
    { id: 1, name: "Tunde Adeyemi", status: "ON_TRIP", licenceExpiry: "2028-04-30", vehicleId: 1 },
    { id: 2, name: "Amina Bello", status: "ON_TRIP", licenceExpiry: "2027-09-15", vehicleId: 2 },
    { id: 3, name: "Chidi Okafor", status: "ON_TRIP", licenceExpiry: "2029-01-08", vehicleId: 3 },
    { id: 4, name: "Ngozi Eze", status: "ON_TRIP", licenceExpiry: "2028-11-22", vehicleId: 5 },
    { id: 5, name: "Ibrahim Musa", status: "OFF_DUTY", licenceExpiry: "2027-06-03", vehicleId: null },
    { id: 6, name: "Fatima Sani", status: "AVAILABLE", licenceExpiry: "2029-03-17", vehicleId: 7 },
  ],
  shipments: [
    { id: 1, ref: "SH-2041", pickup: "Lagos", dropoff: "Ibadan", status: "DELIVERED", driverId: 5, vehicleId: 6, progress: 1, events: [
      { at: T("08:05"), status: "ASSIGNED", note: "Assigned to Ibrahim Musa and IBD-019-QP" }, { at: T("08:42"), status: "PICKED_UP", note: "Picked up at Lagos depot" },
      { at: T("09:30"), status: "IN_TRANSIT", note: "In transit, location updating" }, { at: T("10:15"), status: "DELAYED", note: "Delay alert: heavy traffic" }, { at: T("11:18"), status: "DELIVERED", note: "Delivered and confirmed" }] },
    { id: 2, ref: "SH-2042", pickup: "Abuja", dropoff: "Kaduna", status: "DELAYED", driverId: 2, vehicleId: 2, progress: 0.42, events: [
      { at: T("07:50"), status: "ASSIGNED", note: "Assigned to Amina Bello and ABJ-310-KD" }, { at: T("08:20"), status: "PICKED_UP", note: "Picked up at Abuja hub" },
      { at: T("09:05"), status: "IN_TRANSIT", note: "In transit, location updating" }, { at: T("09:48"), status: "DELAYED", note: "Delay alert: slow traffic" }] },
    { id: 3, ref: "SH-2043", pickup: "Port Harcourt", dropoff: "Enugu", status: "IN_TRANSIT", driverId: 3, vehicleId: 3, progress: 0.6, events: [
      { at: T("06:30"), status: "ASSIGNED", note: "Assigned to Chidi Okafor and PHC-452-RV" }, { at: T("07:10"), status: "PICKED_UP", note: "Picked up at the port" }, { at: T("08:00"), status: "IN_TRANSIT", note: "In transit, location updating" }] },
    { id: 4, ref: "SH-2044", pickup: "Kaduna", dropoff: "Kano", status: "PICKED_UP", driverId: 4, vehicleId: 5, progress: 0.05, events: [
      { at: T("12:10"), status: "ASSIGNED", note: "Assigned to Ngozi Eze and KAD-087-TT" }, { at: T("12:40"), status: "PICKED_UP", note: "Picked up at Kaduna depot" }] },
    { id: 5, ref: "SH-2045", pickup: "Lagos", dropoff: "Abeokuta", status: "IN_TRANSIT", driverId: 1, vehicleId: 1, progress: 0.35, events: [
      { at: T("07:20"), status: "ASSIGNED", note: "Assigned to Tunde Adeyemi and LAG-104-XA" }, { at: T("07:55"), status: "PICKED_UP", note: "Picked up at Lagos depot" }, { at: T("08:30"), status: "IN_TRANSIT", note: "In transit, location updating" }] },
    { id: 6, ref: "SH-2046", pickup: "Kano", dropoff: "Jos", status: "DELIVERED", driverId: 6, vehicleId: 7, progress: 1, events: [
      { at: T("05:40"), status: "ASSIGNED", note: "Assigned to Fatima Sani and KAN-340-FG" }, { at: T("06:10"), status: "PICKED_UP", note: "Picked up in Kano" }, { at: T("07:00"), status: "IN_TRANSIT", note: "In transit, location updating" }, { at: T("10:35"), status: "DELIVERED", note: "Delivered and confirmed" }] },
  ],
  alerts: [
    { id: 1, type: "DELAY", severity: "WARNING", shipmentRef: "SH-2042", vehiclePlate: "ABJ-310-KD", message: "Delivery is behind plan because of slow traffic", at: T("09:48"), resolved: false },
    { id: 2, type: "MAINTENANCE", severity: "CRITICAL", shipmentRef: null, vehiclePlate: "LAG-221-MN", message: "Service due this week: oil change and brake check", at: T("08:00"), resolved: false },
    { id: 3, type: "DELAY", severity: "WARNING", shipmentRef: "SH-2041", vehiclePlate: "IBD-019-QP", message: "Heavy traffic on the Lagos–Ibadan road", at: T("10:15"), resolved: true },
    { id: 4, type: "MAINTENANCE", severity: "INFO", shipmentRef: null, vehiclePlate: "PHC-452-RV", message: "Tyre check due in 2 weeks", at: T("07:30"), resolved: false },
  ],
  perDay: [14, 19, 16, 23, 20, 27, 18],
};

const wait = (v, ms = 450) => new Promise((r) => setTimeout(() => r(JSON.parse(JSON.stringify(v))), ms));
const db = JSON.parse(JSON.stringify(MOCK));
const nowIso = () => new Date().toISOString().slice(0, 19);

export function summarise(d = db) {
  const active = d.shipments.filter((s) => ["PICKED_UP", "IN_TRANSIT", "DELAYED"].includes(s.status)).length;
  return {
    activeDeliveries: active,
    vehiclesAvailable: d.vehicles.filter((v) => v.status === "AVAILABLE").length,
    openAlerts: d.alerts.filter((a) => !a.resolved).length,
    deliveredToday: d.shipments.filter((s) => s.status === "DELIVERED").length,
    perDay: d.perDay,
  };
}

/* Simulated GPS: vehicles move between their pickup and drop-off cities. */
export function positionsFor(d, tick) {
  const out = {};
  d.vehicles.forEach((v) => {
    const sh = d.shipments.find((s) => s.vehicleId === v.id && s.status !== "DELIVERED");
    let lat; let lng; let speed = 0;
    if (sh) {
      const a = CITY[sh.pickup]; const b = CITY[sh.dropoff];
      const moving = sh.status === "IN_TRANSIT" || sh.status === "DELAYED";
      const p = moving ? Math.min(0.97, (sh.progress + tick * (sh.status === "DELAYED" ? 0.004 : 0.009)) % 1) : sh.status === "PICKED_UP" ? 0.05 : 0;
      lat = a[0] + (b[0] - a[0]) * p; lng = a[1] + (b[1] - a[1]) * p;
      speed = moving ? Math.round(sh.status === "DELAYED" ? 20 + (tick % 7) : 52 + (tick % 9)) : 0;
    } else {
      const home = CITY[{ 4: "Benin City", 6: "Ibadan", 7: "Kano" }[v.id] || "Lagos"];
      [lat, lng] = home;
    }
    out[v.id] = { vehicleId: v.id, lat, lng, speed, at: new Date().toISOString() };
  });
  return out;
}

/* Used by the public website demo. It never touches the real backend. */
export function subscribeSample(cb, ms = 1800) {
  let tick = 0;
  cb(positionsFor(MOCK, tick));
  const id = setInterval(() => { tick += 1; cb(positionsFor(MOCK, tick)); }, ms);
  return () => clearInterval(id);
}

/* =====================================================================
   PUBLIC API: the website and the workspace only ever call these
   ===================================================================== */
const mockUser = (email, role) => ({ id: 1, name: email.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) || "Demo user", email, role });

export const api = {
  async login({ email, password, role = "DISPATCHER" }) {
    if (USE_MOCK) {
      await wait(null, 700);
      if (!email || password.length < 6) throw new ApiError("Incorrect email or password.", 401);
      return { token: "demo-token", user: mockUser(email, role) };
    }
    const j = await http(PATHS.login, { method: "POST", body: { email, password }, auth: false });
    const token = j.token || j.accessToken || j.jwt;
    const u = j.user || { name: j.name, email: j.email || email, role: j.role || (j.roles && j.roles[0]) };
    if (!token) throw new ApiError("The server did not return a token.", 500);
    return { token, user: { ...u, name: u.name || u.fullName || email, role: normaliseRole(u.role) } };
  },
  vehicles: () => (USE_MOCK ? wait(db.vehicles) : http(PATHS.vehicles)),
  drivers: () => (USE_MOCK ? wait(db.drivers) : http(PATHS.drivers)),
  shipments: () => (USE_MOCK ? wait(db.shipments) : http(PATHS.shipments)),
  alerts: () => (USE_MOCK ? wait(db.alerts) : http(PATHS.alerts)),
  summary: () => (USE_MOCK ? wait(summarise()) : http(PATHS.summary)),
  async createDelivery(p) {
    if (!USE_MOCK) return http(PATHS.deliveries, { method: "POST", body: p });
    const n = 2041 + db.shipments.length;
    const dr = db.drivers.find((d) => d.id === Number(p.driverId));
    const ve = db.vehicles.find((v) => v.id === Number(p.vehicleId));
    const row = { id: db.shipments.length + 1, ref: `SH-${n}`, pickup: p.pickup, dropoff: p.dropoff, status: "ASSIGNED", driverId: dr && dr.id, vehicleId: ve && ve.id, progress: 0, events: [{ at: nowIso(), status: "ASSIGNED", note: `Assigned to ${dr ? dr.name : "driver"} and ${ve ? ve.plateNumber : "vehicle"}` }] };
    db.shipments.unshift(row);
    return wait(row, 500);
  },
  /* Live positions. Real mode expects WebSocket messages: { vehicleId, lat, lng, speed } */
  subscribeLocations(cb) {
    if (USE_MOCK) {
      let tick = 0;
      cb(positionsFor(db, tick));
      const id = setInterval(() => { tick += 1; cb(positionsFor(db, tick)); }, 1800);
      return () => clearInterval(id);
    }
    let ws; let closed = false; const state = {};
    http(PATHS.locations).then((rows) => { (rows || []).forEach((r) => { state[r.vehicleId] = r; }); cb({ ...state }); }).catch(() => {});
    try {
      ws = new WebSocket(WS_URL + (getSession() && getSession().token ? `?token=${getSession().token}` : ""));
      ws.onmessage = (e) => { try { const m = JSON.parse(e.data); state[m.vehicleId] = m; cb({ ...state }); } catch { /* ignore bad frame */ } };
    } catch { /* websocket unavailable */ }
    return () => { closed = true; if (ws && !closed) ws.close(); if (ws) ws.close(); };
  },
};