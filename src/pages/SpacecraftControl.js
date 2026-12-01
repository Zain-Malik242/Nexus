
import React, { useState } from "react";
import {
  ArrowLeft,
  Rocket,
  Activity,
  Shield,
  Radio,
  Battery,
  Zap,
  Gauge,
  Power,
  RefreshCw,
  Navigation,
  Crosshair,
  AlertTriangle,
  Cpu
} from "lucide-react";

import {
  SystemCard,
  TelemetryBar,
  SpacecraftStatus
} from "../components/SpacecraftPanel";

import "../styles/spacecraft-control.css";
import { useNavigate } from "../navigation";
import usePersistentState from "../usePersistentState";

const initialSystems = [
  {
    id: 1,
    name: "Propulsion System",
    description: "Main engine and thruster management",
    icon: "propulsion",
    active: true
  },
  {
    id: 2,
    name: "Shield Generator",
    description: "Protective field monitoring",
    icon: "shields",
    active: true
  },
  {
    id: 3,
    name: "Communications",
    description: "Long-range communication array",
    icon: "communications",
    active: true
  },
  {
    id: 4,
    name: "Flight Computer",
    description: "Navigation and onboard processing",
    icon: "computer",
    active: true
  },
  {
    id: 5,
    name: "Power Core",
    description: "Main energy distribution",
    icon: "battery",
    active: true
  },
  {
    id: 6,
    name: "Thermal Control",
    description: "Temperature regulation system",
    icon: "temperature",
    active: true
  }
];

const spacecraftList = [
  {
    id: "NX-01",
    name: "NEXUS PIONEER",
    type: "Deep Space Exploration",
    status: "Operational"
  },
  {
    id: "NX-02",
    name: "NEXUS VOYAGER",
    type: "Long Range Research",
    status: "Standby"
  },
  {
    id: "NX-03",
    name: "NEXUS ORBITER",
    type: "Orbital Observation",
    status: "Operational"
  }
];

