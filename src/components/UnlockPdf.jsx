import { useState } from "react";
import { unlockPdf } from "../services/pdfService";

function UnlockPdf() {
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");

  const handleUpload = async () => {
    if (!file || !password) return;

    const res = await unlockPdf(file, password);
    const url = window.URL.createObjectURL(new Blob([res.data]));

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "unlocked.pdf");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="card">
      <h2>Unlock PDF</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleUpload}>Unlock</button>
    </div>
  );
}

export default UnlockPdf;