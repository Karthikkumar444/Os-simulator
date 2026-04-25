function MemoryVisualization({ blocks, allocationMap }) {
  if (!blocks.length) return null;

  return (
    <section className="card">
      <h3>Memory Blocks</h3>
      <div className="memory-grid">
        {blocks.map((block) => {
          const processId = Object.keys(allocationMap || {}).find(
            (pid) => allocationMap[pid] === block.blockId
          );
          return (
            <div key={block.blockId} className={`memory-block ${processId ? "allocated" : "free"}`}>
              <p>Block {block.blockId}</p>
              <p>{block.size} KB</p>
              <small>{processId ? `Allocated: ${processId}` : "Free"}</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MemoryVisualization;
