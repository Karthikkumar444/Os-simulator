package com.os.ossimulator.scheduler;

import com.os.ossimulator.model.Process;
import com.os.ossimulator.model.ProcessState;

import java.util.*;

public class SJFScheduler implements Scheduler {

    @Override
    public ScheduleResult schedule(List<Process> processes) {

        processes.sort(Comparator.comparingInt(Process::getArrivalTime));

        // Min-Heap based on Burst Time
        PriorityQueue<Process> readyQueue = new PriorityQueue<>(
                Comparator.comparingInt(Process::getBurstTime)
        );

        List<GanttSlot> ganttChart = new ArrayList<>();
        Map<String, Integer> waitingTimes = new HashMap<>();
        Map<String, Integer> turnaroundTimes = new HashMap<>();

        int currentTime = 0;
        int completed = 0;
        int index = 0;
        int n = processes.size();

        int totalWaitingTime = 0;
        int totalTurnaroundTime = 0;

        while (completed < n) {

            // Add all arrived processes to ready queue
            while (index < n && processes.get(index).getArrivalTime() <= currentTime) {
                Process p = processes.get(index);
                p.setState(ProcessState.READY);
                readyQueue.add(p);
                index++;
            }

            if (readyQueue.isEmpty()) {
                int nextArrival = processes.get(index).getArrivalTime();
                ganttChart.add(new GanttSlot("IDLE", currentTime, nextArrival));
                currentTime = nextArrival;
                continue;
            }

            Process currentProcess = readyQueue.poll();
            currentProcess.setState(ProcessState.RUNNING);

            int startTime = currentTime;
            int endTime = startTime + currentProcess.getBurstTime();

            ganttChart.add(new GanttSlot(
                    currentProcess.getProcessId(),
                    startTime,
                    endTime
            ));

            currentTime = endTime;

            currentProcess.setRemainingTime(0);
            currentProcess.setState(ProcessState.TERMINATED);

            int turnaroundTime = currentTime - currentProcess.getArrivalTime();
            int waitingTime = turnaroundTime - currentProcess.getBurstTime();

            waitingTimes.put(currentProcess.getProcessId(), waitingTime);
            turnaroundTimes.put(currentProcess.getProcessId(), turnaroundTime);

            totalWaitingTime += waitingTime;
            totalTurnaroundTime += turnaroundTime;

            completed++;
        }

        double avgWaitingTime = (double) totalWaitingTime / n;
        double avgTurnaroundTime = (double) totalTurnaroundTime / n;

        return new ScheduleResult(
                ganttChart,
                waitingTimes,
                turnaroundTimes,
                avgWaitingTime,
                avgTurnaroundTime
        );
    }
}