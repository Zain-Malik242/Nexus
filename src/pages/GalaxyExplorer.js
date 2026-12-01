
import React, { useState, Suspense } from "react";
import {
  ArrowLeft,
  Compass,
  Crosshair,
  Maximize2,
  RotateCcw,
  Search,
  Orbit,
  Globe2,
  Activity,
  Satellite,
  Zap
} from "lucide-react";

import GalaxyScene from "../components/GalaxyScene";
import "../styles/galaxy-explorer.css";
import { useNavigate } from "../navigation";

const planetData = {
  Sun: {
    type: "G2V Main Sequence Star",
    distance: "0 AU",
    diameter: "1,392,700 km",
    temperature: "5,500°C",
    moons: "0",
    description: "The star at the center of our solar system."
  },
  Mercury: {
    type: "Terrestrial Planet",
    distance: "0.39 AU",
    diameter: "4,879 km",
    temperature: "167°C",
    moons: "0",
    description: "The smallest planet and closest to the Sun."
  },
  Venus: {
    type: "Terrestrial Planet",
    distance: "0.72 AU",
    diameter: "12,104 km",
    temperature: "464°C",
    moons: "0",
    description: "A hot world with a dense carbon dioxide atmosphere."
  },
  Earth: {
    type: "Terrestrial Planet",
    distance: "1.00 AU",
    diameter: "12,742 km",
    temperature: "15°C",
    moons: "1",
    description: "Our home planet, known for its liquid water and life."
  },
  Mars: {
    type: "Terrestrial Planet",
    distance: "1.52 AU",
    diameter: "6,779 km",
    temperature: "-65°C",
    moons: "2",
    description: "The red planet and a major target for exploration."
  },
  Jupiter: {
    type: "Gas Giant",
    distance: "5.20 AU",
    diameter: "139,820 km",
    temperature: "-110°C",
    moons: "95+",
    description: "The largest planet, famous for its Great Red Spot."
  },
  Saturn: {
    type: "Gas Giant",
    distance: "9.58 AU",
    diameter: "116,460 km",
    temperature: "-140°C",
    moons: "146+",
    description: "A gas giant surrounded by a spectacular ring system."
  },
  Uranus: {
    type: "Ice Giant",
    distance: "19.2 AU",
    diameter: "50,724 km",
    temperature: "-195°C",
    moons: "28",
    description: "An ice giant that rotates on an extreme tilt."
  },
  Neptune: {
    type: "Ice Giant",
    distance: "30.1 AU",
    diameter: "49,244 km",
    temperature: "-200°C",
    moons: "16",
    description: "A distant blue world with powerful winds."
  }
};

const planets = [
  "Sun",
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune"
];

