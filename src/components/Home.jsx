import { Link } from "react-router-dom";
import { Unlock, Lock, Image } from "lucide-react";

function Home() {
  return (
    <div className="home">
      <h1 className="home-title">Every tool you need for PDFs</h1>
      <p className="home-subtitle">
        Unlock, lock and convert PDFs easily
      </p>

      <div className="tools-grid">

        {/* Unlock */}
        <Link to="/unlock" className="tool-card">
          <div className="tool-icon">
            <Unlock size={28} />
          </div>
          <h3>Unlock PDF</h3>
          <p>Remove password protection from PDF files</p>
        </Link>

        {/* Lock */}
        <Link to="/lock" className="tool-card">
          <div className="tool-icon">
            <Lock size={28} />
          </div>
          <h3>Lock PDF</h3>
          <p>Protect your PDF with a password</p>
        </Link>

        {/* Images to PDF */}
        <Link to="/images" className="tool-card">
          <div className="tool-icon">
            <Image size={28} />
          </div>
          <h3>Images to PDF</h3>
          <p>Convert images into a single PDF file</p>
        </Link>

      </div>
    </div>
  );
}

export default Home;