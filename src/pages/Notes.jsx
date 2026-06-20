import React, { useState } from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { Link } from "react-router-dom";

export default function Notes() {
  const { activeDiagram, activeNotes, documents } = useWorkflow();
  const [viewMode, setViewMode] = useState("cards"); // "cards" | "pdf"
  const [filterType, setFilterType] = useState("All");
  const [onlyActiveDiagram, setOnlyActiveDiagram] = useState(true);

  const noteTypes = ["All", "DANGER", "WARNING", "CAUTION", "NOTE", "TIP"];

  const filteredNotes = activeNotes.filter((note) => {
    // Filter by note type (DANGER, WARNING, etc.)
    const matchesType = filterType === "All" || note.type === filterType;
    return matchesType;
  });

  const getAlertClass = (type) => {
    switch (type) {
      case "DANGER":
        return "note-card alert-danger";
      case "WARNING":
        return "note-card alert-warning";
      case "CAUTION":
        return "note-card alert-caution";
      case "NOTE":
        return "note-card alert-note";
      case "TIP":
        return "note-card alert-tip";
      default:
        return "note-card";
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "DANGER":
      case "WARNING":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        );
      case "CAUTION":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        );
      case "NOTE":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        );
      case "TIP":
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z" />
            <line x1="9" y1="22" x2="15" y2="22" />
          </svg>
        );
      default:
        return null;
    }
  };

  const notesFilesList = documents.notesFiles || [];

  return (
    <div className="page-container notes-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Safety & Operations Board</h1>
          <p className="page-subtitle">Safety advisories, operational constraints, and workflow guidelines.</p>
        </div>

        {/* View Mode Tabs */}
        <div className="view-mode-tabs">
          <button
            onClick={() => setViewMode("cards")}
            className={`view-mode-tab-btn ${viewMode === "cards" ? "active" : ""}`}
          >
            Safety Cards Board
          </button>
          <button
            onClick={() => setViewMode("pdf")}
            className={`view-mode-tab-btn ${viewMode === "pdf" ? "active" : ""}`}
          >
            Enovia Notes PDF
          </button>
        </div>
      </div>

      {viewMode === "cards" ? (
        <>
          {/* Control panel row */}
          <div className="table-controls-row flex-column-sm">
            <div className="tabs-container">
              {noteTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`tab-btn tab-btn-sm ${filterType === type ? "tab-active" : ""} ${
                    type !== "All" ? `tab-type-${type.toLowerCase()}` : ""
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Notes */}
          <div className="notes-masonry-grid">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note, index) => (
                <div key={index} className={getAlertClass(note.type)}>
                  <div className="note-card-header">
                    <div className="note-header-left">
                      <span className="note-icon-badge">{getAlertIcon(note.type)}</span>
                      <span className="note-type-text">{note.type}</span>
                    </div>
                    {note.diagram_id && (
                      <span className="note-diagram-tag">
                        Ref: {note.diagram_id.toUpperCase()}
                      </span>
                    )}
                  </div>
                  
                  <div className="note-card-body">
                    <h3 className="note-title">{note.title}</h3>
                    <p className="note-text">{note.text}</p>
                  </div>

                  {note.applicable_steps && (
                    <div className="note-card-footer">
                      <span className="footer-label">Applicable Steps:</span>
                      <div className="footer-steps-list">
                        {note.applicable_steps.map((s) => (
                          <span key={s} className="footer-step-number">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="card text-center p-30 w-full" style={{ gridColumn: "1 / -1" }}>
                <p>No safety bulletins found matching the active filter selections.</p>
                <button 
                  onClick={() => {
                    setFilterType("All");
                  }} 
                  className="btn btn-secondary"
                  style={{ marginTop: 12 }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </>
      ) : (
        /* PDF VIEW MODE */
        <div className="card pdf-viewer-outer-card" style={{ padding: 0 }}>
          {notesFilesList.length > 0 ? (
            <div className="pdf-viewer-container">
              <div className="pdf-viewer-header" style={{ padding: "16px 24px" }}>
                <div className="pdf-info">
                  <span className="pdf-badge">ENOVIA PDF EMBED</span>
                  <span className="pdf-filename">{notesFilesList[0].name} ({notesFilesList[0].size})</span>
                </div>
                <span className="pdf-files-count-badge" style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>
                  ({notesFilesList.length} files uploaded)
                </span>
              </div>
              <div className="pdf-iframe-container" style={{ height: "650px" }}>
                <iframe
                  src={notesFilesList[0].url}
                  title="Enovia Notes PDF"
                  className="pdf-embedded-iframe"
                ></iframe>
              </div>
            </div>
          ) : (
            <div className="pdf-missing-placeholder-container" style={{ padding: "80px 24px" }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--text-muted)", marginBottom: 12 }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <h4>Enovia General & Safety Notes PDF Not Loaded</h4>
              <p>You can upload the safety notes and manual PDF downloaded from Enovia on the configuration page.</p>
              <Link to="/configure" className="btn btn-secondary-outline btn-sm" style={{ marginTop: 12 }}>
                Configure Workspace
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
