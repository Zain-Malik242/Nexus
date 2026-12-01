
import { useState } from "react";
import { Orbit } from "lucide-react";
import { useNavigate } from "../navigation";

const planets = [
  {
    name: "Mercury",
    number: "01",
    description: "Smallest planet · Closest to the Sun",
    type: "Terrestrial",
    orbit: "88 Days"
  },
  {
    name: "Venus",
    number: "02",
    description: "Brightest planet · Extreme atmosphere",
    type: "Terrestrial",
    orbit: "225 Days"
  },
  {
    name: "Earth",
    number: "03",
    description: "Our home planet · Third from the Sun",
    type: "Terrestrial",
    orbit: "365.25 Days"
  },
  {
    name: "Mars",
    number: "04",
    description: "The red planet · Future exploration target",
    type: "Terrestrial",
    orbit: "687 Days"
  },
  {
    name: "Jupiter",
    number: "05",
    description: "Largest planet · Gas giant",
    type: "Gas Giant",
    orbit: "11.86 Years"
  }
];

export default function GalaxyPanel() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("Earth");

  const currentPlanet = planets.find(
    (planet) => planet.name === selected
  );

  return (
    <article className="panel galaxy-panel">
      <div className="panel-header">
        <div>
          <p className="panel-kicker">DEEP SPACE VISUALIZATION</p>
          <h3>Solar System <span className="live-mini">● LIVE</span></h3>
        </div>
        <button
          className="panel-action"
          onClick={() => {
            setSelected("Earth");
            navigate("/galaxy-explorer");
          }}
        >
          <Orbit size={14} /> EXPLORE
        </button>
      </div>

      <div className="solar-scene">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="orbit orbit-four" />
        <div className="orbit orbit-five" />

        <div className="sun">
          <div className="sun-core" />
        </div>

        {planets.map((planet) => (
          <button
            key={planet.name}
            aria-label={`Select ${planet.name}`}
            title={planet.name}
            className={`planet ${planet.name.toLowerCase()} ${
              selected === planet.name ? "selected" : ""
            }`}
            onClick={() => setSelected(planet.name)}
          />
        ))}

        <span className="space-label label-sun">SOL</span>
        <span className="space-label label-earth">EARTH</span>
        <span className="space-label label-jupiter">JUPITER</span>
        <div className="scene-crosshair">+</div>
      </div>

      <div className="planet-information">
        <div>
          <p className="panel-kicker">SELECTED CELESTIAL BODY</p>
          <h4>
            {currentPlanet.name}
            <span className="planet-number">{currentPlanet.number}</span>
          </h4>
          <p>{currentPlanet.description}</p>
        </div>

        <div className="planet-facts">
          <div>
            <small>TYPE</small>
            <strong>{currentPlanet.type}</strong>
          </div>
          <div>
            <small>ORBIT</small>
            <strong>{currentPlanet.orbit}</strong>
          </div>
        </div>
      </div>

      <div className="planet-selector">
        <span>SELECT PLANET</span>
        <div className="planet-selector-buttons">
          {planets.map((planet) => (
            <button
              key={planet.name}
              className={selected === planet.name ? "active" : ""}
              onClick={() => setSelected(planet.name)}
            >
              {planet.number}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}
