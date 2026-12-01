
import React from "react";
import {
  ArrowUpRight,
  Bookmark,
  Orbit,
  Telescope,
  Atom,
  Radio,
  Sparkles,
  Clock3,
} from "lucide-react";

const iconMap = {
  Exoplanets: Orbit,
  Galaxies: Sparkles,
  Astrophysics: Atom,
  Signals: Radio,
};

export function ResearchCard({ item, onSelect, onSave, saved }) {
  const Icon = iconMap[item.category] || Telescope;

  return (
    <article className="research-card">
      <div className={`research-art ${item.artClass}`}>
        <div className="research-art-glow" />
        <Icon size={30} />
        <span className="research-art-label">
          {item.objectType}
        </span>
        <button
          className={`save-research ${saved ? "saved" : ""}`}
          onClick={() => onSave(item.id)}
          aria-label={saved ? "Remove from library" : "Save to library"}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="research-card-content">
        <div className="research-card-meta">
          <span>{item.category}</span>
          <span>{item.date}</span>
        </div>

        <h3>{item.title}</h3>
        <p>{item.description}</p>

        <div className="research-card-footer">
          <span className="research-read-time">
            <Clock3 size={13} /> {item.readTime}
          </span>
          <button onClick={() => onSelect(item)}>
            Explore <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ResearchMetric({ label, value, detail, icon: Icon }) {
  return (
    <div className="research-metric">
      <div className="research-metric-icon">
        <Icon size={19} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

export function ProjectProgress({ project }) {
  return (
    <div className="project-progress">
      <div className="project-progress-top">
        <div>
          <strong>{project.name}</strong>
          <span>{project.code}</span>
        </div>
        <b>{project.progress}%</b>
      </div>
      <div className="progress-track">
        <div style={{ width: `${project.progress}%` }} />
      </div>
      <div className="project-progress-bottom">
        <span>{project.status}</span>
        <span>{project.deadline}</span>
      </div>
    </div>
  );
}
