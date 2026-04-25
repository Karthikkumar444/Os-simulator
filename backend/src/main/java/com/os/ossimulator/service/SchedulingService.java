package com.os.ossimulator.service;

import com.os.ossimulator.model.Process;
import com.os.ossimulator.scheduler.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SchedulingService {
    private static final Logger logger = LoggerFactory.getLogger(SchedulingService.class);

    public ScheduleResult runScheduling(String algorithm,
                                        List<Process> processes,
                                        int timeQuantum,
                                        int contextSwitchOverhead) {
        long startTime = System.currentTimeMillis();
        if (processes == null || processes.isEmpty()) {
            throw new IllegalArgumentException("Processes list must not be empty");
        }
        if ("RR".equals(algorithm) && timeQuantum < 1) {
            throw new IllegalArgumentException("Round Robin timeQuantum must be >= 1");
        }
        if (contextSwitchOverhead < 0) {
            throw new IllegalArgumentException("contextSwitchOverhead must be >= 0");
        }

        Scheduler scheduler;
        String complexity;

        switch (algorithm) {

            case "FCFS":
                scheduler = new FCFSScheduler();
                complexity = "O(n log n)";
                break;

            case "SJF":
                scheduler = new SJFScheduler();
                complexity = "O(n log n)";
                break;

            case "SRTF":
                scheduler = new SRTFScheduler();
                complexity = "O(n log n)";
                break;

            case "RR":
                scheduler = new RoundRobinScheduler(timeQuantum);
                complexity = "O(n * q)";
                break;

            case "PRIORITY":
                scheduler = new PriorityScheduler();
                complexity = "O(n log n)";
                break;

            case "PREEMPTIVE_PRIORITY":
                scheduler = new PreemptivePriorityScheduler();
                complexity = "O(n log n)";
                break;

            default:
                throw new IllegalArgumentException("Invalid algorithm");
        }

        logger.info("Running scheduling algorithm={} processCount={}", algorithm, processes.size());
        ScheduleResult baseResult = scheduler.schedule(processes);
        ScheduleResult result = enrichResult(baseResult, processes.size(), contextSwitchOverhead);
        result.setTimeComplexity(complexity);
        logger.info("Scheduling completed in {} ms", System.currentTimeMillis() - startTime);
        return result;
    }

    private ScheduleResult enrichResult(
            ScheduleResult baseResult,
            int processCount,
            int contextSwitchOverhead) {
        List<GanttSlot> original = baseResult.getGanttChart();
        List<GanttSlot> withContextSwitches = new ArrayList<>();
        int contextSwitchCount = 0;
        int timelineCursor = 0;
        String previousProcess = null;

        for (GanttSlot slot : original) {
            int duration = slot.getEndTime() - slot.getStartTime();
            if (duration <= 0) {
                continue;
            }

            if (!"IDLE".equals(slot.getProcessId())
                    && previousProcess != null
                    && !previousProcess.equals(slot.getProcessId())
                    && contextSwitchOverhead > 0) {
                withContextSwitches.add(
                        new GanttSlot("CS", timelineCursor, timelineCursor + contextSwitchOverhead)
                );
                timelineCursor += contextSwitchOverhead;
                contextSwitchCount++;
            } else if (!"IDLE".equals(slot.getProcessId())
                    && previousProcess != null
                    && !previousProcess.equals(slot.getProcessId())) {
                contextSwitchCount++;
            }

            withContextSwitches.add(
                    new GanttSlot(slot.getProcessId(), timelineCursor, timelineCursor + duration)
            );
            timelineCursor += duration;

            if (!"IDLE".equals(slot.getProcessId())) {
                previousProcess = slot.getProcessId();
            }
        }

        int busyTime = withContextSwitches.stream()
                .filter(slot -> !"IDLE".equals(slot.getProcessId()) && !"CS".equals(slot.getProcessId()))
                .mapToInt(slot -> slot.getEndTime() - slot.getStartTime())
                .sum();
        int totalTime = withContextSwitches.isEmpty()
                ? 0
                : withContextSwitches.get(withContextSwitches.size() - 1).getEndTime();

        double cpuUtilization = totalTime == 0 ? 0 : ((double) busyTime / totalTime) * 100.0;
        double throughput = totalTime == 0 ? 0 : ((double) processCount / totalTime);

        baseResult.setGanttChart(withContextSwitches);
        baseResult.setContextSwitchCount(contextSwitchCount);
        baseResult.setContextSwitchOverhead(contextSwitchOverhead);
        baseResult.setCpuUtilization(cpuUtilization);
        baseResult.setThroughput(throughput);
        baseResult.setTotalTime(totalTime);

        return baseResult;
    }
}