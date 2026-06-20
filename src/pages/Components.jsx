import React, { useState } from "react";
import { devices } from "../data/devices";

export default function Components() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDevices = devices.filter(
    (dev) =>
      dev.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dev.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container components-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Registered Components</h1>
          <p className="page-subtitle">Inventory list of active components, terminals, and physical cabinet locations.</p>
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
            placeholder="Search by ID, name, type, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="results-count">
          Showing {filteredDevices.length} of {devices.length} components
        </div>
      </div>

      <div className="card table-card">
        <div className="responsive-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "15%" }}>Component ID</th>
                <th style={{ width: "25%" }}>Device Name</th>
                <th style={{ width: "20%" }}>Hardware Type</th>
                <th style={{ width: "20%" }}>Terminals</th>
                <th style={{ width: "20%" }}>Physical Location</th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.length > 0 ? (
                filteredDevices.map((dev) => (
                  <tr key={dev.id}>
                    <td>
                      <span className="text-mono-bold text-highlight">{dev.id}</span>
                    </td>
                    <td>
                      <strong>{dev.name}</strong>
                    </td>
                    <td>
                      <span className="badge-outline">{dev.type}</span>
                    </td>
                    <td>
                      <div className="terminals-badge-list">
                        {dev.terminals.map((term) => (
                          <span key={term} className="terminal-badge-mini">
                            {term}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <span className="location-text">{dev.location}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="table-no-results">
                    No components found matching your search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
