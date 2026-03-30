import React, { useEffect, useState } from "react";
import { getCandidatesByJob, updateStatus } from "../services/api";
import { useParams } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .jc-root {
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

  .jc-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 55% 40% at 85% 5%, rgba(255,200,100,0.06) 0%, transparent 70%),
      radial-gradient(ellipse 50% 35% at 15% 90%, rgba(200,160,80,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .jc-grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .jc-wrap {
    position: relative;
    width: 100%;
    max-width: 720px;
  }

  /* ── Header ── */
  .jc-header {
    margin-bottom: 44px;
    animation: jcFadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jc-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 10px;
  }

  .jc-title {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0 0 12px;
    letter-spacing: -0.5px;
  }

  .jc-count {
    font-size: 11px;
    color: rgba(240,236,228,0.3);
    letter-spacing: 0.08em;
  }

  .jc-count span { color: #c8a84b; }

  @keyframes jcFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Skeleton ── */
  .jc-skeleton { display: flex; flex-direction: column; gap: 16px; }

  .jc-skel-card {
    background: rgba(16,16,16,0.7);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 32px 36px;
    animation: jcFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jc-skel-card:nth-child(1) { animation-delay: 0.10s; }
  .jc-skel-card:nth-child(2) { animation-delay: 0.15s; }
  .jc-skel-card:nth-child(3) { animation-delay: 0.20s; }

  .jc-skel-line {
    height: 11px;
    background: linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.04) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    margin-bottom: 12px;
  }
  .jc-skel-line.s  { width: 35%; }
  .jc-skel-line.m  { width: 60%; }
  .jc-skel-line.l  { width: 85%; }

  @keyframes shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── Empty ── */
  .jc-empty {
    padding: 64px 48px;
    text-align: center;
    border: 1px dashed rgba(255,255,255,0.07);
    background: rgba(16,16,16,0.6);
    animation: jcFadeUp 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jc-empty-icon { font-size: 28px; opacity: 0.4; margin-bottom: 14px; }
  .jc-empty-text {
    font-size: 12px;
    color: rgba(240,236,228,0.25);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  /* ── List ── */
  .jc-list { display: flex; flex-direction: column; gap: 16px; }

  /* ── Candidate card ── */
  .jc-card {
    position: relative;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    padding: 32px 36px;
    transition: border-color 0.25s, box-shadow 0.25s;
    animation: jcFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .jc-card:nth-child(1) { animation-delay: 0.10s; }
  .jc-card:nth-child(2) { animation-delay: 0.15s; }
  .jc-card:nth-child(3) { animation-delay: 0.20s; }
  .jc-card:nth-child(4) { animation-delay: 0.25s; }
  .jc-card:nth-child(5) { animation-delay: 0.30s; }

  .jc-card:hover {
    border-color: rgba(200,168,75,0.2);
    box-shadow: 0 0 0 1px rgba(200,168,75,0.05), 0 16px 48px rgba(0,0,0,0.45);
  }

  .jc-corner {
    position: absolute;
    width: 8px; height: 8px;
    border-color: #c8a84b; border-style: solid; opacity: 0.4;
  }
  .jc-corner.tl { top:-1px; left:-1px; border-width:1px 0 0 1px; }
  .jc-corner.tr { top:-1px; right:-1px; border-width:1px 1px 0 0; }
  .jc-corner.bl { bottom:-1px; left:-1px; border-width:0 0 1px 1px; }
  .jc-corner.br { bottom:-1px; right:-1px; border-width:0 1px 1px 0; }

  /* Card top row */
  .jc-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
  }

  .jc-name {
    font-family: 'DM Serif Display', serif;
    font-size: 22px;
    font-weight: 400;
    color: #f0ece4;
    letter-spacing: -0.2px;
    margin: 0 0 8px;
  }

  /* Status badge */
  .jc-status-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border: 1px solid;
    flex-shrink: 0;
  }

  .jc-status-badge.Shortlisted {
    color: #6fcf97;
    border-color: rgba(111,207,151,0.25);
    background: rgba(111,207,151,0.06);
  }
  .jc-status-badge.Rejected {
    color: #eb5757;
    border-color: rgba(235,87,87,0.25);
    background: rgba(235,87,87,0.06);
  }
  .jc-status-badge.Interview {
    color: #c8a84b;
    border-color: rgba(200,168,75,0.3);
    background: rgba(200,168,75,0.07);
  }
  .jc-status-badge.Pending,
  .jc-status-badge.default {
    color: rgba(240,236,228,0.35);
    border-color: rgba(255,255,255,0.08);
    background: transparent;
  }

  .jc-status-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: currentColor;
  }

  /* Score bar */
  .jc-score-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
  }

  .jc-score-label {
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.35);
    flex-shrink: 0;
  }

  .jc-score-track {
    flex: 1;
    height: 3px;
    background: rgba(255,255,255,0.06);
    overflow: hidden;
  }

  .jc-score-fill {
    height: 100%;
    background: linear-gradient(90deg, #c8a84b, #e8c86b);
    transition: width 0.8s cubic-bezier(0.22,1,0.36,1);
  }

  .jc-score-num {
    font-size: 13px;
    color: #c8a84b;
    flex-shrink: 0;
    min-width: 32px;
    text-align: right;
  }

  /* Divider */
  .jc-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 20px 0;
  }

  /* AI analysis */
  .jc-analysis-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 24px;
  }

  .jc-analysis-block {}

  .jc-analysis-label {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.3);
    margin-bottom: 6px;
  }

  .jc-analysis-value {
    font-size: 13px;
    color: rgba(240,236,228,0.7);
    line-height: 1.6;
  }

  /* Actions */
  .jc-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .jc-action-btn {
    padding: 9px 18px;
    background: transparent;
    font-family: 'DM Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    cursor: pointer;
    border: 1px solid;
    transition: background 0.2s, color 0.2s, transform 0.15s, opacity 0.2s;
  }

  .jc-action-btn:active { transform: translateY(0) !important; }
  .jc-action-btn:disabled { opacity: 0.35; cursor: not-allowed; transform: none !important; }

  .jc-action-btn.shortlist {
    color: #6fcf97;
    border-color: rgba(111,207,151,0.3);
  }
  .jc-action-btn.shortlist:hover:not(:disabled) {
    background: rgba(111,207,151,0.1);
    transform: translateY(-1px);
  }

  .jc-action-btn.interview {
    color: #c8a84b;
    border-color: rgba(200,168,75,0.3);
  }
  .jc-action-btn.interview:hover:not(:disabled) {
    background: rgba(200,168,75,0.1);
    transform: translateY(-1px);
  }

  .jc-action-btn.reject {
    color: #eb5757;
    border-color: rgba(235,87,87,0.25);
  }
  .jc-action-btn.reject:hover:not(:disabled) {
    background: rgba(235,87,87,0.08);
    transform: translateY(-1px);
  }

  @media (max-width: 560px) {
    .jc-card { padding: 24px 20px; }
    .jc-title { font-size: 34px; }
    .jc-analysis-grid { grid-template-columns: 1fr; }
  }
