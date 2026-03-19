import { useState } from "react";
import { lockPdf } from "../services/pdfService";
import Spinner from "./Spinner";

function LockPdf() {
    const [file, setFile] = useState(null);
    const [password, setPassword] = useState("");
    const [pdfUrl, setPdfUrl] = useState(null);
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);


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

    const handleDownload = () => {
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = "locked.pdf";
        link.click();
    };

    return (
        <div className="card">
            <h2>Lock PDF</h2>

            <input
                type="file"
                onChange={(e) => {
                    setFile(e.target.files[0]);
                    setSuccess(false); // reset on new upload
                }}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                    setPassword(e.target.value);
                    setSuccess(false);
                }}
            />

            <button onClick={handleUpload} disabled={loading}>
                {loading ? "Locking..." : "Lock PDF"}
            </button>

            {loading && <Spinner text="Locking PDF..." />}

            {success && (
                <div style={{ marginTop: "20px" }}>
                    <p style={{ color: "green", fontWeight: "bold" }}>
                        PDF locked successfully. Download to open with password.
                    </p>

                    <button onClick={handleDownload}>
                        Download Locked PDF
                    </button>
                </div>
            )}
        </div>
    );
}

export default LockPdf;