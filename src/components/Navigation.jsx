import React from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { Link } from "react-router-dom";

export default function Navigation() {
  const { activeDiagram, activeStats, signOffStatus } = useWorkflow();

  const isSignedOff = activeDiagram ? signOffStatus[activeDiagram.id]?.isSignedOff : false;

  return (
    <header className="top-navigation">
      <div className="nav-brand">
        <Link to="/" className="brand-logo">
          <svg
            className="logo-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
          <span className="brand-title">Assembly Workflow Assistant</span>
        </Link>
      </div>

      <div className="nav-status-panel">
        {activeDiagram ? (
          <div className="active-diagram-info">
            <div className="diagram-meta">
              <span className="diagram-badge">ID: {activeDiagram.id.toUpperCase()}</span>
              <span className="diagram-name" title={activeDiagram.name}>
                {activeDiagram.name}
              </span>
            </div>
            
            <div className="progress-container-mini">
              <div className="progress-label-row">
                <span className="progress-percent-label">
                  Completed: {activeStats.percentComplete}% ({activeStats.completed}/{activeStats.total})
                </span>
                <span className="progress-percent-label val-verified">
                  Verified: {activeStats.percentVerified}% ({activeStats.verified}/{activeStats.total})
                </span>
              </div>
              <div className="progress-bar-track">
                <div 
                  className="progress-bar-fill fill-complete" 
                  style={{ width: `${activeStats.percentComplete}%` }}
                ></div>
                <div 
                  className="progress-bar-fill fill-verified" 
                  style={{ width: `${activeStats.percentVerified}%` }}
                ></div>
              </div>
            </div>

            {isSignedOff && (
              <span className="signed-off-tag">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                SIGNED OFF
              </span>
            )}
          </div>
        ) : (
          <div className="no-diagram-loaded-nav">
            <span className="nav-warning">No Diagram Loaded</span>
          </div>
        )}
      </div>
    </header>
  );
}
