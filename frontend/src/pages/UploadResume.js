import React, { useState } from "react";
import { uploadResume } from "../services/api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .ur-root {
    min-height: 100vh;
    background-color: #0a0a0a;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 60px 16px 80px;
    font-family: 'DM Mono', monospace;
    position: relative;
    overflow-x: hidden;
  }

  .ur-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 40% at 15% 10%, rgba(255,200,100,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 40% at 85% 80%, rgba(200,160,80,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .ur-grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .ur-wrap {
    position: relative;
    width: 100%;
    max-width: 620px;
  }

  /* ── Header ── */
  .ur-header {
    margin-bottom: 40px;
    animation: fadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both;
  }

  .ur-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 10px;
  }

  .ur-title {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0;
    letter-spacing: -0.5px;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Card ── */
  .ur-card {
    position: relative;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 0 0 1px rgba(255,200,80,0.04), 0 32px 80px rgba(0,0,0,0.6);
    padding: 44px 48px;
    animation: fadeUp 0.5s 0.1s cubic-bezier(0.22,1,0.36,1) both;
  }

  .ur-corner {
    position: absolute;
    width: 12px;
    height: 12px;
    border-color: #c8a84b;
    border-style: solid;
    opacity: 0.5;
  }
  .ur-corner.tl { top:-1px; left:-1px; border-width:1px 0 0 1px; }
  .ur-corner.tr { top:-1px; right:-1px; border-width:1px 1px 0 0; }
  .ur-corner.bl { bottom:-1px; left:-1px; border-width:0 0 1px 1px; }
  .ur-corner.br { bottom:-1px; right:-1px; border-width:0 1px 1px 0; }

  /* ── Two-col grid for name+email ── */
  .ur-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }

  /* ── Fields ── */
  .ur-field {
    margin-bottom: 20px;
    animation: fadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }
  .ur-field:nth-of-type(1) { animation-delay: 0.15s; }
  .ur-field:nth-of-type(2) { animation-delay: 0.20s; }
  .ur-field:nth-of-type(3) { animation-delay: 0.25s; }
  .ur-field:nth-of-type(4) { animation-delay: 0.30s; }

  .ur-label {
    display: block;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.4);
    margin-bottom: 8px;
  }

  .ur-input,
  .ur-textarea {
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
    resize: none;
  }

  .ur-input::placeholder,
  .ur-textarea::placeholder {
    color: rgba(240,236,228,0.2);
  }

  .ur-input:focus,
  .ur-textarea:focus {
    border-color: rgba(200,168,75,0.5);
    background: rgba(200,168,75,0.04);
    box-shadow: 0 0 0 3px rgba(200,168,75,0.08);
  }

  .ur-textarea {
    min-height: 120px;
    line-height: 1.6;
  }

  /* ── File upload ── */
  .ur-file-label {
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

  .ur-file-label:hover {
    border-color: rgba(200,168,75,0.5);
    background: rgba(200,168,75,0.05);
  }

  .ur-file-icon {
    font-size: 22px;
    opacity: 0.6;
  }

  .ur-file-hint {
    font-size: 11px;
    color: rgba(240,236,228,0.35);
    letter-spacing: 0.08em;
  }

  .ur-file-name {
    font-size: 12px;
    color: #c8a84b;
    letter-spacing: 0.06em;
    margin-top: 4px;
    word-break: break-all;
  }

  .ur-file-input {
    display: none;
  }

  /* ── Submit ── */
  .ur-btn {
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
    animation: fadeUp 0.5s 0.35s cubic-bezier(0.22,1,0.36,1) both;
  }

  .ur-btn:hover:not(:disabled) {
    background: #d9b85a;
    transform: translateY(-1px);
  }

  .ur-btn:active:not(:disabled) {
    transform: translateY(0);
  }

  .ur-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* ── Loading bar ── */
  .ur-loading {
    margin-top: 24px;
    animation: fadeUp 0.3s cubic-bezier(0.22,1,0.36,1) both;
  }

  .ur-loading-label {
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(200,168,75,0.6);
    margin-bottom: 10px;
  }

  .ur-loading-bar {
    height: 2px;
    background: rgba(255,255,255,0.05);
    overflow: hidden;
  }

  .ur-loading-fill {
    height: 100%;
    width: 40%;
    background: #c8a84b;
    animation: loadingSlide 1.4s ease-in-out infinite;
  }

  @keyframes loadingSlide {
    0%   { transform: translateX(-100%); }
    100% { transform: translateX(350%); }
  }

  /* ── Result card ── */
  .ur-result {
    margin-top: 28px;
    position: relative;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 0 0 1px rgba(255,200,80,0.04), 0 24px 60px rgba(0,0,0,0.5);
    padding: 40px 48px;
    animation: fadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .ur-result-eyebrow {
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 24px;
  }

  /* Score */
  .ur-score-row {
    display: flex;
    align-items: flex-end;
    gap: 16px;
    margin-bottom: 28px;
  }

  .ur-score-num {
    font-family: 'DM Serif Display', serif;
    font-size: 64px;
    line-height: 1;
    color: #f0ece4;
    letter-spacing: -2px;
  }

  .ur-score-denom {
    font-size: 18px;
    color: rgba(240,236,228,0.3);
    margin-bottom: 10px;
  }

  .ur-score-track {
    flex: 1;
    height: 3px;
    background: rgba(255,255,255,0.06);
    margin-bottom: 14px;
    overflow: hidden;
  }

  .ur-score-fill {
    height: 100%;
    background: linear-gradient(90deg, #c8a84b, #e8c86b);
    transition: width 1s cubic-bezier(0.22,1,0.36,1);
  }

  /* Divider */
  .ur-section-divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 24px 0;
  }

  /* Section label */
  .ur-section-label {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.35);
    margin-bottom: 14px;
  }

  /* Skills */
  .ur-skills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .ur-skill-tag {
    padding: 5px 12px;
    background: rgba(200,168,75,0.08);
    border: 1px solid rgba(200,168,75,0.2);
    color: #c8a84b;
    font-size: 11px;
    letter-spacing: 0.08em;
  }

  /* Questions */
  .ur-questions {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .ur-question-item {
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }

  .ur-question-num {
    font-size: 10px;
    color: #c8a84b;
    opacity: 0.7;
    padding-top: 2px;
    min-width: 20px;
    letter-spacing: 0.05em;
  }

  .ur-question-text {
    font-size: 13px;
    color: rgba(240,236,228,0.75);
    line-height: 1.6;
  }

  @media (max-width: 540px) {
    .ur-card, .ur-result { padding: 32px 24px; }
    .ur-row { grid-template-columns: 1fr; }
    .ur-title { font-size: 34px; }
    .ur-score-num { font-size: 52px; }
  }
`;

function UploadResume() {
  const [formData, setFormData] = useState({ name: "", email: "", jobDescription: "" });
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("jobDescription", formData.jobDescription);
    data.append("resume", file);
    try {
      const res = await uploadResume(data);
      setResult({ score: res.score || 0, skills: res.skills || [], questions: res.questions || [] });
    } catch (err) {
      console.error(err);
      alert("Error uploading resume");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="ur-root">
        <div className="ur-grid-bg" />
        <div className="ur-wrap">

          <div className="ur-header">
            <p className="ur-eyebrow">Powered by AI</p>
            <h1 className="ur-title">Resume Analyzer</h1>
          </div>

          <div className="ur-card">
            <div className="ur-corner tl" /><div className="ur-corner tr" />
            <div className="ur-corner bl" /><div className="ur-corner br" />

            <form onSubmit={handleSubmit}>
              <div className="ur-row">
                <div className="ur-field">
                  <label className="ur-label">Full Name</label>
                  <input className="ur-input" name="name" placeholder="John Doe" onChange={handleChange} required />
                </div>
                <div className="ur-field">
                  <label className="ur-label">Email</label>
                  <input className="ur-input" name="email" placeholder="you@example.com" type="email" onChange={handleChange} required />
                </div>
              </div>

              <div className="ur-field">
                <label className="ur-label">Job Description</label>
                <textarea
                  className="ur-textarea"
                  name="jobDescription"
                  placeholder="Paste the job description here..."
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ur-field">
                <label className="ur-label">Resume (PDF / DOCX)</label>
                <label className="ur-file-label" htmlFor="resume-file">
                  <span className="ur-file-icon">📄</span>
                  {file
                    ? <span className="ur-file-name">{file.name}</span>
                    : <span className="ur-file-hint">Click to upload or drag & drop</span>
                  }
                </label>
                <input
                  id="resume-file"
                  className="ur-file-input"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required
                />
              </div>

              <button className="ur-btn" type="submit" disabled={loading}>
                {loading ? "Analyzing..." : "Analyze Resume →"}
              </button>
            </form>

            {loading && (
              <div className="ur-loading">
                <p className="ur-loading-label">Processing your resume</p>
                <div className="ur-loading-bar">
                  <div className="ur-loading-fill" />
                </div>
              </div>
            )}
          </div>

          {result && (
            <div className="ur-result">
              <div className="ur-corner tl" /><div className="ur-corner tr" />
              <div className="ur-corner bl" /><div className="ur-corner br" />

              <p className="ur-result-eyebrow">Analysis complete</p>

              <div className="ur-score-row">
                <div className="ur-score-num">{result.score}</div>
                <div className="ur-score-denom">/100</div>
                <div style={{ flex: 1, marginBottom: 14 }}>
                  <div className="ur-score-track">
                    <div className="ur-score-fill" style={{ width: `${result.score}%` }} />
                  </div>
                </div>
              </div>

              {result.skills.length > 0 && (
                <>
                  <div className="ur-section-divider" />
                  <p className="ur-section-label">Matched Skills</p>
                  <div className="ur-skills">
                    {result.skills.map((skill, i) => (
                      <span key={i} className="ur-skill-tag">{skill}</span>
                    ))}
                  </div>
                </>
              )}

              {result.questions.length > 0 && (
                <>
                  <div className="ur-section-divider" />
                  <p className="ur-section-label">Interview Questions</p>
                  <ul className="ur-questions">
                    {result.questions.map((q, i) => (
                      <li key={i} className="ur-question-item">
                        <span className="ur-question-num">0{i + 1}</span>
                        <span className="ur-question-text">{q}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default UploadResume;