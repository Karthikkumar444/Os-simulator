import { useState } from "react";

const PRESETS = {
  light: [
    { processId: "P1", arrivalTime: 0, burstTime: 2, priority: 1, memoryRequired: 50 },
    { processId: "P2", arrivalTime: 1, burstTime: 3, priority: 2, memoryRequired: 75 }
  ],
  heavy: [
    { processId: "P1", arrivalTime: 0, burstTime: 10, priority: 1, memoryRequired: 256 },
    { processId: "P2", arrivalTime: 2, burstTime: 8, priority: 2, memoryRequired: 200 },
    { processId: "P3", arrivalTime: 4, burstTime: 12, priority: 3, memoryRequired: 300 },
    { processId: "P4", arrivalTime: 6, burstTime: 9, priority: 1, memoryRequired: 180 }
  ],
  ioBound: [
    { processId: "P1", arrivalTime: 0, burstTime: 1, priority: 1, memoryRequired: 100 },
    { processId: "P2", arrivalTime: 0, burstTime: 2, priority: 1, memoryRequired: 120 },
    { processId: "P3", arrivalTime: 0, burstTime: 1, priority: 2, memoryRequired: 100 },
    { processId: "P4", arrivalTime: 0, burstTime: 3, priority: 2, memoryRequired: 150 }
  ]
};

function ProcessForm({ processes, onAdd, onRemove, onFieldChange, onSetProcesses }) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [expandedRows, setExpandedRows] = useState({});
  const [bulkInput, setBulkInput] = useState("");

  const toggleRow = (index) => {
    setExpandedRows(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const applyPreset = (preset) => {
    if (onSetProcesses) onSetProcesses(preset);
  };

  const parseBulkInput = () => {
    try {
      const lines = bulkInput.trim().split("\n").filter(l => l.trim());
      if (lines.length === 0) return;
      
      const parsed = lines.map((line, idx) => {
        const parts = line.split(",").map(p => p.trim());
        return {
          processId: `P${idx + 1}`,
          arrivalTime: parseInt(parts[0]) || 0,
          burstTime: parseInt(parts[1]) || 1,
          priority: parseInt(parts[2]) || 1,
          memoryRequired: parseInt(parts[3]) || 100
        };
      });
      
      if (onSetProcesses) onSetProcesses(parsed);
      setBulkInput("");
      setShowAdvanced(false);
    } catch (e) {
      alert("Invalid format. Use: arrivalTime,burstTime,priority,memoryRequired (one per line)");
    }
  };

  return (
    <section className="card">
      <div className="section-header">
        <h3>Processes</h3>
        <div className="header-actions">
          <button className="btn btn-success" onClick={onAdd}>+ Add Process</button>
          <button className="btn btn-secondary" onClick={() => setShowAdvanced(!showAdvanced)}>⚙️ Advanced</button>
        </div>
      </div>

      {showAdvanced && (
        <div className="advanced-panel">
          <h4>Quick Presets</h4>
          <div className="preset-buttons">
            {Object.entries(PRESETS).map(([key, preset]) => (
              <button 
                key={key} 
                className="preset-btn"
                onClick={() => applyPreset(preset)}
              >
                {key === 'light' ? '📊' : key === 'heavy' ? '⚡' : '📡'} {key.charAt(0).toUpperCase() + key.slice(1)} Load
              </button>
            ))}
          </div>

          <h4>Bulk Input</h4>
          <textarea 
            placeholder="Format: arrivalTime,burstTime,priority,memoryRequired&#10;0,3,1,100&#10;1,4,2,120&#10;2,2,1,80"
            value={bulkInput}
            onChange={(e) => setBulkInput(e.target.value)}
            rows="5"
            className="bulk-textarea"
          />
          <button className="btn btn-primary" onClick={parseBulkInput}>Import Data</button>
        </div>
      )}

      <div className="processes-container">
        {processes.map((process, index) => (
          <div key={process.processId} className="process-card">
            <div className="process-card-header" onClick={() => toggleRow(index)}>
              <div className="process-summary">
                <span className="process-id">{process.processId}</span>
                <span className="process-summary-text">
                  Arrival: {process.arrivalTime}ms | Burst: {process.burstTime}ms | Priority: {process.priority}
                </span>
              </div>
              <button className="expand-btn">{expandedRows[index] ? '▼' : '▶'}</button>
            </div>

            {expandedRows[index] && (
              <div className="process-card-content">
                <div className="field-group">
                  <label>Arrival Time</label>
                  <input 
                    type="number" 
                    min="0" 
                    value={process.arrivalTime} 
                    onChange={(e) => onFieldChange(index, "arrivalTime", Number(e.target.value))}
                    placeholder="ms"
                  />
                </div>
                <div className="field-group">
                  <label>Burst Time</label>
                  <input 
                    type="number" 
                    min="1" 
                    value={process.burstTime} 
                    onChange={(e) => onFieldChange(index, "burstTime", Number(e.target.value))}
                    placeholder="ms"
                  />
                </div>
                <div className="field-group">
                  <label>Priority</label>
                  <input 
                    type="number" 
                    min="1" 
                    value={process.priority} 
                    onChange={(e) => onFieldChange(index, "priority", Number(e.target.value))}
                    placeholder="1-10"
                  />
                </div>
                <div className="field-group">
                  <label>Memory (KB)</label>
                  <input 
                    type="number" 
                    min="1" 
                    value={process.memoryRequired} 
                    onChange={(e) => onFieldChange(index, "memoryRequired", Number(e.target.value))}
                    placeholder="KB"
                  />
                </div>
                <button 
                  className="btn btn-danger" 
                  onClick={() => onRemove(index)} 
                  disabled={processes.length === 1}
                >
                  Remove Process
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProcessForm;
