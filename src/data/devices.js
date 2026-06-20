export const devices = [
  {
    id: "PE-BUS-01",
    name: "Primary Protective Earth Busbar",
    type: "Grounding Busbar",
    location: "Lower Enclosure Base Section B",
    terminals: ["T1", "T2", "T3", "T4", "T5", "T6"]
  },
  {
    id: "CHASSIS-STUD",
    name: "Enclosure Chassis Ground Stud",
    type: "Earth Stud",
    location: "Rear Enclosure Internal Wall Stud A",
    terminals: ["EARTH-A", "EARTH-B"]
  },
  {
    id: "MAIN-DISC-01",
    name: "Main Power Disconnect Switch",
    type: "Rotary Disconnect Switch",
    location: "Enclosure Door Inner Front Right",
    terminals: ["L1-IN", "L2-IN", "L3-IN", "L1-OUT", "L2-OUT", "L3-OUT", "N-OUT"]
  },
  {
    id: "N-BUS-01",
    name: "Neutral Distribution Busbar",
    type: "Neutral Busbar",
    location: "Lower Enclosure Base Section C",
    terminals: ["INPUT-N", "N1", "N2", "N3", "N4", "N5"]
  },
  {
    id: "CB-MCB-01",
    name: "Circuit Breaker L1 Protection",
    type: "Miniature Circuit Breaker (MCB)",
    location: "DIN Rail Segment 1 (Top Left)",
    terminals: ["L1-IN", "L1-OUT"]
  },
  {
    id: "CB-MCB-02",
    name: "Circuit Breaker L2 Protection",
    type: "Miniature Circuit Breaker (MCB)",
    location: "DIN Rail Segment 1 (Top Left)",
    terminals: ["L2-IN", "L2-OUT"]
  },
  {
    id: "PSU-24V-01",
    name: "24V DC Switched-Mode Power Supply",
    type: "Power Supply Unit (PSU)",
    location: "DIN Rail Segment 2 (Middle Left)",
    terminals: ["AC-L", "AC-N", "AC-PE", "V-PLUS", "V-MINUS"]
  },
  {
    id: "DC-COM-BAR",
    name: "DC Common Distribution Busbar",
    type: "Terminal Block Strip",
    location: "DIN Rail Segment 2 (Middle Center)",
    terminals: ["COM-IN", "COM-1", "COM-2", "COM-3", "COM-4", "COM-5"]
  },
  {
    id: "PLC-CPU-01",
    name: "Programmable Logic Controller CPU",
    type: "PLC Central Processing Unit",
    location: "DIN Rail Segment 3 (Middle Right)",
    terminals: ["24V-IN", "COM-REF", "DI-01", "DI-02", "DI-03", "DO-01", "DO-02"]
  },
  {
    id: "ESTOP-BTN-01",
    name: "Emergency Stop Push Button",
    type: "Push Button (E-Stop)",
    location: "Enclosure Door External Front Center",
    terminals: ["NC-1", "NC-2", "NO-1", "NO-2"]
  },
  {
    id: "SAFETY-RELAY-01",
    name: "Dual-Channel Safety Monitoring Relay",
    type: "Safety Relay",
    location: "DIN Rail Segment 3 (Middle Right)",
    terminals: ["A1", "A2", "S11", "S12", "S21", "S22", "13", "14", "23", "24"]
  },
  {
    id: "IND-LT-RED",
    name: "System Fault Indicator Light (Red)",
    type: "Indicator Lamp LED",
    location: "Enclosure Door External Front Upper",
    terminals: ["L1-T1", "L1-T2"]
  }
];
