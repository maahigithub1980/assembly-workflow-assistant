import React, { useState } from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { Link } from "react-router-dom";

export default function Materials() {
  const { documents, activeBOM } = useWorkflow();
  const [viewMode, setViewMode] = useState("table"); // "table" | "pdf"
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", ...Array.from(new Set(activeBOM.map((item) => item.category)))];

  const filteredBOM = activeBOM.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.part_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const bomFilesList = (documents && documents.bomFiles) || [];
  const bomDoc = bomFilesList.length > 0 ? bomFilesList[0] : null;

  return (
    <div className="page-container materials-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Bill of Materials (BOM)</h1>
          <p className="page-subtitle">Required parts list, references, and quantities for the assembly work.</p>
        </div>
        
        {/* Toggle between parsed table and PDF */}
        <div className="view-mode-tabs">
          <button
            onClick={() => setViewMode("table")}
            className={`view-mode-tab-btn ${viewMode === "table" ? "active" : ""}`}
          >
            BOM Inventory Table
          </button>
          <button
            onClick={() => setViewMode("pdf")}
            className={`view-mode-tab-btn ${viewMode === "pdf" ? "active" : ""}`}
          >
            Enovia BOM PDF
          </button>
        </div>
      </div>

      {viewMode === "table" ? (
        <>
          {/* BOM Filters and Search */}
          <div className="table-controls-row">
            <div className="tabs-container font-small">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`tab-btn tab-btn-sm ${activeCategory === cat ? "tab-active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="search-input-wrapper">
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search parts and items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="card table-card">
            <div className="responsive-table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: "10%" }}>Item #</th>
                    <th style={{ width: "20%" }}>Part Number</th>
                    <th style={{ width: "40%" }}>Description</th>
                    <th style={{ width: "15%" }}>Quantity</th>
                    <th style={{ width: "15%" }}>Category</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBOM.length > 0 ? (
                    filteredBOM.map((item) => (
                      <tr key={item.item_number}>
                        <td>
                          <span className="text-mono">{item.item_number}</span>
                        </td>
                        <td>
                          <span className="text-mono-bold text-highlight">{item.part_number}</span>
                        </td>
                        <td>
                          <strong className="item-description-title">{item.description}</strong>
                        </td>
                        <td>
                          <span className="qty-tag">{item.quantity}</span>
                        </td>
                        <td>
                          <span className="badge-outline">{item.category}</span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="table-no-results">
                        No items found matching the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* PDF VIEW MODE */
        <div className="card pdf-viewer-outer-card" style={{ padding: 0 }}>
          {bomFilesList.length > 0 ? (
            <div className="pdf-viewer-container">
              <div className="pdf-viewer-header" style={{ padding: "16px 24px" }}>
                <div className="pdf-info">
                  <span className="pdf-badge">ENOVIA PDF EMBED</span>
                  <span className="pdf-filename">{bomFilesList[0].name} ({bomFilesList[0].size})</span>
                </div>
                <span className="pdf-files-count-badge" style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>
                  ({bomFilesList.length} files uploaded)
                </span>
              </div>
              <div className="pdf-iframe-container" style={{ height: "650px" }}>
                <iframe
                  src={bomFilesList[0].url}
                  title="Enovia BOM PDF"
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
              <h4>Enovia BOM PDF Not Loaded</h4>
              <p>You can upload the Bill of Materials PDF downloaded from Enovia on the configuration page.</p>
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
