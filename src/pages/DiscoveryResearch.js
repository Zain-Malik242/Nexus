
import React, { useMemo, useState } from "react";
import {
  Search,
  Telescope,
  Orbit,
  Radio,
  Sparkles,
  Database,
  FlaskConical,
  X,
  ArrowUpRight,
  Bookmark,
  Check,
  Microscope,
} from "lucide-react";

import {
  ResearchCard,
  ResearchMetric,
  ProjectProgress,
} from "../components/ResearchComponents";

import "../styles/discovery-research.css";
import usePersistentState from "../usePersistentState";

const discoveries = [
  {
    id: 1,
    title: "The Architecture of Distant Worlds",
    category: "Exoplanets",
    objectType: "EXOPLANET STUDY",
    date: "NOV 28, 2026",
    readTime: "8 min read",
    artClass: "art-exoplanet",
    description:
      "Investigating atmospheric composition and orbital patterns of planets beyond our solar system.",
    details:
      "This research examines how distant planets form, evolve, and retain their atmospheres. Spectroscopic observations help researchers estimate atmospheric composition and identify possible conditions for liquid water.",
    tags: ["Atmosphere", "Orbital Mechanics", "Spectroscopy"],
  },
  {
    id: 2,
    title: "Mapping the Cosmic Web",
    category: "Galaxies",
    objectType: "DEEP SPACE SURVEY",
    date: "NOV 24, 2026",
    readTime: "12 min read",
    artClass: "art-galaxy",
    description:
      "Exploring the enormous network of galaxies, dark matter, and intergalactic structures.",
    details:
      "The cosmic web describes the large-scale structure of the universe. This project combines galaxy surveys and gravitational models to study filaments, clusters, and enormous cosmic voids.",
    tags: ["Cosmology", "Dark Matter", "Galaxy Survey"],
  },
  {
    id: 3,
    title: "Black Hole Event Horizons",
    category: "Astrophysics",
    objectType: "THEORETICAL PHYSICS",
    date: "NOV 19, 2026",
    readTime: "10 min read",
    artClass: "art-blackhole",
    description:
      "A closer look at gravitational boundaries and the physics surrounding black holes.",
    details:
      "Researchers study how matter behaves near an event horizon, how accretion disks emit radiation, and how gravitational waves reveal black hole mergers.",
    tags: ["Gravity", "Relativity", "Gravitational Waves"],
  },
  {
    id: 4,
    title: "Listening for Deep Space Signals",
    category: "Signals",
    objectType: "RADIO ASTRONOMY",
    date: "NOV 15, 2026",
    readTime: "6 min read",
    artClass: "art-signal",
    description:
      "Analyzing radio observations and unusual signals from distant cosmic sources.",
    details:
      "Radio astronomy captures emissions from pulsars, galaxies, and other energetic objects. Signal analysis helps distinguish natural astronomical phenomena from interference.",
    tags: ["Radio Waves", "Pulsars", "Signal Analysis"],
  },
  {
    id: 5,
    title: "The Icy Moons of Jupiter",
    category: "Exoplanets",
    objectType: "PLANETARY SCIENCE",
    date: "NOV 09, 2026",
    readTime: "9 min read",
    artClass: "art-moon",
    description:
      "Studying Europa and other icy moons as potential environments for habitability.",
    details:
      "Jupiter's icy moons are important targets for planetary science. Their surfaces, internal oceans, and geological activity provide clues about how habitable environments might exist beyond Earth.",
    tags: ["Europa", "Planetary Science", "Habitability"],
  },
  {
    id: 6,
    title: "Stellar Nurseries and Star Formation",
    category: "Galaxies",
    objectType: "STELLAR EVOLUTION",
    date: "NOV 03, 2026",
    readTime: "11 min read",
    artClass: "art-nebula",
    description:
      "Discovering how clouds of gas and dust collapse to create new generations of stars.",
    details:
      "Dense regions inside molecular clouds can collapse under gravity and form protostars. Infrared observations reveal structures hidden behind clouds of dust.",
    tags: ["Nebulae", "Star Formation", "Infrared"],
  },
];

