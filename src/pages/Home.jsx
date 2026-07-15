import { Link } from "react-router-dom";
import "../App.css";

const themes = [
  {
    name: "Dark Neon",
    path: "/dark-neon",
    colors: ["#252547", "#7b6cf7", "#ff6b6b", "#4ecdc4"],
  },
  {
    name: "Cotton Candy",
    path: "/cotton-candy",
    colors: ["#d1f2eb", "#fadbd8", "#f5b7b1", "#f9e79f"],
  },
  {
    name: "Graphite Neon",
    path: "/graphite-neon",
    colors: ["#3e585b", "#e74c3c", "#1abc9c", "#f1c40f"],
  },
  {
    name: "Periwinkle Night",
    path: "/periwinkle-night",
    colors: ["#e5e7e9", "#a9a9c9", "#6d7993", "#d98880"],
  },
  {
    name: "Lavender Slate",
    path: "/lavender-slate",
    colors: ["#6d7985", "#9a95b5", "#5b667a", "#d98880"],
  },
  {
    name: "Cyber Pop",
    path: "/cyber-pop",
    colors: ["#a3f7e5", "#ffb7ce", "#ff95b8", "#ffd700"],
  },
];

function Home() {
  return (
    <div className="home">
      <img src="/Logo.png" alt="Calculator Themes" className="home-logo" />
      <h1 className="home-title">Calculator Themes</h1>
      <p className="home-subtitle">Choose a theme to get started</p>
      <div className="theme-grid">
        {themes.map((theme) => (
          <Link key={theme.path} to={theme.path} className="theme-card-link">
            <div className="theme-card">
              <div className="theme-preview">
                {theme.colors.map((color, i) => (
                  <div
                    key={i}
                    className="theme-swatch"
                    style={{ background: color }}
                  />
                ))}
              </div>
              <h2 className="theme-name">{theme.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
