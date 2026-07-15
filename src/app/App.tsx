import { useState, useEffect } from "react";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Bell,
  Camera,
  ChevronRight,
  Cpu,
  HardHat,
  LayoutDashboard,
  Map,
  Settings,
  Shield,
  ThermometerSun,
  Users,
  Wind,
  Zap,
  Eye,
  Radio,
  TrendingUp,
  X,
  CheckCircle,
  Clock,
  Wifi,
  WifiOff,
  Menu,
  LogOut,
  BarChart2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

// ─── Data ───────────────────────────────────────────────────────────────────

const tempData = [
  { time: "00:00", zoneA: 28.2, zoneB: 31.5, zoneC: 33.1 },
  { time: "02:00", zoneA: 28.8, zoneB: 32.0, zoneC: 33.8 },
  { time: "04:00", zoneA: 29.1, zoneB: 32.4, zoneC: 34.2 },
  { time: "06:00", zoneA: 29.6, zoneB: 33.1, zoneC: 35.0 },
  { time: "08:00", zoneA: 30.2, zoneB: 33.8, zoneC: 35.9 },
  { time: "10:00", zoneA: 31.0, zoneB: 34.5, zoneC: 36.8 },
  { time: "12:00", zoneA: 31.8, zoneB: 35.2, zoneC: 37.4 },
  { time: "14:00", zoneA: 32.4, zoneB: 35.9, zoneC: 38.1 },
  { time: "16:00", zoneA: 32.1, zoneB: 35.6, zoneC: 37.8 },
  { time: "18:00", zoneA: 31.5, zoneB: 34.9, zoneC: 37.2 },
  { time: "20:00", zoneA: 30.8, zoneB: 34.2, zoneC: 36.5 },
  { time: "22:00", zoneA: 29.9, zoneB: 33.5, zoneC: 35.8 },
  { time: "Now", zoneA: 29.3, zoneB: 32.8, zoneC: 34.7 },
];

const gasHistory = [
  { time: "06:00", ch4: 0.8, co: 12, h2s: 0.4 },
  { time: "08:00", ch4: 1.1, co: 14, h2s: 0.5 },
  { time: "10:00", ch4: 0.9, co: 11, h2s: 0.4 },
  { time: "12:00", ch4: 1.4, co: 18, h2s: 0.6 },
  { time: "14:00", ch4: 2.1, co: 22, h2s: 0.8 },
  { time: "16:00", ch4: 1.8, co: 19, h2s: 0.7 },
  { time: "18:00", ch4: 1.2, co: 15, h2s: 0.5 },
  { time: "Now", ch4: 1.0, co: 13, h2s: 0.4 },
];

const workers = [
  { id: "W-0041", name: "J. Ramirez", zone: "Shaft B-7", status: "safe", helmet: true, lastSeen: "12s ago", depth: "420m" },
  { id: "W-0082", name: "T. Okonkwo", zone: "Tunnel C-3", status: "safe", helmet: true, lastSeen: "8s ago", depth: "510m" },
  { id: "W-0113", name: "A. Petrov", zone: "Level 4 East", status: "warning", helmet: false, lastSeen: "47s ago", depth: "380m" },
  { id: "W-0156", name: "D. Huang", zone: "Shaft A-2", status: "safe", helmet: true, lastSeen: "3s ago", depth: "295m" },
  { id: "W-0198", name: "M. Torres", zone: "Extraction 6", status: "safe", helmet: true, lastSeen: "21s ago", depth: "465m" },
  { id: "W-0204", name: "R. Khoury", zone: "Tunnel B-9", status: "danger", helmet: true, lastSeen: "2m 14s", depth: "540m" },
  { id: "W-0247", name: "S. Nkemba", zone: "Level 3 West", status: "safe", helmet: true, lastSeen: "6s ago", depth: "340m" },
  { id: "W-0289", name: "L. Vasquez", zone: "Shaft C-1", status: "safe", helmet: true, lastSeen: "15s ago", depth: "410m" },
  { id: "W-0301", name: "K. Yamamoto", zone: "Control Rm", status: "safe", helmet: false, lastSeen: "1s ago", depth: "Surface" },
  { id: "W-0344", name: "F. Dubois", zone: "Level 5 North", status: "warning", helmet: true, lastSeen: "1m 2s", depth: "580m" },
];

const alerts = [
  { id: 1, type: "danger", icon: AlertOctagon, msg: "Worker W-0204 — no motion detected 2m 14s", zone: "Tunnel B-9", time: "14:32:07" },
  { id: 2, type: "warning", icon: AlertTriangle, msg: "Helmet non-compliance — W-0113 detected by Cam-04", zone: "Level 4 East", time: "14:29:51" },
  { id: 3, type: "warning", icon: ThermometerSun, msg: "Zone C temperature 38.1°C — approaching threshold", zone: "Level 5 North", time: "14:18:03" },
  { id: 4, type: "info", icon: Wind, msg: "CH4 concentration elevated — 2.1 ppm peak recorded", zone: "Extraction 6", time: "14:12:44" },
  { id: 5, type: "safe", icon: CheckCircle, msg: "Emergency ventilation test completed — all fans nominal", zone: "All Zones", time: "13:58:20" },
  { id: 6, type: "info", icon: Radio, msg: "Shift change logged — 847 workers confirmed underground", zone: "Surface", time: "13:00:00" },
];