const initialProjects = [
  {
    name: "Exoplanet Atmosphere Survey",
    code: "RES-2048",
    progress: 78,
    status: "Data analysis",
    deadline: "DEC 18, 2026",
  },
  {
    name: "Deep Field Galaxy Mapping",
    code: "RES-2052",
    progress: 54,
    status: "Observation phase",
    deadline: "JAN 12, 2027",
  },
  {
    name: "Jovian Moon Research",
    code: "RES-2059",
    progress: 32,
    status: "Initial research",
    deadline: "FEB 04, 2027",
  },
];

const categories = [
  "All Research",
  "Exoplanets",
  "Galaxies",
  "Astrophysics",
  "Signals",
];

export default function DiscoveryResearch() {
  const [activeCategory, setActiveCategory] = useState("All Research");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = usePersistentState("nexus-saved-research", []);
  const [showLibrary, setShowLibrary] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const filtered = useMemo(() => {
    return discoveries.filter((item) => {
      const matchesCategory =
        activeCategory === "All Research" ||
        item.category === activeCategory;

      const term = search.toLowerCase();
      const matchesSearch =
        item.title.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term);

      const matchesLibrary =
        !showLibrary || saved.includes(item.id);

      return matchesCategory && matchesSearch && matchesLibrary;
    });
  }, [activeCategory, search, showLibrary, saved]);

  function toggleSave(id) {
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  return (
    <main className="research-page">
      <header className="research-header">
        <div className="research-heading">
          <div className="research-eyebrow">
            <span className="live-dot" />
            NEXUS INTELLIGENCE NETWORK
          </div>
          <h1>Discovery <span>& Research</span></h1>
          <p>
            Explore the unknown. Analyze discoveries. Expand humanity's
            understanding of the universe.
          </p>
        </div>

        <div className="research-header-actions">
          <button
            className={`library-button ${showLibrary ? "active" : ""}`}
            onClick={() => setShowLibrary(!showLibrary)}
          >
            <Bookmark size={16} />
            My Library ({saved.length})
          </button>
          <div className="research-date">01 DEC 2026 / NEXUS LAB</div>
        </div>
      </header>

      <section className="research-metrics">
        <ResearchMetric
          icon={Database}
          label="DATABASE RECORDS"
          value="12,840"
          detail="Indexed research records"
        />
        <ResearchMetric
          icon={Sparkles}
          label="NEW DISCOVERIES"
          value="248"
          detail="This research cycle"
        />
        <ResearchMetric
          icon={FlaskConical}
          label="ACTIVE PROJECTS"
          value="18"
          detail="Across research divisions"
        />
        <ResearchMetric
          icon={Microscope}
          label="RESEARCHERS"
          value="1,204"
          detail="Connected scientists"
        />
      </section>

      <section className="research-feature">
        <div className="feature-copy">
          <span className="feature-kicker">
            <Sparkles size={14} /> FEATURED RESEARCH
          </span>
          <h2>Beyond the<br />Known Universe</h2>
          <p>
            Every observation opens a new door. Explore the frontiers
            of astrophysics, planetary science, and deep-space discovery.
          </p>
          <button
            onClick={() => setSelected(discoveries[1])}
            className="feature-button"
          >
            Explore featured study <ArrowUpRight size={16} />
          </button>
        </div>
        <div className="feature-visual">
          <div className="feature-orbit orbit-one" />
          <div className="feature-orbit orbit-two" />
          <div className="feature-planet" />
          <div className="feature-star star-one" />
          <div className="feature-star star-two" />
          <div className="feature-star star-three" />
          <span className="feature-coordinate">RA 12h 36m / DEC +62°</span>
        </div>
      </section>

      <section className="research-content">
        <div className="research-main">
          <div className="research-section-heading">
            <div>
              <span className="section-overline">KNOWLEDGE BASE</span>
              <h2>{showLibrary ? "My Library" : "Latest Discoveries"}</h2>
            </div>
            <span className="result-count">
              {filtered.length} RECORDS FOUND
            </span>
          </div>

          <div className="research-tools">
            <div className="research-search">
              <Search size={17} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search discoveries, objects, topics..."
              />
              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          <div className="research-categories">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <div className="research-grid">
              {filtered.map((item) => (
                <ResearchCard
                  key={item.id}
                  item={item}
                  saved={saved.includes(item.id)}
                  onSave={toggleSave}
                  onSelect={setSelected}
                />
              ))}
            </div>
          ) : (
            <div className="research-empty">
              <Telescope size={32} />
              <h3>No research records found</h3>
              <p>Try another search or category.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All Research");
                  setShowLibrary(false);
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <aside className="research-sidebar">
          <div className="sidebar-panel">
            <div className="sidebar-panel-heading">
              <div>
                <span className="section-overline">LAB ACTIVITY</span>
                <h3>Active Projects</h3>
              </div>
              <span className="activity-indicator" />
            </div>

            {initialProjects.map((project) => (
              <ProjectProgress key={project.code} project={project} />
            ))}

            <button className="all-projects-button" onClick={() => setShowAllProjects(true)}>
              View all projects <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="sidebar-panel database-panel">
            <div className="sidebar-panel-heading">
              <div>
                <span className="section-overline">CELESTIAL INDEX</span>
                <h3>Object Database</h3>
              </div>
              <Orbit size={19} />
            </div>

            <button className="database-object" onClick={() => setSelected(discoveries[0])}>
              <span className="object-symbol">✦</span>
              <div><strong>Proxima Centauri b</strong><small>Exoplanet / 4.24 ly</small></div>
              <span className="object-status">INDEXED</span>
            </button>
            <button className="database-object" onClick={() => setSelected(discoveries[1])}>
              <span className="object-symbol">◉</span>
              <div><strong>Andromeda Galaxy</strong><small>Galaxy / 2.5 Mly</small></div>
              <span className="object-status">INDEXED</span>
            </button>
            <button className="database-object" onClick={() => setSelected(discoveries[0])}>
              <span className="object-symbol">✧</span>
              <div><strong>Kepler-452b</strong><small>Exoplanet / 1,400 ly</small></div>
              <span className="object-status">INDEXED</span>
            </button>
            <button className="database-object" onClick={() => setSelected(discoveries[2])}>
              <span className="object-symbol">◎</span>
              <div><strong>Crab Nebula</strong><small>Nebula / 6,500 ly</small></div>
              <span className="object-status">INDEXED</span>
            </button>
          </div>

          <div className="research-quote">
            <Radio size={20} />
            <p>"Somewhere, something incredible is waiting to be known."</p>
            <span>— CARL SAGAN</span>
          </div>
        </aside>
      </section>

      {selected && (
        <div
          className="research-modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <section
            className="research-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <div className={`modal-art ${selected.artClass}`}>
              <Telescope size={35} />
              <span>{selected.objectType}</span>
            </div>

            <div className="modal-body">
              <span className="section-overline">
                {selected.category} / RESEARCH FILE
              </span>
              <h2>{selected.title}</h2>
              <p>{selected.details}</p>

              <div className="modal-tags">
                {selected.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="modal-actions">
                <button
                  className="feature-button"
                  onClick={() => toggleSave(selected.id)}
                >
                  {saved.includes(selected.id) ? (
                    <><Check size={16} /> Saved to library</>
                  ) : (
                    <><Bookmark size={16} /> Save research</>
                  )}
                </button>
                <button
                  className="modal-secondary"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {showAllProjects && (
        <div className="research-modal-backdrop" onClick={() => setShowAllProjects(false)}>
          <section className="research-modal" role="dialog" aria-modal="true" aria-labelledby="projects-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAllProjects(false)} aria-label="Close projects"><X size={20} /></button>
            <div className="modal-body">
              <span className="section-overline">NEXUS LAB / PROJECT REGISTRY</span>
              <h2 id="projects-title">Active Research Projects</h2>
              <p>Current progress across research divisions.</p>
              {initialProjects.map((project) => <ProjectProgress key={project.code} project={project} />)}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
