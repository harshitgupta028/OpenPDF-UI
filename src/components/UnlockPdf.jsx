import { useState } from "react";
import { unlockPdf } from "../services/pdfService";
import Spinner from "./Spinner";

function UnlockPdf() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showResult, setShowResult] = useState(false);


  const handleUpload = async () => {
  if (!file || !password) return;

  try {
    setLoading(true);

    const res = await unlockPdf(file, password);
    const blob = new Blob([res.data], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    setPdfUrl(url);
    setShowResult(true);   // 👈 THIS is key
  } finally {
    setLoading(false);
  }
};

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "unlocked.pdf";
    link.click();
  };

  const handleDrop = (e) => {
  e.preventDefault();
  setIsDragging(false);

  const droppedFile = e.dataTransfer.files[0];
  if (droppedFile) {
    setFile(droppedFile);
  }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true); 
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
  <div className="tool-page">

    {/* ===== RESULT MODE ===== */}
    {showResult ? (
      <div className="result-view">

        {/* Top Action Bar */}
        <div className="result-header">
          <button className="new-btn" onClick={() => {
            setShowResult(false);
            setFile(null);
            setPassword("");
            setPdfUrl(null);
          }}>
            + New File
          </button>

          <button className="btn" onClick={handleDownload}>
            Download
          </button>
        </div>

        {/* PDF Viewer */}
        <iframe src={pdfUrl} title="PDF Preview" />

      </div>
    ) : (

      /* ===== FORM MODE ===== */
      <>
        <h1 className="tool-title">Unlock PDF</h1>

        <div
          className={`upload-box ${isDragging ? "dragging" : ""}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <input
            type="file"
            id="fileUpload"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <label htmlFor="fileUpload">
            {file ? file.name : "Drag & drop PDF or click to upload"}
          </label>
        </div>

        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Unlocking..." : "Unlock PDF"}
        </button>

        {loading && <Spinner text="Unlocking PDF..." />}
      </>
    )}

  </div>
);
}

export default UnlockPdf;