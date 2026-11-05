import { useState } from "react";

function MemoryVisualization({ blocks, allocationMap, memoryResult, totalMemory }) {
  if (!blocks?.length) return null;

  const [hoveredBlock, setHoveredBlock] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // grid or bars

  const totalAllocated = Object.values(allocationMap || {}).length > 0
    ? blocks.reduce((sum, b) => {
        const isAllocated = Object.values(allocationMap || {}).includes(b.blockId);
        return sum + (isAllocated ? b.size : 0);
      }, 0)
    : 0;

  const totalFree = blocks.reduce((sum, b) => {
    const isAllocated = Object.values(allocationMap || {}).includes(b.blockId);
    return sum + (isAllocated ? 0 : b.size);
  }, 0);

  const fragmentation = memoryResult?.totalInternalFragmentation || 0;
  const utilization = totalMemory ? ((totalAllocated / totalMemory) * 100).toFixed(1) : 0;

  const blockColor = (blockId) => {
    const colors = [
      "#3b82f6", "#8b5cf6", "#ec4899", "#f43f5e",
      "#14b8a6", "#06b6d4", "#10b981", "#6366f1"
    ];
    return colors[blockId % colors.length];
  };

  return (
    <section className="card">
      <div className="section-header">
        <h3>Memory Allocation</h3>
        <div className="view-toggle">
          <button 
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            ⊞ Grid
          </button>
          <button 
            className={`toggle-btn ${viewMode === 'bars' ? 'active' : ''}`}
            onClick={() => setViewMode('bars')}
          >
            ≡ Bars
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="memory-stats">
        <div className="stat-box">
          <p className="stat-label">Total Allocated</p>
          <p className="stat-value">{totalAllocated} KB</p>
          <p className="stat-percent">{utilization}%</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Total Free</p>
          <p className="stat-value">{totalFree} KB</p>
          <p className="stat-percent">{((totalFree / (totalMemory || 1)) * 100).toFixed(1)}%</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Fragmentation</p>
          <p className="stat-value">{fragmentation.toFixed(2)} KB</p>
          <p className="stat-percent">{((fragmentation / (totalMemory || 1)) * 100).toFixed(1)}%</p>
        </div>
        <div className="stat-box">
          <p className="stat-label">Block Count</p>
          <p className="stat-value">{blocks.length}</p>
          <p className="stat-percent">Allocated: {Object.values(allocationMap || {}).length}</p>
        </div>
      </div>

      {/* Visualization */}
      {viewMode === "grid" ? (
        <div className="memory-grid">
          {blocks.map((block) => {
            const processId = Object.keys(allocationMap || {}).find(
              (pid) => allocationMap[pid] === block.blockId
            );
            const isHovered = hoveredBlock === block.blockId;

            return (
              <div
                key={block.blockId}
                className={`memory-block ${processId ? "allocated" : "free"} ${isHovered ? "hovered" : ""}`}
                style={{
                  backgroundColor: processId ? blockColor(block.blockId) : "#374151",
                  opacity: isHovered ? 1 : 0.8,
                  cursor: "pointer",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={() => setHoveredBlock(block.blockId)}
                onMouseLeave={() => setHoveredBlock(null)}
              >
                <div className="block-header">
                  <p className="block-id">Block {block.blockId}</p>
                  <p className="block-size">{block.size} KB</p>
                </div>
                <div className="block-content">
                  {processId ? (
                    <>
                      <p className="block-status">✓ Allocated</p>
                      <p className="process-name">{processId}</p>
                    </>
                  ) : (
                    <>
                      <p className="block-status">○ Free</p>
                      <p className="block-available">Available for allocation</p>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="memory-bars">
          {blocks.map((block) => {
            const processId = Object.keys(allocationMap || {}).find(
              (pid) => allocationMap[pid] === block.blockId
            );
            const isHovered = hoveredBlock === block.blockId;
            const barWidth = totalMemory ? (block.size / totalMemory) * 100 : 0;

            return (
              <div key={block.blockId} className="memory-bar-row">
                <div className="bar-label">
                  <span>Block {block.blockId}</span>
                  <span className="muted">{block.size} KB</span>
                </div>
                <div className="bar-container">
                  <div
                    className={`bar-fill ${processId ? "allocated" : "free"}`}
                    style={{
                      width: `${barWidth}%`,
                      backgroundColor: processId ? blockColor(block.blockId) : "#374151",
                      opacity: isHovered ? 1 : 0.7,
                      cursor: "pointer",
                      transition: "all 0.2s ease"
                    }}
                    onMouseEnter={() => setHoveredBlock(block.blockId)}
                    onMouseLeave={() => setHoveredBlock(null)}
                    title={processId ? `${processId} - ${block.size} KB` : `Free - ${block.size} KB`}
                  />
                </div>
                <div className="bar-status">
                  {processId ? <span className="allocated-tag">{processId}</span> : <span className="free-tag">Free</span>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Unallocated processes warning */}
      {memoryResult?.unallocatedProcesses?.length > 0 && (
        <div className="memory-warning">
          <p className="warning-title">⚠️ Unallocated Processes</p>
          <p className="warning-text">
            {memoryResult.unallocatedProcesses.join(", ")} could not be allocated
          </p>
        </div>
      )}
    </section>
  );
}

export default MemoryVisualization;
