import { useState } from "react";

function GanttChart({ ganttChart }) {
  if (!ganttChart || ganttChart.length === 0) return null;

  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [selectedProcess, setSelectedProcess] = useState(null);

  // Generate consistent colors for processes
  const getProcessColor = (pid) => {
    if (pid === "IDLE") return "#475569";
    if (pid === "CS") return "#f59e0b";
    
    const colors = [
      "#3b82f6", "#8b5cf6", "#ec4899", "#f43f5e",
      "#14b8a6", "#06b6d4", "#10b981", "#6366f1"
    ];
    const charCode = pid.charCodeAt(pid.length - 1);
    return colors[charCode % colors.length];
  };

  const uniqueProcesses = [...new Set(ganttChart.map(slot => slot.processId))];
  const totalTime = ganttChart[ganttChart.length - 1]?.endTime || 0;

  return (
    <section className="card">
      <div className="section-header">
        <h3>Gantt Chart</h3>
        <span className="muted">Total Time: {totalTime}ms</span>
      </div>

      <div className="gantt-legend">
        {uniqueProcesses.map(pid => (
          <div key={pid} className="legend-item">
            <span className="legend-color" style={{ backgroundColor: getProcessColor(pid) }}></span>
            <span>{pid}</span>
          </div>
        ))}
      </div>

      <div className="gantt-container">
        <div className={`gantt-row ${selectedProcess ? 'filtered' : ''}`}>
          {ganttChart.map((slot, index) => {
            const duration = slot.endTime - slot.startTime;
            const width = (duration / totalTime) * 100;
            const isSelected = !selectedProcess || slot.processId === selectedProcess;
            const isHovered = hoveredSlot === index;

            return (
              <div 
                key={`${slot.processId}-${index}`} 
                className="gantt-slot-wrap"
                style={{ flex: `${width}%` }}
                onMouseEnter={() => setHoveredSlot(index)}
                onMouseLeave={() => setHoveredSlot(null)}
              >
                <div
                  className={`gantt-slot ${!isSelected ? 'dim' : ''} ${isHovered ? 'elevated' : ''}`}
                  style={{ 
                    backgroundColor: getProcessColor(slot.processId),
                    opacity: isSelected ? 1 : 0.3
                  }}
                  onClick={() => setSelectedProcess(selectedProcess === slot.processId ? null : slot.processId)}
                  title={`${slot.processId}: ${slot.startTime}ms - ${slot.endTime}ms (${duration}ms)`}
                >
                  <span>{slot.processId}</span>
                </div>
                
                {isHovered && (
                  <div className="gantt-tooltip">
                    <div className="tooltip-row">
                      <span className="tooltip-label">Process:</span>
                      <span className="tooltip-value">{slot.processId}</span>
                    </div>
                    <div className="tooltip-row">
                      <span className="tooltip-label">Time:</span>
                      <span className="tooltip-value">{slot.startTime} → {slot.endTime}ms</span>
                    </div>
                    <div className="tooltip-row">
                      <span className="tooltip-label">Duration:</span>
                      <span className="tooltip-value">{duration}ms</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="gantt-time-axis">
          <div className="time-marker">0ms</div>
          {ganttChart.length > 1 && (
            <div className="time-marker" style={{ marginLeft: 'auto' }}>
              {totalTime}ms
            </div>
          )}
        </div>
      </div>

      <div className="gantt-stats">
        <div className="stat-box">
          <p className="stat-label">Total Processes Scheduled</p>
          <p className="stat-value">{uniqueProcesses.filter(p => p !== "IDLE" && p !== "CS").length}</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">IDLE Time</p>
          <p className="stat-value">
            {ganttChart.filter(s => s.processId === "IDLE").reduce((sum, s) => sum + (s.endTime - s.startTime), 0)}ms
          </p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Context Switches</p>
          <p className="stat-value">
            {ganttChart.filter((s, i) => i > 0 && s.processId !== ganttChart[i-1].processId && s.processId !== "CS").length}
          </p>
        </div>
      </div>

      {selectedProcess && (
        <p className="muted" style={{ marginTop: "12px", cursor: "pointer" }} onClick={() => setSelectedProcess(null)}>
          Filtering by {selectedProcess} • Click to clear
        </p>
      )}
    </section>
  );
}

export default GanttChart;
