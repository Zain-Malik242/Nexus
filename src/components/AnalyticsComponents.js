
import React, { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  Download,
  MoreHorizontal,
} from "lucide-react";

export function AnalyticsStat({ title, value, change, detail, positive, icon: Icon }) {
  return (
    <div className="analytics-stat">
      <div className="analytics-stat-top">
        <span>{title}</span>
        <div className="analytics-stat-icon">
          <Icon size={18} />
        </div>
      </div>

      <strong className="analytics-stat-value">{value}</strong>

      <div className="analytics-stat-bottom">
        <span className={positive ? "trend-positive" : "trend-negative"}>
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {change}
        </span>
        <small>{detail}</small>
      </div>
    </div>
  );
}

export function AnalyticsPanel({ title, subtitle, children, action }) {
  const [showOptions, setShowOptions] = useState(false);
  const downloadSummary = () => {
    const blob = new Blob([`${title}\n${subtitle}\nData shown is a local simulation.`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-summary.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setShowOptions(false);
  };

  return (
    <section className="analytics-panel">
      <div className="analytics-panel-header">
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        {action || (
          <div className="analytics-more-wrap">
            <button className="analytics-more" aria-label={`${title} options`} aria-expanded={showOptions} onClick={() => setShowOptions(!showOptions)}>
              <MoreHorizontal size={19} />
            </button>
            {showOptions && <div className="analytics-options-menu">
              <button onClick={downloadSummary}>Download panel summary</button>
              <button onClick={() => {
                const summary = `${title}\n${subtitle}\nData shown is a local simulation.`;
                if (navigator.clipboard?.writeText) navigator.clipboard.writeText(summary).catch(() => {});
                setShowOptions(false);
              }}>Copy panel summary</button>
            </div>}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}

export function ResourceBar({ label, value, percentage, colorClass }) {
  return (
    <div className="resource-row">
      <div className="resource-row-top">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <div className="resource-track">
        <div className={colorClass} style={{ width: `${percentage}%` }} />
      </div>
      <span className="resource-percentage">{percentage}% capacity used</span>
    </div>
  );
}

export function ReportItem({ report, onDownload }) {
  return (
    <div className="report-item">
      <div className="report-file-icon">
        <Download size={17} />
      </div>
      <div className="report-file-info">
        <strong>{report.name}</strong>
        <span>{report.type} · {report.date} · {report.size}</span>
      </div>
      <button onClick={() => onDownload(report)} title="Download report">
        <Download size={16} />
      </button>
    </div>
  );
}
