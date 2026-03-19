import { useState, useEffect } from "react";
import { imagesToPdf } from "../services/pdfService";
import Spinner from "./Spinner";

function ImagesToPdf() {
  const [file, setFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    try {
      setLoading(true);

      const res = await imagesToPdf(file);

      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);

      setPdfUrl(url);
    } catch (err) {
      console.error("Error converting image", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "image.pdf";
    link.click();
  };

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  return (
    <div className="card">
      <h2>Convert Image to PDF</h2>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          setFile(e.target.files[0]);
          setPdfUrl(null);
        }}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Converting..." : "Convert to PDF"}
        </button>

        {loading && <Spinner text="Converting images..." />}

      {pdfUrl && !loading && (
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

export default ImagesToPdf;