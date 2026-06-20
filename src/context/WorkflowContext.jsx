import React, { createContext, useContext, useState, useEffect } from "react";
import { diagrams } from "../data/steps";
import { bom } from "../data/bom";
import { safetyNotes } from "../data/notes";

const WorkflowContext = createContext();

export const useWorkflow = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error("useWorkflow must be used within a WorkflowProvider");
  }
  return context;
};

export const WorkflowProvider = ({ children }) => {
  // Production Context Selection States
  const [selectedCell, setSelectedCell] = useState("");
  const [selectedMO, setSelectedMO] = useState("");
  const [selectedGOItem, setSelectedGOItem] = useState("");

  // Track if the workspace context has been locked/loaded
  const [isWorkspaceLoaded, setIsWorkspaceLoaded] = useState(false);

  // Category filter state for downstream steps
  const [activeCategoryFilter, setCategoryFilter] = useState("All");

  // Reset category filter when cell or GO item changes
  useEffect(() => {
    setCategoryFilter("All");
  }, [selectedCell, selectedGOItem]);

  // Multi-file uploaded documents structure (stores array of { name, size, url })
  const [documents, setDocuments] = useState({
    wiringDiagrams: [],
    assemblyDrawings: [],
    bomFiles: [],
    controlDiagrams: [],
    torqueFiles: [],
    notesFiles: [],
    changeNotices: [],
    additionalDocs: []
  });

  // Track completed steps per GO Item: { [goItem]: [stepNumbers] }
  const [completedSteps, setCompletedSteps] = useState(() => {
    const saved = localStorage.getItem("aw_go_completed_steps");
    return saved ? JSON.parse(saved) : {};
  });

  // Track verified steps per GO Item: { [goItem]: [stepNumbers] }
  const [verifiedSteps, setVerifiedSteps] = useState(() => {
    const saved = localStorage.getItem("aw_go_verified_steps");
    return saved ? JSON.parse(saved) : {};
  });

  // Sign-off status per GO Item: { [goItem]: { isSignedOff: boolean, technician: string, timestamp: string } }
  const [signOffStatus, setSignOffStatus] = useState(() => {
    const saved = localStorage.getItem("aw_go_signoff_status");
    return saved ? JSON.parse(saved) : {};
  });

  // Persist checklists to local storage
  useEffect(() => {
    localStorage.setItem("aw_go_completed_steps", JSON.stringify(completedSteps));
  }, [completedSteps]);

  useEffect(() => {
    localStorage.setItem("aw_go_verified_steps", JSON.stringify(verifiedSteps));
  }, [verifiedSteps]);

  useEffect(() => {
    localStorage.setItem("aw_go_signoff_status", JSON.stringify(signOffStatus));
  }, [signOffStatus]);

  // Clean up Object URLs to prevent memory leakage
  const cleanupAllDocumentUrls = (docsObj) => {
    Object.values(docsObj).forEach((fileArray) => {
      if (Array.isArray(fileArray)) {
        fileArray.forEach((file) => {
          if (file.url) URL.revokeObjectURL(file.url);
        });
      }
    });
  };

  useEffect(() => {
    return () => {
      cleanupAllDocumentUrls(documents);
    };
  }, []);

  // Upload multi-files under a specific category key
  const uploadDocument = (categoryKey, newFiles) => {
    if (!newFiles || newFiles.length === 0) return;

    const fileObjects = newFiles.map((file) => ({
      name: file.name,
      size: (file.size / 1024).toFixed(1) + " KB",
      url: URL.createObjectURL(file)
    }));

    setDocuments((prev) => ({
      ...prev,
      [categoryKey]: [...(prev[categoryKey] || []), ...fileObjects]
    }));
  };

  // Remove a single uploaded document in a category by index
  const removeDocument = (categoryKey, fileIndex) => {
    setDocuments((prev) => {
      const currentList = prev[categoryKey] || [];
      const fileToRemove = currentList[fileIndex];
      if (fileToRemove && fileToRemove.url) {
        URL.revokeObjectURL(fileToRemove.url);
      }
      const updatedList = currentList.filter((_, idx) => idx !== fileIndex);
      return { ...prev, [categoryKey]: updatedList };
    });
  };

  // Reset all workspace choices and uploaded documents
  const resetWorkspace = () => {
    cleanupAllDocumentUrls(documents);
    setSelectedCell("");
    setSelectedMO("");
    setSelectedGOItem("");
    setIsWorkspaceLoaded(false);
    setCategoryFilter("All");
    setDocuments({
      wiringDiagrams: [],
      assemblyDrawings: [],
      bomFiles: [],
      controlDiagrams: [],
      torqueFiles: [],
      notesFiles: [],
      changeNotices: [],
      additionalDocs: []
    });
  };

  // Check if mandatory context fields and required documents are loaded
  const isWorkspaceReady =
    selectedCell !== "" &&
    selectedMO !== "" &&
    selectedGOItem !== "" &&
    documents.wiringDiagrams.length > 0 &&
    documents.bomFiles.length > 0 &&
    documents.assemblyDrawings.length > 0;

  // Toggle a step's completed checkbox
  const toggleStepCompleted = (goItem, stepNumber) => {
    setCompletedSteps((prev) => {
      const currentList = prev[goItem] || [];
      const updatedList = currentList.includes(stepNumber)
        ? currentList.filter((num) => num !== stepNumber)
        : [...currentList, stepNumber];
      return { ...prev, [goItem]: updatedList };
    });
  };

  // Toggle a step's verified checkbox
  const toggleStepVerified = (goItem, stepNumber) => {
    setVerifiedSteps((prev) => {
      const currentList = prev[goItem] || [];
      const updatedList = currentList.includes(stepNumber)
        ? currentList.filter((num) => num !== stepNumber)
        : [...currentList, stepNumber];
      return { ...prev, [goItem]: updatedList };
    });
  };

  // Reset checklist progress for a specific GO Item
  const resetProgressForGOItem = (goItem) => {
    setCompletedSteps((prev) => ({ ...prev, [goItem]: [] }));
    setVerifiedSteps((prev) => ({ ...prev, [goItem]: [] }));
    setSignOffStatus((prev) => {
      const updated = { ...prev };
      delete updated[goItem];
      return updated;
    });
  };

  // Sign off assembly for a GO Item
  const signOffGOItem = (goItem, technicianName) => {
    const timestamp = new Date().toLocaleString();
    setSignOffStatus((prev) => ({
      ...prev,
      [goItem]: {
        isSignedOff: true,
        technician: technicianName || "Anonymous Technician",
        timestamp
      }
    }));
  };

  // DOWNSTREAM INTEGRATION RESOLVERS:
  // selectedGOItem acts as the primary key.
  
  // 1. Resolve Active Diagram (Steps & Drawings reference)
  let activeDiagram = null;
  if (selectedGOItem === "GO-Item-101" || selectedGOItem === "GO-Item-102") {
    activeDiagram = diagrams.find((d) => d.id === "panel-ac-100") || null;
  } else if (selectedGOItem === "GO-Item-201" || selectedGOItem === "GO-Item-202") {
    activeDiagram = diagrams.find((d) => d.id === "panel-ctrl-200") || null;
  }

  // 2. Resolve Active BOM items
  let activeBOM = [];
  if (activeDiagram) {
    if (activeDiagram.id === "panel-ac-100") {
      // Load AC heavy cables, lugs and mounting screws
      activeBOM = bom.filter(item => 
        item.part_number.includes("8AWG") || 
        item.part_number.includes("10AWG") || 
        item.part_number.includes("14AWG") ||
        item.part_number.includes("LUG-M6") ||
        item.part_number.includes("SCW")
      );
    } else if (activeDiagram.id === "panel-ctrl-200") {
      // Load signaling logic wire components
      activeBOM = bom.filter(item => 
        item.part_number.includes("16AWG") || 
        item.part_number.includes("18AWG") || 
        item.part_number.includes("FER") ||
        item.part_number.includes("DIN")
      );
    }
  }

  // 3. Resolve Active Safety Notes
  let activeNotes = [];
  if (activeDiagram) {
    activeNotes = safetyNotes.filter(
      (note) => !note.diagram_id || note.diagram_id === activeDiagram.id
    );
  }

  // Helpers to get statistics for a GO Item
  const getGOItemStats = (goItem) => {
    // Determine diagram based on GO Item
    let diag = null;
    if (goItem === "GO-Item-101" || goItem === "GO-Item-102") {
      diag = diagrams.find((d) => d.id === "panel-ac-100");
    } else if (goItem === "GO-Item-201" || goItem === "GO-Item-202") {
      diag = diagrams.find((d) => d.id === "panel-ctrl-200");
    }

    if (!diag) return { total: 0, completed: 0, verified: 0, percentComplete: 0, percentVerified: 0 };

    // Apply cell filtering to total steps count if workspace context is active
    let stepsList = diag.steps;
    if (isWorkspaceLoaded && selectedCell) {
      if (selectedCell === "CELL-A1") {
        stepsList = diag.steps.filter(s => s.category === "Power" || s.category === "Ground");
      } else if (selectedCell === "CELL-A2") {
        stepsList = diag.steps.filter(s => s.category === "Control" || s.category === "Logic");
      }
    }
    
    const total = stepsList.length;
    const completedList = completedSteps[goItem] || [];
    const verifiedList = verifiedSteps[goItem] || [];

    // Filter completions/verifications that are present in the filtered steps
    const stepNums = stepsList.map(s => s.step_number);
    const completed = completedList.filter(n => stepNums.includes(n)).length;
    const verified = verifiedList.filter(n => stepNums.includes(n)).length;

    const percentComplete = total > 0 ? Math.round((completed / total) * 100) : 0;
    const percentVerified = total > 0 ? Math.round((verified / total) * 100) : 0;

    return { total, completed, verified, percentComplete, percentVerified };
  };

  const activeStats = selectedGOItem
    ? getGOItemStats(selectedGOItem)
    : { total: 0, completed: 0, verified: 0, percentComplete: 0, percentVerified: 0 };

  return (
    <WorkflowContext.Provider
      value={{
        selectedCell,
        selectedMO,
        selectedGOItem,
        isWorkspaceLoaded,
        documents,
        isWorkspaceReady,
        activeDiagram,
        activeBOM,
        activeNotes,
        activeStats,
        completedSteps,
        verifiedSteps,
        signOffStatus,
        activeCategoryFilter,
        setCategoryFilter,
        setSelectedCell,
        setSelectedMO,
        setSelectedGOItem,
        setIsWorkspaceLoaded,
        uploadDocument,
        removeDocument,
        resetWorkspace,
        toggleStepCompleted,
        toggleStepVerified,
        resetProgressForGOItem,
        signOffGOItem,
        getGOItemStats
      }}
    >
      {children}
    </WorkflowContext.Provider>
  );
};
