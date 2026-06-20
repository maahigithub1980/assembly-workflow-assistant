import React, { useState } from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { Link } from "react-router-dom";

export default function SignOff() {
  const {
    activeDiagram,
    completedSteps,
    verifiedSteps,
    activeStats,
    signOffStatus,
    selectedCell,
    selectedGOItem,
    toggleStepCompleted,
    toggleStepVerified,
    signOffGOItem,
    resetProgressForGOItem
  } = useWorkflow();

  const [techName, setTechName] = useState("");
  const [formError, setFormError] = useState("");

  if (!activeDiagram) {
    return (
      <div className="page-container">
        <div className="status-banner banner-warning">
          <div className="banner-icon-container">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            </svg>
          </div>
          <div className="banner-content">
            <h3>No Active Work Instruction Loaded</h3>
            <p>You must load a workspace configuration to access the Sign-Off Board.</p>
          </div>
          <Link to="/configure" className="btn btn-warning">
            Configure Workspace
          </Link>
        </div>
      </div>
    );
  }

  const allSteps = activeDiagram.steps;

  // Apply Cell-based filtering for execution context
  const cellFilteredSteps = (() => {
    if (selectedCell === "CELL-A1") {
      return allSteps.filter(s => s.category === "Power" || s.category === "Ground");
    } else if (selectedCell === "CELL-A2") {
      return allSteps.filter(s => s.category === "Control" || s.category === "Logic");
    }
    return allSteps;
  })();

  const isSignedOff = signOffStatus[selectedGOItem]?.isSignedOff || false;
  const signatureDetails = signOffStatus[selectedGOItem] || null;

  const handleSignOffSubmit = (e) => {
    e.preventDefault();
    if (!techName.trim()) {
      setFormError("Technician name is required for sign-off certification.");
      return;
    }
    setFormError("");
    signOffGOItem(selectedGOItem, techName);
  };

  const allCompleted = activeStats.completed === activeStats.total;
  const allVerified = activeStats.verified === activeStats.total;
  const canSignOff = allCompleted && allVerified;

  return (
    <div className="page-container signoff-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Digital Sign-Off Board</h1>
          <p className="page-subtitle">Submit final quality verification records and close the open wiring assembly task.</p>
        </div>
      </div>

      <div className="sign-off-status-grid">
        {/* Quality Metrics */}
        <div className="card metric-progress-card">
          <h3 className="section-title-sm">Assembly Checklist Summary ({selectedCell})</h3>
          <div className="progress-radial-group">
            <div className="radial-metric-item">
              <span className="radial-lbl">Physical Assembly</span>
              <div className="radial-progress-bar">
                <span className="radial-val">{activeStats.percentComplete}%</span>
              </div>
              <span className="radial-sub">{activeStats.completed} of {activeStats.total} steps</span>
            </div>

            <div className="radial-metric-item">
              <span className="radial-lbl">QA Verification</span>
              <div className="radial-progress-bar bar-verified">
                <span className="radial-val">{activeStats.percentVerified}%</span>
              </div>
              <span className="radial-sub">{activeStats.verified} of {activeStats.total} steps</span>
            </div>
          </div>
        </div>

        {/* Action Panel for Sign-Off */}
        <div className="card sign-off-action-card">
          {isSignedOff && signatureDetails ? (
            <div className="sign-off-certified-badge">
              <div className="badge-stamp-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="badge-stamp-details">
                <h3>Certified Completed</h3>
                <p>Assembly is signed off and tagged out by authorization.</p>
                <div className="signature-info-rows">
                  <div className="signature-info-row">
                    <strong>Signing Technician:</strong>
                    <span>{signatureDetails.technician}</span>
                  </div>
                  <div className="signature-info-row">
                    <strong>Certification Timestamp:</strong>
                    <span>{signatureDetails.timestamp}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm("This will clear all completion statuses, quality verifications, and sign-offs for this unit configuration. Do you want to continue?")) {
                      resetProgressForGOItem(selectedGOItem);
                    }
                  }}
                  className="btn btn-danger-outline btn-sm"
                  style={{ marginTop: 15 }}
                >
                  Recall & Clear Sign-off
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="section-title-sm">Technician Sign-Off</h3>
              {!canSignOff && (
                <div className="card advisory-card warning-advisory mb-15">
                  <div className="advisory-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    </svg>
                  </div>
                  <div className="advisory-content">
                    <h4>Incomplete Assembly Checklists</h4>
                    <p>
                      All steps must be marked as <strong>Completed</strong> and <strong>Verified</strong> before signing off the job. 
                      Please review the checklist below to complete pending steps.
                    </p>
                  </div>
                </div>
              )}
              
              <form onSubmit={handleSignOffSubmit} className="sign-off-form">
                <div className="form-group">
                  <label htmlFor="tech-name-input">Technician Name (Digital Signature):</label>
                  <input
                    type="text"
                    id="tech-name-input"
                    placeholder="Enter full name for validation..."
                    value={techName}
                    onChange={(e) => setTechName(e.target.value)}
                    disabled={!canSignOff}
                    className="form-control"
                  />
                  {formError && <p className="form-error-text">{formError}</p>}
                </div>

                <button
                  type="submit"
                  className="btn btn-accent btn-full-width"
                  disabled={!canSignOff}
                >
                  Mark Assembly Complete & Sign Off
                </button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="card table-card checklist-summary-table-card">
        <h3 className="section-title-sm card-header-padding">Detailed Steps Verification Sheet ({selectedCell})</h3>
        <div className="responsive-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "10%" }}>Step #</th>
                <th style={{ width: "15%" }}>Category</th>
                <th style={{ width: "35%" }}>Instruction Title</th>
                <th style={{ width: "20%" }}>Physical Connection Status</th>
                <th style={{ width: "20%" }}>Quality Control Verification</th>
              </tr>
            </thead>
            <tbody>
              {cellFilteredSteps.map((step) => {
                const stepCompleted = (completedSteps[selectedGOItem] || []).includes(step.step_number);
                const stepVerified = (verifiedSteps[selectedGOItem] || []).includes(step.step_number);

                return (
                  <tr 
                    key={step.step_number} 
                    className={`${stepCompleted && stepVerified ? "row-success-bg" : ""}`}
                  >
                    <td>
                      <span className="text-mono-bold">#{step.step_number}</span>
                    </td>
                    <td>
                      <span className={`badge badge-category-${step.category.toLowerCase()}`}>
                        {step.category}
                      </span>
                    </td>
                    <td>
                      <strong className="step-tbl-title">{step.title}</strong>
                      <span className="step-tbl-ref text-mono">
                        {step.from_component} [{step.from_terminal}] &rarr; {step.to_component} [{step.to_terminal}]
                      </span>
                    </td>
                    <td>
                      <label className="checkbox-row-table">
                        <input
                          type="checkbox"
                          checked={stepCompleted}
                          onChange={() => toggleStepCompleted(selectedGOItem, step.step_number)}
                          disabled={isSignedOff}
                        />
                        <span className={stepCompleted ? "text-success-bold" : "text-gray"}>
                          {stepCompleted ? "Installed" : "Pending"}
                        </span>
                      </label>
                    </td>
                    <td>
                      <label className="checkbox-row-table">
                        <input
                          type="checkbox"
                          checked={stepVerified}
                          onChange={() => toggleStepVerified(selectedGOItem, step.step_number)}
                          disabled={isSignedOff}
                        />
                        <span className={stepVerified ? "text-verified-bold" : "text-gray"}>
                          {stepVerified ? "Verified" : "Unchecked"}
                        </span>
                      </label>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
