import React from "react";
import schematicImg from "../assets/schematic.png";

export default function DiagramCanvas({
  sourceBbox,
  destinationBbox,
  fromComponent,
  fromTerminal,
  toComponent,
  toTerminal,
  wireLabel
}) {
  // Convert [ymin, xmin, ymax, xmax] into standard x, y, width, height (0-1000 range)
  const getRectCoords = (bbox) => {
    if (!bbox || bbox.length !== 4) return null;
    const [ymin, xmin, ymax, xmax] = bbox;
    return {
      x: xmin,
      y: ymin,
      width: xmax - xmin,
      height: ymax - ymin,
      cx: xmin + (xmax - xmin) / 2,
      cy: ymin + (ymax - ymin) / 2
    };
  };

  const sourceCoords = getRectCoords(sourceBbox);
  const destCoords = getRectCoords(destinationBbox);

  return (
    <div className="diagram-canvas-container">
      <div className="diagram-canvas-wrapper">
        <img
          src={schematicImg}
          alt="Technical Wiring Schematic"
          className="diagram-image-base"
        />
        
        <svg
          viewBox="0 0 1000 1000"
          className="diagram-svg-overlay"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Arrowhead marker for connection routing */}
            <marker
              id="connector-arrow"
              viewBox="0 0 10 10"
              refX="6"
              refY="5"
              markerWidth="8"
              markerHeight="8"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#FF6B00" />
            </marker>
            {/* Glow filters for premium visual effect */}
            <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Draw source bounding box */}
          {sourceCoords && (
            <g className="bbox-group source-group">
              <rect
                x={sourceCoords.x}
                y={sourceCoords.y}
                width={sourceCoords.width}
                height={sourceCoords.height}
                className="bbox-rect bbox-source"
                filter="url(#glow-blue)"
              />
              {/* Outer corner marks */}
              <circle cx={sourceCoords.x} cy={sourceCoords.y} r="6" fill="#0052cc" />
              <circle cx={sourceCoords.x + sourceCoords.width} cy={sourceCoords.y + sourceCoords.height} r="6" fill="#0052cc" />
              
              {/* Text Badge for Source Terminal */}
              <g className="bbox-label-g">
                <rect
                  x={Math.max(10, sourceCoords.x - 10)}
                  y={Math.max(25, sourceCoords.y - 32)}
                  width={Math.max(120, fromComponent.length * 8 + 40)}
                  height="26"
                  rx="4"
                  fill="#1E3A5F"
                  className="bbox-label-bg"
                />
                <text
                  x={Math.max(18, sourceCoords.x - 2)}
                  y={Math.max(42, sourceCoords.y - 14)}
                  className="bbox-label-text text-source"
                >
                  FROM: {fromComponent} [{fromTerminal}]
                </text>
              </g>
            </g>
          )}

          {/* Draw destination bounding box */}
          {destCoords && (
            <g className="bbox-group destination-group">
              <rect
                x={destCoords.x}
                y={destCoords.y}
                width={destCoords.width}
                height={destCoords.height}
                className="bbox-rect bbox-destination"
                filter="url(#glow-green)"
              />
              {/* Outer corner marks */}
              <circle cx={destCoords.x} cy={destCoords.y} r="6" fill="#009933" />
              <circle cx={destCoords.x + destCoords.width} cy={destCoords.y + destCoords.height} r="6" fill="#009933" />

              {/* Text Badge for Destination Terminal */}
              <g className="bbox-label-g">
                <rect
                  x={Math.min(990 - Math.max(120, toComponent.length * 8 + 40), destCoords.x - 10)}
                  y={Math.max(25, destCoords.y - 32)}
                  width={Math.max(120, toComponent.length * 8 + 40)}
                  height="26"
                  rx="4"
                  fill="#1b4d3e"
                  className="bbox-label-bg"
                />
                <text
                  x={Math.min(982 - Math.max(120, toComponent.length * 8 + 40) + 8, destCoords.x - 2)}
                  y={Math.max(42, destCoords.y - 14)}
                  className="bbox-label-text text-destination"
                >
                  TO: {toComponent} [{toTerminal}]
                </text>
              </g>
            </g>
          )}

          {/* Draw connecting line */}
          {sourceCoords && destCoords && (
            <g className="connector-group">
              <line
                x1={sourceCoords.cx}
                y1={sourceCoords.cy}
                x2={destCoords.cx}
                y2={destCoords.cy}
                className="connector-line"
                markerEnd="url(#connector-arrow)"
              />
              
              {/* Central wire label tag */}
              <g className="wire-tag-g">
                <rect
                  x={(sourceCoords.cx + destCoords.cx) / 2 - 45}
                  y={(sourceCoords.cy + destCoords.cy) / 2 - 14}
                  width="90"
                  height="24"
                  rx="12"
                  fill="#FF6B00"
                  className="wire-tag-bg"
                />
                <text
                  x={(sourceCoords.cx + destCoords.cx) / 2}
                  y={(sourceCoords.cy + destCoords.cy) / 2 + 4}
                  className="wire-tag-text"
                  textAnchor="middle"
                >
                  {wireLabel || "WIRE"}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>
      
      <div className="canvas-legend">
        <div className="legend-item">
          <span className="legend-color color-blue"></span>
          <span className="legend-text">Source Terminal (Blue)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color color-green"></span>
          <span className="legend-text">Destination Terminal (Green)</span>
        </div>
        <div className="legend-item">
          <span className="legend-color color-orange-dashed"></span>
          <span className="legend-text">Cable Path (Orange Arrow)</span>
        </div>
      </div>
    </div>
  );
}
