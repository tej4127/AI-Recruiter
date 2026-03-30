import React, { useState } from "react";
import { applyJob } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .aj-root {
    min-height: 100vh;
    background-color: #0a0a0a;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 60px 16px 80px;
    font-family: 'DM Mono', monospace;
    position: relative;
    overflow: hidden;
  }

  .aj-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 75% 20%, rgba(255,200,100,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 25% 80%, rgba(200,160,80,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .aj-grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .aj-card {
    position: relative;
    width: 100%;
    max-width: 440px;
    padding: 52px 48px;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 0 0 1px rgba(255,200,80,0.04), 0 32px 80px rgba(0,0,0,0.6);
    animation: ajCardIn 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  @keyframes ajCardIn {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Corners */
  .aj-corner {
    position: absolute;
    width: 12px; height: 12px;
    border-color: #c8a84b; border-style: solid; opacity: 0.5;
  }
  .aj-corner.tl { top:-1px; left:-1px; border-width:1px 0 0 1px; }
  .aj-corner.tr { top:-1px; right:-1px; border-width:1px 1px 0 0; }
  .aj-corner.bl { bottom:-1px; left:-1px; border-width:0 0 1px 1px; }
  .aj-corner.br { bottom:-1px; right:-1px; border-width:0 1px 1px 0; }

  /* Header */
  .aj-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 12px;
    animation: ajFadeUp 0.5s 0.1s cubic-bezier(0.22,1,0.36,1) both;
  }

  .aj-title {
    font-family: 'DM Serif Display', serif;
    font-size: 38px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0 0 40px;
    letter-spacing: -0.5px;
    animation: ajFadeUp 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }

  @keyframes ajFadeUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Fields */
  .aj-field {
    margin-bottom: 20px;
    animation: ajFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }
  .aj-field:nth-of-type(1) { animation-delay: 0.20s; }
  .aj-field:nth-of-type(2) { animation-delay: 0.25s; }
  .aj-field:nth-of-type(3) { animation-delay: 0.30s; }

  .aj-label {
    display: block;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.4);
    margin-bottom: 8px;
  }

  .aj-input {
    width: 100%;
    box-sizing: border-box;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.08);
    color: #f0ece4;
    font-family: 'DM Mono', monospace;
    font-size: 14px;
    padding: 14px 16px;
    outline: none;
    transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
    -webkit-appearance: none;
    appearance: none;
  }

  .aj-input::placeholder {
    color: rgba(240,236,228,0.2);
  }

  .aj-input:focus {
    border-color: rgba(200,168,75,0.5);
    background: rgba(200,168,75,0.04);
    box-shadow: 0 0 0 3px rgba(200,168,75,0.08);
  }

  /* File upload */
  .aj-file-label {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 28px 24px;
    border: 1px dashed rgba(200,168,75,0.25);
    background: rgba(200,168,75,0.02);
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    text-align: center;
  }

  .aj-file-label:hover {
    border-color: rgba(200,168,75,0.5);
    background: rgba(200,168,75,0.05);
  }

  .aj-file-icon { font-size: 22px; opacity: 0.6; }

  .aj-file-hint {
    font-size: 11px;
    color: rgba(240,236,228,0.35);
    letter-spacing: 0.08em;
  }

  .aj-file-name {
    font-size: 12px;
    color: #c8a84b;
    letter-spacing: 0.06em;
    margin-top: 4px;
    word-break: break-all;
  }

  .aj-file-input { display: none; }

  /* Checklist */
  .aj-checklist {
    margin: 28px 0 0;
    padding: 20px;
    border: 1px solid rgba(255,255,255,0.05);
    background: rgba(255,255,255,0.015);
    animation: ajFadeUp 0.5s 0.35s cubic-bezier(0.22,1,0.36,1) both;
  }

  .aj-checklist-label {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.28);
    margin-bottom: 12px;
  }

  .aj-check-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 8px;
    font-size: 12px;
  }

  .aj-check-row:last-child { margin-bottom: 0; }

  .aj-check-icon {
    font-size: 11px;
    flex-shrink: 0;
  }

  .aj-check-icon.done { color: #6fcf97; }
  .aj-check-icon.pending { color: rgba(240,236,228,0.2); }

  .aj-check-text {
    color: rgba(240,236,228,0.45);
    letter-spacing: 0.04em;
  }

  .aj-check-text.done { color: rgba(240,236,228,0.65); }

  /* Submit */
  .aj-btn {
    width: 100%;
    margin-top: 32px;
    padding: 15px 24px;
    background: #c8a84b;
    color: #0a0a0a;
    border: none;
    font-family: 'DM Mono', monospace;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    animation: ajFadeUp 0.5s 0.40s cubic-bezier(0.22,1,0.36,1) both;
  }

  .aj-btn:hover:not(:disabled) {
    background: #d9b85a;
    transform: translateY(-1px);
  }

  .aj-btn:active:not(:disabled) { transform: translateY(0); }

  .aj-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Back link */
  .aj-back {
    text-align: center;
    margin-top: 20px;
    font-size: 12px;
    color: rgba(240,236,228,0.25);
    animation: ajFadeUp 0.5s 0.45s cubic-bezier(0.22,1,0.36,1) both;
  }

  .aj-back-link {
    color: rgba(200,168,75,0.6);
    cursor: pointer;
    border-bottom: 1px solid rgba(200,168,75,0.2);
    padding-bottom: 1px;
    transition: color 0.2s, border-color 0.2s;
  }

  .aj-back-link:hover {
    color: #c8a84b;
    border-color: rgba(200,168,75,0.5);
  }

  @media (max-width: 480px) {
    .aj-card { padding: 36px 24px; }
    .aj-title { font-size: 32px; }
  }
`;

function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      data.append("name", name);
      data.append("email", email);
      data.append("jobId", jobId);
      data.append("resume", file);
      await applyJob(data);
      alert("Applied successfully ✅");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Apply failed ❌");
    } finally {
      setLoading(false);
    }
  };

  const checks = [
    { label: "Full name provided", done: name.trim().length > 0 },
    { label: "Email address provided", done: email.trim().length > 0 },
    { label: "Resume uploaded", done: !!file },
  ];

  const allDone = checks.every((c) => c.done);

  return (
    <>
      <style>{styles}</style>
      <div className="aj-root">
        <div className="aj-grid-bg" />
        <div className="aj-card">
          <div className="aj-corner tl" /><div className="aj-corner tr" />
          <div className="aj-corner bl" /><div className="aj-corner br" />

          <p className="aj-eyebrow">Open Position</p>
          <h1 className="aj-title">Apply for Job</h1>

          <form onSubmit={handleSubmit}>
            <div className="aj-field">
              <label className="aj-label">Full Name</label>
              <input
                className="aj-input"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="aj-field">
              <label className="aj-label">Email Address</label>
              <input
                className="aj-input"
                placeholder="you@example.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="aj-field">
              <label className="aj-label">Resume (PDF / DOCX)</label>
              <label className="aj-file-label" htmlFor="apply-resume">
                <span className="aj-file-icon">📄</span>
                {file
                  ? <span className="aj-file-name">{file.name}</span>
                  : <span className="aj-file-hint">Click to upload or drag & drop</span>
                }
              </label>
              <input
                id="apply-resume"
                className="aj-file-input"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setFile(e.target.files[0])}
                required
              />
            </div>

            {/* Live checklist */}
            <div className="aj-checklist">
              <p className="aj-checklist-label">Application checklist</p>
              {checks.map((c, i) => (
                <div key={i} className="aj-check-row">
                  <span className={`aj-check-icon ${c.done ? "done" : "pending"}`}>
                    {c.done ? "✓" : "○"}
                  </span>
                  <span className={`aj-check-text ${c.done ? "done" : ""}`}>
                    {c.label}
                  </span>
                </div>
              ))}
            </div>

            <button
              className="aj-btn"
              type="submit"
              disabled={loading || !allDone}
            >
              {loading ? "Submitting…" : "Submit Application →"}
            </button>
          </form>

          <p className="aj-back">
            Changed your mind?{" "}
            <span className="aj-back-link" onClick={() => navigate("/")}>
              Back to jobs
            </span>
          </p>
        </div>
      </div>
    </>
  );
}

export default ApplyJob;