import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import UnlockPdf from "./components/UnlockPdf";
import LockPdf from "./components/LockPdf";
import ImagesToPdf from "./components/ImagesToPdf";
import "./styles/global.css";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h1 className="logo">PDF Toolkit</h1>

      <div className="nav-links">
        <Link className={location.pathname === "/" ? "active" : ""} to="/">
          Unlock
        </Link>
        <Link className={location.pathname === "/lock" ? "active" : ""} to="/lock">
          Lock
        </Link>
        <Link className={location.pathname === "/images" ? "active" : ""} to="/images">
          Images → PDF
        </Link>
      </div>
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
            <Route path="/" element={<UnlockPdf />} />
            <Route path="/lock" element={<LockPdf />} />
            <Route path="/images" element={<ImagesToPdf />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;