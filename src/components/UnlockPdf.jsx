import { useState } from "react";
import { unlockPdf } from "../services/pdfService";
import Spinner from "./Spinner";

function UnlockPdf() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

const handleUpload = async () => {
  if (!file || !password) return;

  try {
    setLoading(true);
    const res = await unlockPdf(file, password);

    const blob = new Blob([res.data], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    setPdfUrl(url);
  } finally {
    setLoading(false);
  }
};

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.setAttribute("download", "unlocked.pdf");
    link.click();
  };

  return (
    <div className="card">
      <h2>Unlock PDF</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <div style={{ position: "relative" }}>
      
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <span
        onClick={() => setShowPassword(!showPassword)}
        style={{
          position: "absolute",
          right: "12px",
          top: "50%",
          transform: "translateY(-50%)",
          cursor: "pointer",
          fontSize: "12px",
          color: "#64748b"
        }}
      >
        {showPassword ? "Hide" : "Show"}
      </span>
    </div>

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Unlocking..." : "Unlock"}
      </button>

      {loading && <Spinner text="Unlocking PDF..." />}

      {pdfUrl && (
        <>
          <div style={{ marginTop: "20px" }}>
            <h3>Preview</h3>
            <iframe
              src={pdfUrl}
              width="100%"
              height="600px"
              title="PDF Preview"
            />
          </div>

          <button onClick={handleDownload} style={{ marginTop: "10px" }}>
            Download PDF
          </button>
        </>
      )}
    </div>
  );
}

export default UnlockPdf;