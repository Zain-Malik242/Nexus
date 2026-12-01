
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Rocket,
  Target,
  Globe2,
  Users,
  CalendarDays,
  Clock,
  Search,
  Plus,
  Radio,
  CheckCircle2,
  Activity,
  Orbit,
  Filter,
  Flag
} from "lucide-react";

import {
  MissionCard,
  MissionMetric,
  ObjectiveItem,
  TimelineItem
} from "../components/MissionCenterComponents";

import "../styles/mission-center.css";
import { useNavigate } from "../navigation";
import usePersistentState from "../usePersistentState";

const initialMissions = [
  {
    id: "NX-M001",
    name: "ORION DEEP EXPLORATION",
    destination: "Mars",
    date: "12 DEC 2026",
    status: "Active",
    progress: 72,
    phase: "Surface Exploration",
    description: "Advanced robotic exploration of the Martian surface.",
    crew: ["Commander Alex", "Dr. Morgan", "Pilot Jordan"],
    objectives: [
      { title: "Complete orbital insertion", priority: "HIGH", done: true },
      { title: "Deploy surface exploration rover", priority: "HIGH", done: true },
      { title: "Analyze atmospheric samples", priority: "MEDIUM", done: false },
      { title: "Transmit scientific findings", priority: "MEDIUM", done: false }
    ],
    timeline: [
      { date: "02 DEC 2026", title: "Mission preparation", description: "Final system checks completed.", done: true },
      { date: "05 DEC 2026", title: "Launch sequence", description: "Launch operations initiated.", done: true },
      { date: "09 DEC 2026", title: "Orbital insertion", description: "Spacecraft entered target orbit.", done: true },
      { date: "12 DEC 2026", title: "Surface exploration", description: "Surface research currently underway.", done: false }
    ]
  },
  {
    id: "NX-M002",
    name: "LUNAR HORIZON",
    destination: "Moon",
    date: "18 DEC 2026",
    status: "Scheduled",
    progress: 35,
    phase: "Pre-launch",
    description: "Lunar research and next-generation surface mapping.",
    crew: ["Commander Taylor", "Dr. Sam", "Engineer Casey"],
    objectives: [
      { title: "Complete spacecraft assembly", priority: "HIGH", done: true },
      { title: "Verify navigation systems", priority: "HIGH", done: false },
      { title: "Prepare lunar mapping instruments", priority: "MEDIUM", done: false },
      { title: "Authorize launch", priority: "HIGH", done: false }
    ],
    timeline: [
      { date: "01 DEC 2026", title: "Mission approval", description: "Mission approved by command.", done: true },
      { date: "08 DEC 2026", title: "Systems testing", description: "Spacecraft systems verification.", done: false },
      { date: "15 DEC 2026", title: "Final preparations", description: "Launch readiness review.", done: false },
      { date: "18 DEC 2026", title: "Launch window", description: "Planned launch date.", done: false }
    ]
  },
  {
    id: "NX-M003",
    name: "TITAN RESEARCH",
    destination: "Titan",
    date: "04 JAN 2027",
    status: "Planning",
    progress: 12,
    phase: "Research Planning",
    description: "Investigating the atmosphere and surface of Saturn's moon.",
    crew: ["Commander Riley", "Dr. Avery", "Engineer Quinn"],
    objectives: [
      { title: "Finalize mission design", priority: "HIGH", done: false },
      { title: "Select scientific payload", priority: "MEDIUM", done: false },
      { title: "Complete risk assessment", priority: "HIGH", done: false },
      { title: "Approve mission budget", priority: "MEDIUM", done: false }
    ],
    timeline: [
      { date: "01 DEC 2026", title: "Research proposal", description: "Initial research proposal drafted.", done: true },
      { date: "15 DEC 2026", title: "Mission design", description: "Design and engineering phase.", done: false },
      { date: "25 DEC 2026", title: "Payload preparation", description: "Scientific equipment preparation.", done: false },
      { date: "04 JAN 2027", title: "Mission review", description: "Planned mission review.", done: false }
    ]
  },
  {
    id: "NX-M004",
    name: "JUPITER WATCH",
    destination: "Jupiter",
    date: "22 JAN 2027",
    status: "Completed",
    progress: 100,
    phase: "Mission Complete",
    description: "Long-range observation of Jupiter and its major moons.",
    crew: ["Commander Jamie", "Dr. Robin", "Pilot Drew"],
    objectives: [
      { title: "Enter Jupiter observation orbit", priority: "HIGH", done: true },
      { title: "Capture atmospheric data", priority: "HIGH", done: true },
      { title: "Complete moon observations", priority: "MEDIUM", done: true },
      { title: "Transmit final mission report", priority: "MEDIUM", done: true }
    ],
    timeline: [
      { date: "10 JAN 2027", title: "Mission launch", description: "Spacecraft departed Earth orbit.", done: true },
      { date: "15 JAN 2027", title: "Jupiter approach", description: "Target approach completed.", done: true },
      { date: "19 JAN 2027", title: "Data collection", description: "Scientific observations completed.", done: true },
      { date: "22 JAN 2027", title: "Mission completed", description: "Final data transmission received.", done: true }
    ]
  }
];

