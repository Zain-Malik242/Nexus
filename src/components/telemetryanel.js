import { Activity, Battery, Radio, ShieldCheck, Gauge } from "lucide-react";
import { useNavigate } from "../navigation";

const telemetry = [
  { label: "Battery level", value: "87%", width: "87%", icon: Battery },
  { label: "Signal strength", value: "94%", width: "94%", icon: Radio },
  { label: "Hull integrity", value: "99.8%", width: "99.8%", icon: ShieldCheck }
];

export default function TelemetryPanel() {
  const navigate = useNavigate();
  return (
    <article className="panel telemetry-panel">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">REAL-TIME MONITORING</p>
          <h3>Fleet Telemetry</h3>
        </div>
        <span className="telemetry-status">
          <span /> SYNCED
        </span>
      </div>

      <div className="spacecraft-card">
        <div className="spacecraft-visual">
          <div className="radar-ring ring-a" />
          <div className="radar-ring ring-b" />
          <div className="radar-ring ring-c" />
          <Activity className="radar-center" size={27} />
        </div>

        <div className="spacecraft-details">
          <small>PRIMARY SPACECRAFT</small>
          <h4>VOYAGER-X</h4>
          <span className="spacecraft-online">
            <span /> OPERATIONAL
          </span>
        </div>
      </div>

      <div className="telemetry-list">
        {telemetry.map(({ label, value, width, icon: Icon }) => (
          <div className="telemetry-metric" key={label}>
            <div className="telemetry-row">
              <div className="telemetry-label">
                <Icon size={16} />
                {label}
              </div>
              <strong>{value}</strong>
            </div>
            <div className="meter">
              <span style={{ width }} />
            </div>
          </div>
        ))}

        <div className="telemetry-row velocity-row">
          <div className="telemetry-label">
            <Gauge size={16} />
            Velocity
          </div>
          <strong>28.6 km/s</strong>
        </div>
      </div>

      <button
        className="full-button"
        onClick={() => navigate("/spacecraft")}
      >
        VIEW TELEMETRY <span>↗</span>
      </button>
    </article>
  );
}
