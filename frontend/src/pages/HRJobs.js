import React, { useEffect, useState } from "react";
import { getJobs } from "../services/api";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .hr-root {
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

  .hr-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 55% 40% at 10% 5%, rgba(255,200,100,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 35% at 90% 85%, rgba(200,160,80,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .hr-grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .hr-wrap {
    position: relative;
    width: 100%;
    max-width: 680px;
  }

  /* ── Header ── */
  .hr-header {
    margin-bottom: 44px;
    animation: hrFadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both;
  }

  .hr-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 10px;
  }

  .hr-title {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0 0 12px;
    letter-spacing: -0.5px;
  }

  .hr-meta {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .hr-count {
    font-size: 11px;
    color: rgba(240,236,228,0.3);
    letter-spacing: 0.08em;
  }

  .hr-count span { color: #c8a84b; }

  .hr-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 3px 10px;
    font-size: 9px;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #c8a84b;
    border: 1px solid rgba(200,168,75,0.25);
    background: rgba(200,168,75,0.06);
  }

  .hr-badge-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: #c8a84b;
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  @keyframes hrFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Skeleton ── */
  .hr-skeleton { display: flex; flex-direction: column; gap: 12px; }

  .hr-skel-card {
    background: rgba(16,16,16,0.7);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 28px 32px;
    animation: hrFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .hr-skel-card:nth-child(1) { animation-delay: 0.10s; }
  .hr-skel-card:nth-child(2) { animation-delay: 0.15s; }
  .hr-skel-card:nth-child(3) { animation-delay: 0.20s; }

  .hr-skel-line {
    height: 10px;
    background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    margin-bottom: 10px;
  }
  .hr-skel-line.s { width: 30%; }
  .hr-skel-line.m { width: 55%; }

  @keyframes shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── Empty ── */
  .hr-empty {
    padding: 64px 48px;
    text-align: center;
    border: 1px dashed rgba(255,255,255,0.07);
    background: rgba(16,16,16,0.6);
    animation: hrFadeUp 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }

  .hr-empty-icon { font-size: 28px; opacity: 0.4; margin-bottom: 14px; }
  .hr-empty-text {
    font-size: 12px;
    color: rgba(240,236,228,0.25);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── Job list ── */
  .hr-list { display: flex; flex-direction: column; gap: 12px; }

  /* ── Job row card ── */
  .hr-card {
    position: relative;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    padding: 24px 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    transition: border-color 0.25s, box-shadow 0.25s, transform 0.2s;
    animation: hrFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .hr-card:nth-child(1) { animation-delay: 0.10s; }
  .hr-card:nth-child(2) { animation-delay: 0.15s; }
  .hr-card:nth-child(3) { animation-delay: 0.20s; }
  .hr-card:nth-child(4) { animation-delay: 0.25s; }
  .hr-card:nth-child(5) { animation-delay: 0.30s; }

  .hr-card:hover {
    border-color: rgba(200,168,75,0.22);
    box-shadow: 0 0 0 1px rgba(200,168,75,0.05), 0 12px 40px rgba(0,0,0,0.4);
    transform: translateY(-2px);
  }

  .hr-corner {
    position: absolute;
    width: 8px; height: 8px;
    border-color: #c8a84b; border-style: solid;
    opacity: 0;
    transition: opacity 0.25s;
  }
  .hr-card:hover .hr-corner { opacity: 0.4; }
  .hr-corner.tl { top:-1px; left:-1px; border-width:1px 0 0 1px; }
  .hr-corner.tr { top:-1px; right:-1px; border-width:1px 1px 0 0; }
  .hr-corner.bl { bottom:-1px; left:-1px; border-width:0 0 1px 1px; }
  .hr-corner.br { bottom:-1px; right:-1px; border-width:0 1px 1px 0; }

  .hr-card-left {
    display: flex;
    align-items: center;
    gap: 20px;
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }

  .hr-card-index {
    font-size: 10px;
    color: rgba(200,168,75,0.45);
    letter-spacing: 0.08em;
    flex-shrink: 0;
  }

  .hr-card-divider-v {
    width: 1px;
    height: 28px;
    background: rgba(255,255,255,0.07);
    flex-shrink: 0;
  }

  .hr-card-title {
    font-family: 'DM Serif Display', serif;
    font-size: 20px;
    font-weight: 400;
    color: #f0ece4;
    letter-spacing: -0.2px;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-word;
    line-height: 1.3;
  }

  .hr-view-btn {
    padding: 9px 20px;
    background: transparent;
    border: 1px solid rgba(200,168,75,0.3);
    color: #c8a84b;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
    width: 160px;
    text-align: center;
    transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
  }

  .hr-view-btn:hover {
    background: #c8a84b;
    border-color: #c8a84b;
    color: #0a0a0a;
    transform: translateY(-1px);
  }

  .hr-view-btn:active { transform: translateY(0); }

  @media (max-width: 520px) {
    .hr-card { flex-direction: column; align-items: flex-start; padding: 20px; }
    .hr-view-btn { width: 100%; text-align: center; }
    .hr-title { font-size: 34px; }
  }
`;

function SkeletonCard() {
  return (
    <div className="hr-skel-card">
      <div className="hr-skel-line m" />
      <div className="hr-skel-line s" />
    </div>
  );
}

function HRJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getJobs()
      .then(setJobs)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <style>{styles}</style>
      <div className="hr-root">
        <div className="hr-grid-bg" />
        <div className="hr-wrap">

          <div className="hr-header">
            <p className="hr-eyebrow">Internal Portal</p>
            <h1 className="hr-title">HR Dashboard</h1>
            <div className="hr-meta">
              {!loading && (
                <p className="hr-count">
                  <span>{jobs.length}</span> active position{jobs.length !== 1 ? "s" : ""}
                </p>
              )}
              <div className="hr-badge">
                <span className="hr-badge-dot" />
                Live
              </div>
            </div>
          </div>

          {loading ? (
            <div className="hr-skeleton">
              <SkeletonCard /><SkeletonCard /><SkeletonCard />
            </div>
          ) : jobs.length === 0 ? (
            <div className="hr-empty">
              <div className="hr-empty-icon">📋</div>
              <p className="hr-empty-text">No job postings found</p>
            </div>
          ) : (
            <div className="hr-list">
              {jobs.map((job, i) => (
                <div key={job._id} className="hr-card">
                  <div className="hr-corner tl" /><div className="hr-corner tr" />
                  <div className="hr-corner bl" /><div className="hr-corner br" />

                  <div className="hr-card-left">
                    <span className="hr-card-index">{String(i + 1).padStart(2, "0")}</span>
                    <div className="hr-card-divider-v" />
                    <h3 className="hr-card-title">{job.title}</h3>
                  </div>

                  <button
                    className="hr-view-btn"
                    onClick={() => navigate(`/hr/job/${job._id}`)}
                  >
                    View Applicants →
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default HRJobs;