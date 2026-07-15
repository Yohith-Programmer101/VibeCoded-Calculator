import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Calculator from "./components/Calculator";
import "./App.css";
import "./themes/darkNeon.css";
import "./themes/cottonCandy.css";
import "./themes/graphiteNeon.css";
import "./themes/periwinkleNight.css";
import "./themes/lavenderSlate.css";
import "./themes/cyberPop.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dark-neon" element={
        <div className="theme-dark-neon">
          <div className="calculator-route">
            <Calculator />
          </div>
        </div>
      } />
      <Route path="/cotton-candy" element={
        <div className="theme-cotton-candy">
          <div className="calculator-route">
            <Calculator />
          </div>
        </div>
      } />
      <Route path="/graphite-neon" element={
        <div className="theme-graphite-neon">
          <div className="calculator-route">
            <Calculator />
          </div>
        </div>
      } />
      <Route path="/periwinkle-night" element={
        <div className="theme-periwinkle-night">
          <div className="calculator-route">
            <Calculator />
          </div>
        </div>
      } />
      <Route path="/lavender-slate" element={
        <div className="theme-lavender-slate">
          <div className="calculator-route">
            <Calculator />
          </div>
        </div>
      } />
      <Route path="/cyber-pop" element={
        <div className="theme-cyber-pop">
          <div className="calculator-route">
            <Calculator />
          </div>
        </div>
      } />
    </Routes>
  );
}

export default App;
