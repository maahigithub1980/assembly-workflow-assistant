import React from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { Link } from "react-router-dom";
import { devices } from "../data/devices";
import { safetyNotes } from "../data/notes";

export default function Overview() {
  const {
    activeDiagram,
    activeStats,
    signOffStatus,
    selectedCell,
    selectedMO,
    selectedGOItem,
    resetProgressForGOItem
  } = useWorkflow();

  const totalDevices = devices.length;
  
  // Filter safety notes specific to active diagram (or global notes)
  const activeNotesCount = activeDiagram
    ? safetyNotes.filter(n => !n.diagram_id || n.diagram_id === activeDiagram.id).length
    : 0;

  const isSignedOff = selectedGOItem ? signOffStatus[selectedGOItem]?.isSignedOff : false;
  const signOffDetails = selectedGOItem ? signOffStatus[selectedGOItem] : null;

  return (
    <div className="page-container overview-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Workspace Dashboard</h1>
          <p className="page-subtitle">Real-time status overview of the assembly process.</p>
        </div>
        <div className="header-actions">
          <Link to="/configure" className="btn btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
            </svg>
            Reconfigure Workspace
          </Link>
        </div>
      </div>

      {activeDiagram ? (
        <>
          {/* Document Status Banner */}
          <div className="status-banner banner-success">
            <div className="banner-icon-container">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div className="banner-content">
              <h3>Work Instruction Context Active</h3>
              <p>
                Cell: <strong>{selectedCell}</strong> | Order: <strong>{selectedMO}</strong> | Unit: <strong>{selectedGOItem}</strong>
              </p>
            </div>
            <div className="banner-status-tag">ACTIVE</div>
          </div>

          {/* KPI Dashboard Grid */}
          <div className="dashboard-grid">
            <div className="kpi-card card-steps">
              <div className="kpi-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 11 12 14 22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
              </div>
              <div className="kpi-data">
                <span className="kpi-title">Assembly Steps</span>
                <span className="kpi-value">{activeStats.total}</span>
                <span className="kpi-subtext">Assigned to {selectedCell}</span>
              </div>
            </div>

            <div className="kpi-card card-progress">
              <div className="kpi-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <div className="kpi-data">
                <span className="kpi-title">Completed Steps</span>
                <span className="kpi-value">{activeStats.completed}</span>
                <span className="kpi-subtext">{activeStats.percentComplete}% completion rate</span>
              </div>
            </div>

            <div className="kpi-card card-components">
              <div className="kpi-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="10" rx="2" ry="2" />
                  <path d="M17 2v5M7 2v5M17 17v5M7 17v5" />
                </svg>
              </div>
              <div className="kpi-data">
                <span className="kpi-title">BOM Components</span>
                <span className="kpi-value">{totalDevices}</span>
                <span className="kpi-subtext">Registered components & devices</span>
              </div>
            </div>

            <div className="kpi-card card-safety">
              <div className="kpi-icon icon-danger">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <div className="kpi-data">
                <span className="kpi-title">Safety Alerts</span>
                <span className="kpi-value">{activeNotesCount}</span>
                <span className="kpi-subtext">Active advisories & hazards</span>
              </div>
            </div>
          </div>

          {/* Diagram Info Section & Detailed Progress */}
          <div className="dashboard-sections">
            <div className="card section-card">
              <h2 className="section-title">Production Context Details</h2>
              <div className="detail-rows">
                <div className="detail-row">
                  <span className="detail-label">Active Workstation:</span>
                  <span className="detail-value">{selectedCell}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Manufacturing Order:</span>
                  <span className="detail-value text-mono">{selectedMO}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">GO Item (Primary Unit):</span>
                  <span className="detail-value text-mono">{selectedGOItem}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Instruction Set Title:</span>
                  <span className="detail-value">{activeDiagram.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Scope Description:</span>
                  <span className="detail-value">{activeDiagram.description}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Sign-Off Status:</span>
                  <span className="detail-value">
                    {isSignedOff ? (
                      <span className="badge badge-success">Signed Off</span>
                    ) : activeStats.percentComplete === 100 ? (
                      <span className="badge badge-warning">Awaiting Sign-Off</span>
                    ) : (
                      <span className="badge badge-info">In Progress</span>
                    )}
                  </span>
                </div>
              </div>

              {isSignedOff && signOffDetails && (
                <div className="sign-off-panel-success">
                  <h4>Assembly Complete & Verified</h4>
                  <p>Signed off by: <strong>{signOffDetails.technician}</strong></p>
                  <p>Date/Time: <em>{signOffDetails.timestamp}</em></p>
                </div>
              )}
            </div>

            <div className="card section-card progress-breakdown-card">
              <h2 className="section-title">Workflow Execution Metrics</h2>
              
              <div className="metric-progress-item">
                <div className="metric-header">
                  <span>Routing & Connections</span>
                  <span>{activeStats.percentComplete}% Done</span>
                </div>
                <div className="metric-track">
                  <div className="metric-fill fill-primary" style={{ width: `${activeStats.percentComplete}%` }}></div>
                </div>
              </div>

              <div className="metric-progress-item">
                <div className="metric-header">
                  <span>Quality Assurance Check</span>
                  <span>{activeStats.percentVerified}% Verified</span>
                </div>
                <div className="metric-track">
                  <div className="metric-fill fill-accent" style={{ width: `${activeStats.percentVerified}%` }}></div>
                </div>
              </div>

              <div className="quick-actions-box">
                <h4>Job Controls</h4>
                <div className="btn-group">
                  <Link to="/wiring" className="btn btn-secondary">
                    Resume Workflow
                  </Link>
                  <button 
                    onClick={() => {
                      if (window.confirm("Are you sure you want to reset all progress for this unit configuration? This cannot be undone.")) {
                        resetProgressForGOItem(selectedGOItem);
                      }
                    }} 
                    className="btn btn-danger-outline"
                  >
                    Reset Progress
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="status-banner banner-warning">
          <div className="banner-icon-container">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            </svg>
          </div>
          <div className="banner-content">
            <h3>No Active Work Instruction Loaded</h3>
            <p>You must configure your workstation cell, manufacturing order, and GO Item to begin.</p>
          </div>
          <Link to="/configure" className="btn btn-warning">
            Configure Workspace
          </Link>
        </div>
      )}
    </div>
  );
}
