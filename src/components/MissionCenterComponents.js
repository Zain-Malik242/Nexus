
import React from "react";
import {
  Rocket,
  MapPin,
  CalendarDays,
  ChevronRight
} from "lucide-react";

export function MissionCard({ mission, onSelect, selected }) {
  return (
    <button
      className={`mission-card ${selected ? "mission-selected" : ""}`}
      onClick={onSelect}
    >
      <div className="mission-card-top">
        <span className={`mission-status ${mission.status.toLowerCase()}`}>
          {mission.status}
        </span>
        <span className="mission-id">{mission.id}</span>
      </div>

      <div className="mission-card-icon">
        <Rocket size={21} />
      </div>

      <h3>{mission.name}</h3>
      <p>{mission.description}</p>

      <div className="mission-card-meta">
        <span><MapPin size={13} /> {mission.destination}</span>
        <span><CalendarDays size={13} /> {mission.date}</span>
      </div>

      <div className="mission-progress-heading">
        <span>MISSION PROGRESS</span>
        <strong>{mission.progress}%</strong>
      </div>

      <div className="mission-progress-track">
        <div style={{ width: `${mission.progress}%` }} />
      </div>

      <div className="mission-card-bottom">
        <span>{mission.phase}</span>
        <ChevronRight size={16} />
      </div>
    </button>
  );
}

export function MissionMetric({ icon: Icon, label, value, detail }) {
  return (
    <div className="mission-metric">
      <div className="mission-metric-icon">
        <Icon size={20} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

export function ObjectiveItem({ objective, onToggle }) {
  return (
    <button
      className={`objective-item ${objective.done ? "completed" : ""}`}
      onClick={onToggle}
    >
      <span className="objective-check">
        {objective.done ? "✓" : ""}
      </span>
      <span className="objective-text">{objective.title}</span>
      <span className="objective-priority">{objective.priority}</span>
    </button>
  );
}

export function TimelineItem({ item, last }) {
  return (
    <div className={`timeline-item ${last ? "last" : ""}`}>
      <div className={`timeline-marker ${item.done ? "done" : ""}`} />
      <div className="timeline-content">
        <span>{item.date}</span>
        <strong>{item.title}</strong>
        <p>{item.description}</p>
      </div>
    </div>
  );
}
