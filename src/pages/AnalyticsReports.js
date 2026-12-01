
import React, { useMemo, useState } from "react";
import {
  Activity,
  Rocket,
  Gauge,
  Zap,
  Download,
  Satellite,
  Cpu,
  HardDrive,
  RefreshCw,
  FileText,
  CheckCircle2,
  X,
} from "lucide-react";

import {
  AnalyticsStat,
  AnalyticsPanel,
  ResourceBar,
  ReportItem,
} from "../components/AnalyticsComponents";

import "../styles/analytics-reports.css";
import usePersistentState from "../usePersistentState";

const telemetry = [
  { label: "MON", value: 48 },
  { label: "TUE", value: 63 },
  { label: "WED", value: 56 },
  { label: "THU", value: 78 },
  { label: "FRI", value: 69 },
  { label: "SAT", value: 88 },
  { label: "SUN", value: 76 },
];

const missions = [
  { name: "ORION DEEP EXPLORATION", completion: 92, status: "ACTIVE" },
  { name: "LUNAR HORIZON", completion: 78, status: "ACTIVE" },
  { name: "TITAN RESEARCH", completion: 54, status: "PLANNING" },
  { name: "JUPITER WATCH", completion: 100, status: "COMPLETED" },
];

const initialReports = [
  { id: 1, name: "Weekly Mission Performance", type: "PDF", date: "DEC 01, 2026", size: "2.4 MB" },
  { id: 2, name: "Spacecraft Telemetry Summary", type: "CSV", date: "NOV 30, 2026", size: "840 KB" },
  { id: 3, name: "Resource Utilization Report", type: "PDF", date: "NOV 28, 2026", size: "1.8 MB" },
];

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;",
}[character]));

