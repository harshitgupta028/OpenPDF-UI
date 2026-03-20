import { useState, useEffect } from "react";
import { imagesToPdf } from "../services/pdfService";
import Spinner from "./Spinner";

function ImagesToPdf() {
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // ===== Upload =====
  const handleUpload = async () => {
    if (!file) return;

    try {
      setLoading(true);

      const res = await imagesToPdf(file);
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      setPdfUrl(url);
    } catch (err) {
      console.error("Error converting image", err);
    } finally {
      setLoading(false);
    }
  };

  // ===== Download =====
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "image.pdf";
    link.click();
  };

  // ===== Drag & Drop =====
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setPdfUrl(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  return (
    <div className="tool-page">

      <h1 className="tool-title">Images to PDF</h1>

      {/* ===== Upload Box ===== */}
      <div
        className={`upload-box ${isDragging ? "dragging" : ""}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          id="imageUpload"
          accept="image/*"
          onChange={(e) => {
            setFile(e.target.files[0]);
            setPdfUrl(null);
          }}
        />

        <label htmlFor="imageUpload">
          {file ? file.name : "Drag & drop image or click to upload"}
        </label>
      </div>

      {/* ===== Action Button ===== */}
      <button className="btn" onClick={handleUpload} disabled={loading}>
        {loading ? "Converting..." : "Convert to PDF"}
      </button>

      {/* ===== Loader ===== */}
      {loading && <Spinner text="Converting images..." />}

      {/* ===== Preview ===== */}
      {pdfUrl && !loading && (
        <div className="preview-section">

          <div className="preview-header">
            <h3>Preview</h3>
            <button className="btn" onClick={handleDownload}>
              Download
            </button>
          </div>

          <iframe
            src={pdfUrl}
            title="PDF Preview"
          />

        </div>
      )}
    </div>
  );
}

export default ImagesToPdf;