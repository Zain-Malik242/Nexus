import React, { useRef, useState } from "react";
import {
  Search,
  Save,
  Camera,
  ShieldCheck,
  Bell,
  Monitor,
  Globe,
  Lock,
  KeyRound,
  Smartphone,
  Download,
  RefreshCw,
  Check,
  Activity,
} from "lucide-react";

import {
  SettingsNavItem,
  SettingsSection,
  SettingsToggle,
  SettingsSelect,
  settingsNavigation,
} from "../components/SettingsComponents";

import "../styles/settings-profile.css";
import { useNavigate } from "../navigation";

const defaultProfile = {
  name: "Commander Alex Morgan",
  email: "commander@nexus.space",
  role: "Mission Commander",
  department: "Deep Space Operations",
  timezone: "UTC+05:00",
  bio: "Leading exploration missions across the outer solar system.",
};
const defaultPreferences = {
  compactMode: false, animations: true, sounds: false, desktopNotifications: true,
  missionAlerts: true, securityAlerts: true, emailReports: false, twoFactor: true,
  loginAlerts: true, sessionTimeout: true, telemetry: true, autoSync: true,
  maintenanceAlerts: true, experimentalFeatures: false,
};

function SettingsProfile() {
  const navigate = useNavigate();
  const avatarInput = useRef(null);
  const [storedConfig] = useState(() => {
    try { return JSON.parse(localStorage.getItem("nexus-settings") || "{}"); }
    catch { return {}; }
  });
  const [activeTab, setActiveTab] = useState("profile");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState(storedConfig.profile || defaultProfile);
  const [preferences, setPreferences] = useState(storedConfig.preferences || defaultPreferences);
  const [theme, setTheme] = useState(storedConfig.theme || "cyan");
  const [language, setLanguage] = useState(storedConfig.language || "English");
  const [refreshRate, setRefreshRate] = useState(storedConfig.refreshRate || "5 seconds");
  const [avatar, setAvatar] = useState(storedConfig.avatar || "");
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [toast, setToast] = useState("");

  const updateProfile = (field, value) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const updatePreference = (field, value) => {
    setPreferences((previous) => ({
      ...previous,
      [field]: value,
    }));
    setSaved(false);
  };

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const saveSettings = () => {
    try {
      localStorage.setItem("nexus-settings", JSON.stringify({ profile, preferences, theme, language, refreshRate, avatar }));
    } catch {
      notify("Settings could not be saved in this browser.");
      return;
    }
    setSaved(true);
    notify("Settings saved successfully");
  };

  const exportSettings = () => {
    const blob = new Blob([JSON.stringify({ profile, preferences, theme, language, refreshRate }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexus-settings.json";
    link.click();
    URL.revokeObjectURL(url);
    notify("Settings exported as JSON.");
  };

  const filteredNavigation = settingsNavigation.filter((item) =>
    `${item.label} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const renderProfile = () => (
    <>
      <SettingsSection
        title="Personal Information"
        description="Manage your commander identity and contact information."
      >
        <div className="profile-avatar-area">
          <div className="profile-avatar">
            {avatar ? <img src={avatar} alt="Commander avatar" /> : <span>{profile.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>}
            <div className="avatar-status" />
          </div>

          <div className="avatar-details">
            <strong>Commander Identity</strong>
            <span>Profile image and account identification</span>
            <button
              className="text-action"
              onClick={() => avatarInput.current?.click()}
            >
              <Camera size={14} /> Change avatar
            </button>
            <input ref={avatarInput} type="file" accept="image/*" hidden onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              if (file.size > 2 * 1024 * 1024) { notify("Choose an image smaller than 2 MB."); return; }
              const reader = new FileReader();
              reader.onload = () => { setAvatar(String(reader.result)); setSaved(false); };
              reader.readAsDataURL(file);
            }} />
          </div>
        </div>

        <div className="settings-form-grid">
          <label className="settings-field">
            <span>Full name</span>
            <input
              value={profile.name}
              onChange={(e) => updateProfile("name", e.target.value)}
              placeholder="Enter your name"
            />
          </label>

          <label className="settings-field">
            <span>Email address</span>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => updateProfile("email", e.target.value)}
              placeholder="Enter your email"
            />
          </label>

          <label className="settings-field">
            <span>Position / Role</span>
            <input
              value={profile.role}
              onChange={(e) => updateProfile("role", e.target.value)}
            />
          </label>

          <label className="settings-field">
            <span>Department</span>
            <input
              value={profile.department}
              onChange={(e) =>
                updateProfile("department", e.target.value)
              }
            />
          </label>

          <label className="settings-field full-width">
            <span>About me</span>
            <textarea
              rows="3"
              value={profile.bio}
              onChange={(e) => updateProfile("bio", e.target.value)}
            />
          </label>
        </div>
      </SettingsSection>

      <SettingsSection
        title="Regional Preferences"
        description="Configure your local time and language."
      >
        <SettingsSelect
          title="Language"
          description="Display language for the control center"
          value={language}
          onChange={setLanguage}
          options={[
            { label: "English", value: "English" },
            { label: "Urdu", value: "Urdu" },
            { label: "French", value: "French" },
            { label: "Japanese", value: "Japanese" },
          ]}
        />

        <SettingsSelect
          title="Time zone"
          description="Used for mission schedules and reports"
          value={profile.timezone}
          onChange={(value) => updateProfile("timezone", value)}
          options={[
            { label: "UTC +05:00 — Pakistan", value: "UTC+05:00" },
            { label: "UTC +00:00 — London", value: "UTC+00:00" },
            { label: "UTC -05:00 — New York", value: "UTC-05:00" },
            { label: "UTC +09:00 — Tokyo", value: "UTC+09:00" },
          ]}
        />
      </SettingsSection>
    </>
  );

  const renderAppearance = () => (
    <>
      <SettingsSection
        title="Interface Theme"
        description="Choose the visual identity of your command center."
      >
        <div className="theme-options">
          {[
            { id: "cyan", label: "Neon Cyan", color: "#00e5ff" },
            { id: "purple", label: "Cosmic Purple", color: "#a78bfa" },
            { id: "green", label: "Matrix Green", color: "#50f0a0" },
            { id: "orange", label: "Solar Orange", color: "#ffad66" },
          ].map((item) => (
            <button
              key={item.id}
              className={`theme-option ${
                theme === item.id ? "selected" : ""
              }`}
              onClick={() => {
                setTheme(item.id);
                setSaved(false);
              }}
            >
              <span
                className="theme-color"
                style={{ background: item.color }}
              />
              <strong>{item.label}</strong>
              {theme === item.id && <Check size={16} />}
            </button>
          ))}
        </div>
      </SettingsSection>

      <SettingsSection
        title="Display Preferences"
        description="Fine-tune how the interface behaves."
      >
        <SettingsToggle
          title="Compact interface"
          description="Reduce spacing between dashboard elements"
          checked={preferences.compactMode}
          onChange={(v) => updatePreference("compactMode", v)}
        />

        <SettingsToggle
          title="Interface animations"
          description="Enable transitions and visual effects"
          checked={preferences.animations}
          onChange={(v) => updatePreference("animations", v)}
        />

        <SettingsToggle
          title="Interface sound effects"
          description="Play sound feedback for interface actions"
          checked={preferences.sounds}
          onChange={(v) => updatePreference("sounds", v)}
        />
      </SettingsSection>
    </>
  );

  const renderNotifications = () => (
    <>
      <SettingsSection
        title="Alert Preferences"
        description="Choose which alerts appear in your command center."
      >
        <SettingsToggle
          title="Desktop notifications"
          description="Show notifications on your device"
          checked={preferences.desktopNotifications}
          onChange={(v) => updatePreference("desktopNotifications", v)}
        />

        <SettingsToggle
          title="Mission alerts"
          description="Mission launches, changes and completion updates"
          checked={preferences.missionAlerts}
          onChange={(v) => updatePreference("missionAlerts", v)}
        />

        <SettingsToggle
          title="Security alerts"
          description="Login activity and security warnings"
          checked={preferences.securityAlerts}
          onChange={(v) => updatePreference("securityAlerts", v)}
        />

        <SettingsToggle
          title="Email reports"
          description="Receive scheduled analytics reports by email"
          checked={preferences.emailReports}
          onChange={(v) => updatePreference("emailReports", v)}
        />
      </SettingsSection>

      <SettingsSection
        title="Notification Delivery"
        description="Control how the system delivers updates."
      >
        <div className="notification-preview">
          <div className="notification-preview-icon">
            <Bell size={19} />
          </div>
          <div>
            <strong>MISSION UPDATE</strong>
            <p>ORION DEEP EXPLORATION — Telemetry synchronized.</p>
            <small>Example notification preview</small>
          </div>
          <span className="live-dot" />
        </div>
      </SettingsSection>
    </>
  );

  const renderSecurity = () => (
    <>
      <SettingsSection
        title="Account Security"
        description="Manage the protection of your NEXUS account."
      >
        <div className="security-status">
          <div className="security-status-icon">
            <ShieldCheck size={24} />
          </div>
          <div>
            <strong>Account protection active</strong>
            <span>Your local security preferences are configured.</span>
          </div>
          <span className="security-pill">PROTECTED</span>
        </div>

        <SettingsToggle
          title="Two-factor authentication"
          description="Require a second verification step during login"
          checked={preferences.twoFactor}
          onChange={(v) => updatePreference("twoFactor", v)}
        />

        <SettingsToggle
          title="Login notifications"
          description="Alert me when a new login is detected"
          checked={preferences.loginAlerts}
          onChange={(v) => updatePreference("loginAlerts", v)}
        />

        <SettingsToggle
          title="Automatic session timeout"
          description="Automatically end inactive sessions"
          checked={preferences.sessionTimeout}
          onChange={(v) => updatePreference("sessionTimeout", v)}
        />
      </SettingsSection>

      <SettingsSection
        title="Password Management"
        description="Update your account password."
      >
        <div className="settings-form-grid">
          <label className="settings-field full-width">
            <span>Current password</span>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter current password"
                value={passwords.current}
                onChange={(event) => setPasswords({ ...passwords, current: event.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </label>

          <label className="settings-field">
            <span>New password</span>
            <input type="password" placeholder="New password" value={passwords.next} onChange={(event) => setPasswords({ ...passwords, next: event.target.value })} />
          </label>

          <label className="settings-field">
            <span>Confirm password</span>
            <input type="password" placeholder="Confirm password" value={passwords.confirm} onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })} />
          </label>
        </div>

        <button
          className="settings-secondary-button"
          onClick={() => {
            if (!passwords.current || !passwords.next || !passwords.confirm) return notify("Complete all password fields first.");
            if (passwords.next.length < 8) return notify("New password must be at least 8 characters.");
            if (passwords.next !== passwords.confirm) return notify("New password and confirmation do not match.");
            setPasswords({ current: "", next: "", confirm: "" });
            notify("Password updated in this local demo session.");
          }}
        >
          <KeyRound size={15} /> Update password
        </button>
      </SettingsSection>

      <SettingsSection
        title="Active Sessions"
        description="Devices currently associated with your account."
      >
        <div className="session-item">
          <div className="session-device-icon">
            <Monitor size={19} />
          </div>
          <div className="session-info">
            <strong>Windows Desktop</strong>
            <span>Current device · Browser session</span>
          </div>
          <span className="session-current">CURRENT</span>
        </div>

        <div className="session-item">
          <div className="session-device-icon">
            <Smartphone size={19} />
          </div>
          <div className="session-info">
            <strong>Mobile Device</strong>
            <span>Example session · Not connected</span>
          </div>
          <span className="session-inactive">INACTIVE</span>
        </div>
      </SettingsSection>
    </>
  );

  const renderSystem = () => (
    <>
      <SettingsSection
        title="System Configuration"
        description="Configure how NEXUS displays operational data."
      >
        <SettingsSelect
          title="Telemetry refresh rate"
          description="How often simulated telemetry refreshes"
          value={refreshRate}
          onChange={(value) => {
            setRefreshRate(value);
            setSaved(false);
          }}
          options={[
            { label: "1 second", value: "1 second" },
            { label: "5 seconds", value: "5 seconds" },
            { label: "15 seconds", value: "15 seconds" },
            { label: "30 seconds", value: "30 seconds" },
          ]}
        />

        <SettingsToggle
          title="Live telemetry display"
          description="Display live-style system data on dashboards"
          checked={preferences.telemetry}
          onChange={(v) => updatePreference("telemetry", v)}
        />

        <SettingsToggle
          title="Automatic synchronization"
          description="Synchronize dashboard preferences automatically"
          checked={preferences.autoSync}
          onChange={(v) => updatePreference("autoSync", v)}
        />

        <SettingsToggle
          title="Maintenance alerts"
          description="Display system maintenance reminders"
          checked={preferences.maintenanceAlerts}
          onChange={(v) => updatePreference("maintenanceAlerts", v)}
        />

        <SettingsToggle
          title="Experimental features"
          description="Enable preview interface features"
          checked={preferences.experimentalFeatures}
          onChange={(v) => updatePreference("experimentalFeatures", v)}
        />
      </SettingsSection>

      <SettingsSection
        title="System Information"
        description="Current application environment."
      >
        <div className="system-info-grid">
          <div>
            <span>PLATFORM</span>
            <strong>NEXUS COMMAND</strong>
          </div>
          <div>
            <span>VERSION</span>
            <strong>2.8.0 FUTURE</strong>
          </div>
          <div>
            <span>ENVIRONMENT</span>
            <strong>DEVELOPMENT</strong>
          </div>
          <div>
            <span>CONNECTION</span>
            <strong className="connection-status">LOCAL SIMULATION</strong>
          </div>
        </div>
      </SettingsSection>

      <SettingsSection
        title="Data & Maintenance"
        description="Manage local settings and application data."
      >
        <div className="maintenance-actions">
          <button
            className="settings-secondary-button"
            onClick={exportSettings}
          >
            <Download size={15} /> Export settings
          </button>

          <button
            className="settings-secondary-button"
            onClick={() => {
              setProfile(defaultProfile);
              setAvatar("");
              setTheme("cyan");
              setLanguage("English");
              setRefreshRate("5 seconds");
              setPreferences(defaultPreferences);
              setSaved(false);
              localStorage.removeItem("nexus-settings");
              notify("Default preferences restored");
            }}
          >
            <RefreshCw size={15} /> Restore defaults
          </button>
        </div>
      </SettingsSection>
    </>
  );

  const pageContent = {
    profile: renderProfile,
    appearance: renderAppearance,
    notifications: renderNotifications,
    security: renderSecurity,
    system: renderSystem,
  };

  const activeNavigation = settingsNavigation.find(
    (item) => item.id === activeTab
  );

  return (
    <div className={`settings-app theme-${theme}`}>
      <aside className="settings-sidebar">
        <div className="settings-brand">
          <div className="settings-brand-icon">
            <Activity size={22} />
          </div>
          <div>
            <strong>NEXUS</strong>
            <span>COMMAND SYSTEM</span>
          </div>
        </div>

        <div className="settings-sidebar-label">CONTROL CENTER</div>

        <nav className="settings-navigation">
          {settingsNavigation.map((item) => (
            <SettingsNavItem
              key={item.id}
              {...item}
              active={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
            />
          ))}
        </nav>

        <div className="settings-sidebar-bottom">
          <div className="sidebar-user">
            <div className="sidebar-user-avatar">AM</div>
            <div>
              <strong>Alex Morgan</strong>
              <span>Commander</span>
            </div>
            <span className="live-dot" />
          </div>

          <div className="sidebar-system-status">
            <span className="live-dot" />
            ALL SYSTEMS OPERATIONAL
          </div>
        </div>
      </aside>

      <main className="settings-main">
        <header className="settings-topbar">
          <div className="settings-breadcrumb">
            <span>CONTROL CENTER</span>
            <span>/</span>
            <strong>SETTINGS</strong>
          </div>

          <div className="settings-topbar-right">
            <span className="topbar-date">NEXUS SYSTEM / 2026</span>
            <div className="topbar-avatar">AM</div>
          </div>
        </header>

        <div className="settings-page-content">
          <div className="settings-page-heading">
            <div>
              <div className="settings-eyebrow">
                <span className="live-dot" />
                SYSTEM CONFIGURATION
              </div>
              <h1>Settings <span>& Profile</span></h1>
              <p>
                Personalize your command center and manage system preferences.
              </p>
            </div>

            <button className="settings-save-button" onClick={saveSettings}>
              {saved ? <Check size={16} /> : <Save size={16} />}
              {saved ? "SAVED" : "SAVE CHANGES"}
            </button>
          </div>

          <div className="settings-overview">
            <div className="overview-profile">
              <div className="overview-avatar">AM</div>
              <div>
                <span>ACTIVE COMMANDER</span>
                <h2>{profile.name || "Unnamed Commander"}</h2>
                <p>{profile.role} · {profile.department}</p>
              </div>
            </div>

            <div className="overview-divider" />

            <div className="overview-stat">
              <span>ACCOUNT STATUS</span>
              <strong><i /> ACTIVE</strong>
            </div>

            <div className="overview-stat">
              <span>ACCESS LEVEL</span>
              <strong>LEVEL 04</strong>
            </div>

            <div className="overview-stat">
              <span>SECURITY</span>
              <strong className="security-text">PROTECTED</strong>
            </div>
          </div>

          <div className="settings-workspace">
            <div className="settings-left-panel">
              <div className="settings-search">
                <Search size={16} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Find settings..."
                />
              </div>

              <span className="settings-menu-label">PREFERENCES</span>

              {filteredNavigation.length ? (
                filteredNavigation.map((item) => (
                  <SettingsNavItem
                    key={item.id}
                    {...item}
                    active={activeTab === item.id}
                    onClick={() => setActiveTab(item.id)}
                  />
                ))
              ) : (
                <p className="settings-empty">No settings found.</p>
              )}

              <div className="settings-help-card">
                <div className="help-icon"><Globe size={18} /></div>
                <strong>Need assistance?</strong>
                <p>Visit the NEXUS support center for system guidance.</p>
                <button onClick={() => navigate("/communications")}> 
                  GET SUPPORT →
                </button>
              </div>
            </div>

            <div className="settings-detail-panel">
              <div className="settings-detail-header">
                <div className="detail-header-icon">
                  {activeNavigation && (
                    <activeNavigation.icon size={20} />
                  )}
                </div>
                <div>
                  <h2>{activeNavigation?.label}</h2>
                  <p>{activeNavigation?.description}</p>
                </div>
                <span className="detail-category">CONFIGURATION</span>
              </div>

              <div className="settings-detail-content">
                {pageContent[activeTab]()}
              </div>

              <div className="settings-bottom-actions">
                <span>
                  <Lock size={13} /> Changes are local until connected to a backend
                </span>
                <button onClick={saveSettings}>
                  <Save size={15} /> Save preferences
                </button>
              </div>
            </div>
          </div>

          <footer className="settings-footer">
            <span>© 2026 NEXUS SPACE COMMAND</span>
            <span>SECURE ENVIRONMENT · VERSION 2.8.0</span>
          </footer>
        </div>
      </main>

      {toast && (
        <div className="settings-toast">
          <Check size={17} />
          {toast}
        </div>
      )}
    </div>
  );
}

export default SettingsProfile;