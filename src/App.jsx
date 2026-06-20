import React from "react";
import { HashRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { WorkflowProvider, useWorkflow } from "./context/WorkflowContext";

// Components
import Navigation from "./components/Navigation";
import Sidebar from "./components/Sidebar";

// Pages
import ConfigureWorkspace from "./pages/ConfigureWorkspace";
import Steps from "./pages/Steps";
import Components from "./pages/Components";
import Materials from "./pages/Materials";
import Torque from "./pages/Torque";
import Notes from "./pages/Notes";
import MCN from "./pages/MCN";
import SignOff from "./pages/SignOff";

// Guard Component to block access to workflow pages until configuration is completed
function WorkspaceGuard({ children }) {
  const { isWorkspaceLoaded } = useWorkflow();
  if (!isWorkspaceLoaded) {
    return <Navigate to="/configure" replace />;
  }
  return children;
}

export default function App() {
  return (
    <WorkflowProvider>
      <Router>
        <div className="app-container">
          {/* Top Bar Header */}
          <Navigation />

          {/* Sidebar & Core Workspace Layout */}
          <div className="app-body">
            <Sidebar />
            
            <main className="main-content">
              <Routes>
                {/* Landing Routes */}
                <Route path="/configure" element={<ConfigureWorkspace />} />
                <Route path="/" element={<Navigate to="/configure" replace />} />
                
                {/* Protected Downstream Workflow Routes */}
                <Route path="/wiring" element={<WorkspaceGuard><Steps /></WorkspaceGuard>} />
                <Route path="/components" element={<WorkspaceGuard><Components /></WorkspaceGuard>} />
                <Route path="/materials" element={<WorkspaceGuard><Materials /></WorkspaceGuard>} />
                <Route path="/torque" element={<WorkspaceGuard><Torque /></WorkspaceGuard>} />
                <Route path="/notes" element={<WorkspaceGuard><Notes /></WorkspaceGuard>} />
                <Route path="/mcn" element={<WorkspaceGuard><MCN /></WorkspaceGuard>} />
                <Route path="/sign-off" element={<WorkspaceGuard><SignOff /></WorkspaceGuard>} />

                {/* Fallback route */}
                <Route path="*" element={<Navigate to="/configure" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </WorkflowProvider>
  );
}
