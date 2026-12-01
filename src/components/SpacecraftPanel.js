
import React from "react";
import {
  Rocket,
  Shield,
  Radio,
  Cpu,
  Battery,
  Thermometer,
  Activity,
  Power
} from "lucide-react";

const icons = {
  propulsion: Rocket,
  shields: Shield,
  communications: Radio,
  computer: Cpu,
  battery: Battery,
  temperature: Thermometer
};

export function SystemCard({ system, onToggle }) {
  const Icon = icons[system.icon] || Activity;

  return (
    <div className="system-card">
      <div className="system-card-top">
        <div className="system-icon">
          <Icon size={19} />
        </div>
        <span className={`system-status ${system.active ? "online" : "offline"}`}>
          {system.active ? "ONLINE" : "OFFLINE"}
        </span>
      </div>

      <h4>{system.name}</h4>
      <p>{system.description}</p>

      <button
        className={`system-toggle ${system.active ? "enabled" : ""}`}
        onClick={onToggle}
      >
        <Power size={13} />
        {system.active ? "Deactivate" : "Activate"}
      </button>
    </div>
  );
}

export function TelemetryBar({ label, value, unit, percent }) {
  return (
    <div className="telemetry-bar">
      <div className="telemetry-bar-heading">
        <span>{label}</span>
        <strong>{value} {unit}</strong>
      </div>

      <div className="telemetry-track">
        <div
          className="telemetry-fill"
          style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
        />
      </div>
    </div>
  );
}

export function SpacecraftStatus({ label, value, icon: Icon }) {
  return (
    <div className="spacecraft-status-item">
      <div className="status-item-icon">
        <Icon size={17} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
