import React, { useState } from "react";
import UploadCard from "../components/UploadCard";
import ProgressBar from "../components/ProgressBar";
import API from "../services/api";

const UploadProject = () => {
  // ZIP Upload States
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");

  // GitHub States
  const [repoUrl, setRepoUrl] = useState("");
  const [branch, setBranch] = useState("main");
  const [githubMessage, setGithubMessage] = useState("");

  // ZIP Upload
  const uploadFile = async () => {
    if (!file) {
      setMessage("Please choose a ZIP file.");
      return;
    }

    const formData = new FormData();
    formData.append("project", file);

    try {
      setUploading(true);

      const response = await API.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress: (event) => {
          const percent = Math.round(
            (event.loaded * 100) / event.total
          );

          setProgress(percent);
        },
      });

      setMessage(response.data.message);
    } catch (error) {
      setMessage("Upload Failed");
    }

    setUploading(false);
  };

  // GitHub Repository
  const connectGithubRepo = async () => {
    if (!repoUrl) {
      setGithubMessage("Please enter a GitHub Repository URL.");
      return;
    }

    try {
      const response = await API.post("/github", {
        repoUrl,
        branch,
      });

      setGithubMessage(response.data.message);
    } catch (error) {
      setGithubMessage("GitHub Connection Failed");
    }
  };

  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
      }}
    >
      <h1>🚀 New Deployment</h1>

      <p>
        Upload your React, Node.js or Full Stack project to begin deployment.
      </p>

      {/* ---------------- ZIP Upload ---------------- */}

      <UploadCard
        file={file}
        setFile={setFile}
        uploadFile={uploadFile}
        uploading={uploading}
      />

      <ProgressBar progress={progress} />

      <h3>{message}</h3>

      {/* ---------------- Divider ---------------- */}

      <div
        style={{
          marginTop: "60px",
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        <h2>──────────── OR ────────────</h2>
      </div>

      {/* ---------------- GitHub Section ---------------- */}

      <div
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <h2>🐙 Deploy from GitHub</h2>

        <p>
          Enter your GitHub repository URL and branch name.
        </p>

        <input
          type="text"
          placeholder="https://github.com/username/project"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Branch Name"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            fontSize: "16px",
          }}
        />

        <br />
        <br />

        <button
          onClick={connectGithubRepo}
          style={{
            background: "#24292e",
            color: "white",
            padding: "12px 25px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Connect Repository
        </button>

        <h3 style={{ marginTop: "20px" }}>
          {githubMessage}
        </h3>
      </div>
    </div>
  );
};

export default UploadProject;