`;

function getStatusClass(status) {
  const map = { Shortlisted: "Shortlisted", Rejected: "Rejected", Interview: "Interview", Pending: "Pending" };
  return map[status] || "default";
}

function SkeletonCard() {
  return (
    <div className="jc-skel-card">
      <div className="jc-skel-line s" />
      <div className="jc-skel-line l" style={{ marginTop: 8 }} />
      <div className="jc-skel-line m" />
    </div>
  );
}

function JobCandidates() {
  const { jobId } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchData = async () => {
    const data = await getCandidatesByJob(jobId);
    setCandidates(data);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [jobId]);

  const handleStatus = async (id, status) => {
    setUpdating(id + status);
    await updateStatus(id, status);
    await fetchData();
    setUpdating(null);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="jc-root">
        <div className="jc-grid-bg" />
        <div className="jc-wrap">

          <div className="jc-header">
            <p className="jc-eyebrow">HR Dashboard</p>
            <h1 className="jc-title">Applicants</h1>
            {!loading && (
              <p className="jc-count">
                <span>{candidates.length}</span> candidate{candidates.length !== 1 ? "s" : ""} found
              </p>
            )}
          </div>

          {loading ? (
            <div className="jc-skeleton">
              <SkeletonCard /><SkeletonCard /><SkeletonCard />
            </div>
          ) : candidates.length === 0 ? (
            <div className="jc-empty">
              <div className="jc-empty-icon">📭</div>
              <p className="jc-empty-text">No applicants for this position yet</p>
            </div>
          ) : (
            <div className="jc-list">
              {candidates.map((c, i) => (
                <div key={c._id} className="jc-card">
                  <div className="jc-corner tl" /><div className="jc-corner tr" />
                  <div className="jc-corner bl" /><div className="jc-corner br" />

                  {/* Top row */}
                  <div className="jc-card-top">
                    <div>
                      <h3 className="jc-name">{c.name}</h3>
                    </div>
                    <div className={`jc-status-badge ${getStatusClass(c.status)}`}>
                      <span className="jc-status-dot" />
                      {c.status || "Pending"}
                    </div>
                  </div>

                  {/* Score bar */}
                  {c.analysis?.score != null && (
                    <div className="jc-score-row">
                      <span className="jc-score-label">Match Score</span>
                      <div className="jc-score-track">
                        <div className="jc-score-fill" style={{ width: `${c.analysis.score}%` }} />
                      </div>
                      <span className="jc-score-num">{c.analysis.score}</span>
                    </div>
                  )}

                  <div className="jc-divider" />

                  {/* AI analysis */}
                  <div className="jc-analysis-grid">
                    {c.analysis?.recommendation && (
                      <div className="jc-analysis-block">
                        <p className="jc-analysis-label">AI Recommendation</p>
                        <p className="jc-analysis-value">{c.analysis.recommendation}</p>
                      </div>
                    )}
                    {c.analysis?.explanation && (
                      <div className="jc-analysis-block">
                        <p className="jc-analysis-label">Explanation</p>
                        <p className="jc-analysis-value">{c.analysis.explanation}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="jc-actions">
                    <button
                      className="jc-action-btn shortlist"
                      onClick={() => handleStatus(c._id, "Shortlisted")}
                      disabled={updating === c._id + "Shortlisted" || c.status === "Shortlisted"}
                    >
                      {updating === c._id + "Shortlisted" ? "Updating…" : "✓ Shortlist"}
                    </button>
                    <button
                      className="jc-action-btn interview"
                      onClick={() => handleStatus(c._id, "Interview")}
                      disabled={updating === c._id + "Interview" || c.status === "Interview"}
                    >
                      {updating === c._id + "Interview" ? "Updating…" : "◎ Interview"}
                    </button>
                    <button
                      className="jc-action-btn reject"
                      onClick={() => handleStatus(c._id, "Rejected")}
                      disabled={updating === c._id + "Rejected" || c.status === "Rejected"}
                    >
                      {updating === c._id + "Rejected" ? "Updating…" : "✕ Reject"}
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

export default JobCandidates;