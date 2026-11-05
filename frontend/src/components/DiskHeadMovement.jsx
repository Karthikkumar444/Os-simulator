import { useState } from "react";

function DiskHeadMovement({ initialHead, seekSequence, diskSize = 200, totalHeadMovement = 0 }) {
  if (!seekSequence?.length) return null;

  const [hoveredStep, setHoveredStep] = useState(null);
  const [showStepTable, setShowStepTable] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);

  const fullSequence = [initialHead, ...seekSequence];
  
  // Calculate step-by-step data
  const stepData = [];
  let cumulative = 0;
  for (let i = 0; i < fullSequence.length - 1; i++) {
    const from = fullSequence[i];
    const to = fullSequence[i + 1];
    const distance = Math.abs(to - from);
    cumulative += distance;
    stepData.push({
      step: i + 1,
      from,
      to,
      distance,
      cumulative,
      direction: to > from ? "→" : "←"
    });
  }

  const avgSeekLength = stepData.length > 0 
    ? (stepData[stepData.length - 1].cumulative / stepData.length).toFixed(2)
    : 0;

  return (
    <section className="card">
      <div className="section-header">
        <h3>Disk Head Movement</h3>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <label htmlFor="speed" className="muted">Speed:</label>
          <input 
            id="speed"
            type="range" 
            min="0.5" 
            max="2" 
            step="0.5"
            value={animationSpeed}
            onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
            style={{ width: '100px' }}
          />
          <span className="muted">{animationSpeed}x</span>
        </div>
      </div>

      {/* Disk Track Visualization */}
      <div className="disk-track-container">
        <div className="disk-track">
          <div className="disk-scale">
            <span>0</span>
            <span>{Math.floor(diskSize / 2)}</span>
            <span>{diskSize}</span>
          </div>

          <svg className="disk-svg" viewBox={`0 0 ${diskSize} 60`} preserveAspectRatio="none">
            {/* Track background */}
            <rect width={diskSize} height={60} fill="#1f2937" opacity="0.5" />

            {/* Grid lines */}
            {[...Array(5)].map((_, i) => (
              <line
                key={`grid-${i}`}
                x1={(diskSize / 4) * i}
                y1="0"
                x2={(diskSize / 4) * i}
                y2="60"
                stroke="#374151"
                strokeWidth="0.5"
              />
            ))}

            {/* Sequence path */}
            {stepData.map((data, idx) => (
              <g key={`path-${idx}`}>
                <line
                  x1={data.from}
                  y1="30"
                  x2={data.to}
                  y2="30"
                  stroke="#60a5fa"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
              </g>
            ))}

            {/* Points */}
            {fullSequence.map((point, index) => {
              const isHovered = hoveredStep === index;
              return (
                <g key={`${point}-${index}`}>
                  <circle
                    cx={point}
                    cy="30"
                    r={isHovered ? "3.5" : "2.5"}
                    fill={index === 0 ? "#22c55e" : "#06b6d4"}
                    opacity={isHovered ? "1" : "0.8"}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                  />
                  <text
                    x={point}
                    y="45"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                    opacity={isHovered ? "1" : "0.6"}
                  >
                    {point}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Sequence summary */}
      <p className="disk-sequence">
        <strong>Sequence:</strong> {fullSequence.join(" → ")}
      </p>

      {/* Statistics */}
      <div className="disk-stats">
        <div className="stat-box">
          <p className="stat-label">Total Head Movement</p>
          <p className="stat-value">{(totalHeadMovement || stepData[stepData.length - 1]?.cumulative || 0).toFixed(0)} cylinders</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Number of Seeks</p>
          <p className="stat-value">{stepData.length}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Average Seek Length</p>
          <p className="stat-value">{avgSeekLength} cylinders</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Direction Changes</p>
          <p className="stat-value">
            {stepData.filter((d, i) => i > 0 && stepData[i - 1].direction !== d.direction).length}
          </p>
        </div>
      </div>

      {/* Toggle step table */}
      <button 
        className="btn btn-secondary" 
        onClick={() => setShowStepTable(!showStepTable)}
        style={{ marginTop: '12px' }}
      >
        {showStepTable ? '▼ Hide' : '▶ Show'} Step Details
      </button>

      {/* Step-by-step table */}
      {showStepTable && (
        <div className="disk-step-table">
          <table>
            <thead>
              <tr>
                <th>Step</th>
                <th>From</th>
                <th>To</th>
                <th>Distance</th>
                <th>Cumulative</th>
              </tr>
            </thead>
            <tbody>
              {stepData.map((data) => (
                <tr key={`step-${data.step}`}>
                  <td>{data.step}</td>
                  <td>{data.from}</td>
                  <td>{data.to}</td>
                  <td>{data.distance} {data.direction}</td>
                  <td>{data.cumulative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default DiskHeadMovement;