const cameras = [
  { id: "CAM-01", location: "Shaft A Entry", status: "active", detection: "All Clear", workers: 3, alert: false },
  { id: "CAM-04", location: "Level 4 East Junction", status: "active", detection: "Helmet Violation", workers: 1, alert: true },
  { id: "CAM-07", location: "Tunnel B-9 Access", status: "active", detection: "Motion Anomaly", workers: 1, alert: true },
  { id: "CAM-12", location: "Extraction Zone 6", status: "offline", detection: "No Signal", workers: 0, alert: false },
];

const gasReadings = [
  { name: "Methane (CH4)", value: 1.0, unit: "ppm", limit: 5.0, status: "safe", color: "#00e676" },
  { name: "Carbon Mon. (CO)", value: 13, unit: "ppm", limit: 35, status: "safe", color: "#00e676" },
  { name: "Oxygen (O₂)", value: 20.8, unit: "%", limit: 19.5, status: "safe", color: "#00b0ff", isO2: true },
  { name: "Hydrogen Sul. (H₂S)", value: 0.4, unit: "ppm", limit: 1.0, status: "warning", color: "#ffd600" },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Map, label: "Mine Map", id: "map" },
  { icon: Users, label: "Workers", id: "workers" },
  { icon: Wind, label: "Gas Monitor", id: "gas" },
  { icon: ThermometerSun, label: "Temperature", id: "temp" },
  { icon: Camera, label: "AI Cameras", id: "cameras" },
  { icon: AlertTriangle, label: "Alerts", id: "alerts" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function statusColor(status: string) {
  if (status === "safe") return "#00e676";
  if (status === "warning") return "#ffd600";
  if (status === "danger") return "#ff1744";
  return "#00b0ff";
}

function statusBg(status: string) {
  if (status === "safe") return "rgba(0,230,118,0.08)";
  if (status === "warning") return "rgba(255,214,0,0.08)";
  if (status === "danger") return "rgba(255,23,68,0.08)";
  return "rgba(0,176,255,0.08)";
}

function usePulse(interval = 1800) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), interval);
    return () => clearInterval(t);
  }, [interval]);
  return tick;
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function GlassCard({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-xl border ${className}`}
      style={{
        background: "rgba(12, 26, 46, 0.85)",
        backdropFilter: "blur(12px)",
        borderColor: "rgba(0,180,255,0.13)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function LiveDot({ color = "#00e676" }: { color?: string }) {
  return (
    <span className="relative inline-flex h-2 w-2">
      <span
        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60"
        style={{ backgroundColor: color }}
      />
      <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: color }} />
    </span>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  sub,
  status,
  trend,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub: string;
  status: "safe" | "warning" | "danger" | "info";
  trend?: string;
}) {
  const col = statusColor(status);
  const bg = statusBg(status);
  return (
    <GlassCard className="p-4 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-default">
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ background: bg, border: `1px solid ${col}22` }}
        >
          <Icon size={18} style={{ color: col }} />
        </div>
        {trend && (
          <span className="text-xs font-mono" style={{ color: col }}>
            {trend}
          </span>
        )}
      </div>
      <div>
        <div
          className="text-2xl font-bold leading-none tracking-wide"
          style={{ fontFamily: "Rajdhani, sans-serif", color: col }}
        >
          {value}
        </div>
        <div className="text-xs mt-1" style={{ color: "#5a7a9a", fontFamily: "Inter, sans-serif" }}>
          {label}
        </div>
      </div>
      <div className="text-xs" style={{ color: "#7a9cc4", fontFamily: "Inter, sans-serif" }}>
        {sub}
      </div>
    </GlassCard>
  );
}

function MineMap({ tick }: { tick: number }) {
  const workerPos = [
    { x: 120, y: 95, id: "W-0041", status: "safe" },
    { x: 200, y: 155, id: "W-0082", status: "safe" },
    { x: 285, y: 105, id: "W-0113", status: "warning" },
    { x: 160, y: 215, id: "W-0156", status: "safe" },
    { x: 340, y: 175, id: "W-0198", status: "safe" },
    { x: 90, y: 175, id: "W-0204", status: "danger" },
    { x: 245, y: 240, id: "W-0247", status: "safe" },
    { x: 380, y: 230, id: "W-0289", status: "safe" },
    { x: 65, y: 55, id: "W-0344", status: "warning" },
  ];
  const sensors = [
    { x: 150, y: 130, type: "gas" },
    { x: 260, y: 180, type: "temp" },
    { x: 310, y: 130, type: "gas" },
    { x: 80, y: 210, type: "temp" },
    { x: 400, y: 140, type: "gas" },
  ];

  return (
    <GlassCard className="p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Map size={15} style={{ color: "#00e5ff" }} />
          <span className="text-sm font-semibold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
            Live Mine Schematic
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: "#00e676" }} />
            <span className="text-xs" style={{ color: "#5a7a9a" }}>Safe</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: "#ffd600" }} />
            <span className="text-xs" style={{ color: "#5a7a9a" }}>Warning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: "#ff1744" }} />
            <span className="text-xs" style={{ color: "#5a7a9a" }}>Danger</span>
          </div>
          <LiveDot color="#00e5ff" />
          <span className="text-xs" style={{ color: "#5a7a9a" }}>LIVE</span>
        </div>
      </div>

      <div className="relative rounded-lg overflow-hidden" style={{ background: "#060d18", border: "1px solid rgba(0,180,255,0.1)" }}>
        <svg width="100%" viewBox="0 0 480 290" xmlns="http://www.w3.org/2000/svg">
          {/* Grid */}
          {[...Array(10)].map((_, i) => (
            <line key={`v${i}`} x1={i * 48} y1={0} x2={i * 48} y2={290} stroke="rgba(0,180,255,0.04)" strokeWidth={1} />
          ))}
          {[...Array(7)].map((_, i) => (
            <line key={`h${i}`} x1={0} y1={i * 48} x2={480} y2={i * 48} stroke="rgba(0,180,255,0.04)" strokeWidth={1} />
          ))}

          {/* Tunnel structure */}
          {/* Main vertical shaft */}
          <rect x={54} y={30} width={22} height={245} rx={4} fill="rgba(0,180,255,0.07)" stroke="rgba(0,180,255,0.25)" strokeWidth={1} />
          {/* Level 1 horizontal */}
          <rect x={54} y={60} width={340} height={18} rx={3} fill="rgba(0,180,255,0.05)" stroke="rgba(0,180,255,0.2)" strokeWidth={1} />
          {/* Level 2 horizontal */}
          <rect x={54} y={130} width={280} height={18} rx={3} fill="rgba(0,180,255,0.05)" stroke="rgba(0,180,255,0.2)" strokeWidth={1} />
          {/* Level 3 horizontal */}
          <rect x={54} y={200} width={340} height={18} rx={3} fill="rgba(0,180,255,0.05)" stroke="rgba(0,180,255,0.2)" strokeWidth={1} />
          {/* Secondary shaft right */}
          <rect x={368} y={60} width={18} height={160} rx={3} fill="rgba(0,180,255,0.06)" stroke="rgba(0,180,255,0.2)" strokeWidth={1} />
          {/* Branch tunnel B-9 */}
          <rect x={54} y={160} width={50} height={14} rx={2} fill="rgba(255,23,68,0.07)" stroke="rgba(255,23,68,0.25)" strokeWidth={1} />
          {/* Extraction zone */}
          <rect x={290} y={200} width={100} height={50} rx={5} fill="rgba(255,214,0,0.04)" stroke="rgba(255,214,0,0.15)" strokeWidth={1} />
          <text x={340} y={230} textAnchor="middle" fontSize={8} fill="rgba(255,214,0,0.5)" fontFamily="JetBrains Mono">EXTR-6</text>

          {/* Labels */}
          <text x={38} y={45} textAnchor="middle" fontSize={7} fill="rgba(0,180,255,0.5)" fontFamily="JetBrains Mono" transform="rotate(-90,38,45)">SHAFT A</text>
          <text x={120} y={58} textAnchor="middle" fontSize={7} fill="rgba(0,180,255,0.4)" fontFamily="JetBrains Mono">LEVEL 1</text>
          <text x={120} y={128} textAnchor="middle" fontSize={7} fill="rgba(0,180,255,0.4)" fontFamily="JetBrains Mono">LEVEL 3</text>
          <text x={120} y={198} textAnchor="middle" fontSize={7} fill="rgba(0,180,255,0.4)" fontFamily="JetBrains Mono">LEVEL 5</text>
          <text x={80} y={172} textAnchor="middle" fontSize={7} fill="rgba(255,23,68,0.6)" fontFamily="JetBrains Mono">B-9</text>

          {/* Depth markers */}
          <text x={10} y={69} fontSize={6} fill="rgba(0,180,255,0.3)" fontFamily="JetBrains Mono">300m</text>
          <text x={10} y={139} fontSize={6} fill="rgba(0,180,255,0.3)" fontFamily="JetBrains Mono">420m</text>
          <text x={10} y={209} fontSize={6} fill="rgba(0,180,255,0.3)" fontFamily="JetBrains Mono">540m</text>

          {/* Sensors */}
          {sensors.map((s, i) => (
            <g key={i}>
              <circle cx={s.x} cy={s.y} r={5} fill="none" stroke={s.type === "gas" ? "#00b0ff" : "#ffd600"} strokeWidth={1} opacity={0.7} />
              <circle cx={s.x} cy={s.y} r={2} fill={s.type === "gas" ? "#00b0ff" : "#ffd600"} opacity={0.9} />
            </g>
          ))}

          {/* Workers */}
          {workerPos.map((w, i) => (
            <g key={i}>
              {w.status === "danger" && (
                <circle
                  cx={w.x}
                  cy={w.y}
                  r={10}
                  fill="none"
                  stroke="#ff1744"
                  strokeWidth={1.5}
                  opacity={tick % 2 === 0 ? 0.8 : 0.2}
                />
              )}
              <circle cx={w.x} cy={w.y} r={5} fill={statusColor(w.status)} opacity={0.9} />
              <text x={w.x} y={w.y - 8} textAnchor="middle" fontSize={6} fill={statusColor(w.status)} fontFamily="JetBrains Mono" opacity={0.8}>
                {w.id.slice(-3)}
              </text>
            </g>
          ))}

          {/* Surface marker */}
          <rect x={20} y={20} width={440} height={15} rx={2} fill="rgba(0,230,118,0.05)" stroke="rgba(0,230,118,0.15)" strokeWidth={1} />
          <text x={240} y={31} textAnchor="middle" fontSize={7} fill="rgba(0,230,118,0.5)" fontFamily="JetBrains Mono">SURFACE — OPEN CAST</text>
        </svg>

        {/* Map overlay info */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <div className="px-2 py-1 rounded text-xs font-mono" style={{ background: "rgba(0,0,0,0.6)", color: "#00e5ff" }}>
            ↕ 620m depth
          </div>
          <div className="px-2 py-1 rounded text-xs font-mono" style={{ background: "rgba(0,0,0,0.6)", color: "#00e676" }}>
            ◉ 9 tracked
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function CameraCard({ cam, tick }: { cam: typeof cameras[0]; tick: number }) {
  const isAlert = cam.alert;
  const isOffline = cam.status === "offline";

  return (
    <GlassCard
      className="p-3 flex flex-col gap-2 transition-all duration-300"
      style={isAlert ? { borderColor: "rgba(255,23,68,0.35)" } : {}}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-semibold" style={{ color: isOffline ? "#5a7a9a" : "#00e5ff" }}>
          {cam.id}
        </span>
        <div className="flex items-center gap-1.5">
          {isOffline ? (
            <WifiOff size={11} style={{ color: "#5a7a9a" }} />
          ) : (
            <LiveDot color={isAlert ? "#ff1744" : "#00e676"} />
          )}
          <span className="text-xs font-mono" style={{ color: isOffline ? "#5a7a9a" : isAlert ? "#ff1744" : "#00e676" }}>
            {isOffline ? "OFFLINE" : "LIVE"}
          </span>
        </div>
      </div>

      {/* Camera feed placeholder */}
      <div
        className="rounded-lg relative overflow-hidden"
        style={{ aspectRatio: "16/9", background: "rgba(0,0,0,0.5)", border: `1px solid ${isAlert ? "rgba(255,23,68,0.2)" : "rgba(0,180,255,0.08)"}` }}
      >
        {isOffline ? (
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-1">
            <WifiOff size={20} style={{ color: "#3a5a7a" }} />
            <span className="text-xs" style={{ color: "#3a5a7a", fontFamily: "JetBrains Mono" }}>NO SIGNAL</span>
          </div>
        ) : (
          <>
            {/* Scanline effect */}
            <div className="absolute inset-0" style={{
              backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
              pointerEvents: "none"
            }} />
            {/* Mock camera scene */}
            <div className="absolute inset-0" style={{
              background: "linear-gradient(135deg, rgba(0,30,60,0.9) 0%, rgba(0,10,25,0.95) 100%)"
            }} />
            {/* Detection boxes */}
            {cam.workers > 0 && (
              <div
                className="absolute border text-center"
                style={{
                  top: "20%",
                  left: "25%",
                  width: "40%",
                  height: "60%",
                  borderColor: isAlert ? "rgba(255,23,68,0.7)" : "rgba(0,230,118,0.7)",
                  borderWidth: 1,
                }}
              >
                <span className="text-xs font-mono" style={{
                  color: isAlert ? "#ff1744" : "#00e676",
                  fontSize: "8px",
                  background: "rgba(0,0,0,0.6)",
                  padding: "0 2px",
                  display: "block",
                  lineHeight: "12px"
                }}>
                  {isAlert ? "ALERT" : "WORKER"}
                </span>
              </div>
            )}
            {/* Timestamp */}
            <div className="absolute bottom-1 left-1.5 text-xs font-mono" style={{ color: "rgba(255,255,255,0.4)", fontSize: "9px" }}>
              {new Date().toLocaleTimeString()}
            </div>
            {/* Alert flash */}
            {isAlert && tick % 2 === 0 && (
              <div className="absolute inset-0 rounded-lg" style={{ background: "rgba(255,23,68,0.05)" }} />
            )}
          </>
        )}
      </div>

      <div>
        <div className="text-xs font-medium truncate" style={{ color: "#a8c8e8", fontFamily: "Inter, sans-serif" }}>
          {cam.location}
        </div>
        <div className="flex items-center justify-between mt-1">
          <span
            className="text-xs font-mono"
            style={{ color: isAlert ? "#ff1744" : isOffline ? "#5a7a9a" : "#00e676", fontSize: "10px" }}
          >
            {cam.detection}
          </span>
          {!isOffline && (
            <span className="text-xs" style={{ color: "#5a7a9a", fontSize: "10px" }}>
              {cam.workers} worker{cam.workers !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

function GasMeter({ gas }: { gas: typeof gasReadings[0] }) {
  const pct = gas.isO2
    ? Math.min(100, Math.max(0, ((gas.value - 16) / (25 - 16)) * 100))
    : Math.min(100, (gas.value / gas.limit) * 100);

  return (
    <GlassCard className="p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold truncate" style={{ color: "#a8c8e8", fontFamily: "Inter, sans-serif" }}>
          {gas.name}
        </span>
        <span
          className="text-xs font-mono px-1.5 py-0.5 rounded"
          style={{ background: `${gas.color}15`, color: gas.color, border: `1px solid ${gas.color}30` }}
        >
          {gas.status.toUpperCase()}
        </span>
      </div>

      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold leading-none" style={{ fontFamily: "Rajdhani, sans-serif", color: gas.color }}>
          {gas.value}
        </span>
        <span className="text-xs mb-1" style={{ color: "#5a7a9a" }}>{gas.unit}</span>
      </div>

      {/* Bar gauge */}
      <div>
        <div className="flex justify-between text-xs mb-1" style={{ color: "#5a7a9a", fontFamily: "JetBrains Mono", fontSize: "9px" }}>
          <span>0</span>
          <span>Limit: {gas.limit}{gas.unit}</span>
        </div>
        <div className="h-1.5 rounded-full w-full" style={{ background: "rgba(0,180,255,0.1)" }}>
          <div
            className="h-1.5 rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${gas.color}88, ${gas.color})` }}
          />
        </div>
        <div className="text-right text-xs mt-0.5 font-mono" style={{ color: "#5a7a9a", fontSize: "9px" }}>
          {pct.toFixed(0)}% of limit
        </div>
      </div>
    </GlassCard>
  );
}

