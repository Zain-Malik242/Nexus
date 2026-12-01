
import {
  LayoutDashboard,
  Orbit,
  Rocket,
  Target,
  Telescope,
  Radio,
  ChartNoAxesCombined,
  Settings,
  X,
  Sparkles
} from "lucide-react";
import { useNavigate, useCurrentPath } from "../navigation";

const navigation = [
  {
    title: "COMMAND",
    items: [
      { label: "Overview", icon: LayoutDashboard, path: "/" },
      { label: "Galaxy Explorer", icon: Orbit, path: "/galaxy-explorer" },
      { label: "Spacecraft", icon: Rocket, path: "/spacecraft" },
      { label: "Mission Center", icon: Target, path: "/missions" }
    ]
  },
  {
    title: "INTELLIGENCE",
    items: [
      { label: "Discoveries", icon: Telescope, path: "/research" },
      { label: "Communications", icon: Radio, path: "/communications" },
      { label: "Analytics", icon: ChartNoAxesCombined, path: "/analytics" }
    ]
  }
];

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const currentPath = useCurrentPath();
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-symbol"><Sparkles size={23} /></div>
          <span>NEXUS<span className="brand-dot">.</span></span>
          <button className="sidebar-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {navigation.map((group) => (
          <div className="nav-group" key={group.title}>
            <p className="nav-heading">{group.title}</p>

            {group.items.map(({ label, icon: Icon, path }) => (
              <button
                className={`nav-item ${currentPath === path ? "active" : ""}`}
                key={label}
                onClick={() => {
                  navigate(path);
                  onClose();
                }}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        ))}

        <div className="sidebar-bottom">
          <div className="system-card">
            <div className="system-title">
              <span className="status-dot" />
              SYSTEM ONLINE
            </div>
            <div className="system-progress"><span /></div>
            <p>All systems operational</p>
          </div>

          <button className={`nav-item settings-item ${currentPath === "/settings" ? "active" : ""}`} onClick={() => { navigate("/settings"); onClose(); }}>
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile">
            <div className="avatar">NX</div>
            <div>
              <strong>Commander</strong>
              <small>Level 08 · Explorer</small>
            </div>
            <button className="profile-menu" aria-label="Open profile settings" onClick={() => navigate("/settings")}>•••</button>
          </div>
        </div>
      </aside>
    </>
  );
}
