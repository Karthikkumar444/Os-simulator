function ProcessForm({ processes, onAdd, onRemove, onFieldChange }) {
  return (
    <section className="card">
      <div className="section-header">
        <h3>Processes</h3>
        <button className="btn btn-success" onClick={onAdd}>Add Process</button>
      </div>
      <div className="process-grid process-grid-head">
        <span>PID</span>
        <span>Arrival</span>
        <span>Burst</span>
        <span>Priority</span>
        <span>Memory</span>
        <span>Action</span>
      </div>
      {processes.map((process, index) => (
        <div className="process-grid" key={process.processId}>
          <span>{process.processId}</span>
          <input type="number" min="0" value={process.arrivalTime} onChange={(e) => onFieldChange(index, "arrivalTime", Number(e.target.value))} />
          <input type="number" min="1" value={process.burstTime} onChange={(e) => onFieldChange(index, "burstTime", Number(e.target.value))} />
          <input type="number" min="1" value={process.priority} onChange={(e) => onFieldChange(index, "priority", Number(e.target.value))} />
          <input type="number" min="1" value={process.memoryRequired} onChange={(e) => onFieldChange(index, "memoryRequired", Number(e.target.value))} />
          <button className="btn btn-danger" onClick={() => onRemove(index)} disabled={processes.length === 1}>Remove</button>
        </div>
      ))}
    </section>
  );
}

export default ProcessForm;
