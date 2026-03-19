import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UnlockPdf from "./components/UnlockPdf";
import LockPdf from "./components/LockPdf";
import ImagesToPdf from "./components/ImagesToPdf";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ textAlign: "center", marginBottom: "20px" }}>
        <Link to="/">Unlock</Link> |{" "}
        <Link to="/lock">Lock</Link> |{" "}
        <Link to="/images">Images → PDF</Link>
      </nav>

      <Routes>
        <Route path="/" element={<UnlockPdf />} />
        <Route path="/lock" element={<LockPdf />} />
        <Route path="/images" element={<ImagesToPdf />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;