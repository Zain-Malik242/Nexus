
import { useEffect, useState } from "react";
import {
  Bell,
  Menu,
  Activity,
  Database,
  Globe2,
  Rocket
} from "lucide-react";

import Sidebar from "../components/sidebar";
import StatCard from "../components/statcard";
import GalaxyPanel from "../components/galaxypannel";
import TelemetryPanel from "../components/telemetryanel";
import MissionPanel, {
  ActivityPanel
} from "../components/missionpanel";

const initialActivities = [
  {
    id: 1,
    title: "Signal received from Voyager-X",
    source: "Deep Space Network",
    time: "2 min ago",
    color: "cyan"
  },
  {
    id: 2,
    title: "Europa scan completed",
    source: "Research Division",
    time: "18 min ago",
    color: "purple"
  },
  {
    id: 3,
    title: "Mars Horizon trajectory updated",
    source: "Flight Operations",
    time: "42 min ago",
    color: "orange"
  },
  {
    id: 4,
    title: "Navigation systems synchronized",
    source: "Command Network",
    time: "1 hour ago",
    color: "green"
  }
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [time, setTime] = useState(new Date());
  const [scanning, setScanning] = useState(false);
  const [activities, setActivities] = useState(initialActivities);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toISOString().slice(11, 19) + " UTC";

  function initiateScan() {
    if (scanning) return;

    setScanning(true);

    setTimeout(() => {
      const newActivity = {
        id: Date.now(),
        title: "System scan completed successfully",
        source: "Command Network",
        time: "Just now",
        color: "green"
      };

      setActivities((previous) => [
        newActivity,
        ...previous
      ]);

      setScanning(false);
    }, 1800);
  }

  return (
    <div className="app">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>

            <div>
              <div className="breadcrumb">
                NEXUS <span>/</span> COMMAND CENTER
              </div>
              <h1>Overview <span className="heading-line" /></h1>
            </div>
          </div>

          <div className="topbar-right">
            <div className="live-indicator">
              <span /> LIVE SYSTEM
            </div>

            <div className="clock">
              <small>UNIVERSAL TIME</small>
              <strong>{formattedTime}</strong>
            </div>

            <button
              className="notification-button"
              aria-label="Notifications"
              onClick={() => setNotice("No new critical alerts. All systems are nominal.")}
            >
              <Bell size={19} />
              <i />
            </button>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <p className="eyebrow">DEEP SPACE NETWORK · COMMAND DIVISION</p>
            <h2>Welcome back, <span>Commander.</span></h2>
            <p className="welcome-description">
              Your command center is operational. Here's what's happening across the galaxy.
            </p>
          </div>

          <div className="mission-status">
            <span className="status-dot" />
            MISSION CONTROL ACTIVE
          </div>
        </section>

        <section className="stats-grid">
          <StatCard
            label="ACTIVE MISSIONS"
            value="08"
            change="+2"
            icon={TargetIcon}
            color="purple"
          />
          <StatCard
            label="SPACECRAFT ONLINE"
            value="12"
            unit="/15"
            change="80%"
            icon={Rocket}
            color="cyan"
          />
          <StatCard
            label="PLANETS MAPPED"
            value="24"
            change="+4"
            icon={Globe2}
            color="blue"
          />
          <StatCard
            label="DATA TRANSMITTED"
            value="8.4"
            unit="TB"
            change="+12.8%"
            icon={Database}
            color="orange"
          />
        </section>

        <section className="dashboard-grid">
          <GalaxyPanel />
          <TelemetryPanel />
          <MissionPanel />

          <ActivityPanel
            activities={activities}
            scanning={scanning}
            onScan={initiateScan}
          />
        </section>

        <footer className="footer">
          <span>© 2026 NEXUS COMMAND SYSTEMS</span>
          <span>
            BUILD 08.42.01 <i /> ALL SYSTEMS NOMINAL
          </span>
        </footer>
        {notice && (
          <div className="nexus-toast" role="status">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} aria-label="Dismiss notification">×</button>
          </div>
        )}
      </main>
    </div>
  );
}

function TargetIcon(props) {
  return <Activity {...props} />;
}
