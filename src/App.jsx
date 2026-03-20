import { BrowserRouter, Routes, Route, Link, useLocation, NavLink } from "react-router-dom";
import UnlockPdf from "./components/UnlockPdf";
import LockPdf from "./components/LockPdf";
import ImagesToPdf from "./components/ImagesToPdf";
import Home from "./components/home";
import "./styles/global.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT: Logo */}
      <div className="nav-left">
        <NavLink to="/" className="logo">
          PDF Toolkit
        </NavLink>
      </div>

      {/* CENTER: Menu */}
      <div className="nav-center">
        <NavLink to="/unlock" className="nav-item">
          Unlock PDF
        </NavLink>

        <NavLink to="/lock" className="nav-item">
          Lock PDF
        </NavLink>

        <NavLink to="/images" className="nav-item">
          Images → PDF
        </NavLink>
      </div>

      {/* RIGHT */}
      <div className="nav-right"></div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <div className="page-container">
          <Routes>
            <Route path="/" element={<Home />} />          {/* homepage */}
            <Route path="/unlock" element={<UnlockPdf />} />
            <Route path="/lock" element={<LockPdf />} />
            <Route path="/images" element={<ImagesToPdf />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;