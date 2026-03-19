import { useState } from "react";
import { lockPdf } from "../services/pdfService";

function LockPdf() {
    const [file, setFile] = useState(null);
    const [password, setPassword] = useState("");

    const handleUpload = async () => {
        if (!file || !password) return;

        const res = await lockPdf(file, password);
        const url = window.URL.createObjectURL(new Blob([res.data]));

        const link = document.createElement("a");
        link.href = url;
        link.download = "locked.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div>
            <h2>Lock PDF</h2>
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleUpload}>Lock PDF</button>
        </div>
    );
}

export default LockPdf;