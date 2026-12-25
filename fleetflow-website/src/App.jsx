/* eslint-disable no-unused-vars */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation, useNavigate, useParams, Navigate } from "react-router-dom";
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform, animate } from "motion/react";
import {
  ArrowRight, ArrowUpRight, ArrowUp, Truck, Users, Package, MapPin, ShieldCheck, Menu, X, Sun, Moon,
  Mail, LockKeyhole, Eye, EyeOff, Bell, Check, Zap, ClipboardCheck, Radio, Database, Plus,
  Network, Gauge, History, BadgeCheck, Wrench, Server, Search, Home, LogOut,
} from "lucide-react";
import { api, MOCK, STATUS, ROLES as ROLE_NAMES, CITIES, USE_MOCK, getSession, saveSession, clearSession, subscribeSample, summarise } from "./api";
import "./App.css";

/* ================= Content ================= */
const MOTTO = "Connected Logistics. Smarter Operations.";
const u = (id, w = 1800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=90`;
/* Every photo is used exactly once across the whole site. */
const PIC = {
  about: u("1587293852726-70cdb56c2866"),
  solHero: u("1519003722824-194d4455a60c", 2400),
  solSplit: u("1553413077-190dd305871c"),
  howHero: u("1501700493788-fa1a4fc9fe62", 2400),
  howSplit: u("1601584115197-04ecc0da31d7"),
  platHero: u("1566576721346-d4a3b4eaeb55", 2400),
  platSplit: u("1494412574643-35d324698f2c"),
  aboutHero: u("1578575437130-527eed3abbec", 2400),
  aboutA: u("1519389950473-47ba0277781c"),
  aboutB: u("1522071820081-009f0129c71c"),
  contactHero: u("1586528116311-ad8dd3c8310d", 2400),
  login: u("1560472354-b33ff0c44a43", 2000),
  ship: u("1494412519320-aa613dfb7738"),
  port: u("1568992687947-868a62a9f521"),
  analytics: u("1551288049-bebda4e38f71"),
  meeting: u("1556761175-5973dc0f32e7"),
  insights: u("1460925895917-afdab827c52f"),
  huddle: u("1531482615713-2afd69097998"),
  screens: u("1454165804606-c3d57bc86b40"),
  teamA: u("1553877522-43269d4ea984"),
  teamB: u("1517245386807-bb43f82c33c4"),
  talk: u("1600880292203-757bb62b4baf"),
};
/* Muted looping videos. Put the files in /public/videos/ (see the list in the chat reply).
   Until a file exists, each slot simply shows its photo or gradient. */
const VID = {
  hero: "/videos/hero.mp4", solutions: "/videos/solutions.mp4", how: "/videos/how-it-works.mp4",
  platform: "/videos/platform.mp4", about: "/videos/about.mp4", contact: "/videos/contact.mp4", track: "/videos/track.mp4", login: "/videos/login.mp4",
  port: "/videos/port.mp4", warehouse: "/videos/warehouse.mp4", convoy: "/videos/convoy.mp4", aerial: "/videos/aerial.mp4",
};
const CASES = [
  ["Last-mile delivery", Package, "Coordinate many short deliveries a day, with every drop assigned, tracked and confirmed."],
  ["Freight and haulage", Truck, "Keep long journeys visible, with live position updates and early delay warnings."],
  ["Warehouse distribution", ClipboardCheck, "Connect dispatch with the dock so outbound loads leave on time and on record."],
  ["Port and container logistics", MapPin, "Follow containers between terminal, depot and customer with a clear history."],
];
const HERO_WORDS = ["Management", "Tracking", "Dispatch", "Maintenance", "Logistics"];
const STACK = ["Spring Boot", "PostgreSQL", "Spring Data JPA", "Redis", "Kafka", "WebSockets", "Role-based security"];
const ease = [0.22, 1, 0.36, 1];

const SERVICES = [
  { icon: Truck, title: "Vehicle management", text: "Register every vehicle, see who is available and keep service history on a single record.", points: ["Vehicle registration and profiles", "Live availability at a glance", "Complete service history"] },
  { icon: Users, title: "Driver management", text: "Maintain driver profiles and availability so the right person is matched to every job.", points: ["Driver records and contact details", "Availability and status", "Assignment history per driver"] },
  { icon: ClipboardCheck, title: "Delivery assignment", text: "A guided workflow pairs each delivery with a driver and a vehicle.", points: ["Pair drivers, vehicles and deliveries", "Clear ownership of every job", "Reassign in a few clicks"] },
  { icon: Package, title: "Shipment tracking", text: "Follow every shipment from assignment to delivery, with each change time-stamped.", points: ["Five clear shipment states", "Time-stamped event history", "Searchable shipment records"] },
  { icon: MapPin, title: "Live location", text: "Position updates stream to your map in real time, so progress is never a guess.", points: ["Simulated GPS updates in preview", "Real-time map movement", "Route progress per shipment"] },
  { icon: Bell, title: "Alerts and insights", text: "Delay and maintenance alerts surface early, backed by a live operations summary.", points: ["Delay alerts as they happen", "Maintenance reminders", "Operations summary dashboard"] },
];
const STAGES = [
  { s: "Assigned", t: "A delivery is matched to an available driver and vehicle." },
  { s: "Picked up", t: "Cargo is collected and the shipment record is time-stamped." },
  { s: "In transit", t: "Location updates stream in while progress is tracked live." },
  { s: "Delayed", t: "Late shipments raise an alert so dispatchers can act early." },
  { s: "Delivered", t: "Completion is logged, closing a full history of the shipment." },
];
const ADVANTAGES = [
  [Network, "One source of truth", "Vehicles, drivers and shipments share one connected record."],
  [ShieldCheck, "Role-based access", "Each person sees the tools and data their role requires."],
  [Radio, "Real-time status", "Changes reach every screen the moment they happen."],
  [History, "Complete history", "Every shipment keeps a time-stamped trail of its events."],
  [Zap, "Early warnings", "Delay and maintenance alerts arrive before they become problems."],
  [Gauge, "Clear oversight", "An operations summary shows the whole day at a glance."],
];
const ROLES = [
  { icon: ShieldCheck, name: "Administrators", text: "Own the workspace. Manage users, permissions and every record across the operation.", pts: ["Manage accounts and roles", "Oversee all fleet records", "Review the full audit trail"] },
  { icon: Truck, name: "Fleet managers", text: "Keep vehicles ready for the road with clear availability and service information.", pts: ["Track vehicle availability", "Plan and log maintenance", "Respond to service alerts"] },
  { icon: Package, name: "Dispatchers", text: "Turn orders into moving deliveries and keep every shipment on schedule.", pts: ["Assign drivers and vehicles", "Follow shipment status live", "Act on delay alerts early"] },
  { icon: Users, name: "Drivers", text: "See the jobs and details that matter, and nothing that does not.", pts: ["View assigned deliveries", "Update shipment progress", "Access only relevant records"] },
];
const FAQ = [
  ["What is FleetFlow?", "FleetFlow is a fleet and logistics management platform. It brings vehicles, drivers, deliveries, tracking and alerts into one connected workspace."],
  ["Who is it built for?", "Operations teams that coordinate vehicles, drivers and deliveries: administrators, fleet managers, dispatchers and drivers."],
  ["How does location tracking work?", "The preview uses simulated GPS updates streamed in real time, so you can see how live positions and status changes appear on screen."],
  ["When can I use it?", "FleetFlow is launching soon. Join the early-access list and we will keep you updated as onboarding opens."],
  ["Is access controlled by role?", "Yes. Every user signs in with a role, and each role only sees the tools and records relevant to its responsibilities."],
];

const stamp = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const STAGE_NAMES = STAGES.map((x) => x.s);
const QUOTES = [
  "Know where it is. Know when it lands.",
  "Every mile, on the record.",
  "From dock to door, in view.",
  "Less chasing. More delivering.",
  "One fleet. One view. No guesswork.",
];
const DELIVERABLES = [
  [Truck, "Vehicle and driver management", "Add, edit and review every vehicle and driver through clear, secure APIs."],
  [ClipboardCheck, "Delivery assignment", "Match each delivery to a driver and a vehicle with a simple workflow."],
  [Package, "Shipment status tracking", "Follow every shipment through five clear states, from assigned to delivered."],
  [MapPin, "Simulated location updates", "Practice-ready GPS updates that move vehicles across the map."],
  [Bell, "Delay and maintenance alerts", "Get a warning when a delivery runs late or a vehicle needs service."],
  [Gauge, "Operations summary dashboard", "See deliveries, vehicles and alerts for the day on one screen."],
];
const FLOW = [
  [Users, "Driver update", "A driver marks a delivery as picked up."],
  [Server, "Spring Boot API", "The API checks the change and applies the rules."],
  [Network, "Kafka event", "The change is sent as an event, so nothing gets lost on the way."],
  [Database, "PostgreSQL record", "The event is saved with its time stamp using Spring Data JPA."],
  [Zap, "Redis cache", "The newest status is kept ready, so reading it is instant."],
  [Radio, "WebSockets push", "Every open screen updates at the same moment."],
];
const DAY = [
  ["Morning", "Check which vehicles and drivers are free, then add the day’s deliveries."],
  ["Midday", "Give each delivery a driver and a vehicle, and send it out."],
  ["Afternoon", "Watch progress, react to delay alerts and keep customers in the loop."],
  ["Evening", "Read the day’s summary and review every shipment’s history."],
];
FAQ.push(
  ["What does simulated GPS mean?", "In the preview, vehicle positions are created by the system instead of real devices. They move on the map just like live GPS would, so you can see how tracking works."],
  ["Can I see what happened to a shipment?", "Yes. Every status change is saved with a time stamp, so each shipment has a full history you can read from start to finish."],
  ["What alerts will I get?", "Two kinds: a delay alert when a delivery runs late, and a maintenance alert when a vehicle is due for service."],
);

/* ================= Helpers ================= */
function useRotating(words, ms = 2600) {
  const [w, setW] = useState(() => words[Math.floor(Math.random() * words.length)]);
  useEffect(() => {
    const id = setInterval(() => {
      setW((c) => { let n; do { n = words[Math.floor(Math.random() * words.length)]; } while (n === c); return n; });
    }, ms);
    return () => clearInterval(id);
  }, [words, ms]);
  return w;
}

const FROM = { up: { y: 44 }, left: { x: -56 }, right: { x: 56 }, zoom: { scale: 0.9 } };
function Reveal({ children, delay = 0, from = "up", className = "" }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, ...FROM[from] }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.8, delay, ease }}>
      {children}
    </motion.div>
  );
}

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function Photo({ src, alt = "", className = "" }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`photo ${className} ${bad ? "photo-fallback" : ""}`}>
      {!bad && <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} />}
    </div>
  );
}

function Media({ video, poster, alt = "", className = "" }) {
  const [ok, setOk] = useState(false);
  const [bad, setBad] = useState(false);
  const [still] = useState(() => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } });
  return (
    <div className={`photo media ${className}`}>
      {poster && !bad && <img src={poster} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} />}
      {video && !still && <video className={ok ? "on" : ""} src={video} autoPlay muted loop playsInline preload="metadata" onLoadedData={() => setOk(true)} aria-hidden="true" />}
    </div>
  );
}

function Wave({ color, flip = false, pos = "top" }) {
  return (
    <svg className={`wave wave-${pos}`} style={{ color, transform: pos === "bottom" ? "scaleY(-1)" : undefined }} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d="M0 0H1440V30C1200 90 960 90 720 48S240 -8 0 40Z" />
    </svg>
  );
}

function Heading({ children, text, center = false, light = false }) {
  return (
    <Reveal className={`heading ${center ? "center" : ""} ${light ? "light" : ""}`}>
      <h2>{children}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}

function Checks({ items }) {
  return <ul className="checks">{items.map((c) => <li key={c}><BadgeCheck size={19} />{c}</li>)}</ul>;
}

/* ---------- FleetFlow logo: an "F" built from a road and a route, ending in a destination pin ---------- */
function Mark({ size = 40, tile = true, draw = false }) {
  const Line = draw ? motion.path : "path";
  const grow = draw ? { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.1, ease } } : {};
  const Dots = draw ? motion.path : "path";
  const fade = draw ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 1, duration: 0.5 } } : {};
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      {tile && <rect width="64" height="64" rx="17" fill="#b5121b" />}
      <Line d="M21 49V17h24" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" {...grow} />
      <Line d="M21 33h17" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" {...grow} />
      <Dots d="M29 49c9 0 8-9 17-9h3" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" strokeDasharray="0.5 6.5" {...fade} />
      <circle cx="53" cy="40" r="4.8" fill="#fff" />
      <circle cx="53" cy="40" r="2" fill="#b5121b" />
    </svg>
  );
}

/* variant: "tab" (header), "light" (on dark backgrounds), "dark" (on light backgrounds) */
function Logo({ variant = "dark" }) {
  if (variant === "tab") {
    return (
      <Link to="/" className="brand" aria-label="FleetFlow home">
        <Mark size={36} tile={false} />
        <span className="brand-name">Fleet<b>Flow</b></span>
      </Link>
    );
  }
  return (
    <Link to="/" className={`lockup ${variant}`} aria-label="FleetFlow home">
      <Mark size={44} />
      <span className="lockup-name">Fleet<b>Flow</b></span>
    </Link>
  );
}

function CaseGrid() {
  return (
    <div className="case-grid snap">
      {CASES.map(([t, I, d], i) => (
        <Reveal key={t} delay={i * 0.1}><article className="case"><span className="svc-ico"><I size={26} /></span><h3>{t}</h3><p>{d}</p></article></Reveal>
      ))}
    </div>
  );
}

function VideoBand({ video, title, text, stats }) {
  return (
    <section className="vband">
      <Media video={video} className="vb-media" />
      <div className="vb-shade" />
      <Reveal className="wrap vb-in" from="zoom">
        <h2>{title}</h2>
        <p>{text}</p>
        {stats && <div className="vb-stats">{stats.map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}</div>}
      </Reveal>
    </section>
  );
}

function Gallery() {
  const items = [
    [PIC.ship, "Ports and terminals", "Keep container and cargo movements visible from the quay to the road."],
    [PIC.port, "Yards and depots", "See every vehicle and load that passes through your sites."],
    [PIC.analytics, "Reports and insight", "Turn shipment history into clear numbers your managers can use."],
    [PIC.meeting, "Dispatch teams", "Give planners and drivers one shared picture of the day."],
  ];
  return (
    <div className="gallery">
      {items.map(([src, t, d], i) => (
        <Reveal key={t} from="zoom" delay={i * 0.08} className={i === 0 ? "g-big" : ""}>
          <figure><Photo src={src} alt={t} /><figcaption><h3>{t}</h3><p>{d}</p></figcaption></figure>
        </Reveal>
      ))}
    </div>
  );
}

/* ================= Fixed-size product previews ================= */
const TRACK = ["Assigned", "Picked up", "In transit", "Delivered"];
const TIMES = ["08:05", "08:42", "09:30", "11:18"];

function TrackerCard() {
  const [i, setI] = useState(1);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % TRACK.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="tracker card" role="img" aria-label="Animated sample of a shipment moving through four states">
      <div className="tr-top"><div><small>Shipment</small><strong>SH-2041</strong></div><div><small>Route</small><strong>Lagos → Ibadan</strong></div><span className="tr-chip">{TRACK[i]}</span></div>
      <div className="tr-line">
        <div className="tr-rail"><motion.i animate={{ width: `${(i / (TRACK.length - 1)) * 100}%` }} transition={{ duration: 0.9, ease }} /></div>
        {TRACK.map((s, n) => <span key={s} className={n <= i ? "on" : ""} style={{ left: `${(n / (TRACK.length - 1)) * 100}%` }}><Check size={13} /></span>)}
        <motion.em animate={{ left: `${(i / (TRACK.length - 1)) * 100}%` }} transition={{ duration: 0.9, ease }}><Truck size={18} /></motion.em>
      </div>
      <ul className="tr-log">
        {TRACK.map((s, n) => <li key={s} className={n <= i ? "on" : ""}><time>{TIMES[n]}</time><span>{s}</span><Check size={15} /></li>)}
      </ul>
      <small className="sample">Sample data</small>
    </div>
  );
}

function Ring() {
  const [a, setA] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setA((n) => (n + 1) % STAGES.length), 2800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="ring">
      <div className="ring-orbit" />
      {STAGES.map((s, i) => {
        const ang = (i / STAGES.length) * 2 * Math.PI - Math.PI / 2;
        return <button key={s.s} type="button" className={i === a ? "on" : ""} style={{ transform: `translate(${Math.cos(ang) * 150}px, ${Math.sin(ang) * 150}px)` }} onClick={() => setA(i)} aria-label={s.s}>{i + 1}</button>;
      })}
      <div className="ring-core">
        <AnimatePresence mode="wait">
          <motion.div key={a} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.3 }}>
            <h3>{STAGES[a].s}</h3><p>{STAGES[a].t}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Faq({ items = FAQ }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div key={q} className={`faq-item ${open === i ? "open" : ""}`}>
          <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>{q}<Plus size={20} /></button>
          <AnimatePresence initial={false}>
            {open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}><p>{a}</p></motion.div>}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function RoleTabs() {
  const [t, setT] = useState(0);
  const r = ROLES[t];
  return (
    <div className="roles">
      <div className="role-tabs" role="tablist">
        {ROLES.map((x, i) => (
          <button key={x.name} type="button" role="tab" aria-selected={t === i} className={t === i ? "on" : ""} onClick={() => setT(i)}>
            {t === i && <motion.span layoutId="role-pill" className="role-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <x.icon size={19} /><span>{x.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={t} className="role-panel card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease }}>
          <r.icon size={34} /><h3>{r.name}</h3><p>{r.text}</p><Checks items={r.pts} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ================= Platform previews (what the real screens will look like) ================= */
const fmtTime = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? "" : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); };
const fmtDate = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString([], { day: "2-digit", month: "short", year: "numeric" }); };
const initials = (n = "") => n.split(" ").map((x) => x[0]).slice(0, 2).join("").toUpperCase();

function Chip({ s }) {
  const m = STATUS[s] || { label: s, n: 0 };
  return <span className="chip" data-s={m.n}>{m.label}</span>;
}

function AppWindow({ title, children }) {
  return (
    <div className="aw">
      <div className="aw-bar"><span><i /><i /><i /></span><b>{title}</b><em>FleetFlow</em></div>
      <div className="aw-body">{children}</div>
    </div>
  );
}

function Scaled({ children, w = 560, h = 380, className = "" }) {
  const box = useRef(null);
  const [k, setK] = useState(0.7);
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const fit = () => setK(el.clientWidth / w || 0.7);
    fit();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", fit);
      return () => window.removeEventListener("resize", fit);
    }
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={box} className={`scaled ${className}`} style={{ height: h * k }}>
      <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  );
}

const SHOT_KINDS = ["vehicles", "drivers", "assign", "shipment", "map", "alerts"];

function Shot({ kind }) {
  const V = MOCK.vehicles; const D = MOCK.drivers; const S = MOCK.shipments; const A = MOCK.alerts;
  const first = S[0];
  const sum = summarise(MOCK);
  const views = {
    vehicles: ["Vehicles", (
      <>
        <div className="sh-top"><h4>Vehicles <small>{V.length} registered</small></h4><span className="sh-search"><Search size={13} /> Search plate</span><span className="sh-btn"><Plus size={13} /> Add vehicle</span></div>
        <table className="sh-table"><thead><tr><th>Plate</th><th>Type</th><th>Status</th><th>Next service</th></tr></thead>
          <tbody>{V.map((v) => <tr key={v.id}><td><b>{v.plateNumber}</b></td><td>{v.type}</td><td><Chip s={v.status} /></td><td>{fmtDate(v.nextServiceDate)}</td></tr>)}</tbody></table>
      </>)],
    drivers: ["Drivers", (
      <>
        <div className="sh-top"><h4>Drivers <small>{D.length} on the team</small></h4><span className="sh-search"><Search size={13} /> Search name</span><span className="sh-btn"><Plus size={13} /> Add driver</span></div>
        <ul className="sh-list">{D.map((d) => <li key={d.id}><i>{initials(d.name)}</i><div><b>{d.name}</b><small>Licence valid to {fmtDate(d.licenceExpiry)}</small></div><Chip s={d.status} /></li>)}</ul>
      </>)],
    assign: ["Dispatch · New delivery", (
      <>
        <div className="sh-top"><h4>New delivery</h4><span className="sh-steps"><i className="on">1 Details</i><i className="on">2 Assign</i><i>3 Dispatch</i></span></div>
        <div className="sh-form">
          <div className="sf"><small>Pickup</small><b>Abuja hub</b></div><div className="sf"><small>Drop-off</small><b>Jos</b></div>
          <div className="sf"><small>Driver</small><b>Fatima Sani · Available</b></div><div className="sf"><small>Vehicle</small><b>KAN-340-FG · Ford Transit</b></div>
        </div>
        <div className="sh-ok"><BadgeCheck size={16} /> Driver and vehicle are free for this time</div>
        <span className="sh-btn big">Assign delivery <ArrowRight size={15} /></span>
      </>)],
    shipment: [`Shipment ${first.ref}`, (
      <>
        <div className="sh-top"><h4>{first.ref} <small>{first.pickup} → {first.dropoff}</small></h4><Chip s={first.status} /></div>
        <div className="sh-steps2">{STAGE_NAMES.map((n, i) => <span key={n} className="on" data-s={i}>{n}</span>)}</div>
        <ol className="sh-events">{first.events.map((e) => <li key={e.at}><time>{fmtTime(e.at)}</time><span>{e.note}</span></li>)}</ol>
      </>)],
    map: ["Live map", (
      <div className="sh-map">
        <svg viewBox="0 0 560 336" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="560" height="336" className="map-bg" />
          {[...Array(8)].map((_, i) => <line key={`h${i}`} x1="0" x2="560" y1={i * 48} y2={i * 48} className="map-grid" />)}
          {[...Array(12)].map((_, i) => <line key={`v${i}`} y1="0" y2="336" x1={i * 48} x2={i * 48} className="map-grid" />)}
          {["M50 280 C140 240 180 130 300 115 S470 90 520 50", "M50 70 C150 100 200 200 290 205 S440 270 510 300"].map((d, i) => (
            <g key={d}><path d={d} className="map-road" /><path d={d} className="map-route" /><circle r="11" fill={i ? "#e8a23a" : "#2fb7a3"} stroke="#fff" strokeWidth="3"><animateMotion dur={i ? "12s" : "9s"} repeatCount="indefinite" path={d} /></circle></g>
          ))}
          {[[50, 280, "Lagos"], [520, 50, "Kaduna"], [50, 70, "Port Harcourt"], [510, 300, "Enugu"]].map(([x, y, l]) => <g key={l} transform={`translate(${x} ${y})`}><circle r="6" className="map-node" /><text y="22" textAnchor="middle" className="map-label">{l}</text></g>)}
        </svg>
        <div className="sh-card"><b>LAG-104-XA</b><Chip s="IN_TRANSIT" /><small>Tunde Adeyemi · 54 km/h</small></div>
      </div>)],
    alerts: ["Alerts", (
      <>
        <div className="sh-top"><h4>Alerts <small>{A.filter((a) => !a.resolved).length} open</small></h4><span className="sh-tabs"><i className="on">All</i><i>Delay</i><i>Service</i></span></div>
        <ul className="sh-alerts">{A.map((a) => <li key={a.id} data-t={a.type} className={a.resolved ? "done" : ""}><span>{a.type === "DELAY" ? <Bell size={15} /> : <Wrench size={15} />}</span><div><b>{a.vehiclePlate}{a.shipmentRef ? ` · ${a.shipmentRef}` : ""}</b><small>{a.message}</small></div><time>{fmtTime(a.at)}</time></li>)}</ul>
      </>)],
    dashboard: ["Dashboard", (
      <>
        <div className="sh-kpis">{[["Active deliveries", sum.activeDeliveries], ["Vehicles available", sum.vehiclesAvailable], ["Open alerts", sum.openAlerts], ["Delivered today", sum.deliveredToday]].map(([l, v]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
        <div className="sh-chart">{sum.perDay.map((h, n) => <i key={n} style={{ height: `${h * 3}%` }} />)}</div>
        <ul className="sh-rows">{S.slice(1, 4).map((s) => <li key={s.id}><b>{s.ref}</b><span>{s.pickup} → {s.dropoff}</span><Chip s={s.status} /></li>)}</ul>
      </>)],
  };
  const [title, body] = views[kind];
  return <AppWindow title={title}>{body}</AppWindow>;
}

const LOOK = [
  ...SERVICES.map((s, i) => ({ ...s, kind: SHOT_KINDS[i] })),
  { icon: Gauge, title: "Operations dashboard", text: "One screen shows today’s deliveries, free vehicles and open alerts, so managers know what to look at first.", points: ["Live counts for the day", "Weekly delivery chart", "Latest shipments"], kind: "dashboard" },
];

function ShotTabs() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % LOOK.length), 5600);
    return () => clearInterval(id);
  }, [auto]);
  const cur = LOOK[i];
  return (
    <div className="looks">
      <div className="look-tabs" role="tablist">
        {LOOK.map((l, n) => (
          <button key={l.title} type="button" role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => { setI(n); setAuto(false); }}>
            {n === i && <motion.span layoutId="look-pill" className="look-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <l.icon size={17} /><span>{l.title}</span>
          </button>
        ))}
      </div>
      <div className="look-stage">
        <AnimatePresence mode="wait">
          <motion.div key={cur.kind} className="look-shot" initial={{ opacity: 0, y: 22, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.4, ease }}>
            <Scaled><Shot kind={cur.kind} /></Scaled>
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div key={cur.title} className="look-text" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35, ease }}>
            <h3>{cur.title}</h3><p>{cur.text}</p><Checks items={cur.points} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function HeroPreview() {
  return (
    <div className="hp">
      <Scaled><Shot kind="dashboard" /></Scaled>
      <motion.div className="toast t1" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}><span className="ti warn"><Bell size={16} /></span><div><b>Delay alert</b><small>SH-2042 is behind plan</small></div></motion.div>
      <motion.div className="toast t2" animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}><span className="ti ok"><Check size={16} /></span><div><b>SH-2041 delivered</b><small>Confirmed at 11:18</small></div></motion.div>
      <motion.div className="toast t3" animate={{ y: [0, -6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}><span className="ti"><MapPin size={16} /></span><div><b>LAG-104-XA</b><small>In transit · 54 km/h</small></div></motion.div>
    </div>
  );
}

function StageCard({ i }) {
  const keys = ["ASSIGNED", "PICKED_UP", "IN_TRANSIT", "DELAYED", "DELIVERED"];
  const e = MOCK.shipments[0].events[i];
  return (
    <div className="stage-card">
      <div><small>SH-2041</small><Chip s={keys[i]} /></div>
      <p>{e.note}</p>
      <time>{fmtDate(e.at)} · {fmtTime(e.at)}</time>
      <div className="sc-bar"><i data-s={i} style={{ width: `${(i + 1) * 20}%` }} /></div>
    </div>
  );
}

function Dashboard() {
  return <Scaled><Shot kind="dashboard" /></Scaled>;
}

/* ---------- One live map used by the website demo AND the workspace ---------- */
const BOUNDS = { minLat: 3.8, maxLat: 12.6, minLng: 2.4, maxLng: 9.6 };
const MAP_H = 520;
const proj = (lat, lng) => [((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 620, ((BOUNDS.maxLat - lat) / (BOUNDS.maxLat - BOUNDS.minLat)) * MAP_H];
const LABEL_LEFT = { Abeokuta: 1, Lagos: 1 };

function LiveMap({ vehicles, shipments, positions, selected, onSelect }) {
  const active = shipments.filter((s) => s.status !== "DELIVERED" && CITIES[s.pickup] && CITIES[s.dropoff]);
  const color = (v) => (v.status === "MAINTENANCE_DUE" ? "#b5121b" : shipments.some((s) => s.vehicleId === v.id && s.status === "DELAYED") ? "#e8a23a" : v.status === "AVAILABLE" ? "#79a0ff" : "#2fb7a3");
  return (
    <svg viewBox={`0 0 620 ${MAP_H}`} role="img" aria-label="Live map showing the position of each vehicle">
      <rect width="620" height={MAP_H} className="map-bg" />
      {[...Array(11)].map((_, i) => <line key={`h${i}`} x1="0" x2="620" y1={i * 48} y2={i * 48} className="map-grid" />)}
      {[...Array(14)].map((_, i) => <line key={`v${i}`} y1="0" y2={MAP_H} x1={i * 48} x2={i * 48} className="map-grid" />)}
      {active.map((s) => { const a = proj(...CITIES[s.pickup]); const b = proj(...CITIES[s.dropoff]); return <line key={s.ref} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="map-route" />; })}
      {Object.entries(CITIES).map(([n, [la, lo]]) => { const [x, y] = proj(la, lo); return <g key={n} transform={`translate(${x} ${y})`}><circle r="5" className="map-node" /><text x={LABEL_LEFT[n] ? -22 : 22} y="4" textAnchor={LABEL_LEFT[n] ? "end" : "start"} className="map-label">{n}</text></g>; })}
      {vehicles.map((v, i) => {
        const p = positions[v.id];
        if (!p) return null;
        const [x, y] = proj(p.lat, p.lng);
        return (
          <g key={v.id} className={`veh ${selected === v.id ? "sel" : ""}`} style={{ transform: `translate(${x}px, ${y}px)` }} onClick={() => onSelect(v.id)} onKeyDown={(e) => { if (e.key === "Enter") onSelect(v.id); }} tabIndex={0} role="button" aria-label={`Select ${v.plateNumber}`}>
            <circle r="19" className="veh-ring" fill={color(v)} />
            <circle r="11" fill={color(v)} stroke="#fff" strokeWidth="3" />
            <text y="4" textAnchor="middle" className="veh-t">{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

function FleetPanel({ vehicles, drivers, shipments, alerts, positions, selected, onSelect }) {
  const v = vehicles.find((x) => x.id === selected) || vehicles[0];
  if (!v) return null;
  const d = drivers.find((x) => x.id === v.driverId);
  const sh = shipments.find((s) => s.vehicleId === v.id && s.status !== "DELIVERED");
  const p = positions[v.id];
  const al = alerts.find((a) => a.vehiclePlate === v.plateNumber && !a.resolved);
  return (
    <aside className="fmap-side">
      <ul>
        {vehicles.map((x, i) => (
          <li key={x.id}><button type="button" className={v.id === x.id ? "on" : ""} onClick={() => onSelect(x.id)}><b>{i + 1}</b><span>{x.plateNumber}</span><Chip s={x.status} /></button></li>
        ))}
      </ul>
      <div className="fmap-card">
        <dl>
          <div><dt>Driver</dt><dd>{d ? d.name : "Not assigned"}</dd></div>
          <div><dt>Load</dt><dd>{sh ? sh.ref : "No load"}</dd></div>
          <div><dt>Speed</dt><dd>{p ? `${p.speed} km/h` : "-"}</dd></div>
          <div><dt>Position</dt><dd>{p ? `${Number(p.lat).toFixed(3)}, ${Number(p.lng).toFixed(3)}` : "-"}</dd></div>
          <div><dt>Updated</dt><dd>{p ? fmtTime(p.at) : "-"}</dd></div>
        </dl>
        <p className="fm-alert" data-s={al ? al.type : ""}>{al ? <><Bell size={15} />{al.message}</> : <><BadgeCheck size={15} />No open alerts</>}</p>
      </div>
    </aside>
  );
}

/* Public website demo: always uses sample data, never the real backend */
function FleetMap() {
  const [pos, setPos] = useState({});
  const [sel, setSel] = useState(1);
  const box = useRef(null);
  const seen = useInView(box, { margin: "200px" });
  useEffect(() => (seen ? subscribeSample(setPos) : undefined), [seen]);
  return (
    <div className="fmap card" ref={box}>
      <div className="fmap-view">
        <LiveMap vehicles={MOCK.vehicles} shipments={MOCK.shipments} positions={pos} selected={sel} onSelect={setSel} />
        <small className="sample">Simulated GPS · sample data</small>
      </div>
      <FleetPanel vehicles={MOCK.vehicles} drivers={MOCK.drivers} shipments={MOCK.shipments} alerts={MOCK.alerts} positions={pos} selected={sel} onSelect={setSel} />
    </div>
  );
}

/* ================= Quotes, map, tracking, architecture ================= */
function QuoteBand() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % QUOTES.length), 4200);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="quote-band">
      <div className="wrap">
        <span className="q-mark" aria-hidden="true">“</span>
        <div className="q-box">
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0, y: 24, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -24, filter: "blur(6px)" }} transition={{ duration: 0.55, ease }}>{QUOTES[i]}</motion.p>
          </AnimatePresence>
        </div>
        <div className="q-dots">{QUOTES.map((q, n) => <i key={q} className={n === i ? "on" : ""} />)}</div>
      </div>
    </section>
  );
}

function TrackLookup({ initial = "" }) {
  const [q, setQ] = useState(initial);
  const [id, setId] = useState(initial.trim().toUpperCase());
  const found = MOCK.shipments.find((x) => x.ref === id);
  const res = found && {
    route: `${found.pickup} → ${found.dropoff}`,
    driver: (MOCK.drivers.find((d) => d.id === found.driverId) || {}).name || "Unassigned",
    vehicle: (MOCK.vehicles.find((v) => v.id === found.vehicleId) || {}).plateNumber || "-",
    s: STATUS[found.status].n,
    ev: found.events.map((e) => [fmtTime(e.at), e.note]),
  };
  const pick = (k) => { setQ(k); setId(k); };
  return (
    <div className="lookup">
      <form className="lookup-form card" onSubmit={(e) => { e.preventDefault(); setId(q.trim().toUpperCase()); }}>
        <Search size={20} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Enter a shipment ID, like SH-2041" aria-label="Shipment ID" />
        <button className="btn btn-red" type="submit">Track</button>
      </form>
      <div className="lookup-try"><span>Try one:</span>{MOCK.shipments.slice(0, 4).map((x) => x.ref).map((k) => <button key={k} type="button" onClick={() => pick(k)}>{k}</button>)}</div>
      <AnimatePresence mode="wait">
        {id && (
          <motion.div key={id} className="lookup-res card" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease }}>
            {res ? (
              <>
                <div className="lr-head">
                  <div><small>Shipment</small><h3>{id}</h3></div>
                  <div><small>Route</small><strong>{res.route}</strong></div>
                  <div><small>Driver · Vehicle</small><strong>{res.driver} · {res.vehicle}</strong></div>
                  <span className="lr-chip" data-s={res.s}>{STAGE_NAMES[res.s]}</span>
                </div>
                <div className="lr-steps">{STAGE_NAMES.map((n, i) => <span key={n} className={i <= res.s ? "on" : ""} data-s={i}><i />{n}</span>)}</div>
                <ol className="lr-events">
                  {res.ev.map(([t, x], i) => (
                    <motion.li key={t} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}><time>{t}</time><span>{x}</span></motion.li>
                  ))}
                </ol>
                <small className="sample">Demo data</small>
              </>
            ) : (
              <p className="notice">No shipment found for “{id}”. Try one of the examples above.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TrackBar() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  return (
    <section className="trackbar">
      <Reveal className="wrap">
        <form className="card tb-form" onSubmit={(e) => { e.preventDefault(); nav("/track", { state: { id: q } }); }}>
          <div><strong>Track a shipment</strong><small>Try SH-2041 in the demo</small></div>
          <span className="tb-field"><Search size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Enter a shipment ID" aria-label="Shipment ID" /></span>
          <button className="btn btn-red btn-lg" type="submit">Track now <ArrowRight size={16} /></button>
        </form>
      </Reveal>
    </section>
  );
}

function Architecture() {
  const [a, setA] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setA((n) => (n + 1) % FLOW.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="arch">
      <div className="arch-row">
        {FLOW.map(([I, t], i) => (
          <button key={t} type="button" className={`arch-node ${i === a ? "on" : ""} ${i < a ? "done" : ""}`} onClick={() => setA(i)}>
            <span><I size={22} /></span><b>{t}</b><em>{i + 1}</em>
          </button>
        ))}
      </div>
      <div className="arch-line"><motion.i animate={{ width: `${(a / (FLOW.length - 1)) * 100}%` }} transition={{ duration: 0.7, ease }} /></div>
      <div className="arch-text">
        <AnimatePresence mode="wait">
          <motion.p key={a} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}><b>Step {a + 1}.</b> {FLOW[a][2]}</motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Deliverables() {
  return (
    <div className="deliv">
      {DELIVERABLES.map(([I, t, d], i) => (
        <Reveal key={t} delay={(i % 3) * 0.08}>
          <div className="dv"><span><I size={22} /></span><div><h3>{t}</h3><p>{d}</p></div><Check size={18} className="dv-ok" /></div>
        </Reveal>
      ))}
    </div>
  );
}

function FaqSection({ items = FAQ, tint = false }) {
  return (
    <section className={`section ${tint ? "tint" : ""}`}>
      <div className="wrap split">
        <Reveal from="left">
          <div className="heading"><h2>Quick <em>answers</em></h2><p>Short, simple replies to common questions. Want to know more? Our team is happy to help.</p></div>
          <Link to="/contact" className="btn btn-line">Ask a question</Link>
        </Reveal>
        <Reveal from="right"><Faq items={items} /></Reveal>
      </div>
    </section>
  );
}

/* ================= Page furniture ================= */
function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <motion.div className="splash" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.7 } }}>
      <Mark size={96} draw />
      <motion.span className="splash-name" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>Fleet<b>Flow</b></motion.span>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.6 }}>{QUOTES[1]}</motion.p>
    </motion.div>
  );
}

function ThemeButton({ theme, toggle }) {
  return (
    <button className="icon-btn" type="button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ opacity: 0, rotate: -80, scale: 0.6 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 80, scale: 0.6 }} transition={{ duration: 0.25, ease }}>
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

const NAV = [["Home", "/"], ["Solutions", "/solutions"], ["How it works", "/how-it-works"], ["Platform", "/platform"], ["Track", "/track"], ["About", "/about"], ["Contact", "/contact"]];

function Drawer({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="drawer" initial={{ clipPath: "circle(0% at 90% 4%)" }} animate={{ clipPath: "circle(150% at 90% 4%)" }} exit={{ clipPath: "circle(0% at 90% 4%)" }} transition={{ duration: 0.6, ease }}>
          <div className="drawer-top"><Logo variant="light" /><button type="button" className="icon-btn" onClick={onClose} aria-label="Close menu"><X size={22} /></button></div>
          <nav aria-label="Mobile navigation">
            {NAV.map(([l, p], i) => (
              <motion.div key={p} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease }}>
                <NavLink to={p} end={p === "/"} onClick={onClose}><small>0{i + 1}</small>{l}</NavLink>
              </motion.div>
            ))}
          </nav>
          <motion.div className="drawer-foot" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }}>
            <p>“{QUOTES[0]}”</p>
            <div className="actions"><Link to="/login" className="btn btn-white" onClick={onClose}>Sign in</Link><Link to="/contact" className="btn btn-ghost-w" onClick={onClose}>Join early access</Link></div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Header({ theme, toggle }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
      <div className="topbar"><div className="wrap topbar-in"><span><i /> Launching soon · early access is open</span><span className="tb-right">“{QUOTES[0]}”</span></div></div>
      <header className="navbar">
        <div className="wrap nav-in">
          <Logo variant="tab" />
          <nav className="main-nav" aria-label="Main navigation">
            {NAV.map(([l, p]) => (
              <NavLink key={p} to={p} end={p === "/"}>
                {({ isActive }) => (<>{l}{isActive && <motion.span className="nav-dot" layoutId="nav-dot" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}</>)}
              </NavLink>
            ))}
          </nav>
          <div className="nav-actions">
            <ThemeButton theme={theme} toggle={toggle} />
            <Link to={user ? "/app" : "/login"} className="btn btn-line desktop-only">{user ? "Open workspace" : "Sign in"}</Link>
            <Link to="/contact" className="btn btn-red desktop-only">Join early access</Link>
            <button className="icon-btn menu-btn" type="button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
          </div>
        </div>
      </header>
      <Drawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileBar() {
  const items = [["Home", "/", Home], ["Solutions", "/solutions", Truck], ["Track", "/track", Search], ["Platform", "/platform", Gauge], ["Sign in", "/login", LockKeyhole]];
  return (
    <nav className="mbar" aria-label="Quick navigation">
      {items.map(([l, p, I]) => (
        <NavLink key={p} to={p} end={p === "/"}>
          {({ isActive }) => (<>{isActive && <motion.i layoutId="mbar-pill" className="mbar-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}<I size={20} /><span>{l}</span></>)}
        </NavLink>
      ))}
    </nav>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button className="to-top" type="button" aria-label="Back to top" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} whileHover={{ y: -4 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <Wave color="var(--surface-primary)" pos="top" />
      <div className="wrap footer-grid">
        <div><Logo variant="light" /><p>{MOTTO}</p><p className="f-quote">“{QUOTES[3]}”</p></div>
        <div><h4>Explore</h4><Link to="/solutions">Solutions</Link><Link to="/how-it-works">How it works</Link><Link to="/platform">Platform</Link><Link to="/track">Track a shipment</Link></div>
        <div><h4>Company</h4><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/login">Sign in</Link></div>
        <div><h4>Get started</h4><Link to="/contact">Join early access</Link><Link to="/contact">Talk to our team</Link></div>
      </div>
      <div className="wrap footer-bottom"><span>© 2026 FleetFlow. All rights reserved.</span><span>Built with Spring Boot · PostgreSQL · Redis · Kafka · WebSockets</span></div>
    </footer>
  );
}

function PageHero({ title, text, img, crumb, video, quote }) {
  return (
    <section className="page-hero">
      <Media video={video} poster={img} className="ph-bg" />
      <div className="ph-shade" />
      <div className="wrap ph-copy">
        <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>Home / {crumb}</motion.small>
        <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>{title}</motion.h1>
        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.12, ease }}>{text}</motion.p>
        {quote && <motion.blockquote initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3, ease }}>{quote}</motion.blockquote>}
      </div>
      <Wave color="var(--surface-primary)" pos="bottom" />
    </section>
  );
}

function CTA() {
  return (
    <section className="cta">
      <Wave color="var(--surface-primary)" pos="top" />
      <Reveal className="wrap cta-in" from="zoom">
        <h2>Be first to run your fleet on FleetFlow.</h2>
        <p>We are launching soon. Join the early-access list and see vehicles, drivers and deliveries work as one.</p>
        <div className="actions"><Link to="/contact" className="btn btn-white">Join early access <ArrowRight size={18} /></Link><Link to="/login" className="btn btn-ghost-w">Sign in <ArrowUpRight size={18} /></Link></div>
      </Reveal>
    </section>
  );
}

function ServiceGrid() {
  return (
    <div className="service-grid snap">
      {SERVICES.map((s, i) => (
        <Reveal key={s.title} delay={(i % 3) * 0.1}>
          <article className="service">
            <span className="svc-ico"><s.icon size={26} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Link to="/solutions">Learn more <ArrowUpRight size={16} /></Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

function Advantages() {
  return (
    <div className="adv-grid">
      {ADVANTAGES.map(([I, t, d], i) => (
        <Reveal key={t} delay={(i % 3) * 0.08}><div className="adv"><span><I size={24} /></span><div><h3>{t}</h3><p>{d}</p></div></div></Reveal>
      ))}
    </div>
  );
}

function Stats({ items }) {
  return (
    <div className="stats">
      {items.map(([n, l, s]) => (<Reveal key={l} from="zoom"><div><b><CountUp to={n} suffix={s} /></b><span>{l}</span></div></Reveal>))}
    </div>
  );
}

/* ================= Pages ================= */
function Hero() {
  const word = useRotating(HERO_WORDS);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 70]);
  return (
    <section className="hero">
      <Media video={VID.hero} className="hero-video" />
      <div className="wrap hero-grid">
        <motion.div initial="h" animate="v" variants={{ v: { transition: { staggerChildren: 0.12 } } }}>
          <motion.h1 variants={{ h: { opacity: 0, y: 34 }, v: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}>
            Smart Fleet
            <span className="rotator" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span key={word} initial={{ opacity: 0, y: 46 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -46 }} transition={{ duration: 0.45, ease }}>{word}</motion.span>
              </AnimatePresence>
            </span>
            for Every Delivery.
          </motion.h1>
          <motion.p variants={{ h: { opacity: 0, y: 24 }, v: { opacity: 1, y: 0 } }}>Know where every vehicle is, who is driving and when it will land. One simple platform for your whole fleet. Launching soon.</motion.p>
          <motion.blockquote className="hero-quote" variants={{ h: { opacity: 0, y: 24 }, v: { opacity: 1, y: 0 } }}>{QUOTES[0]}</motion.blockquote>
          <motion.div className="actions" variants={{ h: { opacity: 0, y: 24 }, v: { opacity: 1, y: 0 } }}>
            <Link to="/contact" className="btn btn-red btn-lg"><ArrowRight size={16} className="flip" /> Get started</Link>
            <Link to="/login" className="btn btn-dark btn-lg">Sign in</Link>
          </motion.div>
          <motion.div className="ticks" variants={{ h: { opacity: 0 }, v: { opacity: 1 } }}>
            {["Live shipment tracking", "Role-based access", "Full delivery history"].map((t) => <span key={t}><BadgeCheck size={16} />{t}</span>)}
          </motion.div>
        </motion.div>
        <motion.div style={{ y }} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.25, ease }}>
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <TrackBar />
      <section className="marquee" aria-label="Technology behind FleetFlow">
        <p>Powered by a modern real-time stack</p>
        <div className="marquee-track">{[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}</div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal from="left" className="about-photo"><Photo src={PIC.about} alt="Warehouse operations" /><span className="badge"><b>6</b> connected modules</span></Reveal>
          <Reveal from="right">
            <div className="heading"><h2>Learn about <em>FleetFlow</em></h2></div>
            <p>Running a fleet means many small choices every day. Which truck? Which driver? Is that delivery late? FleetFlow keeps every answer in one place.</p>
            <p>Add a vehicle, give a driver a job, follow the trip and read the full story afterwards. Every step is saved with its time.</p>
            <Stats items={[[6, "Core modules", ""], [5, "Shipment states", ""], [4, "User roles", ""]]} />
            <Link to="/about" className="btn btn-red">More about us <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <Heading text="Six modules that cover the daily work of a fleet. Simple to learn, easy to use." center>Everything your <em>fleet</em> needs</Heading>
          <ServiceGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading text="These are the screens you will use every day. Tap a tab to explore each one." center>A look <em>inside</em> the platform</Heading>
          <Reveal><ShotTabs /></Reveal>
        </div>
      </section>

      <section className="section navy">
        <Wave color="var(--surface-primary)" pos="top" />
        <div className="wrap split">
          <Reveal from="left">
            <div className="heading light"><h2>How does <em>FleetFlow</em> work?</h2></div>
            <p>Every delivery follows the same simple path. Each change is saved with the time it happened, so nothing is ever lost.</p>
            <Checks items={["Five clear shipment states", "A time stamp on every event", "An alert when a delivery runs late"]} />
            <Link to="/how-it-works" className="btn btn-white">See the full workflow <ArrowRight size={17} /></Link>
          </Reveal>
          <Reveal from="right"><Ring /></Reveal>
        </div>
        <Wave color="var(--surface-primary)" pos="bottom" />
      </section>

      <section className="section">
        <div className="wrap">
          <Heading text="Pick a vehicle to see its driver, load, speed and alerts. This preview uses simulated GPS." center>Watch your <em>fleet move</em></Heading>
          <Reveal><FleetMap /></Reveal>
        </div>
      </section>

      <QuoteBand />

      <section className="section tint">
        <div className="wrap">
          <Heading text="Clear structure, live views and early warnings, all in one workspace." center>Why teams choose <em>FleetFlow</em></Heading>
          <Advantages />
        </div>
      </section>

      <VideoBand video={VID.port} title="See your whole operation in motion." text="From the first job to the final signature, vehicles, drivers and shipments move together. No more chasing updates by phone." stats={[["5", "Shipment states"], ["4", "User roles"], ["Live", "Status updates"]]} />

      <section className="section">
        <div className="wrap">
          <Heading text="Wherever your fleet works, your team gets the same clear view." center>Built for <em>real-world</em> logistics</Heading>
          <Gallery />
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <Heading text="Each person sees the tools they need, and nothing they do not." center>Made for <em>every role</em></Heading>
          <Reveal><RoleTabs /></Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Heading text="Six things FleetFlow does well from day one." center>What you <em>get</em></Heading>
          <Deliverables />
        </div>
      </section>

      <FaqSection />
      <CTA />
    </>
  );
}

function SolutionsPage() {
  return (
    <>
      <PageHero crumb="Solutions" img={PIC.solHero} video={VID.solutions} quote="Less chasing. More delivering." title="Every tool your fleet needs, working together." text="Six simple modules for vehicles, drivers, dispatch, tracking, location and alerts." />
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><Photo src={PIC.solSplit} alt="Organised warehouse shelving" className="tall" /></Reveal>
          <Reveal from="right">
            <div className="heading"><h2>Handle the details. <em>See the big picture.</em></h2></div>
            <p>Vehicle availability decides who can take a job. Driver schedules decide when it starts. Shipment progress decides what happens next. FleetFlow links all three.</p>
            <p>Your whole team works from one version of the truth, so there is no more guessing or calling around.</p>
            <Stats items={[[6, "Modules", ""], [1, "Shared workspace", ""], [5, "Shipment states", ""]]} />
          </Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading text="Each module does one job well, and they all share the same records." center>Explore the <em>modules</em></Heading>
          <ServiceGrid />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Heading text="Everything in this list is part of the platform." center>What FleetFlow <em>delivers</em></Heading>
          <Deliverables />
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading text="A closer look at what each module includes." center>Inside every <em>module</em></Heading>
          <div className="detail-list">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} from={i % 2 ? "right" : "left"}>
                <div className="detail"><div className="detail-shot"><Scaled><Shot kind={SHOT_KINDS[i]} /></Scaled></div><div><h3>{s.title}</h3><p>{s.text}</p></div><Checks items={s.points} /></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <VideoBand video={VID.warehouse} title="Fleet, drivers and deliveries on one page." text="When dispatch changes something, fleet managers and drivers see it straight away." />
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>Reports that <em>explain the day</em></h2></div><p>Every job, status change and alert is saved. So FleetFlow can show what happened and why: where time was lost, which vehicles need care and how deliveries are going.</p><p>No more building reports by hand. Your team reads one clear summary.</p><Checks items={["Delivery progress at a glance", "Vehicle availability and service needs", "A history you can review any time"]} /></Reveal>
          <Reveal from="right"><Photo src={PIC.insights} alt="Analytics on a laptop screen" className="tall" /></Reveal>
        </div>
      </section>
      <section className="section navy">
        <Wave color="var(--surface-primary)" pos="top" />
        <div className="wrap">
          <Heading light center text="See what changes when everything is connected.">Before and <em>with FleetFlow</em></Heading>
          <div className="compare">
            <Reveal from="left"><div className="cmp bad"><h3>Without FleetFlow</h3><ul>{["Records spread over many tools", "Updates arrive late", "Delays found after the fact", "Service dates kept in memory"].map((x) => <li key={x}><X size={17} />{x}</li>)}</ul></div></Reveal>
            <Reveal from="right"><div className="cmp good"><h3>With FleetFlow</h3><ul>{["One connected record", "Live status on every shipment", "Delay alerts as they happen", "Service reminders built in"].map((x) => <li key={x}><Check size={17} />{x}</li>)}</ul></div></Reveal>
          </div>
        </div>
        <Wave color="var(--surface-primary)" pos="bottom" />
      </section>
      <QuoteBand />
      <FaqSection items={FAQ.slice(0, 4)} />
      <CTA />
    </>
  );
}

function HowPage() {
  return (
    <>
      <PageHero crumb="How it works" img={PIC.howHero} video={VID.how} quote="Every mile, on the record." title="From assignment to delivery in five clear states." text="A simple status model keeps everyone on the same page about where each shipment is." />
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>One process. <em>Five steps.</em></h2></div><p>Every shipment follows the same path. A dispatcher gives the job, a driver does it, and the platform saves each change with the time it happened.</p><Ring /></Reveal>
          <Reveal from="right"><Photo src={PIC.howSplit} alt="Driver beside a delivery vehicle" className="tall" /></Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading center text="Each state has a clear meaning and a clear next step.">The shipment <em>lifecycle</em></Heading>
          <div className="life">
            {STAGES.map((s, i) => (
              <Reveal key={s.s} from={i % 2 ? "right" : "left"}><div className="life-item"><StageCard i={i} /><b>{i + 1}</b><div><h3>{s.s}</h3><p>{s.t}</p></div></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <VideoBand video={VID.convoy} title="Every mile has a record." text="Across town or across the country, each journey is saved step by step. So “where is it?” always has an answer." />
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><Photo src={PIC.huddle} alt="Dispatch team planning the day" className="tall" /></Reveal>
          <Reveal from="right"><div className="heading"><h2>Dispatch and drivers, <em>in step</em></h2></div><p>Dispatchers choose who takes which job. Drivers see their jobs and update progress as they go. Both sides see the same facts.</p><p>If something slips, the delay alert reaches the dispatcher at once, with the full history one tap away.</p><Checks items={["Jobs shown to the right driver", "Progress updates from the road", "Instant alerts when plans change"]} /></Reveal>
        </div>
      </section>
      <section className="section navy">
        <Wave color="var(--surface-primary)" pos="top" />
        <div className="wrap">
          <Heading light center text="How a dispatch team uses FleetFlow through a working day.">A day with <em>FleetFlow</em></Heading>
          <div className="day snap">{DAY.map(([t, d], i) => (<Reveal key={t} delay={i * 0.1}><div><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div></Reveal>))}</div>
        </div>
        <Wave color="var(--surface-primary)" pos="bottom" />
      </section>
      <section className="section">
        <div className="wrap">
          <Heading center text="Every event is saved, so any shipment can be checked later.">A shipment <em>history</em> you can trust</Heading>
          <Reveal>
            <div className="table card">
              <div className="t-row t-head"><span>Time</span><span>Event</span><span>Recorded by</span></div>
              {[["08:05", "Assigned to driver and vehicle", "Dispatcher"], ["08:42", "Cargo picked up", "Driver"], ["09:30", "In transit, location updating", "System"], ["10:15", "Delay alert raised", "System"], ["11:18", "Delivered and confirmed", "Driver"]].map((r) => (
                <div className="t-row" key={r[0]}><time>{r[0]}</time><span>{r[1]}</span><span>{r[2]}</span></div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading center text="Three signals keep deliveries on track.">Stay ahead of <em>problems</em></Heading>
          <div className="adv-grid three">
            {[[Radio, "Live location", "Simulated GPS positions keep moving on the map."], [Zap, "Delay alerts", "Late shipments are flagged the moment they slip."], [Wrench, "Service alerts", "Vehicles due for service are shown early."]].map(([I, t, d], i) => (
              <Reveal key={t} delay={i * 0.1}><div className="adv"><span><I size={24} /></span><div><h3>{t}</h3><p>{d}</p></div></div></Reveal>
            ))}
          </div>
        </div>
      </section>
      <QuoteBand />
      <FaqSection items={FAQ.slice(2, 7)} />
      <CTA />
    </>
  );
}

function PlatformPage() {
  const rows = [
    ["map", "Live tracking map", "Follow shipments as they move. Simulated GPS updates show each vehicle’s position and progress, so “where is it?” takes seconds to answer.", ["Position updates in real time", "Progress along each route"]],
    ["assign", "Guided dispatch workflow", "Create a delivery, pick a free driver and vehicle, and send it out. Every step is saved, and any job can be changed if plans shift.", ["Pair drivers, vehicles and deliveries", "Clear owner for every job"]],
    ["alerts", "Service and alerts", "Keep service history next to each vehicle. FleetFlow shows which vehicles need care and raises a delay alert the moment a shipment slips.", ["Service reminders", "Delay alerts with full context"]],
  ];
  return (
    <>
      <PageHero crumb="Platform" img={PIC.platHero} video={VID.platform} quote="From dock to door, in view." title="A live workspace for your whole fleet." text="See how status, location and history stay in sync across the platform." />
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>Live updates, <em>by design</em></h2></div><p>Changes show up on every screen the moment they happen. The tracker shows a sample shipment moving through its states while its history builds up.</p><Checks items={["Instant status changes", "Simulated GPS position updates", "A time stamp on every event"]} /></Reveal>
          <Reveal from="right"><TrackerCard /></Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading center text="Four vehicles, three routes and a live alert. Tap a vehicle to see its details.">The live <em>fleet map</em></Heading>
          <Reveal><FleetMap /></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><Dashboard /></Reveal>
          <Reveal from="right"><div className="heading"><h2>The whole day, <em>at a glance</em></h2></div><p>The summary dashboard puts active deliveries, free vehicles and open alerts on one screen, so managers know what needs attention first.</p><Checks items={["Active and delivered counts", "Vehicles that are free to use", "Open delay and service alerts"]} /></Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading center text="Three features do most of the daily work.">Inside the <em>platform</em></Heading>
          <div className="feature-rows">
            {rows.map(([k, t, d, pts], i) => (
              <Reveal key={t} from={i % 2 ? "right" : "left"}>
                <div className={`frow ${i % 2 ? "rev" : ""}`}><Scaled><Shot kind={k} /></Scaled><div><h3>{t}</h3><p>{d}</p><Checks items={pts} /></div></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <VideoBand video={VID.aerial} title="One live picture of every vehicle." text="Active deliveries, free vehicles and open alerts, updating as the day unfolds." stats={[["Live", "Status updates"], ["Instant", "Alerts"], ["Full", "History"]]} />
      <section className="section">
        <div className="wrap">
          <Heading center text="Access follows responsibility.">The right view for <em>every role</em></Heading>
          <Reveal><RoleTabs /></Reveal>
        </div>
      </section>
      <section className="section navy">
        <Wave color="var(--surface-primary)" pos="top" />
        <div className="wrap">
          <Heading light center text="Follow one status change from a driver’s phone to every screen. Tap a step to explore.">How it is <em>built</em></Heading>
          <Reveal><Architecture /></Reveal>
          <div className="stack-grid snap">
            {[[Server, "Spring Boot", "Robust APIs for vehicles, drivers and deliveries."], [Database, "PostgreSQL", "Safe, lasting records of every shipment event."], [Zap, "Redis", "Fast reads for the newest status and position."], [Network, "Kafka", "Reliable event flow between parts of the system."]].map(([I, t, d], i) => (<Reveal key={t} delay={i * 0.08}><div className="stack"><I size={28} /><h3>{t}</h3><p>{d}</p></div></Reveal>))}
          </div>
        </div>
        <Wave color="var(--surface-primary)" pos="bottom" />
      </section>
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><Photo src={PIC.screens} alt="Team reviewing dashboards" className="tall" /></Reveal>
          <Reveal from="right"><div className="heading"><h2>Clear numbers, <em>better choices</em></h2></div><p>Data is only useful when it is easy to read. FleetFlow shows status, availability and alerts in plain language, so managers spend time deciding, not digging.</p><Checks items={["Plain-language status and alerts", "Search by vehicle, driver or shipment", "Records that stay ready for review"]} /></Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>Safe, <em>role-based</em> access</h2></div><p>Everyone signs in with a role. Administrators manage accounts. Everyone else sees only what fits their job.</p><Checks items={["Spring Security role controls", "Clear limits between roles", "Actions saved for review"]} /><Link to="/login" className="btn btn-red">Sign in <ArrowRight size={17} /></Link></Reveal>
          <Reveal from="right"><Photo src={PIC.platSplit} alt="Stacked shipping containers" className="tall" /></Reveal>
        </div>
      </section>
      <QuoteBand />
      <FaqSection items={FAQ.slice(2, 8)} />
      <CTA />
    </>
  );
}

function TrackPage() {
  const loc = useLocation();
  const first = (loc.state && loc.state.id) || "";
  return (
    <>
      <PageHero crumb="Track" video={VID.track} quote="Know where it is. Know when it lands." title="Track a shipment in seconds." text="Type a shipment ID to see its route, its driver and every step of its journey." />
      <section className="section">
        <div className="wrap narrow">
          <Heading center text="This is a demo with sample shipments. Pick one below or type its ID.">Where is my <em>shipment</em>?</Heading>
          <Reveal><TrackLookup initial={first} /></Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading center text="Every shipment moves through the same five states.">How to read the <em>timeline</em></Heading>
          <div className="legend">
            {STAGES.map((s, i) => (<Reveal key={s.s} delay={i * 0.07}><div className="lg" data-s={i}><i /><h3>{s.s}</h3><p>{s.t}</p></div></Reveal>))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>A time stamp on <em>every event</em></h2></div><p>Each line in a timeline shows when something happened and what it was. Nothing is overwritten, so you can always look back and see the full story.</p><Checks items={["Who was assigned, and when", "When the cargo was picked up", "Any delay alert along the way", "The moment of delivery"]} /></Reveal>
          <Reveal from="right"><TrackerCard /></Reveal>
        </div>
      </section>
      <QuoteBand />
      <FaqSection items={[FAQ[4], FAQ[6], FAQ[5], FAQ[2]]} />
      <CTA />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero crumb="About" img={PIC.aboutHero} video={VID.about} quote="One fleet. One view. No guesswork." title="Making logistics easy to see and manage." text="FleetFlow gives fleet teams one clear, connected view of their work." />
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>Why we <em>built it</em></h2></div><p>Vehicles, drivers, schedules and shipments all depend on each other. When they live in separate tools, teams lose hours matching them up.</p><p>FleetFlow brings them together, so coordinating a fleet feels calm instead of rushed.</p></Reveal>
          <Reveal from="right"><Photo src={PIC.aboutA} alt="Team planning together" className="tall" /></Reveal>
        </div>
      </section>
      <section className="section tint"><div className="wrap"><Stats items={[[6, "Connected modules", ""], [5, "Shipment states", ""], [4, "User roles", ""], [1, "Shared workspace", ""]]} /></div></section>
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><Photo src={PIC.aboutB} alt="Colleagues collaborating" className="tall" /></Reveal>
          <Reveal from="right"><div className="heading"><h2>Our <em>approach</em></h2></div><p>We build practical tools for the real work of running a fleet.</p><Checks items={["Start from the dispatcher’s day", "Make every status change visible", "Keep access simple and role-based", "Save everything so it can be reviewed"]} /></Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Heading text="FleetFlow is for teams that move goods and need to know where everything stands." center>Who we <em>serve</em></Heading>
          <CaseGrid />
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <Reveal from="left"><div className="heading"><h2>People first, <em>then software</em></h2></div><p>Good tools start with the people who use them: the dispatcher with twenty calls, the manager planning services, the driver who needs clear steps. We design every screen around their day.</p><p>The result feels simple on the surface and stays careful underneath.</p></Reveal>
          <Reveal from="right"><div className="duo"><Photo src={PIC.teamA} alt="Team at work" /><Photo src={PIC.teamB} alt="Colleagues in discussion" /></div></Reveal>
        </div>
      </section>
      <section className="section navy">
        <Wave color="var(--surface-primary)" pos="top" />
        <div className="wrap">
          <Heading light center>What guides <em>our work</em></Heading>
          <div className="stack-grid three snap">
            {[[BadgeCheck, "Clear first", "Information should be easy to find, read and trust."], [ShieldCheck, "Accountable", "Every action is saved so teams can look back."], [Zap, "Built for speed", "Live updates keep decisions in step with the road."]].map(([I, t, d], i) => (<Reveal key={t} delay={i * 0.1}><div className="stack"><I size={28} /><h3>{t}</h3><p>{d}</p></div></Reveal>))}
          </div>
        </div>
        <Wave color="var(--surface-primary)" pos="bottom" />
      </section>
      <QuoteBand />
      <FaqSection items={FAQ.slice(0, 4)} />
      <CTA />
    </>
  );
}

function ContactPage() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [done, setDone] = useState(false);
  const on = (e) => { setF({ ...f, [e.target.name]: e.target.value }); setDone(false); };
  return (
    <>
      <PageHero crumb="Contact" img={PIC.contactHero} video={VID.contact} quote="Less chasing. More delivering." title="Join the early-access list." text="Tell us about your fleet and we will get in touch as FleetFlow opens up." />
      <section className="section">
        <div className="wrap split top">
          <Reveal from="left">
            <div className="heading"><h2>Let’s talk about <em>your fleet</em></h2></div>
            <p>Tell us how many vehicles you run and what you want to improve. We will use it to shape your start with FleetFlow.</p>
            <Photo src={PIC.talk} alt="Team discussing a project" className="wide" />
            <div className="info">
              {[[Mail, "Enquiries", "Early access and general questions"], [ShieldCheck, "Access", "Role-based sign-in for every team member"], [Radio, "Status", "Launching soon, early access is open"]].map(([I, t, d]) => (<div key={t}><span><I size={20} /></span><div><strong>{t}</strong><p>{d}</p></div></div>))}
            </div>
          </Reveal>
          <Reveal from="right">
            <form className="form card" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <h3>Send us a message</h3>
              <label>Your name<input name="name" value={f.name} onChange={on} placeholder="Full name" required /></label>
              <label>Email address<input name="email" type="email" value={f.email} onChange={on} placeholder="name@company.com" required /></label>
              <label>Subject<input name="subject" value={f.subject} onChange={on} placeholder="What would you like to talk about?" /></label>
              <label>Message<textarea name="message" rows="5" value={f.message} onChange={on} placeholder="Tell us about your fleet" required /></label>
              <button className="btn btn-red btn-lg" type="submit">Send message <ArrowRight size={17} /></button>
              <AnimatePresence>{done && <motion.p className="notice" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Message ready. Connect an email service or backend to send it.</motion.p>}</AnimatePresence>
            </form>
          </Reveal>
        </div>
      </section>
      <FaqSection tint />
    </>
  );
}

/* ================= Sign-in session + workspace (the real platform screens) ================= */
const AuthCtx = createContext({ user: null, signIn: () => {}, signOut: () => {} });
const useAuth = () => useContext(AuthCtx);

function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getSession());
  const signIn = useCallback((s, remember) => { saveSession(s, remember); setSession(s); }, []);
  const signOut = useCallback(() => { clearSession(); setSession(null); }, []);
  return <AuthCtx.Provider value={{ user: session ? session.user : null, signIn, signOut }}>{children}</AuthCtx.Provider>;
}

function RequireAuth({ children }) {
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return children;
}

function useApi(fn, deps = []) {
  const { signOut } = useAuth();
  const [st, setSt] = useState({ data: null, error: "", loading: true });
  const run = useCallback(() => {
    let live = true;
    setSt((s) => ({ ...s, loading: true, error: "" }));
    fn().then((data) => { if (live) setSt({ data, error: "", loading: false }); }).catch((e) => {
      if (!live) return;
      if (e && e.status === 401) signOut();
      setSt({ data: null, error: (e && e.message) || "Something went wrong.", loading: false });
    });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => run(), [run]);
  return { ...st, reload: run };
}

function Skeleton({ rows = 5 }) {
  return <div className="skel" aria-busy="true" aria-label="Loading">{[...Array(rows)].map((_, i) => <i key={i} style={{ width: `${92 - i * 7}%` }} />)}</div>;
}
function ErrorBox({ msg, retry }) {
  return <div className="err"><X size={18} /><span>{msg}</span><button type="button" className="btn btn-line" onClick={retry}>Try again</button></div>;
}
function Panel({ title, action, children }) {
  return <section className="panel"><header><h3>{title}</h3>{action}</header>{children}</section>;
}
function DataTable({ cols, rows, empty = "Nothing here yet." }) {
  if (!rows.length) return <p className="notice">{empty}</p>;
  return (
    <div className="dt-wrap">
      <table className="dt">
        <thead><tr>{cols.map((c) => <th key={c[0]}>{c[0]}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.id}>{cols.map((c) => <td key={c[0]}>{c[1](r)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
const byId = (list, id) => (list || []).find((x) => x.id === id);

function WsDashboard() {
  const sum = useApi(api.summary, []);
  const veh = useApi(api.vehicles, []);
  const drv = useApi(api.drivers, []);
  const shp = useApi(api.shipments, []);
  const alr = useApi(api.alerts, []);
  const [pos, setPos] = useState({});
  const [sel, setSel] = useState(null);
  useEffect(() => api.subscribeLocations(setPos), []);
  const err = sum.error || veh.error || shp.error || alr.error;
  if (err) return <ErrorBox msg={err} retry={() => { sum.reload(); veh.reload(); shp.reload(); alr.reload(); }} />;
  if (sum.loading || veh.loading || shp.loading || alr.loading || drv.loading) return <Skeleton rows={7} />;
  const s = sum.data;
  const vehicles = veh.data; const shipments = shp.data; const alerts = alr.data; const drivers = drv.data || [];
  const selected = sel || (vehicles[0] && vehicles[0].id);
  return (
    <div className="ws-grid">
      <div className="ws-kpis">
        {[["Active deliveries", s.activeDeliveries, Package], ["Vehicles available", s.vehiclesAvailable, Truck], ["Open alerts", s.openAlerts, Bell], ["Delivered today", s.deliveredToday, BadgeCheck]].map(([l, v, I], i) => (
          <motion.div key={l} className="kpi" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}><span><I size={20} /></span><b>{v}</b><small>{l}</small></motion.div>
        ))}
      </div>
      <Panel title="Live fleet map" action={<span className="live-dot"><i /> {USE_MOCK ? "Simulated GPS" : "Live"}</span>}>
        <div className="fmap">
          <div className="fmap-view"><LiveMap vehicles={vehicles} shipments={shipments} positions={pos} selected={selected} onSelect={setSel} /></div>
          <FleetPanel vehicles={vehicles} drivers={drivers} shipments={shipments} alerts={alerts} positions={pos} selected={selected} onSelect={setSel} />
        </div>
      </Panel>
      <Panel title="Deliveries this week">
        <div className="sh-chart ws-chart">{s.perDay.map((h, n) => <i key={n} style={{ height: `${Math.min(100, h * 3)}%` }}><em>{h}</em></i>)}</div>
        <div className="ws-days">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}>{d}</span>)}</div>
      </Panel>
      <Panel title="Open alerts" action={<Link to="/app/alerts" className="more">View all</Link>}>
        <ul className="sh-alerts">{alerts.filter((a) => !a.resolved).slice(0, 4).map((a) => <li key={a.id} data-t={a.type}><span>{a.type === "DELAY" ? <Bell size={15} /> : <Wrench size={15} />}</span><div><b>{a.vehiclePlate}{a.shipmentRef ? ` · ${a.shipmentRef}` : ""}</b><small>{a.message}</small></div><time>{fmtTime(a.at)}</time></li>)}</ul>
      </Panel>
      <Panel title="Latest shipments" action={<Link to="/app/shipments" className="more">View all</Link>}>
        <DataTable rows={shipments.slice(0, 5)} cols={[["Reference", (r) => <b>{r.ref}</b>], ["Route", (r) => `${r.pickup} → ${r.dropoff}`], ["Driver", (r) => (byId(drivers, r.driverId) || {}).name || "-"], ["Status", (r) => <Chip s={r.status} />]]} />
      </Panel>
    </div>
  );
}

function WsVehicles() {
  const veh = useApi(api.vehicles, []);
  const drv = useApi(api.drivers, []);
  if (veh.error || drv.error) return <ErrorBox msg={veh.error || drv.error} retry={() => { veh.reload(); drv.reload(); }} />;
  if (veh.loading || drv.loading) return <Skeleton />;
  return (
    <Panel title={`Vehicles (${veh.data.length})`}>
      <DataTable rows={veh.data} cols={[["Plate", (r) => <b>{r.plateNumber}</b>], ["Type", (r) => `${r.type} · ${r.model}`], ["Status", (r) => <Chip s={r.status} />], ["Driver", (r) => (byId(drv.data, r.driverId) || {}).name || "Not assigned"], ["Next service", (r) => fmtDate(r.nextServiceDate)]]} />
    </Panel>
  );
}

function WsDrivers() {
  const veh = useApi(api.vehicles, []);
  const drv = useApi(api.drivers, []);
  if (veh.error || drv.error) return <ErrorBox msg={veh.error || drv.error} retry={() => { veh.reload(); drv.reload(); }} />;
  if (veh.loading || drv.loading) return <Skeleton />;
  return (
    <Panel title={`Drivers (${drv.data.length})`}>
      <DataTable rows={drv.data} cols={[["Name", (r) => <span className="who"><i>{initials(r.name)}</i><b>{r.name}</b></span>], ["Status", (r) => <Chip s={r.status} />], ["Vehicle", (r) => (byId(veh.data, r.vehicleId) || {}).plateNumber || "-"], ["Licence valid to", (r) => fmtDate(r.licenceExpiry)]]} />
    </Panel>
  );
}

function WsDeliveries() {
  const veh = useApi(api.vehicles, []);
  const drv = useApi(api.drivers, []);
  const shp = useApi(api.shipments, []);
  const [f, setF] = useState({ pickup: "Lagos", dropoff: "Ibadan", driverId: "", vehicleId: "" });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [bad, setBad] = useState("");
  const err = veh.error || drv.error || shp.error;
  if (err) return <ErrorBox msg={err} retry={() => { veh.reload(); drv.reload(); shp.reload(); }} />;
  if (veh.loading || drv.loading || shp.loading) return <Skeleton rows={6} />;
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setMsg(""); setBad(""); };
  const submit = async (e) => {
    e.preventDefault();
    if (f.pickup.trim() === f.dropoff.trim()) { setBad("Pickup and drop-off must be different."); return; }
    setBusy(true); setMsg(""); setBad("");
    try {
      const row = await api.createDelivery({ ...f, driverId: Number(f.driverId), vehicleId: Number(f.vehicleId) });
      setMsg(`Delivery ${row.ref || ""} assigned.`);
      shp.reload();
    } catch (x) { setBad(x.message || "Could not create the delivery."); }
    setBusy(false);
  };
  const freeDrivers = drv.data.filter((d) => d.status === "AVAILABLE");
  const freeVehicles = veh.data.filter((v) => v.status === "AVAILABLE");
  return (
    <div className="ws-stack">
      <Panel title="New delivery assignment">
        <form className="ws-form" onSubmit={submit}>
          <label>Pickup<input value={f.pickup} onChange={set("pickup")} required /></label>
          <label>Drop-off<input value={f.dropoff} onChange={set("dropoff")} required /></label>
          <label>Driver<select value={f.driverId} onChange={set("driverId")} required><option value="">Choose a driver</option>{freeDrivers.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
          <label>Vehicle<select value={f.vehicleId} onChange={set("vehicleId")} required><option value="">Choose a vehicle</option>{freeVehicles.map((v) => <option key={v.id} value={v.id}>{v.plateNumber} · {v.type}</option>)}</select></label>
          <button className="btn btn-red" type="submit" disabled={busy}>{busy ? <span className="spin" aria-label="Saving" /> : <>Assign delivery <ArrowRight size={16} /></>}</button>
        </form>
        {msg && <p className="notice ok" role="status">{msg}</p>}
        {bad && <p className="notice bad" role="alert">{bad}</p>}
      </Panel>
      <Panel title="All deliveries">
        <DataTable rows={shp.data} cols={[["Reference", (r) => <b>{r.ref}</b>], ["Route", (r) => `${r.pickup} → ${r.dropoff}`], ["Driver", (r) => (byId(drv.data, r.driverId) || {}).name || "-"], ["Vehicle", (r) => (byId(veh.data, r.vehicleId) || {}).plateNumber || "-"], ["Status", (r) => <Chip s={r.status} />]]} />
      </Panel>
    </div>
  );
}

function WsShipments() {
  const shp = useApi(api.shipments, []);
  const drv = useApi(api.drivers, []);
  const [open, setOpen] = useState(null);
  if (shp.error || drv.error) return <ErrorBox msg={shp.error || drv.error} retry={() => { shp.reload(); drv.reload(); }} />;
  if (shp.loading || drv.loading) return <Skeleton rows={6} />;
  const cur = shp.data.find((s) => s.ref === open) || shp.data[0];
  return (
    <div className="ws-split">
      <Panel title={`Shipments (${shp.data.length})`}>
        <DataTable rows={shp.data} cols={[["Reference", (r) => <button type="button" className={`link-btn ${cur && cur.ref === r.ref ? "cur" : ""}`} onClick={() => setOpen(r.ref)}>{r.ref}</button>], ["Route", (r) => `${r.pickup} → ${r.dropoff}`], ["Status", (r) => <Chip s={r.status} />]]} />
      </Panel>
      {cur && (
        <Panel title={`History · ${cur.ref}`}>
          <p className="ws-meta">{cur.pickup} → {cur.dropoff} · {(byId(drv.data, cur.driverId) || {}).name || "Unassigned"}</p>
          <ol className="timeline">
            {[...cur.events].map((e) => <li key={e.at + e.status} data-s={(STATUS[e.status] || { n: 0 }).n}><time>{fmtDate(e.at)} · {fmtTime(e.at)}</time><b><Chip s={e.status} /></b><span>{e.note}</span></li>)}
          </ol>
        </Panel>
      )}
    </div>
  );
}

function WsAlerts() {
  const alr = useApi(api.alerts, []);
  const [kind, setKind] = useState("ALL");
  if (alr.error) return <ErrorBox msg={alr.error} retry={alr.reload} />;
  if (alr.loading) return <Skeleton />;
  const rows = alr.data.filter((a) => kind === "ALL" || a.type === kind);
  return (
    <Panel title={`Alerts (${alr.data.filter((a) => !a.resolved).length} open)`} action={<span className="sh-tabs">{[["ALL", "All"], ["DELAY", "Delay"], ["MAINTENANCE", "Service"]].map(([k, l]) => <button key={k} type="button" className={kind === k ? "on" : ""} onClick={() => setKind(k)}>{l}</button>)}</span>}>
      {rows.length ? (
        <ul className="sh-alerts big">{rows.map((a) => <li key={a.id} data-t={a.type} className={a.resolved ? "done" : ""}><span>{a.type === "DELAY" ? <Bell size={16} /> : <Wrench size={16} />}</span><div><b>{a.vehiclePlate}{a.shipmentRef ? ` · ${a.shipmentRef}` : ""}</b><small>{a.message}</small></div><time>{fmtDate(a.at)} · {fmtTime(a.at)}</time></li>)}</ul>
      ) : <p className="notice">No alerts in this group.</p>}
    </Panel>
  );
}

const WS_SECTIONS = [
  ["dashboard", "Dashboard", Gauge, WsDashboard],
  ["deliveries", "Deliveries", ClipboardCheck, WsDeliveries],
  ["shipments", "Shipments", Package, WsShipments],
  ["vehicles", "Vehicles", Truck, WsVehicles],
  ["drivers", "Drivers", Users, WsDrivers],
  ["alerts", "Alerts", Bell, WsAlerts],
];
const ROLE_ACCESS = {
  ADMIN: ["dashboard", "deliveries", "shipments", "vehicles", "drivers", "alerts"],
  FLEET_MANAGER: ["dashboard", "vehicles", "drivers", "alerts"],
  DISPATCHER: ["dashboard", "deliveries", "shipments", "drivers", "alerts"],
  DRIVER: ["deliveries", "shipments"],
};

function Workspace({ theme, toggle }) {
  const { user, signOut } = useAuth();
  const { section } = useParams();
  const allowed = ROLE_ACCESS[user.role] || ROLE_ACCESS.DISPATCHER;
  const current = section || allowed[0];
  const entry = WS_SECTIONS.find((s) => s[0] === current);
  if (!entry || !allowed.includes(current)) return <Navigate to={`/app/${allowed[0]}`} replace />;
  const View = entry[3];
  return (
    <div className="ws">
      <aside className="ws-side">
        <Logo variant="light" />
        <nav aria-label="Workspace">
          {WS_SECTIONS.filter((s) => allowed.includes(s[0])).map(([k, l, I]) => <NavLink key={k} to={`/app/${k}`} className="ws-link"><I size={19} /><span>{l}</span></NavLink>)}
        </nav>
        <div className="ws-user"><i>{initials(user.name)}</i><div><b>{user.name}</b><small>{ROLE_NAMES[user.role] || user.role}</small></div></div>
      </aside>
      <div className="ws-main">
        <header className="ws-top">
          <div><h1>{entry[1]}</h1><small>{USE_MOCK ? "Preview mode · sample data" : "Connected to the FleetFlow server"}</small></div>
          <div className="ws-actions"><Link to="/" className="btn btn-line">Website</Link><ThemeButton theme={theme} toggle={toggle} /><button type="button" className="btn btn-red" onClick={signOut}><LogOut size={16} /> Sign out</button></div>
        </header>
        <AnimatePresence mode="wait">
          <motion.div key={current} className="ws-body" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }}><View /></motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const LOGIN_ROLES = [[ShieldCheck, "Admin", "ADMIN"], [Truck, "Fleet", "FLEET_MANAGER"], [Package, "Dispatch", "DISPATCHER"], [Users, "Driver", "DRIVER"]];

function LoginPage({ theme, toggle }) {
  const { user, signIn } = useAuth();
  const nav = useNavigate();
  const [role, setRole] = useState("DISPATCHER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [qi, setQi] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setQi((n) => (n + 1) % QUOTES.length), 3800);
    return () => clearInterval(id);
  }, []);
  useEffect(() => { if (user) nav("/app", { replace: true }); }, [user, nav]);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError(""); setInfo("");
    try {
      const s = await api.login({ email: email.trim(), password, role });
      signIn(s, remember);
    } catch (err) {
      setError((err && err.message) || "Could not sign in. Please try again.");
      setBusy(false);
    }
  };
  return (
    <section className="signin">
      <div className="si-visual">
        <Media video={VID.login} poster={PIC.login} className="ph-bg" />
        <div className="ph-shade" />
        <motion.i className="si-orb o1" animate={{ y: [0, -26, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} />
        <motion.i className="si-orb o2" animate={{ y: [0, 22, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="si-top" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}><Logo variant="light" /></motion.div>
        <div className="si-mid">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }}>Your fleet,<br /><em>live.</em></motion.h1>
          <div className="si-quote">
            <AnimatePresence mode="wait"><motion.p key={qi} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.45 }}>“{QUOTES[qi]}”</motion.p></AnimatePresence>
          </div>
        </div>
        <ul className="si-points">
          {[[Radio, "Live shipment tracking"], [ShieldCheck, "Role-based access"], [History, "Full delivery history"]].map(([I, t], i) => (
            <motion.li key={t} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.12, duration: 0.6, ease }}><I size={17} />{t}</motion.li>
          ))}
        </ul>
      </div>
      <div className="si-panel">
        <div className="si-bar"><Link to="/" className="back-link">← Back to website</Link><ThemeButton theme={theme} toggle={toggle} /></div>
        <motion.form className="si-form" onSubmit={submit} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, ease }}>
          <Mark size={52} />
          <h2>Welcome <em>back</em></h2>
          <p>Sign in to open your FleetFlow workspace.</p>
          {USE_MOCK && (
            <>
              <div className="si-demo"><BadgeCheck size={16} /><span>Preview mode: use any email and a password of 6 or more characters.</span></div>
              <div className="si-roles" role="radiogroup" aria-label="Preview as">
                {LOGIN_ROLES.map(([I, n, k]) => (
                  <button key={k} type="button" role="radio" aria-checked={role === k} className={role === k ? "on" : ""} onClick={() => setRole(k)}>
                    {role === k && <motion.span layoutId="si-pill" className="si-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <I size={18} /><span>{n}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          <label>Email address<span className="field"><Mail size={18} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" autoComplete="username" required /></span></label>
          <label>Password<span className="field"><LockKeyhole size={18} /><input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required /><button type="button" className="eye" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></label>
          <div className="si-row"><label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Keep me signed in</label><button type="button" className="link-btn" onClick={() => setInfo("Please ask your administrator to reset your password.")}>Forgot password?</button></div>
          <button className="btn btn-red btn-lg si-submit" type="submit" disabled={busy}>{busy ? <span className="spin" aria-label="Signing in" /> : <>Sign in <ArrowRight size={18} /></>}</button>
          <AnimatePresence>
            {error && <motion.p key="e" className="notice bad" role="alert" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{error}</motion.p>}
            {info && <motion.p key="i" className="notice" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{info}</motion.p>}
          </AnimatePresence>
          <p className="si-foot">New to FleetFlow? <Link to="/contact">Join early access</Link></p>
        </motion.form>
      </div>
    </section>
  );
}

/* ================= Shell ================= */
function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "instant" }); }, [pathname]);
  return null;
}

function Layout() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("fleetflow-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch { return "light"; }
  });
  const [splash, setSplash] = useState(() => { try { return !sessionStorage.getItem("ff-splash"); } catch { return false; } });
  const endSplash = useCallback(() => {
    try { sessionStorage.setItem("ff-splash", "1"); } catch { /* ignore */ }
    setSplash(false);
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("fleetflow-theme", theme); } catch { /* session only */ }
  }, [theme]);
  const toggle = () => {
    const root = document.documentElement;
    root.classList.add("theme-fade");
    setTheme((t) => (t === "dark" ? "light" : "dark"));
    setTimeout(() => { root.classList.remove("theme-fade"); }, 800);
  };
  const login = location.pathname === "/login" || location.pathname.startsWith("/app");
  const pageKey = location.pathname.startsWith("/app") ? "/app" : location.pathname;
  return (
    <div className={`app-shell ${login ? "" : "has-mbar"}`}>
      <AnimatePresence>{splash && <Splash onDone={endSplash} />}</AnimatePresence>
      <motion.div className="progress" style={{ scaleX: bar }} />
      <ScrollTop />
      {!login && <Header theme={theme} toggle={toggle} />}
      <motion.div key={`c${pageKey}`} className="curtain" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.8, ease, delay: 0.05 }} style={{ originY: 0 }} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={pageKey} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease } }} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/how-it-works" element={<HowPage />} />
            <Route path="/platform" element={<PlatformPage />} />
            <Route path="/track" element={<TrackPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage theme={theme} toggle={toggle} />} />
            <Route path="/app" element={<RequireAuth><Workspace theme={theme} toggle={toggle} /></RequireAuth>} />
            <Route path="/app/:section" element={<RequireAuth><Workspace theme={theme} toggle={toggle} /></RequireAuth>} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      {!login && <Footer />}
      {!login && <MobileBar />}
      {!login && <BackToTop />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout />
      </AuthProvider>
    </BrowserRouter>
  );
}