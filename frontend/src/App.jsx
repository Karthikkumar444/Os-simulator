import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ProcessForm from "./components/ProcessForm";
import GanttChart from "./components/GanttChart";
import MetricsCards from "./components/MetricsCards";
import ComparisonTable from "./components/ComparisonTable";
import ComparisonChart from "./components/ComparisonChart";
import MemoryVisualization from "./components/MemoryVisualization";
import DiskHeadMovement from "./components/DiskHeadMovement";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";
const ALL_ALGORITHMS = ["FCFS", "SJF", "SRTF", "RR", "PRIORITY", "PREEMPTIVE_PRIORITY"];

const initialProcesses = [{ processId: "P1", arrivalTime: 0, burstTime: 3, priority: 1, memoryRequired: 100 }];

function App() {
  const [activeView, setActiveView] = useState("CPU Scheduling");
  const [algorithm, setAlgorithm] = useState("FCFS");
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [contextSwitchOverhead, setContextSwitchOverhead] = useState(1);
  const [processes, setProcesses] = useState(initialProcesses);
  const [result, setResult] = useState(null);
  const [comparisonResults, setComparisonResults] = useState([]);
  const [bestAlgorithm, setBestAlgorithm] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const [memoryStrategy, setMemoryStrategy] = useState("FIRST_FIT");
  const [memoryBlocks, setMemoryBlocks] = useState([
    { blockId: 1, size: 300 },
    { blockId: 2, size: 120 },
    { blockId: 3, size: 450 }
  ]);
  const [memoryMode, setMemoryMode] = useState("FIXED");
  const [totalMemory, setTotalMemory] = useState(1024);
  const [enableCompaction, setEnableCompaction] = useState(false);
  const [memoryResult, setMemoryResult] = useState(null);
  const [memoryComparisons, setMemoryComparisons] = useState([]);

  const [diskAlgorithm, setDiskAlgorithm] = useState("FCFS");
  const [initialHead, setInitialHead] = useState(53);
  const [diskSize, setDiskSize] = useState(200);
  const [diskDirection, setDiskDirection] = useState("RIGHT");
  const [diskRequests, setDiskRequests] = useState([98, 183, 37, 122, 14, 124, 65, 67]);
  const [diskRequestInput, setDiskRequestInput] = useState("");
  const [diskResult, setDiskResult] = useState(null);

  const sidebarItems = ["CPU Scheduling", "Memory Allocation", "Disk Scheduling", "Comparison Dashboard"];

  const updateProcess = (index, field, value) => {
    const next = [...processes];
    next[index][field] = Number.isNaN(value) ? 0 : value;
    setProcesses(next);
  };

  const addProcess = () => {
    const id = `P${processes.length + 1}`;
    setProcesses([...processes, { processId: id, arrivalTime: 0, burstTime: 1, priority: 1, memoryRequired: 128 }]);
  };

  const removeProcess = (index) => {
    if (processes.length === 1) return;
    setProcesses(processes.filter((_, i) => i !== index));
  };

  const schedulingPayload = useMemo(
    () => ({ algorithm, timeQuantum, contextSwitchOverhead, processes }),
    [algorithm, timeQuantum, contextSwitchOverhead, processes]
  );

  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timeout);
  }, [toast]);

  const switchView = (view) => {
    setActiveView(view);
    setError("");
    setResult(null);
    setMemoryResult(null);
    setDiskResult(null);
    if (view !== "Comparison Dashboard") {
      setComparisonResults([]);
      setBestAlgorithm("");
    }
  };

  const postJson = async (path, payload) => {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }
    return data;
  };

  const runScheduling = async () => {
    try {
      setIsBusy(true);
      setError("");
      const data = await postJson("/api/scheduling", schedulingPayload);
      setResult(data);
    } catch (err) {
      setError(err.message || "Failed to run scheduling");
      setToast(err.message || "Failed to run scheduling");
    } finally {
      setIsBusy(false);
    }
  };

  const runComparison = async () => {
    try {
      setIsBusy(true);
      setError("");
      const responses = await Promise.all(
        ALL_ALGORITHMS.map((algo) =>
          postJson("/api/scheduling", { ...schedulingPayload, algorithm: algo })
        )
      );
      const rows = responses.map((response, index) => ({
        algorithm: ALL_ALGORITHMS[index],
        avgWaiting: response.averageWaitingTime,
        avgTurnaround: response.averageTurnaroundTime,
        cpuUtilization: response.cpuUtilization || 0,
        throughput: response.throughput || 0
      }));
      const winner = rows.reduce((prev, cur) => (cur.avgWaiting < prev.avgWaiting ? cur : prev));
      setComparisonResults(rows);
      setBestAlgorithm(winner.algorithm);
      setActiveView("Comparison Dashboard");
    } catch (err) {
      setError(err.message || "Failed to compare algorithms");
      setToast(err.message || "Failed to compare algorithms");
    } finally {
      setIsBusy(false);
    }
  };

  const runMemoryAllocation = async () => {
    try {
      setIsBusy(true);
      setError("");
      const data = await postJson("/api/memory", {
        strategy: memoryStrategy,
        mode: memoryMode,
        blocks: memoryBlocks,
        processes,
        totalMemory,
        compact: enableCompaction
      });
      setMemoryResult(data);
      setMemoryComparisons([]);
    } catch (err) {
      setError(err.message || "Failed to allocate memory");
      setToast(err.message || "Failed to allocate memory");
    } finally {
      setIsBusy(false);
    }
  };

  const runMemoryComparison = async () => {
    try {
      setIsBusy(true);
      setError("");
      const strategies = ["FIRST_FIT", "BEST_FIT", "WORST_FIT"];
      const responses = await Promise.all(
        strategies.map((strategy) =>
          postJson("/api/memory", { strategy, mode: memoryMode, blocks: memoryBlocks, processes, totalMemory, compact: enableCompaction })
        )
      );
      const rows = responses.map((response, index) => ({
        strategy: strategies[index],
        unallocated: response.unallocatedProcesses.length,
        fragmentation: response.totalInternalFragmentation
      }));
      setMemoryComparisons(rows);
    } catch (err) {
      setError(err.message || "Failed to compare memory strategies");
      setToast(err.message || "Failed to compare memory strategies");
    } finally {
      setIsBusy(false);
    }
  };

  const runDiskScheduling = async () => {
    try {
      setIsBusy(true);
      setError("");
      if (!diskRequests.length) {
        throw new Error("Provide at least one disk request.");
      }
      const data = await postJson("/api/disk", {
        algorithm: diskAlgorithm,
        initialHead,
        diskSize,
        direction: diskDirection,
        requests: diskRequests
      });
      setDiskResult(data);
    } catch (err) {
      setError(err.message || "Failed to run disk scheduling");
      setToast(err.message || "Failed to run disk scheduling");
    } finally {
      setIsBusy(false);
    }
  };

  const addMemoryBlock = () => {
    const nextId = (memoryBlocks[memoryBlocks.length - 1]?.blockId || 0) + 1;
    setMemoryBlocks([...memoryBlocks, { blockId: nextId, size: 128 }]);
  };

  const updateMemoryBlock = (index, size) => {
    const next = [...memoryBlocks];
    next[index].size = Number.isNaN(size) ? 1 : Math.max(1, size);
    setMemoryBlocks(next);
  };

  const removeMemoryBlock = (index) => {
    if (memoryBlocks.length === 1) return;
    setMemoryBlocks(memoryBlocks.filter((_, i) => i !== index));
  };

  const diskPath = diskResult ? [initialHead, ...diskResult.seekSequence] : [];
  const seekGraphData = diskPath.map((position, step) => ({ step, position }));

  const addDiskRequest = () => {
    const value = Number(diskRequestInput);
    if (Number.isNaN(value)) {
      setToast("Enter a valid cylinder number.");
      return;
    }
    if (value < 0 || value >= diskSize) {
      setToast(`Request must be between 0 and ${diskSize - 1}`);
      return;
    }
    setDiskRequests([...diskRequests, value]);
    setDiskRequestInput("");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h2>OS Simulator</h2>
        {sidebarItems.map((item) => (
          <button key={item} className={`sidebar-item ${activeView === item ? "active" : ""}`} onClick={() => switchView(item)}>
            {item}
          </button>
        ))}
      </aside>

      <main className="main-panel">
        {toast ? <div className="toast">{toast}</div> : null}
        {error ? <p className="error">{error}</p> : null}

        {activeView === "CPU Scheduling" && (
          <>
            <section className="card">
              <h3>CPU Controls</h3>
              <div className="toolbar">
                <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)}>
                  {ALL_ALGORITHMS.map((algo) => <option key={algo} value={algo}>{algo}</option>)}
                </select>
                <input type="number" min="1" value={timeQuantum} onChange={(e) => setTimeQuantum(Number(e.target.value))} placeholder="Time Quantum" />
                <input type="number" min="0" value={contextSwitchOverhead} onChange={(e) => setContextSwitchOverhead(Number(e.target.value))} placeholder="Context Overhead" />
                <button className="btn btn-primary" onClick={runScheduling} disabled={isBusy}>{isBusy ? "Running..." : "Run CPU"}</button>
                <button className="btn btn-secondary" onClick={runComparison} disabled={isBusy}>{isBusy ? "Comparing..." : "Compare All"}</button>
              </div>
            </section>
            <ProcessForm 
              processes={processes} 
              onAdd={addProcess} 
              onRemove={removeProcess} 
              onFieldChange={updateProcess}
              onSetProcesses={setProcesses}
            />
            {!processes.length ? <section className="card"><p className="muted">Add processes to begin simulation.</p></section> : null}
            <MetricsCards result={result} bestMetrics={comparisonResults.length > 0 ? comparisonResults[0] : null} />
            <GanttChart ganttChart={result?.ganttChart} />
            {result ? (
              <section className="card">
                <h3>Per Process Metrics</h3>
                <table className="comparison-table">
                  <thead><tr><th>Process</th><th>Waiting</th><th>Turnaround</th></tr></thead>
                  <tbody>
                    {Object.keys(result.waitingTimes || {}).map((pid) => (
                      <tr key={pid}>
                        <td>{pid}</td>
                        <td>{result.waitingTimes[pid]}</td>
                        <td>{result.turnaroundTimes?.[pid]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="muted">Complexity: {result.timeComplexity || "N/A"}</p>
              </section>
            ) : null}
          </>
        )}

        {activeView === "Memory Allocation" && (
          <>
            <section className="card">
              <h3>Memory Configuration</h3>
              <div className="toolbar">
                <select value={memoryStrategy} onChange={(e) => setMemoryStrategy(e.target.value)}>
                  <option value="FIRST_FIT">FIRST_FIT</option>
                  <option value="BEST_FIT">BEST_FIT</option>
                  <option value="WORST_FIT">WORST_FIT</option>
                </select>
                <select value={memoryMode} onChange={(e) => setMemoryMode(e.target.value)}>
                  <option value="FIXED">FIXED</option>
                  <option value="DYNAMIC">DYNAMIC</option>
                </select>
                <input type="number" min="1" value={totalMemory} onChange={(e) => setTotalMemory(Number(e.target.value))} placeholder="Total Memory" />
                <label className="muted"><input type="checkbox" checked={enableCompaction} onChange={(e) => setEnableCompaction(e.target.checked)} /> Compaction</label>
                <button className="btn btn-primary" onClick={runMemoryAllocation} disabled={isBusy}>{isBusy ? "Running..." : "Run Memory Allocation"}</button>
                <button className="btn btn-secondary" onClick={runMemoryComparison} disabled={isBusy}>Compare Strategies</button>
              </div>
              <div className="memory-block-editor">
                {memoryBlocks.map((block, index) => (
                  <div key={block.blockId} className="toolbar">
                    <span className="muted">Block {block.blockId}</span>
                    <input
                      type="number"
                      min="1"
                      value={block.size}
                      onChange={(e) => updateMemoryBlock(index, Number(e.target.value))}
                    />
                    <button className="btn btn-danger" onClick={() => removeMemoryBlock(index)}>Remove</button>
                  </div>
                ))}
                <button className="btn btn-success" onClick={addMemoryBlock}>Add Block</button>
              </div>
            </section>
            <ProcessForm 
              processes={processes} 
              onAdd={addProcess} 
              onRemove={removeProcess} 
              onFieldChange={updateProcess}
              onSetProcesses={setProcesses}
            />
            <MemoryVisualization 
              blocks={memoryBlocks} 
              allocationMap={memoryResult?.allocationMap} 
              memoryResult={memoryResult}
              totalMemory={totalMemory}
            />
            {memoryResult ? (
              <section className="card">
                <h3>Memory Metrics</h3>
                <p className="muted">Internal Fragmentation: {memoryResult.totalInternalFragmentation}</p>
                <p className="muted">External Fragmentation: {memoryResult.totalExternalFragmentation}</p>
                <p className="muted">Largest Free Block: {memoryResult.largestFreeBlock}</p>
                <p className="muted">Unallocated Processes: {memoryResult.unallocatedProcesses.join(", ") || "None"}</p>
              </section>
            ) : null}
            {memoryComparisons.length ? (
              <section className="card">
                <h3>Strategy Comparison</h3>
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th>Strategy</th>
                      <th>Unallocated</th>
                      <th>Fragmentation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {memoryComparisons.map((row) => (
                      <tr key={row.strategy}>
                        <td>{row.strategy}</td>
                        <td>{row.unallocated}</td>
                        <td>{row.fragmentation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ) : null}
          </>
        )}

        {activeView === "Disk Scheduling" && (
          <>
            <section className="card">
              <h3>Disk Scheduling</h3>
              <div className="toolbar">
                <select value={diskAlgorithm} onChange={(e) => setDiskAlgorithm(e.target.value)}>
                  <option value="FCFS">FCFS</option>
                  <option value="SSTF">SSTF</option>
                  <option value="SCAN">SCAN</option>
                  <option value="LOOK">LOOK</option>
                  <option value="C_LOOK">C_LOOK</option>
                </select>
                <select value={diskDirection} onChange={(e) => setDiskDirection(e.target.value)}>
                  <option value="RIGHT">RIGHT</option>
                  <option value="LEFT">LEFT</option>
                </select>
                <input type="number" min="1" value={diskSize} onChange={(e) => setDiskSize(Number(e.target.value))} placeholder="Disk Size" />
                <input type="number" value={initialHead} onChange={(e) => setInitialHead(Number(e.target.value))} placeholder="Initial Head" />
                <input type="number" value={diskRequestInput} onChange={(e) => setDiskRequestInput(e.target.value)} placeholder="Request Cylinder" />
                <button className="btn btn-success" onClick={addDiskRequest}>Add Request</button>
                <button className="btn btn-primary" onClick={runDiskScheduling} disabled={isBusy}>{isBusy ? "Running..." : "Run Disk"}</button>
              </div>
              <div className="request-chips">
                {diskRequests.map((request, idx) => (
                  <button key={`${request}-${idx}`} className="chip" onClick={() => setDiskRequests(diskRequests.filter((_, i) => i !== idx))}>
                    {request} x
                  </button>
                ))}
              </div>
              {diskResult ? <p className="muted">Total Head Movement: {diskResult.totalHeadMovement}</p> : null}
            </section>
            <DiskHeadMovement 
              initialHead={initialHead} 
              seekSequence={diskResult?.seekSequence} 
              diskSize={diskSize}
              totalHeadMovement={diskResult?.totalHeadMovement}
            />
            {diskResult?.movementSteps?.length ? (
              <section className="card">
                <h3>Head Movement Steps</h3>
                <table className="comparison-table">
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
                    {diskResult.movementSteps.map((move, idx) => (
                      <tr key={`${move.from}-${move.to}-${idx}`}>
                        <td>{idx + 1}</td>
                        <td>{move.from}</td>
                        <td>{move.to}</td>
                        <td>{move.distance}</td>
                        <td>{move.cumulativeDistance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="seek-chart">
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={seekGraphData}>
                      <XAxis dataKey="step" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="position" stroke="#22d3ee" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </section>
            ) : null}
          </>
        )}

        {activeView === "Comparison Dashboard" && (
          <>
            <section className="card"><h3>Best Algorithm: {bestAlgorithm || "N/A"}</h3></section>
            <ComparisonTable rows={comparisonResults} bestAlgorithm={bestAlgorithm} />
            <ComparisonChart rows={comparisonResults} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
