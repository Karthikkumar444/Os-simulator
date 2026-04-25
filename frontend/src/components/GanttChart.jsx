function GanttChart({ ganttChart }) {
  if (!ganttChart || ganttChart.length === 0) return null;

  return (
    <section className="card">
      <h3>Gantt Chart</h3>
      <div className="gantt-row">
        {ganttChart.map((slot, index) => {
          const duration = slot.endTime - slot.startTime;
          return (
            <div key={`${slot.processId}-${index}`} className="gantt-slot-wrap">
              <div
                className={`gantt-slot ${slot.processId === "IDLE" ? "idle" : ""} ${slot.processId === "CS" ? "cs" : ""}`}
                style={{ width: `${Math.max(duration * 36, 36)}px` }}
              >
                {slot.processId}
              </div>
              <div className="gantt-time">{slot.startTime}</div>
            </div>
          );
        })}
        <div className="gantt-time final">{ganttChart[ganttChart.length - 1].endTime}</div>
      </div>
    </section>
  );
}

export default GanttChart;
