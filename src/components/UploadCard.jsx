import React, { useState } from "react";

export default function UploadCard({
  categoryKey,
  title,
  required,
  files = [],
  onUpload,
  onRemove
}) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    
    // Filter only PDF files
    const pdfFiles = droppedFiles.filter(file => file.type === "application/pdf");
    if (pdfFiles.length > 0) {
      onUpload(categoryKey, pdfFiles);
    } else {
      alert("Only PDF files are allowed for workspace configuration.");
    }
  };

  const handleFileBrowse = (e) => {
    const selectedFiles = Array.from(e.target.files);
    const pdfFiles = selectedFiles.filter(file => file.type === "application/pdf");
    if (pdfFiles.length > 0) {
      onUpload(categoryKey, pdfFiles);
    } else {
      alert("Only PDF files are allowed for workspace configuration.");
    }
  };

  // Determine status flag properties
  const hasFiles = files.length > 0;
  
  let statusText = "Missing";
  let statusClass = "status-missing";
  let statusIcon = "⬜";

  if (hasFiles) {
    statusText = `Uploaded (${files.length} file${files.length > 1 ? "s" : ""})`;
    statusClass = "status-uploaded";
    statusIcon = "✅";
  } else if (!required) {
    statusText = "Optional";
    statusClass = "status-optional";
    statusIcon = "⚠️";
  }

  return (
    <div 
      className={`card upload-card-field ${hasFiles ? "has-files" : ""} ${isDragging ? "drag-active" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Card Header details */}
      <div className="upload-card-header">
        <div className="upload-title-group">
          <span className="doc-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          </span>
          <h4 className="upload-title">{title}</h4>
        </div>
        
        <div className="upload-tags-row">
          <span className={`status-pill ${statusClass}`}>
            <span style={{ marginRight: 4 }}>{statusIcon}</span> {statusText}
          </span>
          {required ? (
            <span className="required-indicator-tag">Required</span>
          ) : (
            <span className="optional-indicator-tag">Optional</span>
          )}
        </div>
      </div>

      {/* Drag & Drop Area */}
      <div className="drag-drop-zone">
        <input
          type="file"
          id={`file-input-${categoryKey}`}
          multiple
          accept=".pdf"
          onChange={handleFileBrowse}
          className="file-hidden-input"
        />
        <label htmlFor={`file-input-${categoryKey}`} className="drag-drop-label">
          <svg className="zone-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 16 12 12 8 16" />
            <line x1="12" y1="12" x2="12" y2="21" />
            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
            <polyline points="16 16 12 12 8 16" />
          </svg>
          <span>Drag & drop files here or <strong className="browse-text">browse</strong></span>
          <span className="file-format-ref">Allowed format: PDF</span>
        </label>
      </div>

      {/* Uploaded File Previews */}
      {hasFiles && (
        <div className="uploaded-files-list">
          {files.map((file, index) => (
            <div key={index} className="uploaded-file-item">
              <div className="file-item-left">
                <span className="pdf-mini-icon">PDF</span>
                <span className="file-item-name" title={file.name}>
                  {file.name}
                </span>
                <span className="file-item-size">({file.size})</span>
              </div>
              <button
                onClick={() => onRemove(categoryKey, index)}
                className="btn-remove-item"
                title="Remove File"
                type="button"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
