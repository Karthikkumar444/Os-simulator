# Operating System Simulation & Performance Analysis Platform

A full-stack platform for simulating and analyzing classic OS algorithms with production-style architecture, validation, metrics, and visualization.

## Overview

This project provides a modular simulator for:
- CPU scheduling
- Memory allocation (fixed and dynamic partition modes)
- Disk scheduling

It is designed as an analytical dashboard, not just a classroom demo, with API-driven simulations, result metrics, and comparative views.

## Architecture

```mermaid
flowchart LR
  UI[React Dashboard] --> API[Spring Boot REST API]
  API --> CPU[Scheduling Service]
  API --> MEM[Memory Service]
  API --> DISK[Disk Service]
  CPU --> CPUA[Scheduler Implementations]
  MEM --> MEMA[Fixed + Dynamic Allocators]
  DISK --> DISKA[Disk Scheduler Implementations]
```

## Feature List

### CPU Scheduling
- FCFS, SJF, SRTF, RR, Priority, Preemptive Priority
- Metrics:
  - average waiting time
  - average turnaround time
  - CPU utilization
  - throughput
  - context switch count
  - total execution time
- Configurable context-switch overhead
- Optional algorithm complexity metadata for UI

### Memory Allocation
- Strategies: First Fit, Best Fit, Worst Fit
- Modes:
  - Fixed Partition
  - Dynamic Partition
- Dynamic mode supports:
  - external/internal fragmentation metrics
  - largest free block
  - optional compaction simulation
  - free block coalescing

### Disk Scheduling
- FCFS, SSTF, SCAN, LOOK, C-LOOK
- Configurable:
  - disk size
  - initial head
  - direction (LEFT/RIGHT)
- Returns:
  - seek sequence
  - total head movement
  - step-by-step movement data (distance + cumulative)

### UX / Dashboard
- Sidebar module isolation
- Dedicated controls per module
- Toast errors and empty states
- Loading/disabled actions during API calls
- Charts:
  - Gantt chart
  - Comparison charts
  - Disk seek graph

## Tech Stack

- **Backend:** Spring Boot, Jakarta Validation, JUnit
- **Frontend:** React, Tailwind, Recharts, Vite
- **Build:** Maven, npm

## API Summary

- `POST /api/scheduling`
- `POST /api/memory`
- `POST /api/disk`

All endpoints validate DTOs and use centralized exception handling.

## Environment Variables

### Frontend (`frontend/.env`)
- `VITE_API_BASE_URL` – backend base URL

### Backend
- `APP_CORS_ALLOWED_ORIGIN` – frontend origin for CORS

## Local Setup

### Backend
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Testing

Backend tests cover:
- scheduling behavior and validation
- memory mode behavior
- disk sequence/movement behavior

Run:
```bash
cd backend
./mvnw test
```

## Deployment Readiness

- **Backend:** Render (Spring Boot service)
- **Frontend:** Vercel (Vite static deploy)
- API URL is environment-driven (`VITE_API_BASE_URL`)
- CORS origin is environment-driven (`APP_CORS_ALLOWED_ORIGIN`)

## Screenshots

Add screenshots here:
- `docs/screenshots/cpu-dashboard.png`
- `docs/screenshots/memory-dashboard.png`
- `docs/screenshots/disk-dashboard.png`

## Live Demo

- Frontend: _TBD_
- Backend API: _TBD_

## Future Improvements

- Paging + segmentation simulation
- Multi-core CPU scheduling mode
- Real-time scheduling constraints
- Workload preset library
- Exportable experiment reports
