import React from "react";
import {
  User,
  Bell,
  Shield,
  Palette,
  SlidersHorizontal,
  ChevronRight,
} from "lucide-react";

export function SettingsNavItem({
  icon: Icon,
  label,
  description,
  active,
  onClick,
}) {
  return (
    <button
      className={`settings-nav-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="settings-nav-icon">
        <Icon size={18} />
      </span>

      <span className="settings-nav-copy">
        <strong>{label}</strong>
        <small>{description}</small>
      </span>

      <ChevronRight size={16} className="settings-nav-arrow" />
    </button>
  );
}

export function SettingsSection({ title, description, children }) {
  return (
    <section className="settings-section">
      <div className="settings-section-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
      <div className="settings-section-content">{children}</div>
    </section>
  );
}

export function SettingsToggle({
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="settings-row">
      <div className="settings-row-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={`toggle-switch ${checked ? "enabled" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span />
      </button>
    </div>
  );
}

export function SettingsSelect({
  title,
  description,
  value,
  options,
  onChange,
}) {
  return (
    <div className="settings-row">
      <div className="settings-row-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </div>

      <select
        className="settings-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export const settingsNavigation = [
  {
    id: "profile",
    label: "Profile",
    description: "Personal information",
    icon: User,
  },
  {
    id: "appearance",
    label: "Appearance",
    description: "Interface customization",
    icon: Palette,
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "Alerts and preferences",
    icon: Bell,
  },
  {
    id: "security",
    label: "Security",
    description: "Account protection",
    icon: Shield,
  },
  {
    id: "system",
    label: "System",
    description: "Control center settings",
    icon: SlidersHorizontal,
  },
];