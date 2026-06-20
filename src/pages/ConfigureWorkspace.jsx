import React, { useEffect } from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { useNavigate } from "react-router-dom";
import UploadCard from "../components/UploadCard";

export default function ConfigureWorkspace() {
  const {
    selectedCell,
    selectedMO,
    selectedGOItem,
    isWorkspaceLoaded,
    documents,
    isWorkspaceReady,
    setSelectedCell,
    setSelectedMO,
    setSelectedGOItem,
    setIsWorkspaceLoaded,
    uploadDocument,
    removeDocument,
    resetWorkspace
  } = useWorkflow();

  const navigate = useNavigate();

  // Redirect to wiring page if workspace is already loaded
  useEffect(() => {
    if (isWorkspaceLoaded) {
      navigate("/wiring");
    }
  }, [isWorkspaceLoaded, navigate]);

  // Production dropdown options
  const cellOptions = ["CELL-A1", "CELL-A2", "CELL-B1", "CELL-C1"];
  const moOptions = ["MO-1001", "MO-1002"];
  
  // Dynamic GO Items based on selected MO
  const getGOItemOptions = () => {
    if (selectedMO === "MO-1001") {
      return ["GO-Item-101", "GO-Item-102"];
    } else if (selectedMO === "MO-1002") {
      return ["GO-Item-201", "GO-Item-202"];
    }
    return [];
  };

  const goItemOptions = getGOItemOptions();

  // Reset GO Item if selected MO changes and the current GO Item is no longer valid
  useEffect(() => {
    if (selectedMO && !getGOItemOptions().includes(selectedGOItem)) {
      setSelectedGOItem("");
    }
  }, [selectedMO]);

  // Handle Load Workspace trigger
  const handleLoadWorkspace = () => {
    if (isWorkspaceReady) {
      setIsWorkspaceLoaded(true);
      navigate("/wiring");
    }
  };

  // Simulate complete workspace setup (cells and required PDF objects) for testing
  const handleSimulateWorkspace = () => {
    setSelectedCell("CELL-A1");
    setSelectedMO("MO-1001");
    setSelectedGOItem("GO-Item-101");

    const createDummyFile = (name, sizeStr) => {
      const dummyBlob = new Blob(["%PDF-1.4 ... simulated pdf ..."], { type: "application/pdf" });
      return new File([dummyBlob], name, { type: "application/pdf" });
    };

    uploadDocument("wiringDiagrams", [createDummyFile("ENOVIA-SCHEMATIC-REV04.pdf")]);
    uploadDocument("assemblyDrawings", [createDummyFile("ENOVIA-ASSEMBLY-DWG-L1.pdf")]);
    uploadDocument("bomFiles", [createDummyFile("ENOVIA-BOM-PARTS-L4.pdf")]);
    uploadDocument("notesFiles", [createDummyFile("ENOVIA-SAFETY-MANUAL.pdf")]);
    uploadDocument("changeNotices", [createDummyFile("ENOVIA-MCN-EC-1092.pdf")]);
  };

  const documentCategories = [
    { key: "wiringDiagrams", title: "Wiring Diagrams", required: true },
    { key: "assemblyDrawings", title: "Assembly Drawings", required: true },
    { key: "bomFiles", title: "Materials List (BOM)", required: true },
    { key: "controlDiagrams", title: "Control Diagrams", required: false },
    { key: "torqueFiles", title: "Torque Specifications", required: false },
    { key: "notesFiles", title: "Assembly Notes", required: false },
    { key: "changeNotices", title: "Change Notices", required: false },
    { key: "additionalDocs", title: "Additional Documents", required: false }
  ];

  // Validation checklists
  const validationItems = [
    { label: "Cell selected", checked: selectedCell !== "" },
    { label: "MO selected", checked: selectedMO !== "" },
    { label: "GO Item selected", checked: selectedGOItem !== "" }
  ];

  const docValidationItems = [
    { label: "Wiring Diagrams uploaded", checked: documents.wiringDiagrams.length > 0, required: true },
    { label: "BOM uploaded", checked: documents.bomFiles.length > 0, required: true },
    { label: "Assembly Drawings uploaded", checked: documents.assemblyDrawings.length > 0, required: true },
    { label: "Optional Sheets (Control, Torque, MCN)", checked: 
        documents.controlDiagrams.length > 0 || 
        documents.torqueFiles.length > 0 || 
        documents.notesFiles.length > 0 || 
        documents.changeNotices.length > 0, 
      required: false 
    }
  ];

  const contextSummary = selectedMO && selectedGOItem && selectedCell
    ? `${selectedMO} | ${selectedGOItem} | ${selectedCell}`
    : "Select Context...";

  return (
    <div className="page-container configure-workspace-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Configure Workspace</h1>
          <p className="page-subtitle">Configure drawing context and load work instruction files prior to assembly.</p>
        </div>
        <div className="header-actions">
          <button 
            onClick={handleSimulateWorkspace} 
            className="btn btn-secondary-outline"
          >
            ⚡ Auto-Configure (Simulation)
          </button>
        </div>
      </div>

      <div className="workspace-config-layout">
        
        {/* LEFT COLUMN: Setup context and upload panels */}
        <div className="config-inputs-column">
          
          {/* Card 1: Production Context */}
          <div className="card config-section-card">
            <h3 className="section-title-sm" style={{ marginBottom: "15px" }}>Production Context</h3>
            
            <div className="form-grid-layout">
              <div className="form-group">
                <label htmlFor="cell-select">Cell Selection (Workstation) <span className="req-star">*</span></label>
                <select
                  id="cell-select"
                  value={selectedCell}
                  onChange={(e) => setSelectedCell(e.target.value)}
                  className="form-control dropdown-large"
                >
                  <option value="">-- Select Workstation Cell --</option>
                  {cellOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <span className="field-hint-text">Select the current workstation cell</span>
              </div>

              <div className="form-group">
                <label htmlFor="mo-select">Manufacturing Order (MO) <span className="req-star">*</span></label>
                <select
                  id="mo-select"
                  value={selectedMO}
                  onChange={(e) => setSelectedMO(e.target.value)}
                  className="form-control dropdown-large"
                >
                  <option value="">-- Select Manufacturing Order --</option>
                  {moOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="go-select">GO Item Selection <span className="req-star">*</span></label>
                <select
                  id="go-select"
                  value={selectedGOItem}
                  onChange={(e) => setSelectedGOItem(e.target.value)}
                  disabled={!selectedMO}
                  className="form-control dropdown-large"
                >
                  <option value="">-- Select GO Item (Configuration) --</option>
                  {goItemOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <span className="field-hint-text">Select specific unit configuration to assemble</span>
              </div>
            </div>

            {/* Context Summary readout */}
            <div className="context-summary-readout-card">
              <span className="readout-label">Active Context:</span>
              <strong className={`readout-value ${selectedCell && selectedMO && selectedGOItem ? "valid" : ""}`}>
                {contextSummary}
              </strong>
            </div>
          </div>

          {/* Card 2: Document Upload panels */}
          <div className="documents-upload-grid-wrapper">
            <h3 className="section-title-sm" style={{ marginBottom: "15px", color: "var(--primary-color)" }}>
              GO Item-Level Document Packets
            </h3>
            
            <div className="upload-cards-flex-grid">
              {documentCategories.map((cat) => (
                <UploadCard
                  key={cat.key}
                  categoryKey={cat.key}
                  title={cat.title}
                  required={cat.required}
                  files={documents[cat.key]}
                  onUpload={uploadDocument}
                  onRemove={removeDocument}
                />
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Validation review & launch buttons */}
        <div className="config-sidebar-column">
          
          {/* Card 3: Validation Summary */}
          <div className="card validation-summary-card">
            <h3 className="section-title-sm" style={{ marginBottom: "18px" }}>Validation Summary</h3>
            
            <div className="validation-sections-list">
              
              {/* Context checklist */}
              <div className="val-section">
                <h5 className="val-section-title">Production Context</h5>
                <div className="val-checklist">
                  {validationItems.map((item, i) => (
                    <div key={i} className="val-checklist-item">
                      <span className={`val-icon ${item.checked ? "checked" : "unchecked"}`}>
                        {item.checked ? "✓" : "○"}
                      </span>
                      <span className={`val-lbl ${item.checked ? "checked" : ""}`}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Document checklist */}
              <div className="val-section" style={{ marginTop: "20px" }}>
                <h5 className="val-section-title">GO Item Ingested Documents</h5>
                <div className="val-checklist">
                  {docValidationItems.map((item, i) => (
                    <div key={i} className="val-checklist-item">
                      <span 
                        className={`val-icon ${
                          item.checked 
                            ? "checked" 
                            : item.required 
                              ? "unchecked" 
                              : "warn"
                        }`}
                      >
                        {item.checked ? "✓" : item.required ? "○" : "⚠"}
                      </span>
                      <span 
                        className={`val-lbl ${
                          item.checked 
                            ? "checked" 
                            : item.required 
                              ? "" 
                              : "optional-warn"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Overall Status readouts */}
            <div className={`overall-status-banner ${isWorkspaceReady ? "status-ready" : "status-not-ready"}`}>
              <span className="status-label">Workspace Status:</span>
              <strong className="status-val">{isWorkspaceReady ? "READY" : "NOT READY"}</strong>
            </div>

            {/* Ingestion warning text */}
            {!isWorkspaceReady && (
              <p className="val-notice-text">
                ⚠️ Select workstation cell, manufacturing order, GO Item, and upload all required documents (Wiring Diagrams, BOM, and Assembly Drawings) to enable workspace execution.
              </p>
            )}

            {/* Execution Buttons */}
            <div className="workspace-action-controls" style={{ marginTop: "24px" }}>
              <button
                onClick={handleLoadWorkspace}
                disabled={!isWorkspaceReady}
                className="btn btn-accent btn-full-width btn-touch-large"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Load Shop Floor Workspace
              </button>

              <button
                onClick={resetWorkspace}
                className="btn btn-secondary-outline btn-full-width btn-touch-large"
                style={{ marginTop: "10px" }}
              >
                Clear Configuration
              </button>
            </div>

          </div>

          {/* Test Sandbox PDF Downloads Box */}
          <div className="card advisory-card info-advisory" style={{ padding: "18px", marginTop: "0" }}>
            <div className="advisory-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <div className="advisory-content">
              <h4 style={{ fontSize: "0.85rem", fontWeight: "700" }}>Testing Sandbox: PDF Samples</h4>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.3, marginBottom: "10px" }}>
                Download these pre-generated Enovia sample PDFs to your local system to test uploading them:
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <a href="./samples/schematic_sample.pdf" download className="btn btn-secondary-outline btn-sm" style={{ fontSize: "0.72rem", justifyContent: "flex-start", padding: "6px 10px" }}>
                  📁 Wiring Diagram PDF (Req)
                </a>
                <a href="./samples/assembly_drawing_sample.pdf" download className="btn btn-secondary-outline btn-sm" style={{ fontSize: "0.72rem", justifyContent: "flex-start", padding: "6px 10px" }}>
                  📁 Assembly Drawing PDF (Req)
                </a>
                <a href="./samples/bom_sample.pdf" download className="btn btn-secondary-outline btn-sm" style={{ fontSize: "0.72rem", justifyContent: "flex-start", padding: "6px 10px" }}>
                  📁 BOM Parts List PDF (Req)
                </a>
                <a href="./samples/notes_sample.pdf" download className="btn btn-secondary-outline btn-sm" style={{ fontSize: "0.72rem", justifyContent: "flex-start", padding: "6px 10px" }}>
                  📁 Assembly Notes PDF (Opt)
                </a>
                <a href="./samples/mcn_sample.pdf" download className="btn btn-secondary-outline btn-sm" style={{ fontSize: "0.72rem", justifyContent: "flex-start", padding: "6px 10px" }}>
                  📁 Change Notice PDF (Opt)
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
