import React, { useEffect, useState } from "react";
import { getJobs } from "../services/api";
import { useNavigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .jobs-root {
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

  .jobs-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 55% 40% at 90% 10%, rgba(255,200,100,0.06) 0%, transparent 70%),
      radial-gradient(ellipse 50% 35% at 10% 90%, rgba(200,160,80,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .jobs-grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .jobs-wrap {
    position: relative;
    width: 100%;
    max-width: 680px;
  }

  /* ── Header ── */
  .jobs-header {
    margin-bottom: 44px;
    animation: jFadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jobs-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 10px;
  }

  .jobs-title {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0 0 12px;
    letter-spacing: -0.5px;
  }

  .jobs-count {
    font-size: 11px;
    color: rgba(240,236,228,0.3);
    letter-spacing: 0.08em;
  }

  .jobs-count span {
    color: #c8a84b;
  }

  @keyframes jFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Empty state ── */
  .jobs-empty {
    padding: 64px 48px;
    text-align: center;
    border: 1px dashed rgba(255,255,255,0.07);
    background: rgba(16,16,16,0.6);
    animation: jFadeUp 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jobs-empty-icon {
    font-size: 28px;
    opacity: 0.4;
    margin-bottom: 14px;
  }

  .jobs-empty-text {
    font-size: 12px;
    color: rgba(240,236,228,0.25);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── Skeleton loader ── */
  .jobs-skeleton {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .jobs-skel-card {
    background: rgba(16,16,16,0.7);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 32px 36px;
    animation: jFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jobs-skel-card:nth-child(1) { animation-delay: 0.1s; }
  .jobs-skel-card:nth-child(2) { animation-delay: 0.15s; }
  .jobs-skel-card:nth-child(3) { animation-delay: 0.2s; }

  .jobs-skel-line {
    height: 12px;
    background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    margin-bottom: 12px;
  }

  .jobs-skel-line.short { width: 40%; }
  .jobs-skel-line.long  { width: 80%; }
  .jobs-skel-line.mid   { width: 60%; }

  @keyframes shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── Job list ── */
  .jobs-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* ── Job card ── */
  .jobs-card {
    position: relative;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    padding: 32px 36px;
    transition: border-color 0.25s, box-shadow 0.25s, transform 0.2s;
    animation: jFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
    cursor: default;
  }

  .jobs-card:nth-child(1)  { animation-delay: 0.10s; }
  .jobs-card:nth-child(2)  { animation-delay: 0.15s; }
  .jobs-card:nth-child(3)  { animation-delay: 0.20s; }
  .jobs-card:nth-child(4)  { animation-delay: 0.25s; }
  .jobs-card:nth-child(5)  { animation-delay: 0.30s; }
  .jobs-card:nth-child(6)  { animation-delay: 0.35s; }

  .jobs-card:hover {
    border-color: rgba(200,168,75,0.25);
    box-shadow: 0 0 0 1px rgba(200,168,75,0.06), 0 16px 48px rgba(0,0,0,0.5);
    transform: translateY(-2px);
  }

  .jobs-card-corner {
    position: absolute;
    width: 8px;
    height: 8px;
    border-color: #c8a84b;
    border-style: solid;
    opacity: 0;
    transition: opacity 0.25s;
  }
  .jobs-card:hover .jobs-card-corner { opacity: 0.4; }
  .jobs-card-corner.tl { top:-1px; left:-1px; border-width:1px 0 0 1px; }
  .jobs-card-corner.tr { top:-1px; right:-1px; border-width:1px 1px 0 0; }
  .jobs-card-corner.bl { bottom:-1px; left:-1px; border-width:0 0 1px 1px; }
  .jobs-card-corner.br { bottom:-1px; right:-1px; border-width:0 1px 1px 0; }

  .jobs-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 14px;
  }

  .jobs-card-index {
    font-size: 10px;
    color: rgba(200,168,75,0.5);
    letter-spacing: 0.1em;
    padding-top: 4px;
    flex-shrink: 0;
  }

  .jobs-card-title {
    font-family: 'DM Serif Display', serif;
    font-size: 22px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.2;
    letter-spacing: -0.2px;
    flex: 1;
    margin: 0;
  }

  .jobs-card-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 16px 0;
  }

  .jobs-card-desc {
    font-size: 13px;
    color: rgba(240,236,228,0.5);
    line-height: 1.7;
    margin: 0 0 24px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .jobs-card-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }

  .jobs-apply-btn {
    padding: 10px 22px;
    background: transparent;
    border: 1px solid rgba(200,168,75,0.35);
    color: #c8a84b;
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.15s;
  }

  .jobs-apply-btn:hover {
    background: #c8a84b;
    border-color: #c8a84b;
    color: #0a0a0a;
    transform: translateY(-1px);
  }

  .jobs-apply-btn:active {
    transform: translateY(0);
  }

  @media (max-width: 540px) {
    .jobs-card { padding: 24px 20px; }
    .jobs-title { font-size: 34px; }
    .jobs-card-title { font-size: 19px; }
  }
`;

function SkeletonCard() {
  return (
    <div className="jobs-skel-card">
      <div className="jobs-skel-line short" />
      <div className="jobs-skel-line long" style={{ marginTop: 8 }} />
      <div className="jobs-skel-line mid" />
    </div>
  );
}

function Jobs() {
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
      <div className="jobs-root">
        <div className="jobs-grid-bg" />
        <div className="jobs-wrap">

          <div className="jobs-header">
            <p className="jobs-eyebrow">Opportunities</p>
            <h1 className="jobs-title">Available Jobs</h1>
            {!loading && (
              <p className="jobs-count">
                <span>{jobs.length}</span> position{jobs.length !== 1 ? "s" : ""} open
              </p>
            )}
          </div>

          {loading ? (
            <div className="jobs-skeleton">
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          ) : jobs.length === 0 ? (
            <div className="jobs-empty">
              <div className="jobs-empty-icon">📭</div>
              <p className="jobs-empty-text">No positions available right now</p>
            </div>
          ) : (
            <div className="jobs-list">
              {jobs.map((job, i) => (
                <div key={job._id} className="jobs-card">
                  <div className="jobs-card-corner tl" />
                  <div className="jobs-card-corner tr" />
                  <div className="jobs-card-corner bl" />
                  <div className="jobs-card-corner br" />

                  <div className="jobs-card-top">
                    <h3 className="jobs-card-title">{job.title}</h3>
                    <span className="jobs-card-index">{String(i + 1).padStart(2, "0")}</span>
                  </div>

                  <div className="jobs-card-divider" />

                  <p className="jobs-card-desc">{job.description}</p>

                  <div className="jobs-card-footer">
                    <button
                      className="jobs-apply-btn"
                      onClick={() => navigate(`/apply/${job._id}`)}
                    >
                      Apply →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Jobs;