export default function GalaxyExplorer() {
  const [selectedPlanet, setSelectedPlanet] = useState("Earth");
  const [search, setSearch] = useState("");
  const [sceneKey, setSceneKey] = useState(0);
  const navigate = useNavigate();

  const info = planetData[selectedPlanet];

  const filteredPlanets = planets.filter((planet) =>
    planet.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="galaxy-page">
      <header className="galaxy-header">
        <div className="galaxy-brand">
          <div className="brand-icon">
            <Orbit size={23} />
          </div>
          <div>
            <h1>NEXUS <span>EXPLORER</span></h1>
            <p>INTERSTELLAR RESEARCH DIVISION</p>
          </div>
        </div>

        <div className="galaxy-header-status">
          <span className="live-dot"></span>
          SYSTEM ONLINE
          <span className="header-divider"></span>
          <span>SECTOR 001</span>
        </div>

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={17} />
          <span>BACK</span>
        </button>
      </header>

      <section className="explorer-heading">
        <div>
          <div className="eyebrow">
            <Compass size={14} /> DEEP SPACE NAVIGATION
          </div>
          <h2>Galaxy <span>Explorer</span></h2>
          <p>Explore celestial bodies across our solar system.</p>
        </div>

        <div className="explorer-coordinates">
          <span>COORDINATES</span>
          <strong>00° 00' 00" / SOL-01</strong>
        </div>
      </section>

      <section className="explorer-layout">
        <div className="space-view">
          <div className="space-view-top">
            <div>
              <span className="panel-label">LIVE SIMULATION</span>
              <h3>SOLAR SYSTEM <span>VIEW</span></h3>
            </div>
            <span className="simulation-status">
              <span className="live-dot"></span>
              SIMULATED
            </span>
          </div>

          <div className="canvas-area">
            <Suspense fallback={<div className="loading-space">Loading galaxy...</div>}>
              <GalaxyScene
                key={sceneKey}
                selectedPlanet={selectedPlanet}
                onSelect={setSelectedPlanet}
              />
            </Suspense>

            <div className="canvas-hint">
              <Crosshair size={14} />
              DRAG TO ROTATE · SCROLL TO ZOOM · SELECT A PLANET
            </div>

            <div className="canvas-controls">
              <button
                className="control-icon"
                type="button"
                title="Toggle fullscreen"
                onClick={() => {
                  const canvas = document.querySelector(".canvas-area");
                  if (!document.fullscreenElement) canvas?.requestFullscreen?.();
                  else document.exitFullscreen?.();
                }}
              >
                <Maximize2 size={16} />
              </button>
              <button
                className="control-icon"
                type="button"
                title="Reset view"
                onClick={() => setSceneKey((key) => key + 1)}
              >
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          <div className="space-view-footer">
            <div><span>OBJECTS TRACKED</span><strong>09</strong></div>
            <div><span>STAR SYSTEM</span><strong>SOL</strong></div>
            <div><span>VIEW MODE</span><strong>3D ORBITAL</strong></div>
          </div>
        </div>

        <aside className="planet-sidebar">
          <div className="sidebar-title">
            <div>
              <span className="panel-label">DATABASE</span>
              <h3>Celestial <span>Objects</span></h3>
            </div>
            <Globe2 size={20} />
          </div>

          <div className="planet-search">
            <Search size={16} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search planets..."
            />
          </div>

          <div className="planet-list">
            {filteredPlanets.map((planet, index) => (
              <button
                key={planet}
                className={`planet-item ${selectedPlanet === planet ? "active" : ""}`}
                onClick={() => setSelectedPlanet(planet)}
              >
                <span className={`planet-symbol planet-${planet.toLowerCase()}`}></span>
                <span className="planet-name">{planet}</span>
                <span className="planet-index">{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}

            {filteredPlanets.length === 0 && (
              <p className="no-planets">No planets found.</p>
            )}
          </div>

          <div className="selected-object">
            <span className="panel-label">SELECTED OBJECT</span>
            <h3>{selectedPlanet}</h3>
            <p>{info.type}</p>
            <div className="object-description">{info.description}</div>

            <div className="object-stats">
              <div>
                <span>DISTANCE FROM SUN</span>
                <strong>{info.distance}</strong>
              </div>
              <div>
                <span>DIAMETER</span>
                <strong>{info.diameter}</strong>
              </div>
              <div>
                <span>AVG. TEMPERATURE</span>
                <strong>{info.temperature}</strong>
              </div>
              <div>
                <span>KNOWN MOONS</span>
                <strong>{info.moons}</strong>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <section className="explorer-bottom">
        <div className="bottom-card">
          <div className="bottom-icon"><Activity size={19} /></div>
          <div><span>MISSION STATUS</span><strong>EXPLORATION ACTIVE</strong></div>
        </div>
        <div className="bottom-card">
          <div className="bottom-icon"><Satellite size={19} /></div>
          <div><span>ORBITAL NETWORK</span><strong>CONNECTED</strong></div>
        </div>
        <div className="bottom-card">
          <div className="bottom-icon"><Zap size={19} /></div>
          <div><span>DATA STREAM</span><strong>NOMINAL</strong></div>
        </div>
      </section>

      <footer className="galaxy-footer">
        NEXUS SPACE COMMAND <span>·</span> GALAXY EXPLORER <span>·</span> SIMULATION ENVIRONMENT
      </footer>
    </main>
  );
}