export default function AnalyticsReports() {
  const [period, setPeriod] = useState("7D");
  const [reports, setReports] = usePersistentState("nexus-analytics-reports", initialReports);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportName, setReportName] = useState("");
  const [reportType, setReportType] = useState("PDF");
  const [notification, setNotification] = useState("");

  const periodMultiplier = {
    "24H": 0.45,
    "7D": 1,
    "30D": 1.18,
    "90D": 1.32,
  }[period];

  const chartData = useMemo(
    () => telemetry.map((item) => ({
      ...item,
      value: Math.min(100, Math.round(item.value * periodMultiplier)),
    })),
    [periodMultiplier]
  );

  function createReport(event) {
    event.preventDefault();

    if (!reportName.trim()) return;

    const report = {
      id: Date.now(),
      name: reportName.trim(),
      type: reportType,
      date: "DEC 01, 2026",
      size: "Ready",
    };

    setReports((current) => [report, ...current]);
    setReportName("");
    setShowReportModal(false);
    setNotification("Report added to your report list.");
  }

  function downloadReport(report) {
    const rows = [
      ["Report", report.name], ["Generated", report.date], ["Metric", "Value"],
      ["Mission completion", "86.4%"], ["Fleet availability", "94.2%"],
      ["System efficiency", "98.2%"], ["Power utilization", "72.8%"],
    ];
    if (report.type === "PDF") {
      const printWindow = window.open("", "_blank");
      if (!printWindow) {
        setNotification("Allow pop-ups to print this report as PDF.");
        return;
      }
      printWindow.document.write(`<html><head><title>${escapeHtml(report.name)}</title><style>body{font:14px Arial;margin:40px;color:#152338}h1{color:#087fa3}table{border-collapse:collapse;width:100%}td{padding:10px;border-bottom:1px solid #ccd5df}</style></head><body><h1>NEXUS Analytics Report</h1><h2>${escapeHtml(report.name)}</h2><table>${rows.slice(2).map((row) => `<tr><td>${escapeHtml(row[0])}</td><td>${escapeHtml(row[1])}</td></tr>`).join("")}</table><p>Generated ${escapeHtml(report.date)} · Sample demonstration data</p><script>window.onload=()=>window.print()</script></body></html>`);
      printWindow.document.close();
      setNotification(`${report.name} opened in the print dialog.`);
      return;
    }
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${report.name.replace(/[^a-z0-9]/gi, "_")}.csv`;
    link.click();
    URL.revokeObjectURL(url);

    setNotification(`${report.name} exported successfully.`);
  }

  function exportDashboard() {
    const data = [
      ["Metric", "Value"],
      ["Mission Completion", "86%"],
      ["Fleet Availability", "94%"],
      ["System Efficiency", "98.2%"],
      ["Power Utilization", "72%"],
      ...missions.map((mission) => [
        mission.name,
        `${mission.completion}%`,
      ]),
    ];

    const csv = data.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nexus-analytics-dashboard.csv";
    link.click();
    URL.revokeObjectURL(url);

    setNotification("Dashboard CSV exported successfully.");
  }

  return (
    <main className="analytics-page">
      <header className="analytics-header">
        <div>
          <div className="analytics-eyebrow">
            <span className="analytics-live-dot" />
            NEXUS DATA INTELLIGENCE
          </div>
          <h1>Analytics <span>& Reports</span></h1>
          <p>
            Monitor system performance, analyze mission data, and
            generate operational intelligence reports.
          </p>
        </div>

        <div className="analytics-header-actions">
          <button className="analytics-export-button" onClick={exportDashboard}>
            <Download size={16} /> Export Dashboard
          </button>
          <button
            className="analytics-primary-button"
            onClick={() => setShowReportModal(true)}
          >
            <FileText size={16} /> Generate Report
          </button>
        </div>
      </header>

      <div className="analytics-toolbar">
        <div className="analytics-updated">
          <RefreshCw size={13} /> LAST UPDATED: DEC 01, 2026 · 09:42 UTC
        </div>
        <div className="period-selector">
          {["24H", "7D", "30D", "90D"].map((item) => (
            <button
              key={item}
              className={period === item ? "active" : ""}
              onClick={() => setPeriod(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <section className="analytics-stats-grid">
        <AnalyticsStat
          title="MISSION COMPLETION"
          value="86.4%"
          change="+4.8%"
          detail="vs previous period"
          positive
          icon={Rocket}
        />
        <AnalyticsStat
          title="FLEET AVAILABILITY"
          value="94.2%"
          change="+2.1%"
          detail="vs previous period"
          positive
          icon={Satellite}
        />
        <AnalyticsStat
          title="SYSTEM EFFICIENCY"
          value="98.2%"
          change="+1.6%"
          detail="vs previous period"
          positive
          icon={Gauge}
        />
        <AnalyticsStat
          title="POWER UTILIZATION"
          value="72.8%"
          change="-3.2%"
          detail="vs previous period"
          positive={false}
          icon={Zap}
        />
      </section>

      <section className="analytics-chart-grid">
        <AnalyticsPanel
          title="System Performance"
          subtitle="Weekly telemetry activity · simulated index"
          action={<span className="chart-legend"><i /> PERFORMANCE</span>}
        >
          <div className="performance-chart">
            <div className="chart-y-labels">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="chart-plot">
              {[0, 1, 2, 3, 4].map((line) => (
                <div className="chart-grid-line" key={line} />
              ))}

              <div className="chart-bars">
                {chartData.map((item) => (
                  <div className="chart-bar-column" key={item.label}>
                    <div
                      className="chart-bar"
                      style={{ height: `${item.value}%` }}
                      title={`${item.label}: ${item.value}`}
                    >
                      <span>{item.value}</span>
                    </div>
                    <small>{item.label}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnalyticsPanel>

        <AnalyticsPanel
          title="Mission Distribution"
          subtitle="Current mission status overview"
        >
          <div className="mission-distribution">
            <div className="distribution-ring">
              <div className="distribution-ring-inner">
                <strong>18</strong>
                <span>MISSIONS</span>
              </div>
            </div>

            <div className="distribution-legend">
              <div><i className="legend-active" /><span>Active</span><b>08</b></div>
              <div><i className="legend-planning" /><span>Planning</span><b>05</b></div>
              <div><i className="legend-completed" /><span>Completed</span><b>04</b></div>
              <div><i className="legend-hold" /><span>On Hold</span><b>01</b></div>
            </div>
          </div>
        </AnalyticsPanel>
      </section>

      <section className="analytics-lower-grid">
        <AnalyticsPanel
          title="Mission Performance"
          subtitle="Progress across selected operations"
          action={<span className="panel-tag">4 MISSIONS</span>}
        >
          <div className="mission-performance-list">
            {missions.map((mission) => (
              <div className="mission-performance-row" key={mission.name}>
                <div className="mission-performance-top">
                  <strong>{mission.name}</strong>
                  <span className={`mission-status ${mission.status.toLowerCase()}`}>
                    {mission.status}
                  </span>
                </div>
                <div className="mission-performance-track">
                  <div style={{ width: `${mission.completion}%` }} />
                </div>
                <span className="mission-performance-value">
                  {mission.completion}% complete
                </span>
              </div>
            ))}
          </div>
        </AnalyticsPanel>

        <AnalyticsPanel
          title="Resource Utilization"
          subtitle="Current operational capacity"
        >
          <div className="resource-list">
            <ResourceBar
              label="Power Systems"
              value="72.8%"
              percentage={73}
              colorClass="resource-cyan"
            />
            <ResourceBar
              label="Data Storage"
              value="64.2%"
              percentage={64}
              colorClass="resource-purple"
            />
            <ResourceBar
              label="Processing Load"
              value="81.5%"
              percentage={82}
              colorClass="resource-blue"
            />
            <ResourceBar
              label="Communication Bandwidth"
              value="48.6%"
              percentage={49}
              colorClass="resource-green"
            />
          </div>
        </AnalyticsPanel>
      </section>

      <section className="analytics-bottom-grid">
        <AnalyticsPanel
          title="System Health"
          subtitle="Infrastructure diagnostics"
        >
          <div className="system-health-grid">
            <div className="system-health-item">
              <Cpu size={18} />
              <div><strong>CPU</strong><span>34% Load</span></div>
              <b className="health-good">NORMAL</b>
            </div>
            <div className="system-health-item">
              <HardDrive size={18} />
              <div><strong>Storage</strong><span>64% Used</span></div>
              <b className="health-good">NORMAL</b>
            </div>
            <div className="system-health-item">
              <Activity size={18} />
              <div><strong>Telemetry</strong><span>99.8% Uptime</span></div>
              <b className="health-good">ONLINE</b>
            </div>
            <div className="system-health-item">
              <Satellite size={18} />
              <div><strong>Satellite Link</strong><span>24 ms Latency</span></div>
              <b className="health-good">STABLE</b>
            </div>
          </div>
        </AnalyticsPanel>

        <AnalyticsPanel
          title="Generated Reports"
          subtitle="Exported and available documents"
          action={
            <button
              className="report-add-button"
              onClick={() => setShowReportModal(true)}
            >
              + New
            </button>
          }
        >
          <div className="reports-list">
            {reports.map((report) => (
              <ReportItem
                key={report.id}
                report={report}
                onDownload={downloadReport}
              />
            ))}
          </div>
        </AnalyticsPanel>
      </section>

      <footer className="analytics-footer">
        <span>NEXUS ANALYTICS ENGINE v2.6.1</span>
        <span><CheckCircle2 size={13} /> ALL SYSTEMS OPERATIONAL</span>
        <span>DATA MODE: SIMULATED</span>
      </footer>

      {showReportModal && (
        <div
          className="analytics-modal-backdrop"
          onClick={() => setShowReportModal(false)}
        >
          <form
            className="analytics-modal"
            onSubmit={createReport}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="analytics-modal-close"
              onClick={() => setShowReportModal(false)}
            >
              <X size={18} />
            </button>

            <div className="analytics-modal-icon">
              <FileText size={22} />
            </div>
            <span className="analytics-eyebrow">REPORT GENERATOR</span>
            <h2>Create Analytics Report</h2>
            <p>Configure a new report for your NEXUS operations.</p>

            <label htmlFor="report-name">REPORT NAME</label>
            <input
              id="report-name"
              value={reportName}
              onChange={(event) => setReportName(event.target.value)}
              placeholder="e.g. Monthly Mission Analysis"
              required
            />

            <label htmlFor="report-type">EXPORT FORMAT</label>
            <select
              id="report-type"
              value={reportType}
              onChange={(event) => setReportType(event.target.value)}
            >
              <option value="PDF">PDF / Text preview</option>
              <option value="CSV">CSV Spreadsheet</option>
            </select>

            <button type="submit" className="analytics-primary-button modal-submit">
              <FileText size={16} /> Create Report
            </button>
          </form>
        </div>
      )}

      {notification && (
        <div className="analytics-toast">
          <CheckCircle2 size={17} />
          {notification}
          <button onClick={() => setNotification("")}>
            <X size={14} />
          </button>
        </div>
      )}
    </main>
  );
}
