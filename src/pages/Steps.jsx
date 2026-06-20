import React, { useState, useEffect } from "react";
import { useWorkflow } from "../context/WorkflowContext";
import DiagramCanvas from "../components/DiagramCanvas";
import { torqueSpecs } from "../data/torque";
import { safetyNotes } from "../data/notes";
import { devices } from "../data/devices";
import { Link } from "react-router-dom";

export default function Steps() {
  const {
    activeDiagram,
    completedSteps,
    verifiedSteps,
    activeCategoryFilter,
    setCategoryFilter,
    toggleStepCompleted,
    toggleStepVerified,
    documents,
    selectedCell,
    selectedGOItem,
  } = useWorkflow();

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [viewMode, setViewMode] = useState("interactive");

  const allSteps = activeDiagram ? activeDiagram.steps : [];

  // Apply Cell-based filtering for execution context
  const cellFilteredSteps = (() => {
    if (selectedCell === "CELL-A1") {
      return allSteps.filter(s => s.category === "Power" || s.category === "Ground");
    } else if (selectedCell === "CELL-A2") {
      return allSteps.filter(s => s.category === "Control" || s.category === "Logic");
    }
    return allSteps;
  })();

  // Filter steps by category
  const filteredSteps =
    activeCategoryFilter === "All"
      ? cellFilteredSteps
      : cellFilteredSteps.filter((s) => s.category === activeCategoryFilter);

  // Reset index when category filter changes or active diagram changes
  useEffect(() => {
    setActiveStepIndex(0);
  }, [activeCategoryFilter, activeDiagram?.id]);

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
            <h3>No Active Diagram Loaded</h3>
            <p>Please select a diagram instruction package first to view the assembly steps.</p>
          </div>
          <Link to="/select-diagram" className="btn btn-warning">
            Select Diagram
          </Link>
        </div>
      </div>
    );
  }

  if (allSteps.length === 0) {
    return (
      <div className="page-container">
        <div className="card">
          <h3>No Steps Found</h3>
          <p>This diagram does not contain any instruction steps.</p>
          <Link to="/select-diagram" className="btn btn-primary">Go Back</Link>
        </div>
      </div>
    );
  }

  const currentStep = filteredSteps[activeStepIndex];

  // Helper navigation handlers
  const handlePrev = () => {
    if (activeStepIndex > 0) {
      setActiveStepIndex(activeStepIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeStepIndex < filteredSteps.length - 1) {
      setActiveStepIndex(activeStepIndex + 1);
    }
  };

  // Get full names for devices
  const getDeviceName = (id) => {
    const dev = devices.find((d) => d.id === id);
    return dev ? dev.name : id;
  };

  // Look up torque specifications for current step
  const getTorqueSpecsForStep = () => {
    if (!currentStep) return [];
    return torqueSpecs.filter(
      (spec) =>
        spec.component === currentStep.from_component ||
        spec.component === currentStep.to_component
    );
  };

  // Look up safety notes applicable to current step
  const getSafetyNotesForStep = () => {
    if (!currentStep) return [];
    return safetyNotes.filter((note) => {
      // Must match diagram ID (or be global)
      const matchesDiagram = !note.diagram_id || note.diagram_id === activeDiagram.id;
      // Must apply to current step number
      const matchesStep = note.applicable_steps.includes(currentStep.step_number);
      return matchesDiagram && matchesStep;
    });
  };

  const currentTorqueSpecs = getTorqueSpecsForStep();
  const currentSafetyNotes = getSafetyNotesForStep();

  // Completion statuses
  const isCompleted = currentStep && selectedGOItem
    ? (completedSteps[selectedGOItem] || []).includes(currentStep.step_number)
    : false;
  const isVerified = currentStep && selectedGOItem
    ? (verifiedSteps[selectedGOItem] || []).includes(currentStep.step_number)
    : false;

  const categories = ["All", "Power", "Control", "Ground", "Logic"];

  return (
    <div className="page-container steps-page">
      {/* Category Filter Tabs */}
      <div className="steps-filter-bar">
        <span className="filter-title">Filter Workflow:</span>
        <div className="tabs-container">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? cellFilteredSteps.length
                : cellFilteredSteps.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`tab-btn ${
                  activeCategoryFilter === cat ? "tab-active" : ""
                }`}
                disabled={count === 0}
              >
                {cat} <span className="tab-count-badge">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredSteps.length === 0 ? (
        <div className="card empty-steps-card">
          <p>No steps match the active filter: <strong>{activeCategoryFilter}</strong></p>
          <button onClick={() => setCategoryFilter("All")} className="btn btn-secondary">
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="steps-workspace-layout">
          
          {/* LEFT: Schematic Diagram Canvas */}
          <div className="steps-diagram-section">
            <div className="card diagram-outer-card">
              <div className="card-header-slim">
                <span className="section-subtitle-tag">Visual Reference Area</span>
                <div className="view-mode-tabs">
                  <button
                    onClick={() => setViewMode("interactive")}
                    className={`view-mode-tab-btn ${viewMode === "interactive" ? "active" : ""}`}
                  >
                    Interactive Markup
                  </button>
                  <button
                    onClick={() => setViewMode("pdf")}
                    className={`view-mode-tab-btn ${viewMode === "pdf" ? "active" : ""}`}
                  >
                    Enovia PDF
                  </button>
                </div>
              </div>
              
              {viewMode === "interactive" ? (
                <DiagramCanvas
                  sourceBbox={currentStep.source_bbox}
                  destinationBbox={currentStep.destination_bbox}
                  fromComponent={currentStep.from_component}
                  fromTerminal={currentStep.from_terminal}
                  toComponent={currentStep.to_component}
                  toTerminal={currentStep.to_terminal}
                  wireLabel={currentStep.wire_label}
                />
              ) : documents.wiringDiagrams && documents.wiringDiagrams.length > 0 ? (
                <div className="pdf-iframe-container" style={{ height: "550px" }}>
                  <iframe
                    src={documents.wiringDiagrams[0].url}
                    title="Enovia Schematic PDF"
                    className="pdf-embedded-iframe"
                  ></iframe>
                </div>
              ) : (
                <div className="pdf-missing-placeholder-container">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--text-muted)", marginBottom: 12 }}>
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <h4>Schematic PDF Not Loaded</h4>
                  <p>Upload the schematic PDF downloaded from Enovia to view the raw drawing sheet.</p>
                  <Link to="/config" className="btn btn-secondary-outline btn-sm" style={{ marginTop: 12 }}>
                    Configure Workspace
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Step Instructions & Checklists */}
          <div className="steps-instruction-section">
            
            {/* Step Detail Card */}
            <div className="card step-detail-card">
              <div className="step-card-header">
                <div className="step-badge-row">
                  <span className="step-sequence-label">
                    Step {activeStepIndex + 1} of {filteredSteps.length}
                  </span>
                  <span className={`badge badge-category-${currentStep.category.toLowerCase()}`}>
                    {currentStep.category} Category
                  </span>
                </div>
                <h2 className="step-main-title">
                  [{currentStep.step_number}] {currentStep.title}
                </h2>
              </div>

              <div className="connection-info-grid">
                <div className="connection-point-box from-box">
                  <span className="box-label">SOURCE (FROM)</span>
                  <strong className="box-comp-id">{currentStep.from_component}</strong>
                  <span className="box-comp-name">{getDeviceName(currentStep.from_component)}</span>
                  <span className="box-terminal">Terminal: <span className="text-mono-bold">{currentStep.from_terminal}</span></span>
                </div>

                <div className="connection-arrow-visual">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>

                <div className="connection-point-box to-box">
                  <span className="box-label">DESTINATION (TO)</span>
                  <strong className="box-comp-id">{currentStep.to_component}</strong>
                  <span className="box-comp-name">{getDeviceName(currentStep.to_component)}</span>
                  <span className="box-terminal">Terminal: <span className="text-mono-bold">{currentStep.to_terminal}</span></span>
                </div>
              </div>

              <div className="wire-specifications-box">
                <h4 className="spec-box-title">Wire Specifications</h4>
                <div className="specs-list">
                  <div className="spec-item">
                    <span className="spec-label">Wire Label:</span>
                    <span className="spec-value text-mono">{currentStep.wire_label}</span>
                  </div>
                  <div className="spec-item">
                    <span className="spec-label">Wire Type/Size:</span>
                    <span className="spec-value">{currentStep.wire_type}</span>
                  </div>
                </div>
              </div>

              {/* Step checklist toggles */}
              <div className="step-toggles-container">
                <label className={`toggle-label-card ${isCompleted ? "toggle-active-complete" : ""}`}>
                  <input
                    type="checkbox"
                    checked={isCompleted}
                    onChange={() => toggleStepCompleted(selectedGOItem, currentStep.step_number)}
                    className="checkbox-custom"
                  />
                  <div className="toggle-label-text">
                    <strong>Step Completed</strong>
                    <span>Wire connections established and snug</span>
                  </div>
                </label>

                <label className={`toggle-label-card ${isVerified ? "toggle-active-verified" : ""}`}>
                  <input
                    type="checkbox"
                    checked={isVerified}
                    onChange={() => toggleStepVerified(selectedGOItem, currentStep.step_number)}
                    className="checkbox-custom"
                  />
                  <div className="toggle-label-text">
                    <strong>Quality Verified</strong>
                    <span>Fasteners checked, labels validated</span>
                  </div>
                </label>
              </div>

              {/* Traversal Controls */}
              <div className="step-navigation-footer">
                <button
                  onClick={handlePrev}
                  className="btn btn-secondary-outline"
                  disabled={activeStepIndex === 0}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  Previous Step
                </button>
                {activeStepIndex === filteredSteps.length - 1 ? (
                  <Link to="/sign-off" className="btn btn-accent" style={{ display: "inline-flex", alignItems: "center" }}>
                    Proceed to Sign-Off
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: 6 }}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                    </svg>
                  </Link>
                ) : (
                  <button
                    onClick={handleNext}
                    className="btn btn-primary"
                  >
                    Next Step
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Torque Specs Section */}
            {currentTorqueSpecs.length > 0 && (
              <div className="card spec-lookup-card">
                <h3 className="section-title-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 8, verticalAlign: "middle" }}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2v4M12 18v4M4 12h4M16 12h4" />
                  </svg>
                  Mechanical Torque Specification
                </h3>
                <div className="torque-spec-rows">
                  {currentTorqueSpecs.map((spec, i) => (
                    <div key={i} className="torque-spec-row">
                      <div className="torque-spec-details">
                        <strong>{spec.connection_type}</strong> ({spec.component})
                        <span className="wire-size-ref">Wire reference: {spec.wire_size}</span>
                      </div>
                      <div className="torque-spec-value">{spec.torque_value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Safety Alerts / Warning Section */}
            {(currentStep.safety_note || currentSafetyNotes.length > 0) && (
              <div className="card safety-alerts-card">
                <h3 className="section-title-sm text-warning">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 8, verticalAlign: "middle" }}>
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  Critical Safety Advisories
                </h3>
                
                <div className="safety-alerts-list">
                  {/* Step-specific hardcoded note */}
                  {currentStep.safety_note && (
                    <div className="safety-alert-item alert-caution">
                      <div className="alert-badge">STEP NOTE</div>
                      <div className="alert-body">
                        <strong>Instruction Alert:</strong> {currentStep.safety_note}
                      </div>
                    </div>
                  )}

                  {/* Relational safety notes */}
                  {currentSafetyNotes.map((note, i) => (
                    <div key={i} className={`safety-alert-item alert-${note.type.toLowerCase()}`}>
                      <div className="alert-badge">{note.type}</div>
                      <div className="alert-body">
                        <strong>{note.title}:</strong> {note.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      )}
    </div>
  );
}
