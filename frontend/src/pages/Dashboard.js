import React, { useEffect, useState } from "react";
import { getCandidates, updateStatus } from "../services/api";
import jsPDF from "jspdf";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Mono:wght@300;400;500&display=swap');

  .db-root {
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

  .db-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 55% 40% at 5% 5%, rgba(255,200,100,0.07) 0%, transparent 70%),
      radial-gradient(ellipse 50% 35% at 95% 90%, rgba(200,160,80,0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  .db-grid-bg {
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }

  .db-wrap {
    position: relative;
    width: 100%;
    max-width: 760px;
  }

  /* ── Header ── */
  .db-header {
    margin-bottom: 44px;
    animation: dbFadeUp 0.5s 0.05s cubic-bezier(0.22,1,0.36,1) both;
  }

  .db-eyebrow {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c8a84b;
    margin-bottom: 10px;
  }

  .db-title {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    font-weight: 400;
    color: #f0ece4;
    line-height: 1.05;
    margin: 0 0 16px;
    letter-spacing: -0.5px;
  }

  .db-header-meta {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }

  .db-count {
    font-size: 11px;
    color: rgba(240,236,228,0.3);
    letter-spacing: 0.08em;
  }
  .db-count span { color: #c8a84b; }

  /* Stats pills */
  .db-stats {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }

  .db-stat {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 3px 10px;
    font-size: 9px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    border: 1px solid;
  }

  .db-stat.green  { color: #6fcf97; border-color: rgba(111,207,151,0.25); background: rgba(111,207,151,0.05); }
  .db-stat.red    { color: #eb5757; border-color: rgba(235,87,87,0.22);   background: rgba(235,87,87,0.05); }
  .db-stat.amber  { color: #c8a84b; border-color: rgba(200,168,75,0.28);  background: rgba(200,168,75,0.05); }

  .db-stat-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: currentColor;
  }

  @keyframes dbFadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Skeleton ── */
  .db-skeleton { display: flex; flex-direction: column; gap: 16px; }

  .db-skel-card {
    background: rgba(16,16,16,0.7);
    border: 1px solid rgba(255,255,255,0.06);
    padding: 32px 36px;
    animation: dbFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }
  .db-skel-card:nth-child(1) { animation-delay: 0.10s; }
  .db-skel-card:nth-child(2) { animation-delay: 0.15s; }
  .db-skel-card:nth-child(3) { animation-delay: 0.20s; }

  .db-skel-line {
    height: 11px;
    background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
    margin-bottom: 12px;
  }
  .db-skel-line.s { width: 30%; }
  .db-skel-line.m { width: 58%; }
  .db-skel-line.l { width: 82%; }

  @keyframes shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── Empty ── */
  .db-empty {
    padding: 64px 48px;
    text-align: center;
    border: 1px dashed rgba(255,255,255,0.07);
    background: rgba(16,16,16,0.6);
    animation: dbFadeUp 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
  }
  .db-empty-icon { font-size: 28px; opacity: 0.4; margin-bottom: 14px; }
  .db-empty-text { font-size: 12px; color: rgba(240,236,228,0.25); letter-spacing: 0.1em; text-transform: uppercase; }

  /* ── List ── */
  .db-list { display: flex; flex-direction: column; gap: 16px; }

  /* ── Candidate card ── */
  .db-card {
    position: relative;
    background: rgba(16,16,16,0.92);
    border: 1px solid rgba(255,255,255,0.08);
    padding: 32px 36px;
    transition: border-color 0.25s, box-shadow 0.25s;
    animation: dbFadeUp 0.5s cubic-bezier(0.22,1,0.36,1) both;
  }

  .db-card:nth-child(1) { animation-delay: 0.10s; }
  .db-card:nth-child(2) { animation-delay: 0.15s; }
  .db-card:nth-child(3) { animation-delay: 0.20s; }
  .db-card:nth-child(4) { animation-delay: 0.25s; }
  .db-card:nth-child(5) { animation-delay: 0.30s; }

  .db-card:hover {
    border-color: rgba(200,168,75,0.2);
    box-shadow: 0 0 0 1px rgba(200,168,75,0.05), 0 16px 48px rgba(0,0,0,0.45);
  }

  /* rank medal accent on top-3 */
  .db-card.rank-1 { border-left: 2px solid rgba(200,168,75,0.6); }
  .db-card.rank-2 { border-left: 2px solid rgba(180,180,180,0.35); }
  .db-card.rank-3 { border-left: 2px solid rgba(180,120,60,0.35); }

  .db-corner {
    position: absolute;
    width: 8px; height: 8px;
    border-color: #c8a84b; border-style: solid; opacity: 0.4;
  }
  .db-corner.tl { top:-1px; left:-1px; border-width:1px 0 0 1px; }
  .db-corner.tr { top:-1px; right:-1px; border-width:1px 1px 0 0; }
  .db-corner.bl { bottom:-1px; left:-1px; border-width:0 0 1px 1px; }
  .db-corner.br { bottom:-1px; right:-1px; border-width:0 1px 1px 0; }

  /* Card top */
  .db-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 20px;
  }

  .db-card-left { flex: 1; min-width: 0; }

  .db-rank-name {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
  }

  .db-rank {
    font-size: 11px;
    color: rgba(200,168,75,0.5);
    letter-spacing: 0.08em;
    flex-shrink: 0;
  }

  .db-name {
    font-family: 'DM Serif Display', serif;
    font-size: 22px;
    font-weight: 400;
    color: #f0ece4;
    letter-spacing: -0.2px;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .db-status-badge {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    border: 1px solid;
    flex-shrink: 0;
    margin-top: 4px;
  }

  .db-status-badge.Shortlisted { color:#6fcf97; border-color:rgba(111,207,151,0.25); background:rgba(111,207,151,0.06); }
  .db-status-badge.Rejected    { color:#eb5757; border-color:rgba(235,87,87,0.25);   background:rgba(235,87,87,0.06); }
  .db-status-badge.Interview   { color:#c8a84b; border-color:rgba(200,168,75,0.3);   background:rgba(200,168,75,0.07); }
  .db-status-badge.Pending,
  .db-status-badge.default     { color:rgba(240,236,228,0.35); border-color:rgba(255,255,255,0.08); background:transparent; }

  .db-status-dot { width:5px; height:5px; border-radius:50%; background:currentColor; }

  /* Score bar */
  .db-score-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
  }

  .db-score-label {
    font-size: 10px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.3);
    flex-shrink: 0;
  }

  .db-score-track {
    flex: 1;
    height: 3px;
    background: rgba(255,255,255,0.06);
    overflow: hidden;
  }

  .db-score-fill {
    height: 100%;
    background: linear-gradient(90deg, #c8a84b, #e8c86b);
    transition: width 0.9s cubic-bezier(0.22,1,0.36,1);
  }

  .db-score-num {
    font-size: 13px;
    color: #c8a84b;
    flex-shrink: 0;
    min-width: 32px;
    text-align: right;
  }

  /* Divider */
  .db-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 20px 0;
  }

  /* Explanation */
  .db-explanation-label {
    font-size: 9px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(240,236,228,0.28);
    margin-bottom: 8px;
  }

  .db-explanation-text {
    font-size: 13px;
    color: rgba(240,236,228,0.55);
    line-height: 1.7;
    margin-bottom: 24px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* Actions */
  .db-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    align-items: center;
  }

  .db-action-btn {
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

  .db-action-btn:active { transform: translateY(0) !important; }
  .db-action-btn:disabled { opacity: 0.3; cursor: not-allowed; transform: none !important; }

  .db-action-btn.shortlist {
    color: #6fcf97; border-color: rgba(111,207,151,0.3);
  }
  .db-action-btn.shortlist:hover:not(:disabled) {
    background: rgba(111,207,151,0.1); transform: translateY(-1px);
  }

  .db-action-btn.reject {
    color: #eb5757; border-color: rgba(235,87,87,0.28);
  }
  .db-action-btn.reject:hover:not(:disabled) {
    background: rgba(235,87,87,0.08); transform: translateY(-1px);
  }

  .db-action-btn.pdf {
    color: rgba(240,236,228,0.45); border-color: rgba(255,255,255,0.1);
    margin-left: auto;
  }
  .db-action-btn.pdf:hover:not(:disabled) {
    color: #f0ece4; border-color: rgba(255,255,255,0.25);
    transform: translateY(-1px);
  }

  @media (max-width: 560px) {
    .db-card { padding: 24px 20px; }
    .db-title { font-size: 34px; }
    .db-name { font-size: 19px; }
    .db-action-btn.pdf { margin-left: 0; }
  }
`;

function getStatusClass(status) {
  const map = { Shortlisted: "Shortlisted", Rejected: "Rejected", Interview: "Interview", Pending: "Pending" };
  return map[status] || "default";
}

function SkeletonCard() {
  return (
    <div className="db-skel-card">
      <div className="db-skel-line s" />
      <div className="db-skel-line l" style={{ marginTop: 8 }} />
      <div className="db-skel-line m" />
    </div>
  );
}

function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  const fetchData = async () => {
    try {
      const data = await getCandidates();
      const formatted = data.map((c) => ({ ...c, score: c.analysis?.score || 0 }));
      formatted.sort((a, b) => b.score - a.score);
      setCandidates(formatted);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleStatusUpdate = async (id, status) => {
    setUpdating(id + status);
    try {
      await updateStatus(id, status);
      await fetchData();
    } catch (err) {
      console.error("Update error:", err);
    } finally {
      setUpdating(null);
    }
  };

  const downloadReport = (c) => {
    const doc = new jsPDF();
    let y = 10;
    const pageHeight = 280;
    const checkPageBreak = (space = 10) => {
      if (y + space > pageHeight) { doc.addPage(); y = 10; }
    };
    doc.setFontSize(16);
    doc.text("AI Candidate Report", 10, y); y += 10;
    doc.setFontSize(12);
    doc.text(`Name: ${c.name}`, 10, y); y += 8;
    doc.text(`Score: ${c.score}`, 10, y); y += 8;
    doc.text(`Status: ${c.status}`, 10, y); y += 10;
    doc.text("Explanation:", 10, y); y += 8;
    doc.splitTextToSize(c.analysis?.explanation || "N/A", 180).forEach((line) => {
      checkPageBreak(); doc.text(line, 10, y); y += 6;
    });
    y += 5;
    doc.text("Skills:", 10, y); y += 8;
    (c.analysis?.skills || []).forEach((skill) => {
      checkPageBreak(); doc.text(`- ${skill}`, 10, y); y += 6;
    });
    y += 5;
    doc.text("Interview Questions:", 10, y); y += 8;
    (c.analysis?.questions || []).forEach((q, i) => {
      doc.splitTextToSize(`${i + 1}. ${q}`, 180).forEach((line) => {
        checkPageBreak(); doc.text(line, 10, y); y += 6;
      });
      y += 2;
    });
    doc.save(`${c.name}_report.pdf`);
  };

  // Derive stats from candidates
  const shortlisted = candidates.filter(c => c.status === "Shortlisted").length;
  const rejected    = candidates.filter(c => c.status === "Rejected").length;
  const interview   = candidates.filter(c => c.status === "Interview").length;

  return (
    <>
      <style>{styles}</style>
      <div className="db-root">
        <div className="db-grid-bg" />
        <div className="db-wrap">

          <div className="db-header">
            <p className="db-eyebrow">Ranked by AI Score</p>
            <h1 className="db-title">Candidate Dashboard</h1>
            <div className="db-header-meta">
              {!loading && (
                <p className="db-count">
                  <span>{candidates.length}</span> candidate{candidates.length !== 1 ? "s" : ""}
                </p>
              )}
              {!loading && candidates.length > 0 && (
                <div className="db-stats">
                  {shortlisted > 0 && (
                    <span className="db-stat green">
                      <span className="db-stat-dot" />{shortlisted} shortlisted
                    </span>
                  )}
                  {interview > 0 && (
                    <span className="db-stat amber">
                      <span className="db-stat-dot" />{interview} interview
                    </span>
                  )}
                  {rejected > 0 && (
                    <span className="db-stat red">
                      <span className="db-stat-dot" />{rejected} rejected
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {loading ? (
            <div className="db-skeleton">
              <SkeletonCard /><SkeletonCard /><SkeletonCard />
            </div>
          ) : candidates.length === 0 ? (
            <div className="db-empty">
              <div className="db-empty-icon">🏆</div>
              <p className="db-empty-text">No candidates yet</p>
            </div>
          ) : (
            <div className="db-list">
              {candidates.map((c, index) => {
                const rankClass = index === 0 ? "rank-1" : index === 1 ? "rank-2" : index === 2 ? "rank-3" : "";
                return (
                  <div key={c._id} className={`db-card ${rankClass}`}>
                    <div className="db-corner tl" /><div className="db-corner tr" />
                    <div className="db-corner bl" /><div className="db-corner br" />

                    <div className="db-card-top">
                      <div className="db-card-left">
                        <div className="db-rank-name">
                          <span className="db-rank">{String(index + 1).padStart(2, "0")}</span>
                          <h3 className="db-name">{c.name}</h3>
                        </div>
                        <div className={`db-status-badge ${getStatusClass(c.status)}`}>
                          <span className="db-status-dot" />
                          {c.status || "Pending"}
                        </div>
                      </div>
                    </div>

                    {/* Score bar */}
                    <div className="db-score-row">
                      <span className="db-score-label">AI Score</span>
                      <div className="db-score-track">
                        <div className="db-score-fill" style={{ width: `${c.score}%` }} />
                      </div>
                      <span className="db-score-num">{c.score}</span>
                    </div>

                    <div className="db-divider" />

                    {/* Explanation */}
                    {c.analysis?.explanation && (
                      <>
                        <p className="db-explanation-label">AI Explanation</p>
                        <p className="db-explanation-text">{c.analysis.explanation}</p>
                      </>
                    )}

                    {/* Actions */}
                    <div className="db-actions">
                      <button
                        className="db-action-btn shortlist"
                        onClick={() => handleStatusUpdate(c._id, "Shortlisted")}
                        disabled={updating === c._id + "Shortlisted" || c.status === "Shortlisted"}
                      >
                        {updating === c._id + "Shortlisted" ? "Updating…" : "✓ Shortlist"}
                      </button>
                      <button
                        className="db-action-btn reject"
                        onClick={() => handleStatusUpdate(c._id, "Rejected")}
                        disabled={updating === c._id + "Rejected" || c.status === "Rejected"}
                      >
                        {updating === c._id + "Rejected" ? "Updating…" : "✕ Reject"}
                      </button>
                      <button
                        className="db-action-btn pdf"
                        onClick={() => downloadReport(c)}
                      >
                        ↓ PDF Report
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </>
  );
}

export default Dashboard;