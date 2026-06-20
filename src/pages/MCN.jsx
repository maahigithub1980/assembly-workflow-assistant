import React from "react";
import { useWorkflow } from "../context/WorkflowContext";
import { Link } from "react-router-dom";

export default function MCN() {
  const { documents } = useWorkflow();

  const mockMCNs = [
    {
      id: "MCN-ECO-4091-L1",
      title: "Circuit Breaker Clamp Torque Update",
      type: "Engineering Change Order (ECO)",
      date: "2026-06-12",
      status: "APPROVED & INCORPORATED",
      author: "Lead Design Engineer",
      components: ["CB-MCB-01", "CB-MCB-02"],
      description: "Increased clamping screw torque value from 2.0 Nm to 2.8 Nm for 10 AWG wire feeds. Operational thermal scans indicated mild hotspotting on 2.0 Nm connections under heavy continuous load cycles."
    },
    {
      id: "MCN-MS-1082-A",
      title: "Chassis Stud Washer Substitution",
      type: "Material Substitution",
      date: "2026-06-15",
      status: "APPROVED & INCORPORATED",
      author: "Quality Systems Manager",
      components: ["CHASSIS-STUD"],
      description: "Replaced flat stainless steel washers with M6 serrated external tooth lock washers on Chassis frame grounding studs to improve paint penetration and long-term grounding reliability."
    },
    {
      id: "MCN-EC-1092",
      title: "Color Stripe Convention for DC Common Wires",
      type: "Drawing Revision",
      date: "2026-06-18",
      status: "APPROVED",
      author: "Project Coordinator",
      components: ["DC-COM-BAR", "PLC-CPU-01"],
      description: "DC 24V Common wire insulation specification changed from Solid Light Blue to Blue/White stripe to ensure distinct separation from AC neutral cabling during door harness dressing."
    }
  ];

  const changeNoticesList = (documents && documents.changeNotices) || [];
  const mcnDoc = changeNoticesList.length > 0 ? changeNoticesList[0] : null;

  return (
    <div className="page-container mcn-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">MCN & Revision Board</h1>
          <p className="page-subtitle">Manufacturing Change Notices (MCN) and active Engineering Change Orders (ECO).</p>
        </div>
      </div>

      {mcnDoc ? (
        <div className="card pdf-viewer-outer-card">
          <div className="pdf-viewer-header">
            <div className="pdf-info">
              <span className="pdf-badge">ENOVIA PDF EMBED</span>
              <span className="pdf-filename">{mcnDoc.name} ({mcnDoc.size})</span>
            </div>
            <Link to="/configure" className="btn btn-secondary-outline btn-sm">
              Reconfigure
            </Link>
          </div>
          
          <div className="pdf-iframe-container">
            <iframe
              src={mcnDoc.url}
              title="Enovia MCN Document"
              className="pdf-embedded-iframe"
            ></iframe>
          </div>
        </div>
      ) : (
        <>
          {/* Info Advisory to upload PDF */}
          <div className="card advisory-card info-advisory mb-15">
            <div className="advisory-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <div className="advisory-content">
              <h4>Direct Enovia PDF Integration Available</h4>
              <p>
                To view official engineering drawing markups and MCN sheets directly in this workspace, upload the Enovia release document on the 
                <strong><Link to="/configure" style={{ textDecoration: "underline", color: "inherit", fontWeight: "bold" }}> Configuration Page</Link></strong>. 
                Below is the active checklist of revisions incorporated into this job package.
              </p>
            </div>
          </div>

          {/* Interactive Mock Revision List */}
          <div className="mcn-list">
            {mockMCNs.map((mcn) => (
              <div key={mcn.id} className="card mcn-card">
                <div className="mcn-card-header">
                  <div className="mcn-meta-left">
                    <span className="mcn-id">{mcn.id}</span>
                    <span className="badge badge-info">{mcn.type}</span>
                  </div>
                  <span className="mcn-date">Release Date: {mcn.date}</span>
                </div>

                <div className="mcn-card-body">
                  <h3 className="mcn-title">{mcn.title}</h3>
                  <p className="mcn-desc">{mcn.description}</p>
                  
                  <div className="mcn-components-affected">
                    <strong>Affected Components:</strong>
                    <div className="mcn-comp-tags">
                      {mcn.components.map((comp) => (
                        <span key={comp} className="terminal-badge-mini">
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mcn-card-footer">
                  <div className="mcn-sign-off-status">
                    <span className="status-label">Review Status:</span>
                    <span className="status-value text-success-bold">{mcn.status}</span>
                  </div>
                  <div className="mcn-author">
                    Authorized by: <strong>{mcn.author}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