function AlertRow({ alert: a }: { alert: typeof alerts[0] }) {
  const Icon = a.icon;
  const col = statusColor(a.type);
  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg transition-colors duration-150 hover:bg-white/[0.02] cursor-default"
      style={{ borderBottom: "1px solid rgba(0,180,255,0.07)" }}
    >
      <div
        className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5"
        style={{ background: `${col}12`, border: `1px solid ${col}25` }}
      >
        <Icon size={13} style={{ color: col }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium leading-snug" style={{ color: "#c8dff0", fontFamily: "Inter, sans-serif" }}>
          {a.msg}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs" style={{ color: "#3a5a7a", fontFamily: "JetBrains Mono", fontSize: "10px" }}>
            {a.zone}
          </span>
        </div>
      </div>
      <span className="text-xs font-mono shrink-0" style={{ color: "#3a5a7a", fontSize: "10px" }}>
        {a.time}
      </span>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-2.5 text-xs" style={{ background: "#0a1830", border: "1px solid rgba(0,180,255,0.2)", fontFamily: "JetBrains Mono" }}>
      <div className="mb-1.5" style={{ color: "#5a7a9a" }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: "#a8c8e8" }}>{p.name}: </span>
          <span style={{ color: p.color }}>{p.value}°C</span>
        </div>
      ))}
    </div>
  );
};