export default function SpacecraftControl() {
  const navigate = useNavigate();
  const [systems, setSystems] = usePersistentState("nexus-spacecraft-systems", initialSystems);
  const [selectedCraft, setSelectedCraft] = usePersistentState("nexus-selected-craft", "NX-01");
  const [power, setPower] = usePersistentState("nexus-spacecraft-power", 75);
  const [engineActive, setEngineActive] = usePersistentState("nexus-engine-active", true);
  const [thrustersActive, setThrustersActive] = usePersistentState("nexus-thrusters-active", false);
  const [mode, setMode] = usePersistentState("nexus-flight-mode", "AUTO");
  const [message, setMessage] = useState("All spacecraft systems nominal.");

  const craft = spacecraftList.find((item) => item.id === selectedCraft);

  const activeCount = systems.filter((system) => system.active).length;

  const toggleSystem = (id) => {
    const nextState = !systems.find((system) => system.id === id)?.active;
    setSystems((previous) => previous.map((system) => system.id === id ? { ...system, active: nextState } : system));
    if (id === 1) setEngineActive(nextState);
    setMessage("System configuration updated.");
  };

  const resetSystems = () => {
    setSystems(initialSystems);
    setPower(75);
    setEngineActive(true);
    setThrustersActive(false);
    setMode("AUTO");
    setMessage("Spacecraft configuration reset.");
  };

  const handleEngine = () => {
    const nextState = !engineActive;
    setEngineActive(nextState);
    setSystems((current) => current.map((system) => system.id === 1 ? { ...system, active: nextState } : system));
    setMessage(
      engineActive
        ? "Main engine deactivated."
        : "Main engine activated."
    );
  };

  return (
    <main className="spacecraft-page">

      {/* HEADER */}
      <header className="spacecraft-header">
        <div className="spacecraft-brand">
          <div className="spacecraft-brand-icon">
            <Rocket size={23} />
          </div>

          <div>
            <h1>NEXUS <span>CONTROL</span></h1>
            <p>SPACECRAFT OPERATIONS DIVISION</p>
          </div>
        </div>

        <div className="spacecraft-header-status">
          <span className="sc-live-dot"></span>
          CONTROL SYSTEM ONLINE
          <span className="sc-header-divider"></span>
          <span>SECURE CHANNEL</span>
        </div>

        <button
          className="sc-back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={16} />
          BACK
        </button>
      </header>

      {/* PAGE TITLE */}
      <section className="sc-heading">
        <div>
          <div className="sc-eyebrow">
            <Crosshair size={14} />
            MISSION OPERATIONS / FLIGHT SYSTEMS
          </div>

          <h2>Spacecraft <span>Control</span></h2>

          <p>Monitor, configure and manage your spacecraft systems.</p>
        </div>

        <div className="sc-heading-status">
          <span>ACTIVE SPACECRAFT</span>
          <strong>{craft.id} / {craft.name}</strong>
        </div>
      </section>

      {/* SPACECRAFT SELECTOR */}
      <section className="sc-selector-panel">
        <div className="sc-section-heading">
          <div>
            <span className="sc-label">FLEET MANAGEMENT</span>
            <h3>Spacecraft Fleet</h3>
          </div>
          <Rocket size={20} />
        </div>

        <div className="sc-fleet-list">
          {spacecraftList.map((item) => (
            <button
              key={item.id}
              className={`sc-fleet-item ${selectedCraft === item.id ? "selected" : ""}`}
              onClick={() => {
                setSelectedCraft(item.id);
                setMessage(`${item.name} selected.`);
              }}
            >
              <div className="sc-fleet-icon">
                <Rocket size={20} />
              </div>

              <div className="sc-fleet-info">
                <strong>{item.name}</strong>
                <span>{item.id} · {item.type}</span>
              </div>

              <span className={`sc-fleet-status ${item.status === "Operational" ? "operational" : "standby"}`}>
                {item.status}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* MAIN GRID */}
      <section className="sc-main-grid">

        {/* SPACECRAFT VISUAL */}
        <div className="sc-panel sc-visual-panel">
          <div className="sc-panel-heading">
            <div>
              <span className="sc-label">VESSEL OVERVIEW</span>
              <h3>{craft.name}</h3>
            </div>

            <span className="sc-operational-badge">
              <span className="sc-live-dot"></span>
              OPERATIONAL
            </span>
          </div>

          <div className="sc-spacecraft-visual">
            <div className="sc-visual-grid"></div>
            <div className="sc-radar-ring ring-one"></div>
            <div className="sc-radar-ring ring-two"></div>
            <div className="sc-radar-ring ring-three"></div>

            <div className={`sc-ship ${engineActive ? "engine-on" : ""}`}>
              <div className="sc-ship-wing left-wing"></div>
              <div className="sc-ship-body"></div>
              <div className="sc-ship-wing right-wing"></div>
              <div className="sc-ship-engine"></div>
              <div className="sc-engine-flame"></div>
            </div>

            <div className="sc-visual-caption">
              <span>VESSEL IDENTIFICATION</span>
              <strong>{craft.id}</strong>
            </div>

            <div className="sc-visual-coordinates">
              <span>POSITION</span>
              <strong>24.859° / 67.001°</strong>
            </div>
          </div>

          <div className="sc-vessel-details">
            <div>
              <span>VESSEL TYPE</span>
              <strong>{craft.type}</strong>
            </div>
            <div>
              <span>MISSION STATUS</span>
              <strong>ACTIVE</strong>
            </div>
            <div>
              <span>CONTROL MODE</span>
              <strong>{mode}</strong>
            </div>
          </div>
        </div>

        {/* TELEMETRY */}
        <div className="sc-panel sc-telemetry-panel">
          <div className="sc-panel-heading">
            <div>
              <span className="sc-label">LIVE MONITORING</span>
              <h3>System Telemetry</h3>
            </div>
            <Activity size={20} />
          </div>

          <div className="sc-telemetry-content">
            <TelemetryBar
              label="FUEL CAPACITY"
              value="82"
              unit="%"
              percent={82}
            />

            <TelemetryBar
              label="HULL INTEGRITY"
              value="98"
              unit="%"
              percent={98}
            />

            <TelemetryBar
              label="OXYGEN SUPPLY"
              value="91"
              unit="%"
              percent={91}
            />

            <TelemetryBar
              label="ENGINE OUTPUT"
              value={engineActive ? "76" : "0"}
              unit="%"
              percent={engineActive ? 76 : 0}
            />

            <TelemetryBar
              label="ENERGY RESERVE"
              value={power}
              unit="%"
              percent={power}
            />
          </div>

          <div className="sc-telemetry-footer">
            <span className="sc-live-dot"></span>
            SIMULATED TELEMETRY STREAM
          </div>
        </div>
      </section>

      {/* CONTROL CENTER */}
      <section className="sc-panel sc-control-panel">
        <div className="sc-panel-heading">
          <div>
            <span className="sc-label">MANUAL OVERRIDE</span>
            <h3>Flight Control Center</h3>
          </div>

          <button className="sc-reset-button" onClick={resetSystems}>
            <RefreshCw size={14} />
            RESET CONFIGURATION
          </button>
        </div>

        <div className="sc-controls-grid">

          <div className="sc-control-box">
            <div className="sc-control-icon"><Power size={20} /></div>
            <span>MAIN ENGINE</span>
            <strong>{engineActive ? "ACTIVE" : "INACTIVE"}</strong>

            <button
              className={`sc-action-button ${engineActive ? "danger" : "success"}`}
              onClick={handleEngine}
            >
              {engineActive ? "SHUT DOWN ENGINE" : "START ENGINE"}
            </button>
          </div>

          <div className="sc-control-box">
            <div className="sc-control-icon"><Navigation size={20} /></div>
            <span>THRUSTER CONTROL</span>
            <strong>{thrustersActive ? "ENGAGED" : "STANDBY"}</strong>

            <button
              className={`sc-action-button ${thrustersActive ? "danger" : "success"}`}
              onClick={() => {
                setThrustersActive(!thrustersActive);
                setMessage("Thruster configuration changed.");
              }}
            >
              {thrustersActive ? "DISENGAGE" : "ENGAGE THRUSTERS"}
            </button>
          </div>

          <div className="sc-control-box">
            <div className="sc-control-icon"><Gauge size={20} /></div>
            <span>FLIGHT MODE</span>
            <strong>{mode} MODE</strong>

            <div className="sc-mode-buttons">
              <button
                className={mode === "AUTO" ? "active" : ""}
                onClick={() => {
                  setMode("AUTO");
                  setMessage("Automatic flight mode selected.");
                }}
              >
                AUTO
              </button>

              <button
                className={mode === "MANUAL" ? "active" : ""}
                onClick={() => {
                  setMode("MANUAL");
                  setMessage("Manual flight mode selected.");
                }}
              >
                MANUAL
              </button>
            </div>
          </div>

          <div className="sc-control-box sc-power-box">
            <div className="sc-control-icon"><Zap size={20} /></div>
            <span>POWER DISTRIBUTION</span>
            <strong>{power}%</strong>

            <input
              type="range"
              min="0"
              max="100"
              value={power}
              onChange={(event) => {
                setPower(Number(event.target.value));
                setMessage("Power distribution adjusted.");
              }}
            />

            <div className="sc-power-labels">
              <span>LOW</span>
              <span>MAXIMUM</span>
            </div>
          </div>
        </div>
      </section>

      {/* SYSTEM MODULES */}
      <section className="sc-systems-section">
        <div className="sc-section-heading">
          <div>
            <span className="sc-label">SUBSYSTEM MANAGEMENT</span>
            <h3>Spacecraft Systems</h3>
          </div>

          <span className="sc-system-count">
            {activeCount} / {systems.length} ONLINE
          </span>
        </div>

        <div className="sc-systems-grid">
          {systems.map((system) => (
            <SystemCard
              key={system.id}
              system={system}
              onToggle={() => toggleSystem(system.id)}
            />
          ))}
        </div>
      </section>

      {/* STATUS FOOTER */}
      <section className="sc-status-strip">
        <SpacecraftStatus
          label="PROPULSION"
          value={engineActive ? "NOMINAL" : "INACTIVE"}
          icon={Rocket}
        />

        <SpacecraftStatus
          label="SHIELD SYSTEM"
          value={systems.find((item) => item.id === 2)?.active ? "PROTECTED" : "OFFLINE"}
          icon={Shield}
        />

        <SpacecraftStatus
          label="COMMUNICATION"
          value={systems.find((item) => item.id === 3)?.active ? "CONNECTED" : "DISCONNECTED"}
          icon={Radio}
        />

        <SpacecraftStatus
          label="POWER CORE"
          value={`${power}% CAPACITY`}
          icon={Battery}
        />
      </section>

      {/* NOTIFICATION */}
      <div className="sc-notification">
        <div className="sc-notification-icon">
          {activeCount < systems.length ? (
            <AlertTriangle size={16} />
          ) : (
            <Cpu size={16} />
          )}
        </div>
        <span>{message}</span>
        <span className="sc-notification-tag">SYSTEM MESSAGE</span>
      </div>

      <footer className="sc-footer">
        NEXUS SPACE COMMAND <span>·</span> SPACECRAFT CONTROL <span>·</span> SIMULATION ENVIRONMENT
      </footer>

    </main>
  );
}
