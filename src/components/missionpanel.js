import { Target, Telescope, Radio } from "lucide-react";
import { useNavigate } from "../navigation";

const missions = [
  {
    name: "Project Andromeda",
    description: "Deep space exploration",
    progress: 76,
    icon: Telescope,
    color: "purple"
  },
  {
    name: "Europa Discovery",
    description: "Satellite research",
    progress: 48,
    icon: Target,
    color: "cyan"
  },
  {
    name: "Mars Horizon",
    description: "Surface investigation",
    progress: 92,
    icon: Radio,
    color: "orange"
  }
];

export default function MissionPanel() {
  const navigate = useNavigate();
  return (
    <article className="panel missions-panel">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">ONGOING OPERATIONS</p>
          <h3>Mission Control</h3>
        </div>
        <button
          className="text-action"
          onClick={() => navigate("/missions")}
        >
          VIEW ALL ↗
        </button>
      </div>

      <div className="mission-list">
        {missions.map((mission) => {
          const Icon = mission.icon;

          return (
            <div className="mission-item" key={mission.name}>
              <div className={`mission-symbol ${mission.color}-symbol`}>
                <Icon size={19} />
              </div>

              <div className="mission-info">
                <strong>{mission.name}</strong>
                <small>{mission.description}</small>
                <div className="mission-progress">
                  <span
                    className={mission.color}
                    style={{ width: `${mission.progress}%` }}
                  />
                </div>
              </div>

              <div className="mission-percent">{mission.progress}%</div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export function ActivityPanel({ onScan, scanning, activities }) {
  return (
    <article className="panel activity-panel">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">NETWORK FEED</p>
          <h3>Mission Activity</h3>
        </div>
        <span className="activity-live"><span /> LIVE FEED</span>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div className="activity-item" key={activity.id}>
            <span className={`activity-point ${activity.color}-point`} />
            <div>
              <strong>{activity.title}</strong>
              <small>{activity.source} · {activity.time}</small>
            </div>
          </div>
        ))}
      </div>

      <button
        className="text-action activity-action"
        onClick={onScan}
        disabled={scanning}
      >
        {scanning ? "SCANNING SYSTEMS..." : "INITIATE SYSTEM SCAN ↗"}
      </button>
    </article>
  );
}
