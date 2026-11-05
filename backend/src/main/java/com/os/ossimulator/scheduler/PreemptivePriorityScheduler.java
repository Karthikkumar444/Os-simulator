package com.os.ossimulator.scheduler;

import com.os.ossimulator.model.Process;
import com.os.ossimulator.model.ProcessState;

import java.util.*;

public class PreemptivePriorityScheduler implements Scheduler {

    @Override
    public ScheduleResult schedule(List<Process> processes) {

        processes.sort(Comparator.comparingInt(Process::getArrivalTime));

        PriorityQueue<Process> readyQueue = new PriorityQueue<>(
                Comparator.comparingInt(Process::getPriority)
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

        Process lastProcess = null;
        int ganttStartTime = 0;

        while (completed < n) {

            // Add arrived processes
            while (index < n && processes.get(index).getArrivalTime() <= currentTime) {
                Process p = processes.get(index);
                p.setState(ProcessState.READY);
                readyQueue.add(p);
                index++;
            }

            if (readyQueue.isEmpty()) {
                currentTime++;
                continue;
            }

            Process currentProcess = readyQueue.poll();

            if (lastProcess != currentProcess) {
                if (lastProcess != null) {
                    ganttChart.add(new GanttSlot(
                            lastProcess.getProcessId(),
                            ganttStartTime,
                            currentTime
                    ));
                }
                ganttStartTime = currentTime;
            }

            currentProcess.setState(ProcessState.RUNNING);

            currentProcess.setRemainingTime(
                    currentProcess.getRemainingTime() - 1
            );

            currentTime++;

            if (currentProcess.getRemainingTime() == 0) {

                currentProcess.setState(ProcessState.TERMINATED);

                int turnaroundTime = currentTime - currentProcess.getArrivalTime();
                int waitingTime = turnaroundTime - currentProcess.getBurstTime();

                turnaroundTimes.put(currentProcess.getProcessId(), turnaroundTime);
                waitingTimes.put(currentProcess.getProcessId(), waitingTime);

                totalTurnaroundTime += turnaroundTime;
                totalWaitingTime += waitingTime;

                completed++;

            } else {
                currentProcess.setState(ProcessState.READY);
                readyQueue.add(currentProcess);
            }

            lastProcess = currentProcess;
        }

        if (lastProcess != null) {
            ganttChart.add(new GanttSlot(
                    lastProcess.getProcessId(),
                    ganttStartTime,
                    currentTime
            ));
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