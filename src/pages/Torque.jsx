import React, { useState } from "react";
import { torqueSpecs } from "../data/torque";

export default function Torque() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSpecs = torqueSpecs.filter(
    (spec) =>
      spec.connection_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      spec.component.toLowerCase().includes(searchTerm.toLowerCase()) ||
      spec.wire_size.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container torque-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Torque Specifications</h1>
          <p className="page-subtitle">Mechanical connection torque requirements to prevent terminal hot-spots and loose wiring.</p>
        </div>
      </div>

      <div className="table-controls-row">
        <div className="search-input-wrapper">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Search by connection type, component ID, wire size..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="results-count">
          Showing {filteredSpecs.length} of {torqueSpecs.length} specifications
        </div>
      </div>

      <div className="card table-card">
        <div className="responsive-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "30%" }}>Connection Type</th>
                <th style={{ width: "25%" }}>Component Reference</th>
                <th style={{ width: "20%" }}>Target Wire Size</th>
                <th style={{ width: "25%" }}>Required Torque Value</th>
              </tr>
            </thead>
            <tbody>
              {filteredSpecs.length > 0 ? (
                filteredSpecs.map((spec, i) => (
                  <tr key={i}>
                    <td>
                      <strong>{spec.connection_type}</strong>
                    </td>
                    <td>
                      <span className="text-mono-bold text-highlight">{spec.component}</span>
                    </td>
                    <td>
                      <span className="badge-outline">{spec.wire_size}</span>
                    </td>
                    <td>
                      <span className="torque-value-badge">{spec.torque_value}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="table-no-results">
                    No torque specifications found matching your query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Safety info note on torque tools */}
      <div className="card advisory-card info-advisory">
        <div className="advisory-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <div className="advisory-content">
          <h4>Calibrated Tooling Mandate</h4>
          <p>
            All terminal fasteners must be torqued using a calibrated torque wrench/screwdriver. 
            Ensure tool calibration stickers are active and verified. Over-tightening can crack contact blocks, 
            and under-tightening poses severe thermal risk.
          </p>
        </div>
      </div>
    </div>
  );
}
