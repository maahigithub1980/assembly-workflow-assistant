export const safetyNotes = [
  {
    type: "DANGER",
    title: "Lockout / Tagout (LOTO) Requirement",
    text: "Upstream feeder source must be locked out and tagged out prior to commencing this step. Verify zero energy status using a calibrated multi-meter.",
    applicable_steps: [1, 2, 3],
    diagram_id: "panel-ac-100"
  },
  {
    type: "WARNING",
    title: "High Voltage AC Terminals Exposed",
    text: "AC power components (MAIN-DISC-01, CB-MCB-01) carry exposed terminals. Touching active lines can cause severe electric shock or death.",
    applicable_steps: [2, 3, 4, 5],
    diagram_id: "panel-ac-100"
  },
  {
    type: "DANGER",
    title: "DC Power Supply Polarity Check",
    text: "Connecting V-PLUS to DC-COM-BAR or V-MINUS to active logic lines will cause immediate control board failure and potential fire hazard. Verify all connections twice.",
    applicable_steps: [1, 2],
    diagram_id: "panel-ctrl-200"
  },
  {
    type: "WARNING",
    title: "Fail-Safe Loop Configuration",
    text: "E-Stop circuit must be completed via normally-closed (NC) terminals. Wiring to normally-open (NO) terminals defeats the safety interlocking mechanism.",
    applicable_steps: [3, 4],
    diagram_id: "panel-ctrl-200"
  },
  {
    type: "CAUTION",
    title: "Chassis Ground Paint Clearance",
    text: "Chassis frame mounting points have protective enamel paint coating. Paint must be scraped clean to metallic surface before stud assembly to ensure electrical continuity.",
    applicable_steps: [1, 6],
    diagram_id: "panel-ac-100"
  },
  {
    type: "CAUTION",
    title: "Minimum Bend Radius for 10 AWG Wire",
    text: "Do not exceed a bending radius of 40mm. Tight bends can fatigue the copper conductor and damage the wire insulation.",
    applicable_steps: [2, 3, 4],
    diagram_id: "panel-ac-100"
  },
  {
    type: "NOTE",
    title: "Ferrule Crimping Standard",
    text: "Use standard hex-crimper for all wire ferrules. Inspect crimped terminal to ensure no loose wire strands protrude outside the insulator sleeve.",
    applicable_steps: [1, 2, 3, 4, 5, 6]
  },
  {
    type: "TIP",
    title: "Wire Routing Path",
    text: "Route safety and grounding wires along the bottom channel of the wire duct first. Place signal wires on top of power cables for tidier wire dressing.",
    applicable_steps: [1, 2, 3, 4, 5, 6]
  },
  {
    type: "TIP",
    title: "Color Coding Signal Lines",
    text: "For all 24V signal wires, check the wire insulation stripe direction. Ensure the stripe is readable at both source and destination terminals.",
    applicable_steps: [1, 5, 6],
    diagram_id: "panel-ctrl-200"
  }
];