const filters = ["All", "Active", "Scheduled", "Planning", "Completed"];

export default function MissionCenter() {
  const navigate = useNavigate();
  const [missions, setMissions] = usePersistentState("nexus-missions", initialMissions);
  const [selectedId, setSelectedId] = useState("NX-M001");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [notification, setNotification] = useState("Mission command center operational.");

  const selectedMission = missions.find((m) => m.id === selectedId);

  const filteredMissions = useMemo(() => {
    return missions.filter((mission) => {
      const matchesFilter = filter === "All" || mission.status === filter;
      const matchesSearch =
        mission.name.toLowerCase().includes(search.toLowerCase()) ||
        mission.destination.toLowerCase().includes(search.toLowerCase()) ||
        mission.id.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [missions, filter, search]);

  const activeCount = missions.filter((m) => m.status === "Active").length;
  const completedCount = missions.filter((m) => m.status === "Completed").length;
  const crewCount = missions.reduce((total, m) => total + m.crew.length, 0);

  const toggleObjective = (index) => {
    setMissions((previous) =>
      previous.map((mission) => {
        if (mission.id !== selectedId) return mission;

        const objectives = mission.objectives.map((objective, i) =>
          i === index ? { ...objective, done: !objective.done } : objective
        );

        const completed = objectives.filter((o) => o.done).length;
        const progress = Math.round((completed / objectives.length) * 100);
        const status = progress === 100 ? "Completed" : mission.status === "Completed" ? "Active" : mission.status;
        const timeline = mission.timeline.map((item, itemIndex) =>
          itemIndex === mission.timeline.length - 1 ? { ...item, done: progress === 100 } : item
        );

        return { ...mission, objectives, progress, status, timeline };
      })
    );

    setNotification("Mission objective updated.");
  };

  const handleNewMission = () => {
    const name = window.prompt("Mission name:");
    if (!name?.trim()) return;
    const destination = window.prompt("Mission destination:");
    if (!destination?.trim()) return;
    const id = `NX-M${String(missions.length + 1).padStart(3, "0")}`;

    const newMission = {
      id,
      name: name.trim().toUpperCase(),
      destination: destination.trim(),
      date: "TBD",
      status: "Planning",
      progress: 0,
      phase: "Mission Planning",
      description: "New mission awaiting destination and objective assignment.",
      crew: ["Unassigned"],
      objectives: [
        { title: "Define mission objectives", priority: "HIGH", done: false },
        { title: "Select mission destination", priority: "HIGH", done: false },
        { title: "Assign mission crew", priority: "MEDIUM", done: false }
      ],
      timeline: [
        { date: "TBD", title: "Mission planning", description: "Mission planning phase.", done: false },
        { date: "TBD", title: "Mission approval", description: "Awaiting approval.", done: false }
      ]
    };

    setMissions((previous) => [...previous, newMission]);
    setSelectedId(id);
    setFilter("All");
    setSearch("");
    setNotification(`${id} created successfully.`);
  };

  return (
    <main className="mission-page">

      <header className="mission-header">
        <div className="mission-brand">
          <div className="mission-brand-icon"><Orbit size={23} /></div>
          <div>
            <h1>NEXUS <span>MISSION</span></h1>
            <p>INTERSTELLAR MISSION OPERATIONS</p>
          </div>
        </div>

        <div className="mission-header-status">
          <span className="mission-live-dot"></span>
          COMMAND CENTER ONLINE
          <span className="mission-header-divider"></span>
          SECTOR 001
        </div>

        <button
          className="mission-back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={16} /> BACK
        </button>
      </header>

      <section className="mission-heading">
        <div>
          <div className="mission-eyebrow">
            <Target size={14} /> COMMAND / MISSION OPERATIONS
          </div>
          <h2>Mission <span>Center</span></h2>
          <p>Plan, track and manage interstellar exploration missions.</p>
        </div>

        <button className="new-mission-button" onClick={handleNewMission}>
          <Plus size={17} /> CREATE MISSION
        </button>
      </section>

      <section className="mission-metrics">
        <MissionMetric
          icon={Rocket}
          label="TOTAL MISSIONS"
          value={missions.length}
          detail="Registered missions"
        />
        <MissionMetric
          icon={Activity}
          label="ACTIVE MISSIONS"
          value={activeCount}
          detail="Currently operational"
        />
        <MissionMetric
          icon={CheckCircle2}
          label="COMPLETED"
          value={completedCount}
          detail="Successfully finished"
        />
        <MissionMetric
          icon={Users}
          label="CREW ASSIGNMENTS"
          value={crewCount}
          detail="Across all missions"
        />
      </section>

      <section className="mission-workspace">

        <div className="mission-list-panel">
          <div className="mission-list-heading">
            <div>
              <span className="mission-label">MISSION DATABASE</span>
              <h3>Mission Registry</h3>
            </div>
            <Flag size={19} />
          </div>

          <div className="mission-search">
            <Search size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search missions..."
            />
          </div>

          <div className="mission-filters">
            <Filter size={14} />
            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mission-cards">
            {filteredMissions.map((mission) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                selected={selectedId === mission.id}
                onSelect={() => setSelectedId(mission.id)}
              />
            ))}

            {filteredMissions.length === 0 && (
              <p className="mission-empty">No missions match your search.</p>
            )}
          </div>
        </div>

        <div className="mission-detail-panel">
          <div className="mission-detail-header">
            <div>
              <span className="mission-label">MISSION INTELLIGENCE</span>
              <h3>{selectedMission.name}</h3>
              <p>{selectedMission.id} · {selectedMission.destination}</p>
            </div>
            <span className={`mission-status ${selectedMission.status.toLowerCase()}`}>
              {selectedMission.status}
            </span>
          </div>

          <div className="mission-detail-description">
            {selectedMission.description}
          </div>

          <div className="mission-detail-progress">
            <div>
              <span>OVERALL MISSION PROGRESS</span>
              <strong>{selectedMission.progress}%</strong>
            </div>
            <div className="mission-large-track">
              <div style={{ width: `${selectedMission.progress}%` }} />
            </div>
            <small>Current phase: {selectedMission.phase}</small>
          </div>

          <div className="mission-info-grid">
            <div>
              <CalendarDays size={16} />
              <span>MISSION DATE</span>
              <strong>{selectedMission.date}</strong>
            </div>
            <div>
              <Globe2 size={16} />
              <span>DESTINATION</span>
              <strong>{selectedMission.destination}</strong>
            </div>
            <div>
              <Users size={16} />
              <span>CREW MEMBERS</span>
              <strong>{selectedMission.crew.length}</strong>
            </div>
            <div>
              <Clock size={16} />
              <span>MISSION PHASE</span>
              <strong>{selectedMission.phase}</strong>
            </div>
          </div>

          <div className="mission-detail-section">
            <div className="mission-subheading">
              <h4>Mission Objectives</h4>
              <span>
                {selectedMission.objectives.filter((o) => o.done).length}/
                {selectedMission.objectives.length} COMPLETED
              </span>
            </div>

            <div className="mission-objectives">
              {selectedMission.objectives.map((objective, index) => (
                <ObjectiveItem
                  key={`${selectedMission.id}-${index}`}
                  objective={objective}
                  onToggle={() => toggleObjective(index)}
                />
              ))}
            </div>
          </div>

          <div className="mission-detail-section">
            <div className="mission-subheading">
              <h4>Mission Timeline</h4>
              <span>OPERATION SEQUENCE</span>
            </div>

            <div className="mission-timeline">
              {selectedMission.timeline.map((item, index) => (
                <TimelineItem
                  key={`${selectedMission.id}-timeline-${index}`}
                  item={item}
                  last={index === selectedMission.timeline.length - 1}
                />
              ))}
            </div>
          </div>

          <div className="mission-detail-section">
            <div className="mission-subheading">
              <h4>Assigned Crew</h4>
              <span>{selectedMission.crew.length} ASSIGNED</span>
            </div>

            <div className="mission-crew">
              {selectedMission.crew.map((member, index) => (
                <div className="mission-crew-member" key={index}>
                  <div>{member === "Unassigned" ? "?" : member.charAt(0)}</div>
                  <span>{member}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mission-bottom-strip">
        <div><Radio size={17} /><span>COMMUNICATION NETWORK</span><strong>CONNECTED</strong></div>
        <div><Activity size={17} /><span>MISSION DATA</span><strong>NOMINAL</strong></div>
        <div><Target size={17} /><span>COMMAND AUTHORITY</span><strong>ACTIVE</strong></div>
      </section>

      <div className="mission-notification">
        <span className="mission-live-dot"></span>
        {notification}
        <small>COMMAND SYSTEM MESSAGE</small>
      </div>

      <footer className="mission-footer">
        NEXUS SPACE COMMAND <span>·</span> MISSION CENTER <span>·</span> SIMULATION ENVIRONMENT
      </footer>

    </main>
  );
}
