import { useState } from "react";
import { imagesToPdf } from "../services/pdfService";

function ImagesToPdf() {
    const [file, setFile] = useState(null);

    const handleUpload = async () => {
    if (!file) return;

    const res = await imagesToPdf(file);
    const url = window.URL.createObjectURL(new Blob([res.data]));

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "image.pdf");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="card">
      <h2>Convert Images to PDF</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={handleUpload}>Convert to PDF</button>
    </div>
  );
}

export default ImagesToPdf;