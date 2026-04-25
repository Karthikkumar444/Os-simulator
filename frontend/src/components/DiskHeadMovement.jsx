function DiskHeadMovement({ initialHead, seekSequence, diskSize = 200 }) {
  if (!seekSequence?.length) return null;

  return (
    <section className="card">
      <h3>Disk Head Movement</h3>
      <div className="disk-track">
        {[initialHead, ...seekSequence].map((point, index) => (
          <div
            key={`${point}-${index}`}
            className="disk-point"
            style={{ left: `${Math.min((point / Math.max(diskSize, 1)) * 100, 100)}%`, animationDelay: `${index * 0.15}s` }}
            title={`Cylinder ${point}`}
          />
        ))}
      </div>
      <p className="muted">Sequence: {[initialHead, ...seekSequence].join(" -> ")}</p>
    </section>
  );
}

export default DiskHeadMovement;
