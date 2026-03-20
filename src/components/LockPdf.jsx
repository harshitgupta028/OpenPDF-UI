import { useState } from "react";
import { lockPdf } from "../services/pdfService";
import Spinner from "./Spinner";

function LockPdf() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [pdfUrl, setPdfUrl] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ===== Upload =====
  const handleUpload = async () => {
    if (!file || !password) return;

    try {
      setLoading(true);

      const res = await lockPdf(file, password);
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      setPdfUrl(url);
      setSuccess(true);
    } finally {
      setLoading(false);
    }
  };

  // ===== Download =====
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "locked.pdf";
    link.click();
  };

  // ===== Drag & Drop =====
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setSuccess(false);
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

      <h1 className="tool-title">Lock PDF</h1>

      {/* ===== Upload Box ===== */}
      <div
        className={`upload-box ${isDragging ? "dragging" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          id="fileUpload"
          onChange={(e) => {
            setFile(e.target.files[0]);
            setSuccess(false);
          }}
        />

        <label htmlFor="fileUpload">
          {file ? file.name : "Drag & drop PDF or click to upload"}
        </label>
      </div>

      {/* ===== Password Input ===== */}
      <div className="password-wrapper">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setSuccess(false);
          }}
        />

        <span onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "Hide" : "Show"}
        </span>
      </div>

      {/* ===== Action Button ===== */}
      <button className="btn" onClick={handleUpload} disabled={loading}>
        {loading ? "Locking..." : "Lock PDF"}
      </button>

      {/* ===== Loader ===== */}
      {loading && <Spinner text="Locking PDF..." />}

      {/* ===== Success UI ===== */}
      {success && (
        <div style={{ marginTop: "30px" }}>
          <p style={{ color: "green", fontWeight: "600" }}>
            PDF locked successfully. Download to open with password.
          </p>

          <button className="btn" onClick={handleDownload}>
            Download Locked PDF
          </button>
        </div>
      )}
    </div>
  );
}

export default LockPdf;