// ─── Main App ────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const tick = usePulse(1000);
  const activeAlerts = alerts.filter((a) => a.type === "danger" || a.type === "warning").length;

  const now = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <div
      className="flex h-screen w-screen overflow-hidden"
      style={{ background: "#060d18", fontFamily: "Inter, sans-serif" }}
    >
      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col shrink-0 transition-all duration-300 overflow-hidden"
        style={{
          width: sidebarOpen ? 220 : 64,
          background: "rgba(8,15,30,0.97)",
          borderRight: "1px solid rgba(0,180,255,0.1)",
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 shrink-0" style={{ borderBottom: "1px solid rgba(0,180,255,0.08)" }}>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #00e5ff22, #00b0ff33)", border: "1px solid #00e5ff44" }}
          >
            <Shield size={16} style={{ color: "#00e5ff" }} />
          </div>
          {sidebarOpen && (
            <div>
              <div className="text-sm font-bold tracking-wider leading-tight" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
                SMARTMINE
              </div>
              <div className="text-xs leading-tight" style={{ color: "#3a5a7a", fontFamily: "JetBrains Mono", fontSize: "9px" }}>
                AI SAFETY PLATFORM
              </div>
            </div>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-3 flex flex-col gap-0.5 overflow-y-auto px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full transition-all duration-150 group"
                style={{
                  background: isActive ? "rgba(0,229,255,0.08)" : "transparent",
                  border: isActive ? "1px solid rgba(0,229,255,0.15)" : "1px solid transparent",
                }}
              >
                <Icon
                  size={16}
                  style={{ color: isActive ? "#00e5ff" : "#3a5a7a", flexShrink: 0, transition: "color 150ms" }}
                  className="group-hover:!text-blue-300"
                />
                {sidebarOpen && (
                  <span
                    className="text-sm font-medium truncate"
                    style={{
                      fontFamily: "Rajdhani, sans-serif",
                      color: isActive ? "#00e5ff" : "#5a7a9a",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {item.label}
                  </span>
                )}
                {sidebarOpen && isActive && (
                  <ChevronRight size={12} className="ml-auto" style={{ color: "#00e5ff55" }} />
                )}
              </button>
            );
          })}
        </nav>

        {/* System status */}
        {sidebarOpen && (
          <div className="px-4 py-3 shrink-0" style={{ borderTop: "1px solid rgba(0,180,255,0.08)" }}>
            <div className="text-xs mb-2" style={{ color: "#3a5a7a", fontFamily: "JetBrains Mono", fontSize: "9px", letterSpacing: "0.08em" }}>
              SYSTEM STATUS
            </div>
            {[
              { label: "AI Engine", ok: true },
              { label: "Sensor Network", ok: true },
              { label: "Camera Feed", ok: false },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between mb-1.5">
                <span className="text-xs" style={{ color: "#5a7a9a", fontSize: "10px" }}>{s.label}</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.ok ? "#00e676" : "#ff1744" }} />
                  <span className="text-xs font-mono" style={{ color: s.ok ? "#00e676" : "#ff1744", fontSize: "9px" }}>
                    {s.ok ? "ON" : "WARN"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom actions */}
        <div className="px-2 pb-3 flex flex-col gap-0.5">
          <button
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full transition-all duration-150 group"
            style={{ border: "1px solid transparent" }}
          >
            <Settings size={16} style={{ color: "#3a5a7a" }} className="group-hover:!text-blue-300 shrink-0" />
            {sidebarOpen && (
              <span className="text-sm font-medium" style={{ fontFamily: "Rajdhani, sans-serif", color: "#5a7a9a", letterSpacing: "0.04em" }}>
                Settings
              </span>
            )}
          </button>
          <button
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg w-full transition-all duration-150 group"
            style={{ border: "1px solid transparent" }}
          >
            <LogOut size={16} style={{ color: "#3a5a7a" }} className="group-hover:!text-blue-300 shrink-0" />
            {sidebarOpen && (
              <span className="text-sm font-medium" style={{ fontFamily: "Rajdhani, sans-serif", color: "#5a7a9a", letterSpacing: "0.04em" }}>
                Sign Out
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center gap-4 px-5 shrink-0"
          style={{
            height: 60,
            background: "rgba(6,13,24,0.95)",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid rgba(0,180,255,0.1)",
          }}
        >
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
            style={{ background: "rgba(0,180,255,0.06)", border: "1px solid rgba(0,180,255,0.12)" }}
          >
            <Menu size={15} style={{ color: "#5a7a9a" }} />
          </button>

          <div className="flex-1 flex items-center gap-3">
            <div>
              <div className="text-sm font-bold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#d8eaf8" }}>
                Operations Dashboard
              </div>
              <div className="text-xs font-mono" style={{ color: "#3a5a7a", fontSize: "10px" }}>
                Goldfield Mine Complex — Site Alpha
              </div>
            </div>
          </div>

          {/* Live clock */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "rgba(0,180,255,0.06)", border: "1px solid rgba(0,180,255,0.12)" }}>
            <Clock size={12} style={{ color: "#3a5a7a" }} />
            <span className="text-xs font-mono" style={{ color: "#5a7a9a" }}>{now}</span>
          </div>

          {/* Connection */}
          <div className="hidden md:flex items-center gap-1.5">
            <LiveDot color="#00e676" />
            <span className="text-xs font-mono" style={{ color: "#3a5a7a", fontSize: "10px" }}>CONNECTED</span>
          </div>

          {/* Alerts badge */}
          {activeAlerts > 0 && (
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg"
              style={{ background: "rgba(255,23,68,0.1)", border: "1px solid rgba(255,23,68,0.25)" }}
            >
              <AlertOctagon size={13} style={{ color: "#ff1744" }} />
              <span className="text-xs font-bold font-mono" style={{ color: "#ff1744" }}>{activeAlerts} ACTIVE</span>
            </div>
          )}

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="w-9 h-9 rounded-lg flex items-center justify-center relative transition-colors"
              style={{ background: "rgba(0,180,255,0.06)", border: "1px solid rgba(0,180,255,0.12)" }}
            >
              <Bell size={15} style={{ color: "#5a7a9a" }} />
              <span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-center text-xs font-bold flex items-center justify-center"
                style={{ background: "#ff1744", color: "#fff", fontSize: "9px" }}
              >
                {activeAlerts}
              </span>
            </button>
            {notifOpen && (
              <div
                className="absolute right-0 top-11 w-72 rounded-xl z-50 overflow-hidden"
                style={{ background: "#0a1828", border: "1px solid rgba(0,180,255,0.15)" }}
              >
                <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid rgba(0,180,255,0.08)" }}>
                  <span className="text-sm font-semibold" style={{ fontFamily: "Rajdhani, sans-serif", color: "#d8eaf8" }}>Notifications</span>
                  <button onClick={() => setNotifOpen(false)}>
                    <X size={14} style={{ color: "#5a7a9a" }} />
                  </button>
                </div>
                {alerts.slice(0, 4).map((a) => (
                  <AlertRow key={a.id} alert={a} />
                ))}
              </div>
            )}
          </div>

          {/* User avatar */}
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: "linear-gradient(135deg, #00b0ff, #0070ff)", color: "#fff", fontFamily: "Rajdhani, sans-serif" }}
            >
              KM
            </div>
            <div className="hidden lg:block">
              <div className="text-xs font-semibold" style={{ color: "#a8c8e8", fontFamily: "Rajdhani, sans-serif" }}>K. Mensah</div>
              <div className="text-xs" style={{ color: "#3a5a7a", fontSize: "10px" }}>Site Supervisor</div>
            </div>
          </div>
        </header>

        {/* ── Content ── */}
        <main
          className="flex-1 overflow-y-auto overflow-x-hidden p-4 lg:p-5"
          style={{ scrollbarWidth: "thin", scrollbarColor: "rgba(0,180,255,0.15) transparent" }}
        >
          {/* KPI row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-4">
            <KpiCard
              icon={Users}
              label="Workers Online"
              value="847"
              sub="of 1,200 total headcount"
              status="safe"
              trend="▲ 12 vs. prior shift"
            />
            <KpiCard
              icon={HardHat}
              label="Helmet Compliance"
              value="98.2%"
              sub="2 violations detected today"
              status="warning"
              trend="▼ 0.6% vs. avg"
            />
            <KpiCard
              icon={ThermometerSun}
              label="Avg Mine Temp"
              value="34.7°C"
              sub="Zone C approaching limit 40°C"
              status="warning"
              trend="▲ 1.3° last hour"
            />
            <KpiCard
              icon={Wind}
              label="Gas Status"
              value="Normal"
              sub="All sensors within safe range"
              status="safe"
              trend="CH4 1.0 ppm"
            />
            <KpiCard
              icon={AlertOctagon}
              label="Emergency Alerts"
              value="2"
              sub="1 critical · 1 worker unresponsive"
              status="danger"
              trend="⚠ ACTIVE"
            />
          </div>

          {/* Row 2: Mine map + Cameras */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-4">
            <div className="lg:col-span-2">
              <MineMap tick={tick} />
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 px-1">
                <Camera size={14} style={{ color: "#00e5ff" }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
                  AI Camera Monitoring
                </span>
                <span className="ml-auto text-xs font-mono" style={{ color: "#3a5a7a" }}>
                  {cameras.filter((c) => c.status === "active").length}/{cameras.length} online
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {cameras.map((cam) => (
                  <CameraCard key={cam.id} cam={cam} tick={tick} />
                ))}
              </div>
            </div>
          </div>

          {/* Row 3: Workers + Gas + Temperature */}
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-3 mb-4">
            {/* Worker table */}
            <GlassCard className="xl:col-span-3 p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Users size={14} style={{ color: "#00e5ff" }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
                  Worker Monitoring
                </span>
                <span className="ml-auto text-xs font-mono" style={{ color: "#3a5a7a", fontSize: "10px" }}>
                  847 underground
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs" style={{ borderCollapse: "separate", borderSpacing: 0 }}>
                  <thead>
                    <tr>
                      {["ID", "Name", "Zone", "Depth", "Helmet", "Status", "Last Signal"].map((h) => (
                        <th
                          key={h}
                          className="text-left pb-2 pr-3 font-mono font-medium"
                          style={{ color: "#3a5a7a", borderBottom: "1px solid rgba(0,180,255,0.08)", fontSize: "10px", letterSpacing: "0.06em" }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {workers.map((w, i) => (
                      <tr
                        key={w.id}
                        className="transition-colors duration-100 hover:bg-white/[0.015]"
                        style={{ borderBottom: i < workers.length - 1 ? "1px solid rgba(0,180,255,0.05)" : "none" }}
                      >
                        <td className="py-2 pr-3 font-mono" style={{ color: "#3a5a7a", fontSize: "10px" }}>{w.id}</td>
                        <td className="py-2 pr-3 font-medium" style={{ color: "#c8dff0" }}>{w.name}</td>
                        <td className="py-2 pr-3" style={{ color: "#7a9cc4", fontSize: "10px" }}>{w.zone}</td>
                        <td className="py-2 pr-3 font-mono" style={{ color: "#5a7a9a", fontSize: "10px" }}>{w.depth}</td>
                        <td className="py-2 pr-3">
                          <span style={{ color: w.helmet ? "#00e676" : "#ff1744", fontSize: "10px" }}>
                            {w.helmet ? "✓" : "✗"}
                          </span>
                        </td>
                        <td className="py-2 pr-3">
                          <span
                            className="px-1.5 py-0.5 rounded-md font-mono font-medium"
                            style={{
                              background: statusBg(w.status),
                              color: statusColor(w.status),
                              border: `1px solid ${statusColor(w.status)}25`,
                              fontSize: "9px",
                              letterSpacing: "0.04em"
                            }}
                          >
                            {w.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="py-2 font-mono" style={{ color: w.status === "danger" ? "#ff1744" : "#3a5a7a", fontSize: "10px" }}>
                          {w.lastSeen}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>

            {/* Gas monitoring */}
            <div className="xl:col-span-2 flex flex-col gap-3">
              <div className="flex items-center gap-2 px-1">
                <Wind size={14} style={{ color: "#00e5ff" }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
                  Gas Sensors
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {gasReadings.map((g) => (
                  <GasMeter key={g.name} gas={g} />
                ))}
              </div>

              {/* Gas trend chart */}
              <GlassCard className="p-4 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <TrendingUp size={12} style={{ color: "#00e5ff" }} />
                  <span className="text-xs font-mono" style={{ color: "#5a7a9a", fontSize: "10px", letterSpacing: "0.06em" }}>
                    CH4 TREND — 18H
                  </span>
                </div>
                <ResponsiveContainer width="100%" height={80}>
                  <AreaChart data={gasHistory} margin={{ top: 4, right: 4, left: -30, bottom: 0 }}>
                    <defs>
                      <linearGradient id="ch4Grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#00e5ff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,180,255,0.05)" vertical={false} />
                    <XAxis dataKey="time" tick={{ fontSize: 8, fill: "#3a5a7a", fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 8, fill: "#3a5a7a", fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} domain={[0, 5]} />
                    <ReferenceLine y={5} stroke="rgba(255,23,68,0.3)" strokeDasharray="3 2" />
                    <Area type="monotone" dataKey="ch4" stroke="#00e5ff" strokeWidth={1.5} fill="url(#ch4Grad)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </GlassCard>
            </div>
          </div>

          {/* Row 4: Temperature chart + Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
            {/* Temperature chart */}
            <GlassCard className="lg:col-span-3 p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <ThermometerSun size={14} style={{ color: "#00e5ff" }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
                  Temperature by Zone — 24H
                </span>
                <div className="ml-auto flex items-center gap-4">
                  {[{ label: "Zone A", color: "#00e5ff" }, { label: "Zone B", color: "#00e676" }, { label: "Zone C", color: "#ffd600" }].map((z) => (
                    <div key={z.label} className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ background: z.color }} />
                      <span className="text-xs" style={{ color: "#5a7a9a", fontFamily: "JetBrains Mono", fontSize: "10px" }}>{z.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={tempData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,180,255,0.06)" vertical={false} />
                  <XAxis
                    dataKey="time"
                    tick={{ fontSize: 9, fill: "#3a5a7a", fontFamily: "JetBrains Mono" }}
                    axisLine={false}
                    tickLine={false}
                    interval={2}
                  />
                  <YAxis
                    tick={{ fontSize: 9, fill: "#3a5a7a", fontFamily: "JetBrains Mono" }}
                    axisLine={false}
                    tickLine={false}
                    domain={[25, 42]}
                    tickFormatter={(v) => `${v}°`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={40} stroke="rgba(255,23,68,0.3)" strokeDasharray="4 2" label={{ value: "LIMIT 40°C", position: "insideTopRight", fontSize: 8, fill: "rgba(255,23,68,0.5)", fontFamily: "JetBrains Mono" }} />
                  <Line type="monotone" dataKey="zoneA" stroke="#00e5ff" strokeWidth={2} dot={false} name="Zone A" />
                  <Line type="monotone" dataKey="zoneB" stroke="#00e676" strokeWidth={2} dot={false} name="Zone B" />
                  <Line type="monotone" dataKey="zoneC" stroke="#ffd600" strokeWidth={2} dot={false} name="Zone C" />
                </LineChart>
              </ResponsiveContainer>

              {/* Zone summary */}
              <div className="grid grid-cols-3 gap-3 pt-2" style={{ borderTop: "1px solid rgba(0,180,255,0.08)" }}>
                {[
                  { zone: "Zone A", temp: 29.3, delta: "+0.3", status: "safe" },
                  { zone: "Zone B", temp: 32.8, delta: "+0.8", status: "safe" },
                  { zone: "Zone C", temp: 34.7, delta: "+1.3", status: "warning" },
                ].map((z) => (
                  <div key={z.zone} className="text-center">
                    <div className="text-lg font-bold" style={{ fontFamily: "Rajdhani, sans-serif", color: statusColor(z.status) }}>
                      {z.temp}°C
                    </div>
                    <div className="text-xs" style={{ color: "#5a7a9a", fontFamily: "Inter, sans-serif" }}>{z.zone}</div>
                    <div className="text-xs font-mono" style={{ color: z.status === "warning" ? "#ffd600" : "#3a5a7a", fontSize: "10px" }}>
                      {z.delta}° / hr
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Alerts panel */}
            <GlassCard className="lg:col-span-2 p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <Bell size={14} style={{ color: "#00e5ff" }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ fontFamily: "Rajdhani, sans-serif", color: "#00e5ff" }}>
                  Recent Alerts
                </span>
                <span
                  className="ml-auto text-xs font-mono px-2 py-0.5 rounded-md"
                  style={{ background: "rgba(255,23,68,0.1)", color: "#ff1744", border: "1px solid rgba(255,23,68,0.2)" }}
                >
                  {activeAlerts} ACTIVE
                </span>
              </div>

              <div className="flex-1 overflow-y-auto flex flex-col" style={{ scrollbarWidth: "none" }}>
                {alerts.map((a) => (
                  <AlertRow key={a.id} alert={a} />
                ))}
              </div>

              <button
                className="w-full py-2 rounded-lg text-xs font-semibold tracking-wider transition-colors duration-150"
                style={{
                  fontFamily: "Rajdhani, sans-serif",
                  background: "rgba(0,229,255,0.06)",
                  border: "1px solid rgba(0,229,255,0.15)",
                  color: "#00e5ff",
                  letterSpacing: "0.08em"
                }}
              >
                VIEW ALL ALERTS
              </button>
            </GlassCard>
          </div>

          {/* Footer */}
          <div className="mt-4 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Cpu size={11} style={{ color: "#2a3a5a" }} />
              <span className="text-xs font-mono" style={{ color: "#2a3a5a", fontSize: "10px" }}>
                SmartMine AI v4.2.1 — Neural Safety Engine
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Activity size={11} style={{ color: "#2a3a5a" }} />
              <span className="text-xs font-mono" style={{ color: "#2a3a5a", fontSize: "10px" }}>
                All systems operational
              </span>
            </div>
          </div>
        </main>
      </div>

      {/* Click-outside to close notif */}
      {notifOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
      )}
    </div>
  );
}
